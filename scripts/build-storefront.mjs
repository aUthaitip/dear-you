import {readFileSync, readdirSync, writeFileSync, mkdirSync} from 'node:fs';
import {join, relative, resolve, dirname} from 'node:path';
const root = resolve(import.meta.dirname, '..');
const docs = join(root, 'docs');
const assets = {};
function collect(folder) {
  for (const entry of readdirSync(folder, {withFileTypes:true})) {
    const file = join(folder, entry.name);
    if (entry.isDirectory()) collect(file);
    else if (/\.(css|js|html|svg)$/.test(file)) assets[relative(docs,file)] = readFileSync(file,'utf8');
  }
}
collect(docs);
const catalog = readFileSync(join(root,'lib/catalog.mjs'),'utf8').replace(/^export /gm,'');
const worker = readFileSync(join(root,'hosting/storefront.mjs'),'utf8').replace(/^import .*?;$/gm,'');
const output = resolve(process.argv[2]);
mkdirSync(dirname(output),{recursive:true});
writeFileSync(output, 'const assets = '+JSON.stringify(assets)+';\n'+catalog+'\n'+worker);
