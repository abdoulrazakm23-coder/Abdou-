import fs from 'node:fs';
import path from 'node:path';
const dist='dist';
fs.rmSync(dist,{recursive:true,force:true});
fs.mkdirSync(path.join(dist,'app'),{recursive:true});
for(const f of ['index.html','manifest.json','app/index.html','app/sw.js']){
  fs.mkdirSync(path.dirname(path.join(dist,f)),{recursive:true});
  fs.copyFileSync(f,path.join(dist,f));
}
for(const f of ['ams-gestion.apk','icon-512.png','logo-amsgestion-v7.png','app/logo-amsgestion.png']){
  const b64=fs.readFileSync(f+'.b64','utf8').trim();
  fs.writeFileSync(path.join(dist,f),Buffer.from(b64,'base64'));
}
console.log('AMSGESTION V3.3 build OK');
