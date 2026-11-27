import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { Script } from 'node:vm';

// O arquivo final funciona diretamente no navegador, inclusive sem conexão.
const root = fileURLToPath(new URL('../', import.meta.url));
let [template, css, content, app] = await Promise.all(
  ['index.html', 'styles.css', 'content.js', 'app.js'].map(name =>
    readFile(join(root, name), 'utf8')
  )
);

const photo = await readFile(join(root, 'assets/quadro-ideia.jpeg'));
template = template.replace('src="assets/quadro-ideia.jpeg"', () => `src="data:image/jpeg;base64,${photo.toString('base64')}"`);

for (const [filename, source] of [['content.js', content], ['app.js', app]]) {
  new Script(source, { filename });
}

const styleTag = /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["']styles\.css["'])[^>]*>/i;
const contentTag = /[ \t]*<script\b(?=[^>]*\bsrc=["']content\.js["'])[^>]*>\s*<\/script\s*>\r?\n?/i;
const appTag = /[ \t]*<script\b(?=[^>]*\bsrc=["']app\.js["'])[^>]*>\s*<\/script\s*>\r?\n?/i;
if (!styleTag.test(template) || !contentTag.test(template) || !appTag.test(template)) {
  throw new Error('Não foram encontradas as referências esperadas a styles.css, content.js e app.js.');
}
if (!/<\/body\s*>/i.test(template)) {
  throw new Error('O HTML precisa de uma tag de fechamento </body>.');
}

// Scripts inline entram no fim do body: defer não se aplica a scripts inline.
const escapeScript = source => source.replace(/<\/script/gi, '<\\/script');
const escapeStyle = source => source.replace(/<\/style/gi, '<\\/style');
const scripts = `${escapeScript(content)}\n\n${escapeScript(app)}`;
new Script(scripts, { filename: 'ideia-reorganizacao.html (JavaScript inline)' });
const output = template
  .replace(styleTag, () => `<style>\n${escapeStyle(css)}\n</style>`)
  .replace(contentTag, '')
  .replace(appTag, '')
  .replace(/<\/body\s*>/i, () => `<script>\n${scripts}\n</script>\n</body>`);

if (/<script\b[^>]*\bsrc\s*=/i.test(output) || /<link\b[^>]*\brel=["']stylesheet["']/i.test(output)) {
  throw new Error('O arquivo final ainda contém scripts ou estilos externos.');
}
if (/\b(?:src|href)\s*=\s*["'](?:https?:)?\/\//i.test(output) || /url\(\s*["']?(?:https?:)?\/\//i.test(output)) {
  throw new Error('O arquivo final contém uma referência de recurso externo.');
}
if (/src=["']assets\//i.test(output)) {
  throw new Error('A imagem de origem precisa estar incorporada ao arquivo final.');
}

const target = join(root, 'ideia-reorganizacao.html');
await writeFile(target, output, 'utf8');
console.log(`Gerado: ${target} (${Math.round(Buffer.byteLength(output) / 1024)} KB)`);
console.log('JavaScript validado; CSS e scripts incorporados; nenhum recurso externo.');
