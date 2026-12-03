import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const root = process.cwd();
const indexPath = join(root, 'index.html');
const packagePath = join(root, 'package.json');
const siteConfigPath = join(root, 'src', 'config', 'site.ts');
const distDir = join(root, 'dist');
const distIndexPath = join(distDir, 'index.html');
const distAssetsDir = join(distDir, 'assets');
const hasDist = existsSync(distIndexPath);
const distSkip = hasDist ? false : 'dist/ ausente (rode npm run build para gerar)';

function readBundle() {
  assert.ok(existsSync(distAssetsDir), 'pasta dist/assets não encontrada');
  const bundles = readdirSync(distAssetsDir)
    .filter((file) => file.endsWith('.js'))
    .sort();
  assert.ok(bundles.length > 0, 'nenhum bundle JavaScript em dist/assets');
  // Concatena todos os chunks: o Vite pode dividir o bundle em mais de um arquivo.
  return bundles.map((file) => readFileSync(join(distAssetsDir, file), 'utf8')).join('\n');
}

test('index.html existe na raiz do repositório', () => {
  assert.ok(existsSync(indexPath), 'index.html não encontrado');
});

test('index.html contém o elemento de montagem #root', () => {
  const html = readFileSync(indexPath, 'utf8');
  assert.match(html, /id=["']root["']/, 'elemento com id="root" não encontrado');
});

test('package.json define os scripts dev, build, preview e test', () => {
  const pkg = JSON.parse(readFileSync(packagePath, 'utf8'));
  const scripts = pkg.scripts ?? {};

  for (const name of ['dev', 'build', 'preview', 'test']) {
    assert.equal(typeof scripts[name], 'string', `script "${name}" ausente ou inválido`);
  }
});

test('src/config/site.ts contém os contatos canônicos', () => {
  // Fonte de verdade: independe de build e de dist/ eventualmente desatualizado.
  const config = readFileSync(siteConfigPath, 'utf8');
  assert.match(config, /https:\/\/rdvex\.pages\.dev/, 'domínio canônico ausente em site.ts');
  assert.match(config, /rdvex\.contato@gmail\.com/, 'e-mail canônico ausente em site.ts');
  assert.match(config, /wa\.me\//, 'link de WhatsApp ausente em site.ts');
});

test('dist/index.html contém o elemento de montagem #root', { skip: distSkip }, () => {
  const html = readFileSync(distIndexPath, 'utf8');
  assert.match(html, /id=["']root["']/, 'dist/index.html sem #root');
});

// Os testes de dist/ abaixo verificam apenas fatos estruturais estáveis: o
// bundle publicado pode estar mais antigo que o código-fonte (sem rebuild).
test('o bundle publicado contém H1 e links de contato', { skip: distSkip }, () => {
  const bundle = readBundle();
  assert.match(bundle, /Tecnologia para pessoas e empresas/, 'H1 ausente no bundle');
  assert.match(bundle, /wa\.me\//, 'link de WhatsApp ausente no bundle');
  assert.match(bundle, /mailto:/, 'link mailto: ausente no bundle');
});

test('o bundle publicado contém as seções principais', { skip: distSkip }, () => {
  const bundle = readBundle();
  for (const id of ['sobre', 'servicos', 'portfolio', 'faq', 'contato']) {
    const pattern = new RegExp(`id\\s*[:=]\\s*["']${id}["']`);
    assert.match(bundle, pattern, `seção #${id} ausente no bundle`);
  }
});
