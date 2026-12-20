'use strict';
// Captures d'écran de la page GitHub : la vraie interface, lancée ici, avec des données de démonstration.
// Aucune clé et aucun appel à OpenAI : les réponses de vérification et de transcription sont simulées,
// les sources affichées pointent vers des adresses d'exemple (example.org, example.com).
// Usage : node scripts/capture_readme.cjs [étape…]   (Python 3 et Playwright/Chromium requis)
// CHROMIUM_PATH : chemin d'un Chromium complet, pour que les dates et les boutons du navigateur s'affichent en français.
const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const net = require('node:net');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'docs', 'images');
const only = process.argv.slice(2);

const SAID = [
  'Le budget de la ville a augmenté de 20 % depuis le début du mandat.',
  'Nous avons ouvert trois cents places en crèche cette année.',
  'Pour être précis, la hausse réelle du budget est plutôt de 8 % sur le mandat.',
];
const RELANCE = 'Comparez-vous le budget voté ou les dépenses exécutées, et à périmètre constant ?';
function demoCheck(text, context) {
  if (/crèche/i.test(text)) return {
    claim: 'La ville a ouvert 300 places en crèche cette année.', verdict: 'Confirmé',
    summary: 'Le rapport d’activité compte 312 places ouvertes, dont 140 dans des structures associatives.',
    reasoning: 'Un seul document le dit : le chiffre reste à recouper avec une autre source.',
    evidence: ['Rapport d’activité petite enfance, page 4 : 312 places ouvertes dans l’année.'],
    sources: [{ url: 'https://example.org/rapport-petite-enfance', title: 'Rapport d’activité petite enfance (document de démonstration)' }],
    follow_up: 'Combien de ces places sont gérées directement par la ville ?',
    limitations: ['Exemple de démonstration : la source affichée est fictive.'], connections: [],
  };
  if (/hausse réelle|8 %/i.test(text)) {
    const earlier = (context || []).find(item => /20 %/.test(item.claim || ''));
    return {
      claim: 'La hausse réelle du budget est d’environ 8 % sur le mandat.', verdict: 'À nuancer',
      summary: 'Le chiffre correspond à la hausse à périmètre constant. Il ne coïncide pas avec les 20 % annoncés plus tôt.',
      reasoning: 'Les deux déclarations de la même personne ne portent pas sur le même périmètre.',
      evidence: ['Budget primitif 2026, page 12 : +8,4 % à périmètre constant.'],
      sources: [{ url: 'https://example.org/budget-primitif-2026', title: 'Budget primitif 2026 (document de démonstration)' },
        { url: 'https://example.com/rapport-orientation-budgetaire', title: 'Rapport d’orientation budgétaire (document de démonstration)' }],
      follow_up: 'Lequel des deux chiffres faut-il retenir : 20 % ou 8 % ?',
      limitations: ['Exemple de démonstration : les sources affichées sont fictives.'],
      connections: earlier ? [{ target_id: earlier.id, relation: 'contradiction_potentielle', explanation: 'Plus tôt, la même personne annonçait 20 % : les périmètres sont à comparer avant de parler de contradiction.' }] : [],
    };
  }
  return {
    claim: 'Le budget de la ville a augmenté de 20 % depuis le début du mandat.', verdict: 'À nuancer',
    summary: 'La hausse est de 8,4 % à périmètre constant. Les 20 % incluent le transfert du réseau de transport à la ville.',
    reasoning: 'Les deux chiffres ne mesurent pas la même chose : il faut comparer les mêmes années et le même périmètre.',
    evidence: ['Budget primitif 2026, page 12 : +8,4 % à périmètre constant.', 'Rapport d’orientation budgétaire : le transfert du réseau de transport explique le reste de la hausse.'],
    sources: [{ url: 'https://example.org/budget-primitif-2026', title: 'Budget primitif 2026 (document de démonstration)' },
      { url: 'https://example.com/rapport-orientation-budgetaire', title: 'Rapport d’orientation budgétaire (document de démonstration)' }],
    source_excerpts: [{ url: 'https://example.org/budget-primitif-2026', published_at: '2026-01-15', quote: 'À périmètre constant, les dépenses progressent de 8,4 % sur la période.' }],
    follow_up: RELANCE,
    limitations: ['Exemple de démonstration : les sources affichées sont fictives.'], connections: [],
  };
}
const full = body => ({ analysis: '', has_sources: true, sources: [], checks: [demoCheck(body.transcript || '', body.context)] });
const quick = () => ({ provisional: true, checks: [{ claim: 'Le budget de la ville a augmenté de 20 %', verdict: 'Piste provisoire', provisional: true,
  summary: 'La période et le périmètre restent à vérifier : les sources arrivent.', follow_up: 'Sur quelle période, et avec quel périmètre ?', sources: [] }] });

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer(); probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => { const { port } = probe.address(); probe.close(() => resolve(port)); });
  });
}
function waitFor(url, tries = 60) {
  return new Promise((resolve, reject) => {
    const attempt = left => http.get(url, response => { response.resume(); resolve(); })
      .on('error', () => left ? setTimeout(() => attempt(left - 1), 250) : reject(new Error('Le service local ne répond pas.')));
    attempt(tries);
  });
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  const port = await freePort();
  const service = spawn('python3', ['server.py'], { cwd: root, env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
  const base = `http://127.0.0.1:${port}`;
  let browser;
  try {
    await waitFor(base + '/');
    browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined, env: { ...process.env, LANGUAGE: 'fr', LANG: 'fr_FR.UTF-8' },
      args: ['--lang=fr-FR', '--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });

    // One page of the real app. `hold` keeps the sourced verification pending until release() is called.
    async function open({ theme = 'dark', quickMode = false, viewport = { width: 1440, height: 1040 }, scale = 2 } = {}) {
      const context = await browser.newContext({ viewport, deviceScaleFactor: scale, locale: 'fr-FR', colorScheme: 'light', acceptDownloads: true });
      await context.addInitScript(([chosen, fast]) => {
        try {
          localStorage.setItem('interprete-orb', 'webgl'); // Chromium sans carte graphique : on demande quand même la vraie bulle.
          localStorage.setItem('interprete-theme', chosen); localStorage.setItem('interprete-quick', fast ? 'on' : 'off');
          localStorage.setItem('interprete-onboarded', 'yes');
        } catch { /* Stockage indisponible. */ }
        // Même chemin d'écoute que l'application de bureau et Brave : extraits envoyés au service local.
        Object.defineProperty(navigator, 'brave', { value: {}, configurable: true });
      }, [theme, quickMode]);
      const page = await context.newPage();
      const state = { hold: false, held: [], heard: 0, said: SAID };
      await page.route('**/api/status', route => route.fulfill({ json: { configured: true } }));
      await page.route('**/api/transcribe', route => route.fulfill({ json: { text: state.said[state.heard++] || '' } }));
      await page.route('**/api/osint', route => route.fulfill({ json: { provider: 'data_gouv', query: 'budget communal', retrieved_at: new Date().toISOString(),
        results: [{ title: 'Comptes des communes (notice de démonstration)', url: 'https://example.org/jeu-de-donnees/comptes-des-communes', description: 'Exemple de notice : jeu de données fictif, pour montrer l’affichage.' }] } }));
      await page.route('**/api/verify', route => {
        const body = route.request().postDataJSON();
        if (body.mode === 'quick') return route.fulfill({ json: quick() });
        if (state.hold) { state.held.push({ route, body }); return undefined; }
        return route.fulfill({ json: full(body) });
      });
      state.release = async () => { for (const { route, body } of state.held.splice(0)) await route.fulfill({ json: full(body) }); };
      await page.goto(base);
      await page.waitForFunction(() => window.InterpreteLauncher?.ready());
      await page.evaluate(() => { window.InterpreteMicrophone.chunkMs = 1400; });
      return { page, context, state };
    }
    const openPanel = async page => { await page.locator('#bubble').click(); await page.locator('[data-action=panel]').click(); await page.locator('#assistant-panel').waitFor(); await page.waitForTimeout(700); };
    const submit = async (page, text) => { await page.locator('#transcript').fill(text); await page.locator('#verify').click(); };
    const settled = async page => { await page.locator('.searching').first().waitFor({ state: 'detached' }).catch(() => {}); await page.waitForTimeout(500); };
    const shot = (locator, name) => locator.screenshot({ path: path.join(out, name) });
    // Same, with a margin around the element (for blocks whose text starts at their very edge).
    const shotAround = async (page, locator, name, pad = 14) => {
      await locator.scrollIntoViewIfNeeded(); const box = await locator.boundingBox();
      await page.screenshot({ path: path.join(out, name), clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: box.width + 2 * pad, height: box.height + 2 * pad } });
    };
    const wanted = name => !only.length || only.includes(name);
    const steps = {};

    // Écouter : la transcription s'affiche, la recherche démarre. Puis la carte de vérification.
    steps.ecoute = async () => {
      const { page, context, state } = await open({ viewport: { width: 1440, height: 800 } }); state.hold = true; state.said = SAID.slice(0, 1);
      await openPanel(page);
      await page.locator('#microphone').click();
      await page.locator('.searching').waitFor({ timeout: 20000 });
      await page.waitForTimeout(900);
      await shot(page.locator('#assistant-panel'), 'ecouter.png');
      await page.setViewportSize({ width: 1440, height: 1260 });
      await state.release(); await page.locator('.result-card').waitFor();
      await page.locator('#microphone').click(); await page.waitForTimeout(900);
      await shotAround(page, page.locator('.result-card'), 'verifier.png', 10);
      await context.close();
    };

    // La relance prête, affichée à côté de la bulle quand le volet est fermé.
    steps.relance = async () => {
      const { page, context, state } = await open({ viewport: { width: 1100, height: 620 } }); state.hold = true;
      await openPanel(page); await submit(page, SAID[0]);
      await page.locator('.searching').waitFor(); await page.locator('#collapse').click();
      await state.release(); await page.locator('#companion.has-followup').waitFor({ state: 'attached' }); await page.waitForTimeout(1200);
      const boxes = await Promise.all(['#bubble', '#bubble-label'].map(selector => page.locator(selector).boundingBox()));
      const left = Math.min(...boxes.map(b => b.x)) - 28, top = Math.min(...boxes.map(b => b.y)) - 28;
      const right = Math.max(...boxes.map(b => b.x + b.width)) + 28, bottom = Math.max(...boxes.map(b => b.y + b.height)) + 28;
      await page.screenshot({ path: path.join(out, 'relance-prete.png'), clip: { x: left, y: top, width: right - left, height: bottom - top } });
      await context.close();
    };

    // Relance rapide : une question provisoire avant les sources.
    steps.rapide = async () => {
      const { page, context, state } = await open({ quickMode: true, viewport: { width: 1440, height: 900 } }); state.hold = true;
      await openPanel(page); await submit(page, SAID[0]);
      await page.locator('.provisional-card').waitFor(); await page.waitForTimeout(600);
      await shot(page.locator('#assistant-panel'), 'relance-rapide.png');
      await context.close();
    };

    // Préparer l'interview.
    steps.preparation = async () => {
      const { page, context } = await open({ quickMode: true, viewport: { width: 1440, height: 2000 } });
      await openPanel(page); await page.locator('#tools-button').click(); await page.waitForTimeout(300);
      await shot(page.locator('#tools-menu'), 'menu-outils.png');
      await page.locator('#preparation summary').click();
      await page.locator('#prep-interlocutor').fill('Maire (exemple fictif)'); await page.locator('#prep-role').fill('Élue locale');
      await page.locator('#prep-topic').fill('Budget 2026 de la ville'); await page.locator('#prep-date').fill('2026-12-12');
      await page.locator('#prep-expected').fill('Le budget a augmenté de 20 % depuis le début du mandat.\nLa ville a ouvert 300 places en crèche.');
      await page.locator('#prep-keywords').fill('budget, crèches, 20 %');
      await page.locator('#prep-keywords').blur(); await page.waitForTimeout(400);
      await shotAround(page, page.locator('#preparation'), 'preparer.png');
      await context.close();
    };

    // Filmer l'interview, puis la revoir avec la transcription. La caméra est la mire de test de Chromium.
    steps.video = async () => {
      const { page, context } = await open({ viewport: { width: 1440, height: 900 } });
      await openPanel(page); await page.evaluate(() => { window.InterpreteMicrophone.chunkMs = 4000; });
      await page.locator('#tools-button').click();
      await page.locator('#video-tools [data-video=camera]').click();
      await page.locator('#video-live').waitFor(); await page.waitForTimeout(13500);
      await page.waitForFunction(() => Number(getComputedStyle(document.querySelector('.video-rec')).opacity) > .97);
      await shot(page.locator('#assistant-panel'), 'filmer.png');
      await page.locator('#video-live .video-stop').click(); await page.locator('#video-ready').waitFor(); await page.waitForTimeout(1500);
      await page.locator('.video-review').click(); await page.locator('#video-dialog .video-lines li').nth(1).click();
      await page.waitForTimeout(1500); await page.evaluate(() => document.querySelector('#video-dialog video').pause());
      await shot(page.locator('#video-dialog .video-dialog-inner'), 'revoir-video.png');
      await context.close();
    };

    // Archive : relire et corriger la transcription ; dossier de preuves ; compte rendu et carte.
    steps.archive = async () => {
      const { page, context, state } = await open({ viewport: { width: 1440, height: 900 } });
      state.said = ['Le budget de la ville a augmenté de vin pour cent depuis le début du mandat.'];
      await openPanel(page);
      await page.locator('#microphone').click(); await page.locator('.result-card').first().waitFor({ timeout: 30000 });
      await page.locator('#microphone').click(); await settled(page);
      for (const text of SAID.slice(1)) { await submit(page, text); await page.locator('.searching').waitFor().catch(() => {}); await settled(page); }
      await page.locator('#archive-button').click(); await page.locator('#transcript-review summary').click();
      const row = page.locator('.transcript-review-row').first();
      await row.locator('textarea').fill(SAID[0]); await row.locator('button').click(); await page.waitForTimeout(500);
      await shot(page.locator('#assistant-panel'), 'corriger.png');
      const save = async (selector, name) => {
        const [download] = await Promise.all([page.waitForEvent('download'), page.locator(selector).click()]);
        const file = path.join(out, name); await download.saveAs(file); const html = fs.readFileSync(file, 'utf8'); fs.unlinkSync(file); return html;
      };
      const evidence = await save('#export-evidence', '.preuves.html');
      const report = await context.newPage(); await report.setViewportSize({ width: 880, height: 1150 });
      await report.setContent(evidence); await report.waitForTimeout(400);
      await report.screenshot({ path: path.join(out, 'dossier-de-preuves.png') });
      const archive = await save('#export-html', '.archive.html');
      const viewer = await context.newPage(); await viewer.setViewportSize({ width: 1320, height: 900 });
      await viewer.setContent(archive); await viewer.waitForTimeout(600);
      await viewer.locator('#transcript-list').scrollIntoViewIfNeeded();
      await viewer.screenshot({ path: path.join(out, 'compte-rendu.png') });
      await viewer.locator('#mindmap').scrollIntoViewIfNeeded(); await viewer.locator('#map-fit').click(); await viewer.waitForTimeout(500);
      await shot(viewer.locator('#mindmap'), 'carte-des-connexions.png');
      await viewer.locator('#map-theme').selectOption('investigation');
      await viewer.locator('#map-import').setInputFiles({ name: 'budget-primitif-2026.txt', mimeType: 'text/plain', buffer: Buffer.from('Budget primitif 2026 : document de démonstration.') });
      await viewer.locator('#map-fit').click(); await viewer.waitForTimeout(700);
      await shot(viewer.locator('#mindmap'), 'tableau-enquete.png');
      await context.close();
    };

    // Dossier d'enquête : pièces locales, texte extrait d'un PDF, recherche OSINT.
    steps.dossier = async () => {
      const { page, context } = await open({ viewport: { width: 1440, height: 1000 } });
      await openPanel(page); await page.locator('#tools-button').click(); await page.locator('.workspace-open').click();
      await page.locator('#evidence-files').waitFor();
      const stream = 'BT /F1 22 Tf 40 120 Td (Budget primitif 2026 : 120 millions d\'euros) Tj ET';
      const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 600 200] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`];
      let pdf = '%PDF-1.4\n'; const offsets = [];
      objects.forEach((object, index) => { offsets.push(pdf.length); pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
      const xref = pdf.length;
      pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.map(offset => String(offset).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
      await page.locator('#evidence-files').setInputFiles({ name: 'budget-primitif-2026.pdf', mimeType: 'application/pdf', buffer: Buffer.from(pdf, 'latin1') });
      const card = page.locator('.evidence-list article').first(); await card.waitFor();
      await card.getByRole('button', { name: 'Extraire le texte · PDF / OCR local' }).click();
      await page.waitForFunction(() => /120 millions/.test(document.querySelector('.evidence-list article pre')?.textContent || ''), null, { timeout: 40000 });
      await card.locator('textarea').fill('Page 12 : comparer avec le chiffre de 20 % annoncé par la maire.');
      await page.getByRole('button', { name: 'Conserver les annotations' }).click(); await page.waitForTimeout(500);
      await page.locator('.evidence-list article').first().locator('details summary').click();
      await page.locator('.evidence-list article h3, .evidence-list article h4').first().evaluate(node => node.scrollIntoView({ block: 'start' }));
      await page.waitForTimeout(300);
      await shot(page.locator('.investigation'), 'dossier-enquete.png');
      await page.getByLabel('Source OSINT').selectOption('data_gouv');
      await page.getByRole('searchbox', { name: 'Recherche OSINT directe' }).fill('budget communal');
      await page.getByRole('button', { name: 'Interroger cette source' }).click();
      await page.getByRole('link', { name: /notice de démonstration/ }).waitFor();
      await page.locator('.investigation').evaluate(node => { node.scrollTop = 0; }); await page.waitForTimeout(400);
      await shot(page.locator('.investigation'), 'osint.png');
      await context.close();
    };

    // Outils de lecture : jargon et calcul, sans réseau.
    steps.outils = async () => {
      const { page, context } = await open({ viewport: { width: 1440, height: 2000 } });
      await openPanel(page); await page.locator('#tools-button').click(); await page.locator('.analysis-tools summary').click();
      await page.addStyleTag({ content: '.analysis-tools[open]{max-height:none!important}' });
      await page.getByLabel('Texte à décrypter').fill('La hausse du budget s’explique par un effet de base, en euros courants.');
      await page.getByRole('button', { name: 'Expliquer le jargon présent' }).click();
      await page.getByLabel('Valeur initiale').fill('100'); await page.getByLabel('Valeur finale').fill('120');
      await page.getByRole('button', { name: 'Calculer la variation' }).click(); await page.waitForTimeout(400);
      await shotAround(page, page.locator('.analysis-tools'), 'outils-de-lecture.png');
      await context.close();
    };

    // Les cinq ambiances, sur la même carte.
    steps.ambiances = async () => {
      const images = [];
      for (const theme of ['pastel', 'dark', 'matrix', 'investigation', 'fire']) {
        const { page, context } = await open({ theme, viewport: { width: 1440, height: 800 }, scale: 1.5 });
        await openPanel(page); await submit(page, SAID[0]); await page.locator('.result-card').waitFor(); await page.waitForTimeout(900);
        images.push((await page.locator('#assistant-panel').screenshot()).toString('base64'));
        await context.close();
      }
      const sheet = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 });
      await sheet.setContent(`<body style="margin:0;background:#11131b"><div id="row" style="display:inline-flex;gap:18px;padding:22px">${images.map(data => `<img style="height:560px;border-radius:14px" src="data:image/png;base64,${data}">`).join('')}</div></body>`);
      await sheet.waitForTimeout(300); await shot(sheet.locator('#row'), 'ambiances.png'); await sheet.close();
    };

    // La bulle agrandie et isolée (le volet est masqué le temps de la capture), dans ses quatre états :
    // repos, écoute, analyse, relance prête. Sert aussi à l'image d'accroche.
    const SIZE = 300;
    const isolate = `.companion .bubble-dock{top:150px!important;left:420px!important;right:auto!important;bottom:auto!important;transform:none!important}#bubble{width:${SIZE}px!important;height:${SIZE}px!important}.bubble-label,#unread{display:none!important}.assistant-panel{visibility:hidden!important}`;
    const press = (page, selector) => page.evaluate(target => document.querySelector(target).click(), selector);
    const bubble = async page => {
      const box = await page.locator('#bubble').boundingBox(); const pad = SIZE * .24;
      return (await page.screenshot({ clip: { x: box.x - pad, y: box.y - pad, width: box.width + 2 * pad, height: box.height + 2 * pad } })).toString('base64');
    };
    const compose = async (html, name, width) => {
      const sheet = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 1 });
      await sheet.setContent(`<body style="margin:0;background:#10131d">${html}</body>`);
      await sheet.waitForTimeout(300); await shot(sheet.locator('#sheet'), name); await sheet.close();
    };
    steps.bulle = async () => {
      const images = [];
      const { page, context, state } = await open({ viewport: { width: 1440, height: 900 } }); state.hold = true; state.said = [];
      await openPanel(page); await page.addStyleTag({ content: isolate }); await page.waitForTimeout(1800);
      images.push(await bubble(page));                                                                          // repos
      await press(page, '#microphone'); await page.waitForTimeout(2600); images.push(await bubble(page));       // écoute
      await press(page, '#microphone'); await page.waitForTimeout(700);
      await page.evaluate(text => { const field = document.querySelector('#transcript'); field.value = text; field.dispatchEvent(new Event('input', { bubbles: true })); document.querySelector('#verify').click(); }, SAID[0]);
      await page.locator('.searching').waitFor({ state: 'attached' }); await page.waitForTimeout(2300); images.push(await bubble(page)); // analyse
      await press(page, '#collapse'); await page.waitForTimeout(500);
      await state.release(); await page.locator('#companion.has-followup').waitFor({ state: 'attached' });
      await page.waitForTimeout(330); images.push(await bubble(page));                                          // relance prête
      await context.close();
      await compose(`<div id="sheet" style="display:inline-flex;gap:0;padding:8px 10px">${images.map(data => `<img style="height:330px" src="data:image/png;base64,${data}">`).join('')}</div>`, 'bulle-etats.png', 1500);
    };

    // Image d'accroche : la bulle agrandie (à l'écoute) à côté du volet, thème sombre. Deux vraies captures côte à côte.
    steps.accroche = async () => {
      const { page, context } = await open({ viewport: { width: 1440, height: 880 } });
      await openPanel(page); await submit(page, SAID[0]); await page.locator('.result-card').waitFor(); await page.waitForTimeout(900);
      const panel = (await page.locator('#assistant-panel').screenshot()).toString('base64');
      await page.addStyleTag({ content: isolate }); await press(page, '#microphone'); await page.waitForTimeout(2800);
      const sphere = await bubble(page);
      await context.close();
      await compose(`<div id="sheet" style="display:flex;align-items:center;justify-content:center;gap:110px;width:1400px;box-sizing:border-box;padding:30px 40px">
        <img style="height:620px" src="data:image/png;base64,${sphere}"><img style="height:760px;border-radius:22px;box-shadow:0 24px 80px #0009" src="data:image/png;base64,${panel}"></div>`, 'accroche.png', 1500);
    };

    for (const [name, run] of Object.entries(steps)) {
      if (!wanted(name)) continue;
      process.stdout.write(`· ${name}… `); await run(); console.log('fait');
    }
  } finally {
    await browser?.close();
    service.kill();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
