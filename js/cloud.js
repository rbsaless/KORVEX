// KORVEX · Google Drive sync. Load after app.js.
// - "Save" downloads the backup AND uploads it to the app's hidden Drive folder (appDataFolder).
// - A mirror copy is also written to "My Drive > KORVEX" (visible, so other apps can read it).
// - Restoring always reads from the hidden folder. The mirror is write-only from this app.
(()=>{
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){}return null};
const KCID='korvex-gd-cid',KMT='korvex-gd-mt',KHAS='korvex-gd-has',KLAST='korvex-gd-last',KFOLD='korvex-gd-folder',KSCOPE='korvex-gd-scope';
// drive.file: the app only sees files/folders it created itself (not a sensitive scope)
const SC='https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/drive.file',SCV='1';
const MAIN='korvex-save.json',MIRROR='KORVEX',API='https://www.googleapis.com/drive/v3/files';
let tok=null,texp=0,busy=false;
const fdt=d=>new Date(d).toLocaleString(undefined,{dateStyle:'short',timeStyle:'short'});
const st=t=>{const e=$('gd-st');if(e)e.textContent=t};

function loadGsi(){return new Promise((res,rej)=>{if(window.google&&google.accounts&&google.accounts.oauth2)return res();
 const s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.onload=()=>res();
 s.onerror=()=>rej(new Error('Could not load Google sign-in (offline?).'));document.head.appendChild(s)})}
async function token(){if(tok&&Date.now()<texp-60000)return tok;
 const cid=LS(KCID);if(!cid)throw new Error('Set your Google Client ID first.');await loadGsi();
 return new Promise((res,rej)=>{const c=google.accounts.oauth2.initTokenClient({client_id:cid,scope:SC,
  callback:r=>{if(r.error)return rej(new Error(r.error_description||r.error));tok=r.access_token;texp=Date.now()+(r.expires_in||3600)*1000;LS(KHAS,'1');LS(KSCOPE,SCV);res(tok)},
  error_callback:e=>rej(new Error(e.type=='popup_closed'?'Sign-in cancelled.':e.type=='popup_failed_to_open'?'The browser blocked the sign-in window. Allow pop-ups and try again.':e.message||e.type||'Sign-in failed'))});
  c.requestAccessToken({prompt:LS(KHAS)&&LS(KSCOPE)===SCV?'':'consent'})})}
async function api(url,opt){opt=opt||{};const t=await token();
 const r=await fetch(url,{...opt,headers:{Authorization:'Bearer '+t,...(opt.headers||{})}});
 if(r.status===401){tok=null;throw new Error('Google session expired. Try again.')}
 if(!r.ok){let m='';try{m=(await r.json()).error.message}catch(e){}throw new Error('Google Drive: '+(m||r.status))}
 return r}
async function put(name,body,mime,id,parent){const meta=id?{name}:{name,parents:[parent||'appDataFolder']},b='kv'+Math.random().toString(36).slice(2),
 blob=new Blob([`--${b}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(meta)}\r\n--${b}\r\nContent-Type: ${mime}\r\n\r\n`,body,`\r\n--${b}--`]);
 return(await api((id?`https://www.googleapis.com/upload/drive/v3/files/${id}`:'https://www.googleapis.com/upload/drive/v3/files')+'?uploadType=multipart&fields=id,modifiedTime',
  {method:id?'PATCH':'POST',headers:{'Content-Type':'multipart/related; boundary='+b},body:blob})).json()}
async function findMain(){const j=await(await api(API+'?spaces=appDataFolder&pageSize=100&fields=files(id,name,modifiedTime)')).json();return(j.files||[]).find(f=>f.name==MAIN)}

// ---- mirror: My Drive > KORVEX ----
async function mirrorFolder(){const c=LS(KFOLD);
 if(c){try{const j=await(await api(`${API}/${c}?fields=id,trashed`)).json();if(j&&!j.trashed)return c}catch(e){}LS(KFOLD,null)}
 const q=`name='${MIRROR}' and mimeType='application/vnd.google-apps.folder' and trashed=false and 'root' in parents`;
 const f=(await(await api(`${API}?q=${encodeURIComponent(q)}&fields=files(id)&pageSize=1`)).json()).files;
 if(f&&f.length){LS(KFOLD,f[0].id);return f[0].id}
 const j=await(await api(API+'?fields=id',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:MIRROR,mimeType:'application/vnd.google-apps.folder'})})).json();
 LS(KFOLD,j.id);return j.id}
// Never breaks the main save: returns true/false.
async function mirrorSave(json){try{const fid=await mirrorFolder(),q=`'${fid}' in parents and name='${MAIN}' and trashed=false`,
  f=(await(await api(`${API}?q=${encodeURIComponent(q)}&fields=files(id)&pageSize=1`)).json()).files;
 await put(MAIN,json,'application/json',f&&f[0]&&f[0].id,fid);return true}
 catch(e){console.error('Mirror copy failed:',e);return false}}

// ---- cloud save / restore ----
async function saveCloud(){if(busy)return;busy=true;
 try{st('Uploading to Google Drive…');const main=await findMain(),mt=LS(KMT);
  if(main&&main.modifiedTime!==mt){
   if(!confirm(mt?`The cloud save was changed on ${fdt(main.modifiedTime)} (maybe on another device) and this device does not have that version yet.\n\nOverwrite it with the data from THIS device?`
    :`A cloud save already exists (from ${fdt(main.modifiedTime)}).\n\nOverwrite it with the data from THIS device? (To use the cloud one instead, cancel and use “Restore from cloud”.)`)){st('Upload cancelled. Nothing was changed in the cloud.');return false}}
  const json=JSON.stringify({v:1,savedAt:new Date().toISOString(),data:S}),r=await put(MAIN,json,'application/json',main&&main.id);
  LS(KMT,r.modifiedTime);LS(KLAST,new Date().toISOString());
  const ok=await mirrorSave(json);
  st(ok?`Saved to Google Drive ✓ ${fdt(r.modifiedTime)} (copy also in “${MIRROR}”)`:`Saved to Google Drive ✓ ${fdt(r.modifiedTime)}, but the copy in “${MIRROR}” failed (check that the Drive file permission was granted).`);
  if(!ok)toast2(`Saved, but the copy in “${MIRROR}” failed.`);
  return true}finally{busy=false}}
async function restoreCloud(){if(busy)return;busy=true;
 try{st('Looking for the cloud save…');const main=await findMain();
  if(!main){st('No cloud save yet. Use “Save to Drive” on the device that has your progress.');return}
  if(!confirm(`Restore the cloud save (${fdt(main.modifiedTime)})?\n\nThis REPLACES the progress in this browser.`)){st('Restore cancelled.');return}
  const d=JSON.parse(await(await api(`${API}/${main.id}?alt=media`)).text());
  if(!d||!d.data||!d.data.words||!d.data.eps)throw new Error('The cloud save has an unexpected format.');
  S=d.data;migrate();save();$('np').value=S.np||10;LS(KMT,main.modifiedTime);LS(KLAST,new Date().toISOString());
  st('Restored ✓ (save from '+fdt(main.modifiedTime)+')')}finally{busy=false}}
const toast2=m=>st(m);
const fail=e=>{console.error(e);st('⚠ '+(e&&e.message?e.message:e))};

// ---- UI inside the Save tab ----
function draw(){const cid=LS(KCID)||'',last=LS(KLAST),box=$('gd-box');if(!box)return;
 box.innerHTML=`<b>Google Drive</b>
<p class="mut">Saves to a hidden app folder in <b>your</b> Drive. A copy is also written to <b>My Drive › ${MIRROR}</b> (so other apps can read it). Restoring always uses the hidden folder. To continue on another device: open KORVEX there, sign in with the same account and click <b>Restore from cloud</b>.</p>
<p id="gd-st" style="font-weight:700">${cid?(last?'Last upload/restore on this device: '+fdt(last):'Client ID set. First upload pending.'):'Not set up yet.'}</p>
<div class="row"><input id="gd-cid" type="text" placeholder="123456-abc.apps.googleusercontent.com" value="${esc(cid)}" style="flex:1;min-width:0"><button class="g" id="gd-g">Save ID</button></div>
<div class="row" style="margin-top:10px"><button class="p" id="gd-s"${cid?'':' disabled'}>Save to Drive</button><button class="g" id="gd-r"${cid?'':' disabled'}>Restore from cloud</button><button class="g" id="gd-o"${cid?'':' disabled'}>Disconnect</button></div>
<details style="margin-top:10px"><summary>How to get a Client ID (once, free)</summary>
<ol style="line-height:1.55;padding-left:20px">
<li>Open <b>console.cloud.google.com</b> and create a project.</li>
<li><b>APIs &amp; Services › Library</b>: enable <b>Google Drive API</b>.</li>
<li><b>OAuth consent screen</b> (or “Google Auth Platform”): type <b>External</b>, fill app name and your email. Add your Google email under <b>Test users</b>. Add the scopes <code>.../auth/drive.appdata</code> and <code>.../auth/drive.file</code>.</li>
<li><b>Credentials › Create credentials › OAuth client ID</b>, type <b>Web application</b>. Under <b>Authorized JavaScript origins</b> add exactly: <code>${esc(location.origin)}</code> (no trailing slash, no repository name).</li>
<li>Copy the <b>Client ID</b>, paste it above and click <b>Save ID</b>. You can reuse the same Client ID as your other apps if they run on the same origin.</li></ol>
<p class="mut">Google may warn “unverified app”: that is normal, the app is yours. Click Advanced › continue.</p></details>`;
 $('gd-g').onclick=()=>{const v=$('gd-cid').value.trim();if(v&&!/\.apps\.googleusercontent\.com$/.test(v))return st('That ID looks wrong: it ends with .apps.googleusercontent.com');
  LS(KCID,v||null);tok=null;if(!v)LS(KHAS,null);draw();if(v)st('ID saved. Now click “Save to Drive” to sign in with Google.')};
 $('gd-s').onclick=()=>saveCloud().catch(fail);
 $('gd-r').onclick=()=>restoreCloud().catch(fail);
 $('gd-o').onclick=()=>{try{if(tok&&window.google)google.accounts.oauth2.revoke(tok,()=>{})}catch(e){}tok=null;LS(KHAS,null);LS(KMT,null);LS(KFOLD,null);st('Disconnected on this device.')}}

// The existing download button also uploads when a Client ID is set.
const dl0=window.dl;
window.dl=async function(){dl0();if(!LS(KCID)){const e=$('sv');if(e)e.textContent='Backup downloaded. To also save online, set up Google Drive below.';return}
 try{await saveCloud()}catch(e){fail(e)}};
draw();
if(LS(KCID))setTimeout(()=>loadGsi().catch(()=>{}),2000);
})();
