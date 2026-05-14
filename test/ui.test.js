const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/app');

function request(server, path) {
  const { port } = server.address();
  return new Promise((resolve, reject) => {
    http.get({ port, path }, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => resolve({ statusCode: res.statusCode, body, headers: res.headers }));
    }).on('error', reject);
  });
}

test('serves SharePoint-oriented UI routes', async () => {
  const server = app.listen(0);
  try {
    const ui = await request(server, '/ui');
    assert.equal(ui.statusCode, 200);
    assert.match(ui.body, /VisionTrack Finance/);
    assert.match(ui.body, /SharePoint-orientierte UX/);
    assert.match(ui.body, /Dashboard/);

    const settings = await request(server, '/ui/settings');
    assert.equal(settings.statusCode, 200);
    assert.match(settings.body, /Einstellungen/);
    assert.match(settings.body, /Gerade Linien/);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});
