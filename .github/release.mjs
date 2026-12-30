// Run from the repository root with Node 20 or later. No network or credentials.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const read = file => readFileSync(file, 'utf8');
const args = process.argv.slice(2);
const prepare = args[0] === '--prepare';
assert(!args.length || (prepare && args.length === 2), 'Use node .github/release.mjs [--prepare X.Y.Z]');
const files = ['app.js','review-worker.js','index.html','recuperacao.html','sw.js'];
const source = Object.fromEntries(files.map(file => [file, read(file)]));
const before = source['sw.js'].match(/const version='(\d+\.\d+\.\d+)'/)?.[1];
assert(before, 'Versão ausente em sw.js');
const version = prepare ? args[1] : before;
assert(/^\d+\.\d+\.\d+$/.test(version), 'Versão inválida');
const next = {...source};
if (prepare) {
  for (const file of files) next[file] = source[file].replaceAll(before, version);
}
for (const file of ['app.js','review-worker.js']) {
  const hash = 'sha256-' + createHash('sha256').update(next[file]).digest('base64');
  const pair = "['" + file + "','";
  const start = next['sw.js'].indexOf(pair);
  assert(start >= 0, file + ' ausente no mapa do service worker');
  if (prepare) {
    const i = start + pair.length;
    assert(/^sha256-[A-Za-z0-9+/]{43}='/.test(next['sw.js'].slice(i)), 'Integridade inválida em sw.js');
    next['sw.js'] = next['sw.js'].slice(0,i) + hash + next['sw.js'].slice(i+hash.length);
    if (file === 'app.js') next['index.html'] = next['index.html'].replace(/(src="app\.js\?v=[\d.]+" integrity=")[^"]+"/, (_,prefix) => prefix + hash + '"');
  }
  assert(next['sw.js'].includes(pair + hash + "']"), 'Hash incorreto em sw.js para ' + file);
  if (file === 'app.js') assert(next['index.html'].includes('src="app.js?v=' + version + '" integrity="' + hash + '"'), 'Confira versão e integridade em index.html');
}
for (const file of files.filter(f => f.endsWith('.js'))) {
  execFileSync(process.execPath, ['--input-type=module','--check'], {input: next[file]});
}
for (const [file, marker] of [['index.html',"current='"+version+"'"],['app.js','Exportador '+version+' carregado'],['app.js','sw.js?v='+version+"'"],['app.js','review-worker.js?v='+version+"'"],['recuperacao.html','ShinarInk · '+version+'<']]) {
  assert(next[file].includes(marker), 'Versão divergente em '+file+' para '+marker);
}
JSON.parse(read('manifest.webmanifest'));
for (const file of ['icon.png','brand/NE-022-horizontal-dark.svg','brand/NE-022-horizontal-light.svg','brand/ShinarInk-Abertura-NE022.mp4','brand/ShinarInk-compact-dark.svg','brand/ShinarInk-compact-light.svg','brand/ShinarInk-master-dark.svg','brand/ShinarInk-master-light.svg']) assert(readFileSync(file).length, file);
if (prepare) for (const file of files) if (source[file] !== next[file]) writeFileSync(file,next[file]);
console.log('ShinarInk '+version+' · sintaxe, versões, integridade e recursos conferidos.');
