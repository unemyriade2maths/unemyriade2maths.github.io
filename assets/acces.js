// Accès élèves : la classe, le prénom et le code de la classe (donné en classe).
// Les prénoms ne sont pas écrits ici : seulement des empreintes chiffrées, illisibles sans le code de la classe.
(function(){
const ACCES = {"essai":{"nom":"Classe essai","niv":"6e","cache":true,"s":"kJAACMc5IXqDwqwM","h":["MugX6T6cGGt0cOys"]},"3ini":{"nom":"3e Inini","niv":"3e","s":"LK/uShea0JXrwm/g","h":["09yRBDdkPs+eNQtv","3bM3Xbxh72aYCrxv","7/efhlc02/bPqlJe","7IF3enu5H4ZmN8lO","7gCxj3jOWvWYJmn/","8lQrm2wVzgyX/twc","94jb7NTVJ7RzePvS","9VVgvghrF2w2g+C+","CVQJiIWdW28YhkFS","CmIRqVyTG4VMK1v5","Dkg4BAg/xKMnOT/w","E5GoIJ18SIGDcF3K","E7yS79FVbx6DP98b","FEiqkkyRn6rrIpJN","Fm2luOJ7neyPG/rO","ObAIA0noZZP4afQ/","P5T3fai9O5yVSfLd","UUoj61IWal6e/cNY","VDbw7AL3r1t5Bcwd","YSPlpPcEeqsUvhq2","ddz73I8nBRopqqjx","eX+SdMqVteokzzLD","f1qvHqzChh3Ipc3f","gKvtu4eHvxVicyAV","n7TsXrXlb7Wuh8u7","nvEiagIpZantAoHo","oiOO4r3NxS2ymkOc","wh57en/UcPiFrrwb","xLEr6CnX29gRxziX"]},"3ora":{"nom":"3e Orapu","niv":"3e","s":"ROhLlcx0pITzbulD","h":["12o/yFFU4fJgvMLU","27cOjfbxY6zps0wy","2Xwi81itkc1PV9nR","2hPpPjU/YzV9InFR","3MbIWD4H7PyEBfAJ","3jObGwt0u6dokkZB","7B0v11nf4KCVYmuk","8VbD9ke1tO7Oos4+","96WBFbrQ5+T5uGf2","B/N9RAa6LXDtbSsx","DjDa/EBpsYiwgiXK","FU7M+2vaa6b4KFoo","HLqhdVygbEVimWXy","Q+p+gf0AFc2u+Bms","R829Lt3WGvGwWzg6","SrjMD/P6mcX46+oD","VGP+RUXsexe6FW+t","Vy5nizJpu4gnp2K4","ZUhqO/d3xrL2ZsnU","aZheuafxQqLyUETF","dPyYe9Be1Rt3i1DM","djZ1rdZ7lwuCY6iz","dwpufIlE4f/KxDrf","nTmolqHfd9N+mXzb","oeGIO+UKkf9PYwhP","r+V9IvdQ28MQFTch","tFBs6wLj856TWrsN","w1SR+0HwsvWEFI4k","wvIHZhoDZEBqIug+","y3sdZR3GVnjzn2vt","ybSTAxPBiFoVx4xU","zyambqB1wHhY2OQV"]},"6hib":{"nom":"6e Hibiscus","niv":"6e","s":"eeuDVEykui3d/oid","h":["/EGBdXlyXc4n8m75","8E2FqjWXGh7teH1V","ABdn4f09Bm6xg4HM","C6aiiS+sA4hT0eHh","HWrqVqHLhl2Vt62S","I7qfqh6hG1a1zB6z","IDJZoKp2I4f94Ymg","KOUfuL+odJ8j9i6R","L4flpNVb4qNrC5M3","MRn1M4yJgFTHAK5L","P9GnMJIZcp0mrabj","PIgO24l2URS2Wh17","R2BQtZ1arl3SqURP","TS0VPVB9mfmjRgoX","XLPbJ7uHxdrPhDlJ","d8lgm00Df6X93A5i","e8jFeaBUQimAkcTx","efysopzJxZsIfv6p","elnWWZfrbgaSDAM4","gIf838ubGtmCJZMu","gx+FDvGPHx8SKY9H","jqbEbW1s5pPshp9R","mm5t30OzuTfQSKaP","pdbrztOzEqpwt6Tk","ww/6sWbMXY5YHTTI","y3abe5rnzDy8O3pI"]},"6jas":{"nom":"6e Jasmin","niv":"6e","s":"W2pa7TEqTTf3jEb9","h":["+ClE0+nlwzsHeOmt","/7+XTobC1xHJY0VO","0RqrUICH4kfZChay","1s9w66GYO1H3JGQj","5YlVmnoHF/i6GHhE","6mgPNWmSkqae4+BU","AjUwIkmOBAj2WSmb","DKeHoyU0mAZK8Qpy","G8RPtY9u42f/NucD","H/f1w0eYYMTMXAOb","HEd8HRKwLCnOMfuG","JP3kp/hHR+xqI+jo","JQSElUKsJ+mdK9Yx","M9ByrJitOJfxUIpe","O6mQmvwIaUzdU5Qv","OGXEORTa3FwO0CDv","OIRgCm/CkrBJAPLM","ONbDXw506Mnscl3K","S/YfUTb3MlH7TrMA","SLDz+Ydc601c5/W7","c66+PHd0gB+kMEt5","eE+EgnICIsYzcYYa","fq+isyhNTBQu1Beb","fter2BIVSAPyk8c9","gMlYQdEmo58X+WXT","gW0tZdo+w1d5q/+y","h0qPksjNG2DmdwJX","ixqWMJsC/ehpDoof","lAF6WChBwu3uPQqF","pf1ROlbl2UCEzJMh","sTXGstQn2OUjTI+C","uA374Iypm6AWdQ+H","vAgglOyf6R+AArdW","zJx/lYNk0WA7y9DM"]}};
const PROF = {s:'Zh9YHka7/hhvpX8P', h:'HU9OO+hdW2ePxWNy1uVgNQ=='};
const PRO = /[?&]prof\b/.test(location.search);
const MQ = location.hash.match(/[#&]q=([\w-]+)/); /* connexion par QR code */
const lire = () => { try { return JSON.parse(localStorage.getItem('acces')) || null; } catch (e) { return null; } };
/* Compte professeure : bouton « Vue élève » pour voir le site comme un élève (window.VUE_PROF = vraie vue professeure) */
window.VUE_PROF = !!(lire()?.prof && !lire()?.vueEleve);
const bandeauProf = () => { const a = lire(); const go = () => { const b = document.createElement('div');
  b.innerHTML = `<style>#vueP{position:fixed;right:10px;bottom:10px;z-index:9999;display:flex;gap:6px;align-items:center;background:${a.vueEleve ? '#FFF4E5' : '#fff'};border:1.5px solid ${a.vueEleve ? '#F2B16B' : '#d6e5da'};border-radius:999px;padding:6px 8px 6px 12px;font:700 13px Nunito,'Segoe UI',sans-serif;color:#557;box-shadow:0 2px 8px rgba(0,0,0,.08)}#vueP button{border:0;border-radius:999px;background:#1F6F3D;color:#fff;font:inherit;padding:5px 12px;cursor:pointer}</style><div id="vueP">${a.vueEleve ? '👁 Vue élève' : '👩‍🏫 Professeure'}<button type="button">${a.vueEleve ? 'Revenir en vue professeure' : 'Voir comme un élève'}</button></div>`;
  b.querySelector('button').onclick = () => { const x = lire(); x.vueEleve = !x.vueEleve; localStorage.setItem('acces', JSON.stringify(x)); location.reload(); }; document.body.append(b); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go); };
const bandeau = () => { const a = lire(); if (!a?.ok) return; if (a.prof) return bandeauProf();
  const go = () => { const b = document.createElement('div');
  b.innerHTML = `<style>#compte{position:fixed;right:10px;bottom:10px;z-index:9999;background:#fff;border:1.5px solid #d6e5da;border-radius:999px;padding:6px 12px;font:700 13px Nunito,'Segoe UI',sans-serif;color:#557;box-shadow:0 2px 8px rgba(0,0,0,.08)}#compte button{border:0;background:none;color:#1F6F3D;font:inherit;text-decoration:underline;cursor:pointer;padding:0}</style><div id="compte">👤 ${a.prof ? 'Professeure' : (a.prenom || '') + ' · ' + (a.classe || '')} · <button type="button">changer de compte</button></div>`;
  b.querySelector('button').onclick = () => { localStorage.removeItem('acces'); location.reload(); }; document.body.append(b); };
  if (document.body) go(); else document.addEventListener('DOMContentLoaded', go); };
const ESSAI = /[?&]essai\b/.test(location.search);
if (!MQ && lire()?.ok && !(PRO && !lire().prof) && !(ESSAI && lire().cl !== 'essai')) { bandeau(); return; }
document.documentElement.style.visibility = 'hidden';
const norm = x => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, '');
const b64 = u => btoa(String.fromCharCode(...u));
if (MQ) { (async () => {
  try { const o = JSON.parse(decodeURIComponent(escape(atob(MQ[1].replace(/-/g, '+').replace(/_/g, '/'))))), A = ACCES[o.c];
    if (A && A.h.includes(await emp(o.k, norm(o.p), A.s))) localStorage.setItem('acces', JSON.stringify({ok:true, cl:o.c, classe:A.nom, niv:A.niv, prenom:o.p}));
  } catch (e) {}
  location.replace(location.pathname + location.search); })(); return; }
async function emp(code, prenom, s){ const k0 = await crypto.subtle.importKey('raw', new TextEncoder().encode(code + '|' + prenom), 'PBKDF2', false, ['deriveBits']);
  return b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2', salt:Uint8Array.from(atob(s), c => c.charCodeAt(0)), iterations:60000, hash:'SHA-256'}, k0, 128))).slice(0, 16); }
function ecran(){
  const d = document.createElement('div'); d.id = 'acces';
  d.innerHTML = `<style>#acces{position:fixed;inset:0;z-index:99999;background:#F4F8F5;visibility:visible;display:flex;align-items:center;justify-content:center;padding:16px;font-family:Nunito,'Segoe UI',sans-serif}
  #acces form{background:#fff;border-radius:20px;box-shadow:0 4px 24px rgba(0,0,0,.1);padding:22px;width:100%;max-width:380px;display:flex;flex-direction:column;gap:12px}
  #acces h1{margin:0;font-family:'Baloo 2',sans-serif;color:#1F6F3D;font-size:26px}#acces p{margin:0;color:#666;font-weight:700}
  #acces .cl{display:grid;grid-template-columns:1fr 1fr;gap:8px}#acces .cl button{min-height:44px;border-radius:12px;border:2px solid #d6e5da;background:#fff;font-family:inherit;font-weight:800;font-size:15px;cursor:pointer}
  #acces .cl button[aria-pressed=true]{background:#1F6F3D;border-color:#1F6F3D;color:#fff}
  #acces input{min-height:46px;border:2px solid #d6e5da;border-radius:12px;padding:0 12px;font-family:inherit;font-weight:700;font-size:17px}
  #acces .go{min-height:48px;border:0;border-radius:999px;background:#1F6F3D;color:#fff;font-family:inherit;font-weight:800;font-size:17px;cursor:pointer}
  #acces .ong{display:flex;background:#EEF4F0;border-radius:999px;padding:4px}#acces .ong button{flex:1;min-height:40px;border:0;border-radius:999px;background:none;font-family:inherit;font-weight:800;font-size:15px;color:#557;cursor:pointer}#acces .ong button.on{background:#fff;color:#1F6F3D;box-shadow:0 1px 4px rgba(0,0,0,.12)}#acces .v-el,#acces .v-pr{display:flex;flex-direction:column;gap:12px}#acces [hidden]{display:none!important}
  #acces .err{color:#B8323A;min-height:20px}#acces .pr summary{color:#888;font-weight:700;cursor:pointer;font-size:14px}#acces .pr{display:flex;flex-direction:column;gap:8px}#acces .pr[open]{gap:8px}#acces .pr input{width:100%;box-sizing:border-box;margin:8px 0}</style>
  <form><h1>Une myriade de maths</h1><div class="v-el"${PRO ? ' hidden' : ''}><p>Ta classe</p><div class="cl">${Object.entries(ACCES).filter(([, c]) => !c.cache || /[?&]essai\b/.test(location.search)).map(([id, c]) => `<button type="button" data-c="${id}">${c.nom}</button>`).join('')}</div>
  <input id="acP" placeholder="Ton prénom" autocomplete="given-name"><input id="acC" placeholder="Le code de ta classe" autocomplete="off" autocapitalize="off">
  <button class="go" type="submit">Entrer</button></div>
  <div class="v-pr"${PRO ? '' : ' hidden'}><input id="acM" type="password" placeholder="Ton mot de passe" autocomplete="current-password"><button class="go" type="button" id="acPr">Entrer</button></div><p class="err" id="acE"></p></form>`;
  document.body.append(d);
  let cl = null;
  d.querySelector('#acM').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); d.querySelector('#acPr').click(); } };
  d.querySelector('#acPr').onclick = async () => { const E = d.querySelector('#acE'), m = d.querySelector('#acM').value.trim(); if (!m) return; E.textContent = '…';
    const k0 = await crypto.subtle.importKey('raw', new TextEncoder().encode('prof|' + m), 'PBKDF2', false, ['deriveBits']);
    const h = b64(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2', salt:Uint8Array.from(atob(PROF.s), c => c.charCodeAt(0)), iterations:200000, hash:'SHA-256'}, k0, 128)));
    if (h !== PROF.h) return E.textContent = 'Mot de passe incorrect.';
    localStorage.setItem('acces', JSON.stringify({ok:true, prof:true, prenom:'Professeure'})); d.remove(); document.documentElement.style.visibility = ''; };
  d.querySelector('.cl').onclick = e => { const b = e.target.closest('button'); if (!b) return; cl = b.dataset.c; d.querySelectorAll('.cl button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  d.querySelector('form').onsubmit = async e => { e.preventDefault(); const E = d.querySelector('#acE');
    const p = norm(d.querySelector('#acP').value), code = d.querySelector('#acC').value.trim().toLowerCase();
    if (!cl) return E.textContent = 'Choisis ta classe.'; if (!p || !code) return E.textContent = 'Écris ton prénom et le code de ta classe.';
    E.textContent = '…'; const h = await emp(code, p, ACCES[cl].s);
    if (!ACCES[cl].h.includes(h)) return E.textContent = 'Prénom ou code incorrect.';
    localStorage.setItem('acces', JSON.stringify({ok:true, cl, classe:ACCES[cl].nom, niv:ACCES[cl].niv, prenom:d.querySelector('#acP').value.trim()}));
    d.remove(); document.documentElement.style.visibility = ''; };
}
if (document.body) ecran(); else document.addEventListener('DOMContentLoaded', ecran);
})();
