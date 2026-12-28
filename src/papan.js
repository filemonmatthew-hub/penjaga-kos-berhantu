/* ---------- papan peringkat online ---------- */
const Papan=(()=>{
 const C={game:'penjaga-kos',ket:'Bertahan paling lama di mode lembur',min:5,fmt:n=>n<60?n+' dtk':Math.floor(n/60)+' mnt '+n%60+' dtk',bg:'#050705d9',kertas:'#efe8cf',tinta:'#1d1c14',judul:'#174a31',garis:'0',r:'4px',rb:'3px',font:'"Barlow",system-ui,sans-serif',fjudul:'"Barlow Condensed","Barlow",sans-serif',tombol:'#174a31',tombolT:'#fff',pudar:'#cbbf95',aku:'#174a31',akuT:'#fff',fokus:'#c9781c'};
 const API='https://rnzahxgzewikdzzitkiu.supabase.co/rest/v1/rpc/',KEY='sb_publishable_l2qxgOWyeK2NeYX_5Npf7Q_UIOkr7sl',WEB='https://www.filemon-portofolio.my.id/masuk';
 const mem={},get=k=>{try{return localStorage.getItem(k)}catch(e){return mem[k]||null}},set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}},del=k=>{delete mem[k];try{localStorage.removeItem(k)}catch(e){}};
 const TUNDA='papan-tunda-'+C.game,BEST='papan-skor-'+C.game;
 const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function rpc(fn,body){
  const a=new AbortController(),t=setTimeout(()=>a.abort(),12000);
  try{const r=await fetch(API+fn,{method:'POST',signal:a.signal,headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}),s=await r.text(),j=s?JSON.parse(s):null;if(!r.ok)throw new Error(j&&j.message||r.status);return j}finally{clearTimeout(t)}
 }
 /* Kunci acak perangkat ini. Server dan halaman login cuma menerima sidik SHA-256-nya. */
 let token,sidik='';
 async function kunci(baru){
  token=get('papan-token');
  if(baru||!token){token=[...crypto.getRandomValues(new Uint8Array(32))].map(b=>b.toString(16).padStart(2,'0')).join('');set('papan-token',token)}
  sidik='';const h=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));sidik=[...new Uint8Array(h)].map(b=>b.toString(16).padStart(2,'0')).join('');
 }
 const siap=kunci().catch(()=>{});
 const nama=()=>get('papan-nama-akun');
 const lupa=()=>{del('papan-nama-akun');let k=[BEST];try{k=k.concat(Object.keys(localStorage).filter(x=>x.startsWith('papan-skor-')))}catch(e){}k.forEach(del)};
 const css=document.createElement('style');
 css.textContent=`.pp{position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;padding:14px;background:${C.bg};overflow:hidden}
.pp-k{display:flex;flex-direction:column;width:min(430px,100%);max-height:100%;padding:18px;background:${C.kertas};color:${C.tinta};border:${C.garis};border-radius:${C.r};font-family:${C.font};text-align:left}
.pp-k h2{margin:0 0 4px;padding:0;background:none;border:0;color:${C.judul};font:400 28px/1.1 ${C.fjudul};text-align:left;text-shadow:none}
.pp-k>p{margin:0 0 10px;color:inherit;font-size:16px;line-height:1.35}
.pp-k ol{list-style:none;margin:0;padding:0;overflow-y:auto;flex:1 1 auto;min-height:0;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.pp-k li{display:flex;align-items:center;gap:10px;padding:9px 10px;font-size:17px;line-height:1.2;border-bottom:1px solid ${C.pudar}}
.pp-k li.me{background:${C.aku};color:${C.akuT};border-radius:8px;border-color:transparent}
.pp-k li.gap{margin-top:12px}
.pp-k li i{font:400 17px/1 ${C.fjudul};min-width:30px;font-style:normal}
.pp-k li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.pp-k li b{font:700 17px/1.2 ${C.font};font-variant-numeric:tabular-nums;white-space:nowrap}
.pp .pp-b,.pp-s .pp-b{display:flex;align-items:center;justify-content:center;flex:none;width:100%;min-width:0;min-height:48px;margin:0;padding:8px 18px;border:${C.garis};border-radius:${C.rb};background:${C.tombol};color:${C.tombolT};font:400 18px/1.1 ${C.fjudul};text-align:center;text-decoration:none;box-shadow:none;cursor:pointer;touch-action:manipulation}
.pp .pp-b{margin-top:12px}.pp .pp-2{background:none;color:inherit;border:2px solid ${C.pudar}}.pp-b[hidden],.pp-l[hidden],.pp-s p[hidden]{display:none!important}
.pp-s{margin:12px 0;font-family:${C.font};text-align:left}
.pp-s p.pp-m{margin:0 0 9px;color:inherit;font-size:16px;font-weight:600;line-height:1.35}
.pp-l{display:inline-flex;align-items:center;min-height:44px;width:auto;margin:0;padding:0;border:0;background:none;box-shadow:none;color:inherit;font:700 16px ${C.font};text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.pp-a{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:10px;font-size:16px}.pp-a span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pp-b:focus-visible,.pp-l:focus-visible{outline:3px solid ${C.fokus};outline-offset:2px}`;
 document.head.append(css);
 /* Kirim skor. Hasil: {pos} atau {err}. Skor yang belum terkirim disimpan supaya tidak hilang. */
 async function kirim(n){
  if(n>+(get(TUNDA)||0))set(TUNDA,n);
  n=+get(TUNDA);
  for(let i=0;i<2;i++)try{
   const r=(await rpc('arcade_submit',{p_token:token,p_game:C.game,p_score:n}))[0];
   if(+(get(TUNDA)||0)<=n)del(TUNDA);if(r)set(BEST,r.best);return{pos:r&&r.pos,best:r&&r.best,n};
  }catch(e){
   if(e.message==='too_fast'&&!i){await wait(2300);continue}
   if(e.message==='not_linked')lupa();
   if(e.message==='banned'||e.message==='bad_score')del(TUNDA);
   return{err:e.message};
  }
 }
 /* Tunggu pemain selesai login di browser. */
 let jaga=0,pendengar=[];
 async function cek(){
  try{const r=(await rpc('arcade_me',{p_token:token}))[0];if(!r)return false;set('papan-nama-akun',r.name);del('papan-tunggu');clearInterval(jaga);jaga=0;const p=pendengar;pendengar=[];p.forEach(f=>f());return true}catch(e){return null}
 }
 function tunggu(f){
  pendengar.push(f);set('papan-tunggu',Date.now());clearInterval(jaga);const mulai=Date.now();
  jaga=setInterval(()=>{if(Date.now()-mulai>9e5){clearInterval(jaga);jaga=0}else if(!document.hidden)cek()},3000);
 }
 const balik=()=>{if(!document.hidden&&jaga)cek()};addEventListener('focus',balik);document.addEventListener('visibilitychange',balik);
 /* Tombol login: tautan biasa ke browser, jadi jalan juga di itch.io dan APK. */
 function login(msg,selesai){
  const a=mk('a','pp-b','Masuk dengan Google');a.target='_blank';a.rel='noopener';a.href=WEB;
  siap.then(()=>{if(sidik)a.href=WEB+'#k='+sidik+'&g='+C.game;else{a.hidden=true;msg.textContent='Login tidak bisa dipakai di browser ini.'}});
  a.addEventListener('click',()=>{msg.hidden=false;msg.textContent=`Lanjutkan di browser, lalu kembali ke sini. Kode game ini: ${sidik.slice(0,4).toUpperCase()}`;a.textContent='Buka lagi halaman login';tunggu(selesai)});
  return a;
 }
 let lapis=null,asal=null;
 function tutup(){if(!lapis)return false;lapis.remove();lapis=null;if(asal&&asal.isConnected)asal.focus({preventScroll:true});return true}
 function buka(){
  tutup();asal=document.activeElement;
  const k=mk('div','pp-k'),ol=mk('ol'),st=mk('p'),ak=mk('div');st.setAttribute('role','status');
  lapis=mk('div','pp');lapis.setAttribute('role','dialog');lapis.setAttribute('aria-modal','true');lapis.setAttribute('aria-label','Peringkat');
  const x=mk('button','pp-b pp-2','Tutup'),ul=mk('button','pp-b','Coba lagi');x.type=ul.type='button';ul.hidden=true;x.onclick=tutup;
  k.append(mk('h2','','Peringkat'),mk('p','',C.ket),st,ol,ul,ak,x);lapis.append(k);
  lapis.addEventListener('keyup',e=>e.stopPropagation());
  lapis.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')tutup();if(e.key==='Tab'){const f=[...lapis.querySelectorAll('button,a')].filter(b=>!b.hidden),i=f.indexOf(document.activeElement);e.preventDefault();f[(i+(e.shiftKey?f.length-1:1))%f.length].focus()}});
  const ini=lapis;
  function akun(){
   ak.textContent='';
   if(nama()){const d=mk('div','pp-a'),o=mk('button','pp-l','Keluar');o.type='button';d.append(mk('span','','Akun: '+nama()),o);ak.append(d);
    o.onclick=async()=>{o.disabled=true;try{await rpc('arcade_unlink',{p_token:token})}catch(e){o.disabled=false;st.hidden=false;st.textContent='Belum bisa keluar. Cek koneksi internet.';return}lupa();await kunci(true);if(lapis===ini){akun();x.focus({preventScroll:true});muat()}};
   }else{const m=mk('p');m.hidden=true;m.style.margin='10px 0 0';m.setAttribute('role','status');ak.append(m,login(m,async()=>{if(+get(TUNDA))await kirim(0);if(lapis===ini){akun();x.focus({preventScroll:true});muat()}}))}
  }
  async function muat(){
   ul.hidden=true;st.hidden=false;st.textContent='Memuat...';ol.textContent='';
   try{
    const rows=await rpc('arcade_board',{p_game:C.game,p_token:token||''});if(lapis!==ini)return;let last=0;
    for(const r of rows){const li=mk('li',(r.me?'me':'')+(r.pos>last+1?' gap':''));last=r.pos;li.append(mk('i','',r.pos),mk('span','',r.name),mk('b','',C.fmt(r.score)));if(r.me)li.setAttribute('aria-current','true');ol.append(li)}
    st.hidden=!!rows.length;st.textContent=rows.length?'':'Belum ada skor. Jadilah yang pertama!';
   }catch(e){st.textContent='Peringkat tidak bisa dimuat. Cek koneksi internet.';ul.hidden=false}
  }
  ul.onclick=muat;akun();document.body.append(lapis);x.focus({preventScroll:true});muat();
 }
 /* Pasang kotak peringkat tepat sebelum elemen ref setelah ronde selesai. */
 function skor(ref,n,catatan){
  if(!ref)return;ref.parentNode.querySelectorAll('.pp-s').forEach(e=>e.remove());
  if(!(n>=C.min)&&!catatan)return;
  const s=mk('div','pp-s'),msg=mk('p','pp-m'),lihat=mk('button','pp-l','Lihat peringkat');msg.setAttribute('role','status');lihat.type='button';lihat.onclick=buka;
  s.addEventListener('keydown',e=>e.stopPropagation());s.addEventListener('keyup',e=>e.stopPropagation());ref.before(s);
  if(catatan){msg.textContent=catatan;s.append(msg,lihat);return}
  const lagi=mk('button','pp-b','Kirim ulang');lagi.type='button';lagi.onclick=go;
  function minta(){if(n>+(get(TUNDA)||0))set(TUNDA,n);msg.textContent='Masuk dengan Google supaya skormu tampil di peringkat.';s.replaceChildren(msg,login(msg,go),lihat)}
  async function go(){
   s.replaceChildren(msg,lihat);await siap;
   const best=+(get(BEST)||0);if(n<=best&&!+get(TUNDA)){msg.textContent=`Skor terbaikmu di peringkat masih ${C.fmt(best)}.`;return}
   msg.textContent='Mengirim skor...';const r=await kirim(n);
   if(!r.err)msg.textContent=r.best>n?`Skor terbaikmu masih ${C.fmt(r.best)}, peringkat ${r.pos}.`:`Skor terkirim! ${nama()||'Kamu'} di peringkat ${r.pos}.`;
   else if(r.err==='not_linked')minta();
   else if(r.err==='banned')msg.textContent='Akun ini diblokir dari peringkat.';
   else if(r.err==='bad_score')msg.textContent='Skor ini tidak bisa masuk peringkat.';
   else{msg.textContent='Skor belum terkirim. Cek internet, lalu coba lagi.';s.replaceChildren(msg,lagi,lihat)}
  }
  nama()?go():minta();
 }
 /* Game sempat tertutup saat login: lanjutkan dan kirim skor yang tertunda. */
 siap.then(async()=>{const t=+(get('papan-tunggu')||0);if(!nama()&&t&&Date.now()-t<864e5)await cek();if(nama()&&+get(TUNDA))kirim(0)});
 return{buka,skor,tutup};
})();
