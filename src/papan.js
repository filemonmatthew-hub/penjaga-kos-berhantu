/* ---------- papan peringkat online ---------- */
const Papan=(()=>{
 const C={game:'penjaga-kos',ket:'Bertahan paling lama di mode lembur',min:5,fmt:n=>n<60?n+' dtk':Math.floor(n/60)+' mnt '+n%60+' dtk',bg:'#050705d9',kertas:'#efe8cf',tinta:'#1d1c14',judul:'#174a31',garis:'0',r:'4px',rb:'3px',font:'"Barlow",system-ui,sans-serif',fjudul:'"Barlow Condensed","Barlow",sans-serif',tombol:'#174a31',tombolT:'#fff',pudar:'#cbbf95',aku:'#174a31',akuT:'#fff',fokus:'#c9781c'};
 const URL_='https://rnzahxgzewikdzzitkiu.supabase.co/rest/v1/',KEY='sb_publishable_l2qxgOWyeK2NeYX_5Npf7Q_UIOkr7sl';
 const mem={},get=k=>{try{return localStorage.getItem(k)}catch(e){return mem[k]||null}},set=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}};
 let pid=get('papan-pid');if(!pid){pid=Math.random().toString(36).slice(2,10)+Date.now().toString(36);set('papan-pid',pid)}
 const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 async function api(path,body,h={}){
  const a=new AbortController(),t=setTimeout(()=>a.abort(),12000);
  try{const r=await fetch(URL_+path,{method:'POST',signal:a.signal,headers:{apikey:KEY,'Content-Type':'application/json',...h},body:JSON.stringify(body)});if(!r.ok)throw new Error(r.status);return r}finally{clearTimeout(t)}
 }
 const top=async()=>(await api('rpc/arcade_top',{p_game:C.game,p_player:pid})).json();
 const css=document.createElement('style');
 css.textContent=`.pp{position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;padding:14px;background:${C.bg};overflow:hidden}
.pp-k{display:flex;flex-direction:column;width:min(430px,100%);max-height:100%;padding:18px;background:${C.kertas};color:${C.tinta};border:${C.garis};border-radius:${C.r};font-family:${C.font};text-align:left}
.pp-k h2{margin:0 0 4px;padding:0;background:none;border:0;color:${C.judul};font:400 28px/1.1 ${C.fjudul};text-align:left;text-shadow:none}
.pp-k>p{margin:0 0 10px;font-size:16px;line-height:1.35}
.pp-k ol{list-style:none;margin:0;padding:0;overflow-y:auto;flex:1 1 auto;min-height:0;-webkit-overflow-scrolling:touch;touch-action:pan-y}
.pp-k li{display:flex;align-items:center;gap:10px;padding:9px 10px;font-size:17px;line-height:1.2;border-bottom:1px solid ${C.pudar}}
.pp-k li.me{background:${C.aku};color:${C.akuT};border-radius:8px;border-color:transparent}
.pp-k li.gap{margin-top:12px}
.pp-k li i{font:400 17px/1 ${C.fjudul};min-width:30px;font-style:normal}
.pp-k li span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}
.pp-k li b{font:700 17px/1.2 ${C.font};font-variant-numeric:tabular-nums;white-space:nowrap}
.pp .pp-b,.pp-s .pp-b{flex:none;width:auto;min-width:0;min-height:48px;margin:0;padding:8px 18px;border:${C.garis};border-radius:${C.rb};background:${C.tombol};color:${C.tombolT};font:400 18px/1.1 ${C.fjudul};box-shadow:none;cursor:pointer}
.pp .pp-b{margin-top:14px}.pp-b:disabled{opacity:.6}
.pp-s{margin:12px 0;font-family:${C.font};text-align:left}
.pp-s label{display:block;margin-bottom:5px;font-size:16px;font-weight:600}
.pp-s form{display:flex;gap:8px;margin:0}
.pp-s input{flex:1;min-width:0;min-height:48px;margin:0;padding:8px 12px;border:2px solid ${C.tinta};border-radius:${C.rb};background:#fff;color:#1b1210;font:600 17px ${C.font};user-select:text;-webkit-user-select:text;touch-action:auto}
.pp-s p.pp-m{margin:9px 0 0;font-size:16px;line-height:1.3;min-height:21px}
.pp-s .pp-l{display:inline-flex;align-items:center;min-height:44px;width:auto;margin:0;padding:0;border:0;background:none;box-shadow:none;color:inherit;font:700 16px ${C.font};text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.pp-b:focus-visible,.pp-l:focus-visible,.pp-s input:focus-visible{outline:3px solid ${C.fokus};outline-offset:2px}`;
 document.head.append(css);
 let lapis=null,balik=null;
 function tutup(){if(!lapis)return false;lapis.remove();lapis=null;if(balik&&balik.isConnected)balik.focus({preventScroll:true});return true}
 function buka(){
  tutup();balik=document.activeElement;
  const k=mk('div','pp-k'),ol=mk('ol'),st=mk('p');st.setAttribute('role','status');
  lapis=mk('div','pp');lapis.setAttribute('role','dialog');lapis.setAttribute('aria-modal','true');lapis.setAttribute('aria-label','Peringkat');
  const x=mk('button','pp-b','Tutup'),ul=mk('button','pp-b','Coba lagi');x.type=ul.type='button';ul.hidden=true;x.onclick=tutup;
  k.append(mk('h2','','Peringkat'),mk('p','',C.ket),st,ol,ul,x);lapis.append(k);
  lapis.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape')tutup();if(e.key==='Tab'){const f=[ul,x].filter(b=>!b.hidden);e.preventDefault();f[(f.indexOf(document.activeElement)+1)%f.length].focus()}});
  const ini=lapis;
  async function muat(){
   ul.hidden=true;st.hidden=false;st.textContent='Memuat...';ol.textContent='';
   try{
    const rows=await top();if(lapis!==ini)return;let last=0;
    for(const r of rows){const li=mk('li',(r.me?'me':'')+(r.pos>last+1?' gap':''));last=r.pos;li.append(mk('i','',r.pos),mk('span','',r.name+(r.me?' (kamu)':'')),mk('b','',C.fmt(r.score)));ol.append(li)}
    st.hidden=!!rows.length;st.textContent=rows.length?'':'Belum ada skor. Jadilah yang pertama!';
   }catch(e){st.textContent='Peringkat tidak bisa dimuat. Cek koneksi internet.';ul.hidden=false}
  }
  ul.onclick=muat;document.body.append(lapis);x.focus({preventScroll:true});muat();
 }
 /* Pasang kotak kirim skor tepat sebelum elemen ref. */
 function skor(ref,n,catatan){
  if(!ref||!(n>=C.min)&&!catatan)return;
  const s=mk('div','pp-s'),msg=mk('p','pp-m');msg.setAttribute('role','status');
  const lihat=mk('button','pp-l','Lihat peringkat');lihat.type='button';lihat.onclick=buka;
  s.addEventListener('keydown',e=>e.stopPropagation());s.addEventListener('keyup',e=>e.stopPropagation());
  if(catatan){msg.textContent=catatan;s.append(msg,lihat);ref.before(s);return}
  const f=mk('form'),l=mk('label','','Kirim ke peringkat'),i=mk('input'),b=mk('button','pp-b','Kirim');
  l.htmlFor=i.id='pp-nama';i.maxLength=14;i.placeholder='Nama kamu';i.autocomplete='nickname';i.enterKeyHint='send';i.value=get('papan-nama')||'';b.type='submit';
  f.append(i,b);s.append(l,f,msg,lihat);ref.before(s);
  let kirim=false;
  async function go(){
   const nama=i.value.trim().slice(0,14);if(kirim)return;if(!nama){msg.textContent='Isi nama dulu.';i.focus();return}
   kirim=true;b.disabled=true;msg.textContent='Mengirim...';
   try{await api('arcade_scores',{game:C.game,player:pid,name:nama,score:n},{Prefer:'return=minimal'})}
   catch(e){kirim=false;b.disabled=false;msg.textContent='Gagal kirim. Cek internet, lalu coba lagi.';return}
   set('papan-nama',nama);if(n>+(get('papan-'+C.game)||0))set('papan-'+C.game,n);
   l.hidden=f.hidden=true;l.style.display=f.style.display='none';msg.textContent='Skor terkirim!';
   try{const me=(await top()).find(r=>r.me);if(me)msg.textContent=`Skor terkirim! Kamu di peringkat ${me.pos}.`}catch(e){}
  }
  f.onsubmit=e=>{e.preventDefault();go()};
  const best=+(get('papan-'+C.game)||0);
  if(i.value){if(n>best)go();else msg.textContent=`Skor terbaikmu di peringkat masih ${C.fmt(best)}.`}
 }
 return{buka,skor,tutup};
})();
