import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const clinical=read('clinical.js').replace(/^export /gm,'');
const fonts=read('font-data.js').replace(/^export /gm,'');
const app=read('app.js').replace(/^import .*?;\n/gm,'');
let html=read('index.html').replace('<link rel="stylesheet" href="styles.css">',()=>`<style>${read('styles.css')}</style>`)
  .replace('<script src="vendor/jspdf.umd.min.js" defer></script>','')
  .replace('<script type="module" src="app.js"></script>',()=>`<script defer src="data:application/javascript;base64,${Buffer.from(read('vendor/jspdf.umd.min.js')).toString('base64')}"></script><script defer src="data:application/javascript;base64,${Buffer.from(fonts+'\n'+clinical+'\n'+app).toString('base64')}"></script>`)
  .replace("script-src 'self' 'unsafe-inline'", "script-src 'self' data: 'unsafe-inline'")
  .replace('<link rel="icon" href="../icons/icon-48x48.png">','');
// Self-contained artifact: no CDNs, API calls, login SDKs or patient storage.
fs.mkdirSync(path.join(root,'dist'),{recursive:true});
fs.writeFileSync(path.join(root,'dist/footcademy-clinical-suites.html'),html);
console.log(`Build: ${Buffer.byteLength(html)} bytes · dist/footcademy-clinical-suites.html`);
