import { test } from 'node:test';
import assert from 'node:assert/strict';
import { app } from '../dist/app.js';

test('rotas identificam estabelecimentos ativos e preservam dados privados', async () => {
  const server = app.listen(0, '127.0.0.1');
  try {
    await new Promise((resolve, reject) => {
      server.once('listening', resolve);
      server.once('error', reject);
    });
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const [slug, nome, outroNome] of [
      ['loja-aurora', 'Loja Aurora', 'Loja Horizonte'],
      ['loja-horizonte', 'Loja Horizonte', 'Loja Aurora'],
    ]) {
      const response = await fetch(`${base}/e/${slug}`);
      const html = await response.text();
      assert.equal(response.status, 200);
      assert.match(html, new RegExp(nome));
      assert.doesNotMatch(html, new RegExp(outroNome));
      assert.doesNotMatch(html, /planilha-ficticia|example\.invalid|grupo-/);
    }
    for (const slug of ['inexistente', 'loja-inativa']) {
      const response = await fetch(`${base}/e/${slug}`);
      assert.equal(response.status, 404);
    }
  } finally {
    await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  }
});
