import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const project = dirname(dirname(fileURLToPath(import.meta.url)));
execFileSync(process.execPath, [join(project,'node_modules/next/dist/bin/next'),'build','--webpack'], {
  cwd: project, stdio: 'inherit',
  env: {...process.env,NEXT_PUBLIC_STATIC_SITE:'1',NEXT_PUBLIC_API_ORIGIN:'https://dear-you-loveletter-th-7284.coppersquid6.chatgpt.site',NEXT_PUBLIC_BASE_PATH:'/dear-you',NEXT_TELEMETRY_DISABLED:'1'}
});
const temp = mkdtempSync(join(project,'.pages-build-'));
try {
  cpSync(join(project,'out'),temp,{recursive:true});
  writeFileSync(join(temp,'.nojekyll'),'');
  rmSync(join(project,'docs'),{recursive:true,force:true});
  renameSync(temp,join(project,'docs'));
} finally {rmSync(temp,{recursive:true,force:true})}
