const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

function renderShell({ active = 'dashboard', title = 'Dashboard', settings = false } = {}) {
  const nav = [
    ['dashboard', '/ui', 'Dashboard'],
    ['transactions', '#transactions', 'Transaktionen'],
    ['reports', '#reports', 'Berichte'],
    ['settings', '/ui/settings', 'Einstellungen']
  ];
  const kpis = [
    ['Umsatz', '€ 0,00', 'Noch keine Daten verbunden'],
    ['Offene Forderungen', '€ 0,00', 'Platzhalter für Rechnungen'],
    ['Belege', '0', 'Bereit für Erfassung'],
    ['USt-Status', 'Entwurf', 'Vorbereitung']
  ];
  const mainContent = settings ? `
    <section class="panel">
      <div class="panel-header">Einstellungen</div>
      <div class="panel-body settings-list">
        <div class="setting-row"><span>Design</span><strong>Hell / SharePoint-orientiert</strong></div>
        <div class="setting-row"><span>Kanten</span><strong>Gerade Linien</strong></div>
        <div class="setting-row"><span>Navigation</span><strong>Sidebar + Office Topbar</strong></div>
        <div class="setting-row"><span>Status</span><strong>UX-Grundlage bereit</strong></div>
      </div>
    </section>` : `
    <section class="kpi-grid">
      ${kpis.map(([label, value, note]) => `<article class="card"><div class="card-label">${label}</div><div class="card-value">${value}</div><div class="card-note">${note}</div></article>`).join('')}
    </section>
    <section class="content-grid">
      <article class="panel">
        <div class="panel-header">Aktuelle Vorgänge</div>
        <div class="panel-body">
          <table>
            <thead><tr><th>Typ</th><th>Beschreibung</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>System</td><td>Backend startbar gemacht</td><td><span class="status-pill">Bereit</span></td></tr>
              <tr><td>UX</td><td>SharePoint-orientiertes Layout erstellt</td><td><span class="status-pill">Neu</span></td></tr>
              <tr><td>Daten</td><td>Finance-Daten noch nicht angebunden</td><td><span class="status-pill">Nächster Schritt</span></td></tr>
            </tbody>
          </table>
        </div>
      </article>
      <aside class="panel">
        <div class="panel-header">Quick Actions</div>
        <div class="panel-body">
          <p class="subtitle">Geradlinige Business-Oberfläche als Basis für Rechnungen, Belege und USt-Auswertung.</p>
          <p><a class="button" href="/health">Health prüfen</a></p>
          <p><a class="button secondary" href="/ui/settings">Einstellungen</a></p>
        </div>
      </aside>
    </section>`;

  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>VisionTrack Finance · ${title}</title>
  <link rel="stylesheet" href="/ui.css" />
</head>
<body>
  <header class="topbar">
    <div class="brand"><div class="logo">VF</div><span>VisionTrack Finance</span></div>
    <div class="user">Gast · Finance Workspace</div>
  </header>
  <div class="shell">
    <nav class="sidebar" aria-label="Hauptnavigation">
      <p class="nav-title">Bereiche</p>
      ${nav.map(([id, href, label]) => `<a class="nav-item ${active === id ? 'active' : ''}" href="${href}">${label}</a>`).join('')}
    </nav>
    <main class="main">
      <section class="hero">
        <p class="eyebrow">SharePoint-orientierte UX</p>
        <h1>${title}</h1>
        <p class="subtitle">Helle Office-Optik, klare Kanten, ruhige Tabellen und Karten für Vereinsbuchhaltung.</p>
      </section>
      ${mainContent}
    </main>
  </div>
</body>
</html>`;
}

app.get('/ui', (_req, res) => {
  res.type('html').send(renderShell({ active: 'dashboard', title: 'Dashboard' }));
});

app.get('/ui/settings', (_req, res) => {
  res.type('html').send(renderShell({ active: 'settings', title: 'Einstellungen', settings: true }));
});

app.get('/ui/dashboard', (_req, res) => res.redirect('/ui'));
app.get('/dashboard', (_req, res) => res.redirect('/ui'));

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'visiontrack-finance',
    ui: 'ready',
    timestamp: new Date().toISOString()
  });
});

try {
  const apiRoutes = require('./routes/apiRoutes');
  app.use('/api', apiRoutes);
} catch (err) {
  app.get('/api/status', (_req, res) => {
    res.status(200).json({
      status: 'degraded',
      message: 'Legacy API routes are not fully available yet.',
      error: err.message
    });
  });
}

module.exports = app;
