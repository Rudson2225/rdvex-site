import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = process.cwd();
const indexPath = join(root, 'index.html');
const packagePath = join(root, 'package.json');

test('index.html existe na raiz do repositório', () => {
  assert.ok(existsSync(indexPath), 'index.html não encontrado');
});

test('index.html contém o elemento de montagem #root', () => {
  const html = readFileSync(indexPath, 'utf8');
  assert.match(html, /id=["']root["']/, 'elemento com id="root" não encontrado');
});

test('package.json define os scripts dev, build e preview', () => {
  const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));
  const scripts = pkg.scripts ?? {};

  for (const name of ['dev', 'build', 'preview']) {
    assert.equal(typeof scripts[name], 'string', `script "${name}" ausente ou inválido`);
  }
});
