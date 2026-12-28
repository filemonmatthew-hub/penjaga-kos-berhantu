'use strict';
const $=i=>document.getElementById(i), acak=a=>a[Math.random()*a.length|0], R=(a,b)=>a+Math.random()*(b-a), jepit=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- data ---------- */
const KAM=[['gerbang','Gerbang'],['parkiran','Parkiran'],['lorong1','Lorong lt. 1'],['dapur','Dapur'],['lorong2','Lorong lt. 2'],['jemuran','Jemuran']];
const NAMA=Object.fromEntries(KAM); NAMA.pos='Jendela pos';
const ORANG={
 rani:{n:'Rani',k:'101',kerja:'perawat',ket:'Perawat, sering shift sore. Mukanya memang selalu kelihatan capek.',s:['Bang, Rani. Baru kelar shift. Bukain ya, kaki udah mau copot.','Malam, Bang. Rani, habis dari rumah sakit.']},
 joko:{n:'Pak Joko',k:'102',kerja:'pensiunan',ket:'Pensiunan. Ke mana-mana pakai sarung dan sandal.',s:['Nak, bapak habis ronda. Tolong bukakan.','Bapak ini, Pak Joko. Habis main catur di pos RT.']},
 dimas:{n:'Dimas',k:'103',kerja:'kuliah IT',ket:'Mahasiswa IT. Kacamata, hoodie, dan ransel nggak pernah lepas.',s:['Bang, Dimas. Kerja kelompoknya molor, biasa.','Malam, Bang. Dimas. Laptop aman, saya yang nggak.']},
 bagus:{n:'Bagus',k:'104',kerja:'kuliah tata boga',ket:'Mahasiswa tata boga. Pulang selalu bawa makanan.',s:['Bang! Bagus nih. Bawa seblak, mau?','Permisi, Bang. Bagus. Martabaknya tinggal dua.']},
 mega:{n:'Mega',k:'202',kerja:'guru les',ket:'Guru les. Ramah, bawa tas kain.',s:['Assalamualaikum, Bang. Mega, baru selesai ngajar les.','Malam, Bang. Mega. Maaf ya kemalaman.']},
 yoga:{n:'Yoga',k:'203',kerja:'gitaris kafe',ket:'Gitaris kafe. Rambut gondrong, gitar di punggung.',s:['Yoga, Bang. Baru beres manggung.','Bang, Yoga. Suara habis, tolong bukain.']}};
const ON=Object.keys(ORANG);
const DI={parkiran:{org1:'bagus',org2:'yoga'},lorong1:{org1:'dimas',org2:'joko'},dapur:{org1:'bagus',org2:'mega'},lorong2:{org1:'yoga',org2:'mega'},jemuran:{org1:'rani',org2:'dimas'}};
const JANGGAL={gerbang:{tong:'Tong sampah pindah sendiri',bayangan:'Sosok hitam di pinggir jalan'},
 parkiran:{helm:'Helm turun dari rak dan berbaris',pintu:'Pintu gudang terbuka',ember:'Ember nambah satu',tutup:'Motor ditutup kain',bayangan:'Sosok hitam di jalan'},
 lorong1:{pintu:'Kamar 103 terbuka',ember:'Ember di tengah lorong',sandal:'Sandal berbaris',tanaman:'Tanaman mendadak kering',bayangan:'Sosok hitam di ujung lorong'},
 dapur:{jendela:'Ada yang ngintip di jendela',kursi:'Kursi naik ke meja',galon:'Air galon jadi merah',kompor:'Kompor nyala sendiri',gas:'Tabung gas beranak',bayangan:'Sosok hitam di dapur'},
 lorong2:{terbalik:'Ada yang gantung di plafon',pintu:'Kamar 201 terbuka',handuk:'Handuk jadi merah',kursi:'Kursi nambah',jejak:'Jejak kaki basah',bayangan:'Sosok hitam di ujung'},
 jemuran:{intip:'Ada yang di balik seprai',kursi:'Kursi pindah ke tengah',seprai:'Seprai jadi merah',ember:'Ember nambah satu',bayangan:'Sosok hitam di atap'}};
const CIRI={s:'nggak punya bayangan',f:'kakinya nggak napak',e:'matanya hitam semua',m:'mukanya rata',t:'lehernya patah',p:'pucat kayak mayat',kamar:'salah sebut kamar',nama:'namanya nggak cocok dengan fotonya',dobel:'orang aslinya sudah di dalam'};
const JALUR=[['jemuran','kunti'],['jemuran','kunti2'],['lorong2','kunti'],['lorong2','kunti2'],['lorong1','kunti'],['lorong1','kunti2'],['dapur','kunti'],['dapur','kunti2'],['parkiran','kunti'],['parkiran','kunti2'],['gerbang','kunti'],['pos','kunti'],['pos','kunti2']];
const MALAM=[null,
 {lama:165,tamu:[17,25],janggal:[15,22],kunti:0,chat:0,mati:0,hujan:.25,jenis:['f','e','s'],isi:['Selamat datang di kos saya ya, Mas. Tugasnya gampang: jaga gerbang dan lihat kamera.','Kalau ada tamu, cocokkan dengan Buku kos. Perhatikan kaki, bayangan, dan matanya. Ketuk orangnya buat perbesar.','Kalau di kamera ada yang berubah, ketuk bendanya. Lupa aslinya? Tahan tombol Foto awal.']},
 {lama:185,tamu:[17,24],janggal:[12,17],kunti:11,chat:0,mati:0,hujan:.4,jenis:['f','e','s','m','t'],isi:['Oh iya, saya lupa bilang. Di atas kadang ada mbak-mbak baju putih.','Jangan diketuk, jangan disapa. Pindah ke kameranya, lalu tekan Sorot lampu. Dia pelan-pelan turun ke pos, jadi jangan dibiarkan.','Sorot makan aki senter. Hemat ya, Mas, aki mahal.']},
 {lama:200,tamu:[17,24],janggal:[13,19],kunti:12,chat:[24,34],mati:0,hujan:.3,jenis:['f','s','m','t','kamar','dobel'],isi:['Mulai malam ini anak-anak kos bisa WA Mas. Cek kameranya dulu sebelum jawab.','Hati-hati, ada yang mirip penghuni di dalam. Kalau di Buku kos dia masih di luar tapi kelihatan di kamera, itu bukan dia.']},
 {lama:210,tamu:[16,23],janggal:[12,17],kunti:11,chat:[24,32],mati:[38,60],hujan:1,jenis:['s','t','p','kamar','nama','dobel'],isi:['Hujannya deras, Mas. Listrik di sini suka jeglek kalau begini.','Kalau mati, naikkan MCB secepatnya. Dia jalan lebih cepat kalau gelap.']},
 {lama:235,tamu:[14,20],janggal:[9.5,14],kunti:8.5,chat:[20,28],mati:[40,65],hujan:.8,jenis:['s','p','m','kamar','nama','dobel'],isi:['Malam Jumat Kliwon, Mas. Biasanya penjaga yang lama nggak masuk di malam ini.','Penjaga yang lama juga nggak pernah masuk lagi, sih.','Kamar 201 jangan dibuka. Apa pun yang minta.']},
 {lama:9999,tamu:[14,21],janggal:[10,15],kunti:10,chat:[20,30],mati:[45,75],hujan:.7,jenis:['s','p','m','t','kamar','nama','dobel'],isi:['Lembur ya, Mas? Nggak ada jam pulangnya. Bertahan selama mungkin.']}];
const TOKO={kopi:['Kopi tubruk dobel','Nyali maksimal naik 25.',60],aki:['Aki bekas truk','Aki senter terisi 60% lebih cepat.',80],koplo:['Speaker koplo','Sekali semalam, mbaknya kabur sendiri saat sampai pos.',110],hd:['Kamera HD','Gambar lebih bersih dan kejanggalan bertahan lebih lama.',90]};
const TANYA=[[o=>'Kamar berapa?',o=>`Kamar ${o.k}, Bang.`,o=>`Kamar… ${acak(['201','105','107','666'])}.`],[o=>'Sehari-hari ngapain?',o=>`Saya ${o.kerja}, Bang.`,o=>acak(['Saya… menunggu.','Dulu kerja. Sekarang sudah nggak perlu.','Saya kerja di kamar 201.'])],[o=>'Siapa penghuni kamar 201?',o=>'Lho, 201 kan kosong, Bang?',o=>acak(['Saya.','Dia baik kok, Bang. Mau kenalan?'])]];
const WA={gerbang:[],parkiran:[['bagus','Bang, motor saya aman kan di parkiran?'],['yoga','Bang, parkiran sepi nggak? Mau ambil helm.']],lorong1:[['dimas','Bang, kok ada suara sandal di lorong bawah. Aman nggak?'],['joko','Nak, bapak mau ke kamar mandi. Lorong bawah ada siapa?']],dapur:[['mega','Bang, aku mau ambil minum. Dapur kosong nggak?'],['bagus','Bang, saya lapar. Dapur aman?']],lorong2:[['yoga','Bang, ada yang ngetok pintu gue. Di lorong atas ada orang?'],['mega','Bang, lorong atas aman? Mau turun nih.']],jemuran:[['rani','Bang, jemuran saya masih di atas. Aman kalau saya ambil?'],['dimas','Bang, ada yang ketawa di jemuran. Tolong cek dong.']]};
/* ---------- simpanan ---------- */
let S={m:1,gaji:0,b:{},lembur:0,tamat:0};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('kosBerhantu')||'{}'))}catch(e){}
const simpan=()=>{try{localStorage.setItem('kosBerhantu',JSON.stringify(S))}catch(e){}};
/* ---------- gambar ---------- */
const GB={}, muat=n=>GB[n]||(GB[n]=new Promise(ok=>{const i=new Image;i.onload=()=>{GB[n]=i;ok(i)};i.onerror=()=>ok(null);i.src=(self.ASET||{})[n]||`a/${n}.webp`}));
const siap=n=>GB[n] instanceof HTMLImageElement?GB[n]:(muat(n),null);
const cc=document.createElement('canvas');cc.width=1280;cc.height=720;const cx=cc.getContext('2d');
const cv=$('cv');const gl=cv.getContext('webgl',{antialias:false,preserveDrawingBuffer:true});let P,U={},tex,c2;
if(gl){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}'));
 gl.attachShader(P,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform float w,bis,gli,ir,ked,huj,sor,cctv,eks;uniform vec3 z;uniform vec4 na;
 float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
 float hj(vec2 u,float s,float k){u.x+=u.y*.06;u*=vec2(s,s*.055);u.y-=w*k;vec2 i=floor(u),f=fract(u);float r=h(i);return step(.93,r)*smoothstep(.12,.0,abs(f.x-.5))*smoothstep(0.,.35,f.y)*smoothstep(1.,.45,f.y);}
 void main(){vec2 u=v;vec2 c=u-.5;float r2=dot(c,c);u+=c*r2*.09*cctv-c*.018*cctv;
 float g=step(.965,h(vec2(floor(u.y*26.),floor(w*17.))))*gli;u.x+=(h(vec2(floor(u.y*60.),floor(w*30.)))-.5)*(.10*gli*step(.55,h(vec2(floor(u.y*14.),floor(w*12.))))+g*.12);
 vec2 q=z.xy+(u-.5)/z.z;
 vec2 d=(q-na.xy)/na.zw;float m=smoothstep(1.1,.2,dot(d,d));q.x+=m*sin(w*1.1)*.0011*(1.-d.y);q.y+=m*sin(w*1.9)*.0009*(1.-d.y)*step(d.y,.6);
 float a=.0011*cctv+.012*gli;vec3 o=vec3(texture2D(t,q+vec2(a,0.)).r,texture2D(t,q).g,texture2D(t,q-vec2(a,0.)).b);
 o=pow(o*eks,vec3(.86));float L=dot(o,vec3(.3,.59,.11));
 vec3 mal=vec3(.80,1.,.86)*pow(min(L,.72)*1.35,1.15)*(1.18-1.9*r2);o=mix(o,mal,ir);
 o*=ked;o+=huj*(hj(q,46.,2.6)*.20+hj(q+3.1,80.,3.3)*.10)*vec3(.7,.8,1.)*(.35+L);
 o+=sor*vec3(1.,.98,.9)*(.9-1.4*r2);
 float n=h(v*vec2(911.,517.)+fract(w)*61.)-.5;o+=n*bis*(1.15-L);
 o*=1.-cctv*.07*sin(v.y*720.*1.57);o+=cctv*.02*step(.0,sin(v.y*3.+w*.7)-.985);
 o*=1.-r2*mix(.7,1.15,cctv);o=mix(o,vec3(h(v*vec2(640.,360.)+w)),gli*.22);gl_FragColor=vec4(o,1.);}`));
 gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(P,'p'),2,gl.FLOAT,false,0,0);
 for(const n of['w','bis','gli','ir','ked','huj','sor','cctv','eks','z','na'])U[n]=gl.getUniformLocation(P,n);tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
}else c2=cv.getContext('2d');
const EKS={gerbang:1.75,parkiran:1.5,lorong1:1.12,dapur:1.3,lorong2:1.45,jemuran:1.5,pos:1.3};
function lukis(x,k,kunci,sk=.8){const b=siap(k);if(!b)return false;x.setTransform(sk,0,0,sk,0,0);x.drawImage(b,0,0,1600,900);let ok=true;
 for(const n of kunci){const p=POTONG[k]?.[n],i=siap(k+'_'+n);if(p&&i)x.drawImage(i,p.x,p.y,p.w,p.h);else ok=false}return ok}
/* ---------- suara ---------- */
let A,vol,hujanG,lagu,gema,bunyi=true,bufN,tLagu=0;
function audio(){if(A)return A.resume();const C=window.AudioContext||window.webkitAudioContext;if(!C)return;A=new C;vol=A.createGain();vol.gain.value=bunyi?.9:0;const kp=A.createDynamicsCompressor();kp.threshold.value=-14;kp.ratio.value=5;kp.release.value=.3;vol.connect(kp).connect(A.destination);
 bufN=A.createBuffer(1,A.sampleRate*3,A.sampleRate);const d=bufN.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=l*.97+w*.03;d[i]=w*.35+l*4*.3}
 const lp=(f,g,t='lowpass')=>{const s=A.createBufferSource();s.buffer=bufN;s.loop=true;const q=A.createBiquadFilter();q.type=t;q.frequency.value=f;const v=A.createGain();v.gain.value=g;s.connect(q).connect(v).connect(vol);s.start();return v};
 hujanG=lp(2600,.0);lp(180,.10);
 lagu=new Musik(A,vol);gema=lagu.g(.38,lagu.ir);
 const hum=A.createOscillator(),hg=A.createGain();hum.frequency.value=100;hg.gain.value=.012;hum.connect(hg).connect(vol);hum.start()}
function nada(f,t,d,g=.15,tp='sine',f2){if(!A)return;const o=A.createOscillator(),v=A.createGain(),n=A.currentTime+t;o.type=tp;o.frequency.setValueAtTime(f,n);if(f2)o.frequency.exponentialRampToValueAtTime(f2,n+d);v.gain.setValueAtTime(0,n);v.gain.linearRampToValueAtTime(g,n+.012);v.gain.exponentialRampToValueAtTime(.0006,n+d);o.connect(v).connect(vol);gema&&v.connect(gema);o.start(n);o.stop(n+d+.05)}
function desis(t,d,g,f,tp='bandpass',q=1){if(!A)return;const s=A.createBufferSource(),b=A.createBiquadFilter(),v=A.createGain(),n=A.currentTime+t;s.buffer=bufN;b.type=tp;b.frequency.value=f;b.Q.value=q;v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.0006,n+d);s.connect(b).connect(v).connect(vol);gema&&v.connect(gema);s.start(n,Math.random()*2,d+.05)}
const SFX={klik(){desis(0,.09,.35,1900)},bel(){nada(784,0,.9,.16);nada(1568,0,.5,.04);nada(622,.42,1.2,.16);nada(1244,.42,.6,.04)},benar(){nada(523,0,.12,.1,'triangle');nada(784,.1,.25,.1,'triangle')},salah(){nada(170,0,.35,.16,'sawtooth',110)},sorot(){desis(0,.05,.9,3200,'highpass');nada(1900,0,.5,.04,'sine',2600);desis(.05,.5,.3,500)},wa(){nada(1046,0,.09,.1);nada(1396,.09,.16,.1)},ketuk(){for(const t of[0,.22,.44]){desis(t,.12,1.2,210,'lowpass');nada(120,t,.1,.25,'sine',70)}},jeglek(){desis(0,.14,1.3,300,'lowpass');nada(95,0,.7,.25,'sawtooth',28)},tawa(j=1){let t=0;for(let i=0;i<9;i++){const f=(720-i*34)*R(.97,1.03);nada(f,t,.16,.07*j,'triangle',f*.82);nada(f*2.02,t,.12,.02*j,'sine',f*1.6);desis(t,.1,.05*j,f*3,'bandpass',4);t+=.135+i*.009}},langkah(){for(let i=0;i<4;i++)desis(i*.42,.1,.5,260,'lowpass')},kaget(){desis(0,1.1,1.1,1400);for(const f of[233,247,698,740,1480])nada(f,0,1.2,.10,'sawtooth',f*.7);nada(55,0,1.4,.4,'sine',30)},petir(){desis(0,2.6,1.5,120,'lowpass');desis(0,.3,.5,900)},gerbang(){desis(0,.7,.4,700,'bandpass',3);nada(210,.1,.5,.05,'sawtooth',320)},pagi(){[392,494,587,784].forEach((f,i)=>nada(f,i*.16,.9,.09,'triangle'))}};
/* ---------- keadaan ---------- */
let G=null, kam='gerbang', z={x:.5,y:.5,s:1}, glt=0, sor=0, kilat=0, kotor=true, lihatAwal=false, lapis=false, kabarT=0;
const maks=()=>S.b.kopi?125:100;
function baru(m){const o={};for(const n of ON)o[n]=Math.random()<.4;let l=ON.filter(n=>!o[n]);while(l.length<4){const n=acak(ON);o[n]=false;l=ON.filter(n=>!o[n])}
 $('app').classList.remove('menu');G={m,c:MALAM[m],t:0,nyali:maks(),aki:100,gaji:0,benar:0,salah:0,usir:0,dalam:o,tamu:null,tTamu:m==1?6:9,ada:{},tJ:m==1?24:13,ki:-1,tK:MALAM[m].kunti?R(12,18):1e9,wa:null,tW:MALAM[m].chat?R(14,22):1e9,mati:0,tM:MALAM[m].mati?R(...MALAM[m].mati):1e9,org:{},tO:8,koplo:!!S.b.koplo,hal:0,tol:[],usai:false,tP:R(12,30)};
 for(const[k]of KAM)G.ada[k]=null;kam='gerbang';z={x:.5,y:.5,s:1};$('jeglek').hidden=true;$('tamu').hidden=true;$('app').classList.remove('adaTamu');tombolHp();gambarCam();pilih('gerbang',true)}
const kuntiDi=()=>G&&G.ki>=0?JALUR[G.ki]:null;
function kunci(k,awal){if(awal||!G)return[];const l=[];if(k==='gerbang'&&G.tamu&&G.tamu.muncul)l.push(G.tamu.n+'_'+G.tamu.v);const a=G.ada[k];if(a)l.push(a.id);const o=G.org[k];if(o&&!a)l.push(o.id);const q=kuntiDi();if(q&&q[0]===k)l.push(q[1]);return l}
function kabar(t,j=''){const e=$('kabar');e.textContent=t;e.className='on '+j;kabarT=j==='s'?3.4:2.6}
function rugi(n,t){G.nyali=jepit(G.nyali-n,0,maks());G.salah++;SFX.salah();kabar(t,'s');glt=Math.max(glt,.5);if(G.nyali<=0)kalah(t)}
function untung(u,t,n=2){G.gaji+=u;G.benar++;G.nyali=jepit(G.nyali+n,0,maks());SFX.benar();kabar(`${t} +Rp${u} rb`,'b')}
/* ---------- kamera ---------- */
const kecil={};
KAM.forEach(([k,n],i)=>{const b=document.createElement('button');b.innerHTML=`<canvas width="200" height="112"></canvas><span></span>`;b.lastChild.textContent=`${i+1}. ${n}`;b.setAttribute('aria-label','Kamera '+n);b.onclick=()=>pilih(k);$('cams').append(b);kecil[k]=b});
function pilih(k,diam){if(!diam){if(k===kam&&z.s===1)return;SFX.klik()}kam=k;z={x:.5,y:.5,s:1};glt=.32;kotor=true;for(const q in kecil)kecil[q].classList.toggle('on',q===k);$('bPos').classList.toggle('on',k==='pos');panel()}
function gambarCam(){for(const[k]of KAM){const c=kecil[k].firstChild,x=c.getContext('2d');x.filter='none';lukis(x,k,kunci(k),.125);x.setTransform(1,0,0,1,0,0);if(G&&G.mati){x.globalCompositeOperation='saturation';x.fillStyle='#000';x.fillRect(0,0,200,112);x.globalCompositeOperation='source-over'}else{x.globalCompositeOperation='color-dodge';x.fillStyle=k==='lorong1'?'#111':'#3c3c3c';x.fillRect(0,0,200,112);x.globalCompositeOperation='source-over'}
  x.globalAlpha=.10;for(let i=0;i<60;i++){x.fillStyle=Math.random()<.5?'#fff':'#000';x.fillRect(R(0,200),R(0,112),R(2,16),1)}x.globalAlpha=1;
  let e=kecil[k].querySelector('em');const bel=k==='gerbang'&&G&&G.tamu;if(bel&&!e){e=document.createElement('em');e.textContent='Bel!';kecil[k].append(e)}else if(!bel&&e)e.remove()}}
function titik(ev){const r=cv.getBoundingClientRect(),u=(ev.clientX-r.left)/r.width,v=(ev.clientY-r.top)/r.height;return{u,v,x:(z.x+(u-.5)/z.s)*1600,y:(z.y+(v-.5)/z.s)*900}}
let lapor=null;
cv.addEventListener('pointerdown',ev=>{if(!G||G.usai||lapis||G.mati)return;const p=titik(ev);
 if(kam==='gerbang'&&G.tamu&&G.tamu.muncul){const h=POTONG.gerbang[G.tamu.n+'_'+G.tamu.v].hit;if(z.s>1){z={x:.5,y:.5,s:1};return}if(p.x>h[0]-30&&p.x<h[0]+h[2]+30&&p.y>h[1]-30&&p.y<h[1]+h[3]+70){const atas=p.y<h[1]+h[3]*.55;z={x:(h[0]+h[2]/2)/1600,y:(atas?h[1]+95:h[1]+h[3]-50)/900,s:3};z.x=jepit(z.x,1/6,5/6);z.y=jepit(z.y,1/6,5/6);SFX.klik();return}}
 if(kam==='pos'||lapor)return;const c=document.createElement('div');c.id='cincin';c.style.left=p.u*100+'%';c.style.top=p.v*100+'%';$('feed').append(c);SFX.klik();lapor={k:kam,p,t:.75,c}});
function hasilLapor(){const{k,p,c}=lapor;c.remove();lapor=null;const kena=(id,pad=26)=>{const h=POTONG[k][id]?.hit;return h&&p.x>h[0]-pad&&p.x<h[0]+h[2]+pad&&p.y>h[1]-pad&&p.y<h[1]+h[3]+pad};
 const q=kuntiDi();if(q&&q[0]===k&&kena(q[1])){rugi(5,'Jangan diketuk! Pakai Sorot lampu.');return}
 const a=G.ada[k];if(a&&kena(a.id)){G.ada[k]=null;glt=.7;kotor=true;untung(a.palsu?10:8,a.palsu?`Bukan ${ORANG[a.palsu].n} asli.`:JANGGAL[k][a.id]+'.');return}
 const o=G.org[k];if(o&&kena(o.id)){rugi(10,`Itu ${ORANG[o.n].n} beneran. Dia tersinggung.`);return}
 G.nyali=jepit(G.nyali-4,0,maks());SFX.salah();kabar('Nggak ada apa-apa di situ.');if(G.nyali<=0)kalah('Kamu ngetuk layar terus sampai pusing sendiri.')}
/* ---------- tamu ---------- */
function tamuBaru(){const c=G.c,hantu=Math.random()<(G.hal<1?0:G.hal===1&&G.m===1?1:.46);G.hal++;const luar=ON.filter(n=>!G.dalam[n]&&!Object.values(G.ada).some(a=>a&&a.palsu===n)),dal=ON.filter(n=>G.dalam[n]);let n,v='n',j=null,say,tj=true;
 if(!hantu){if(!luar.length){const x=acak(dal);G.dalam[x]=false;for(const k in G.org)if(G.org[k]&&G.org[k].n===x)G.org[k]=null;n=x}else n=acak(luar)}else{j=acak(c.jenis);if(j==='dobel'&&!dal.length)j='s';n=j==='dobel'?acak(dal):acak(luar.length?luar:ON);if('sfemtp'.includes(j)&&j.length===1)v=j}
 const o=ORANG[n];say=acak(o.s);if(j==='kamar'){say=`Bang, ${o.n}. Kamar ${acak(['201','105','107'])}. Bukain dong.`;tj=false}else if(j==='nama'){const l=ORANG[acak(ON.filter(x=>x!==n))];say=`Malam, Bang. ${l.n}, kamar ${l.k}. Tolong bukakan.`}else if(hantu&&Math.random()<.3){say=acak(['Dingin, Bang. Bukain ya.','Bukakan gerbangnya. Saya sudah lama nunggu.',say]);tj=Math.random()<.5}
 G.tamu={n,v,j,say,asli:!hantu,tj,sabar:hantu?26:30,maks:hantu?26:30,muncul:true,tanya:0};SFX.bel();if(kam!=='gerbang')kabar('Ada yang ngebel di gerbang.');else glt=.4;kotor=true;panel()}
function panel(){const a=G&&G.tamu&&kam==='gerbang'&&!G.usai;$('tamu').hidden=!a;$('app').classList.toggle('adaTamu',!!a);if(a){$('ucap').textContent=G.tamu.say;$('tTanya').disabled=G.tamu.tanya>1;$('tTanya').textContent=G.tamu.tanya>1?'Sudah ditanya':'Tanya'}}
$('tTanya').onclick=()=>{const t=G?.tamu;if(!t||t.tanya>1)return;const q=TANYA[(t.q0??(t.q0=Math.random()*3|0)+0)%3];t.q0++;t.tanya++;const o=ORANG[t.n];t.say=`"${q[0](o)}" ${t.asli||t.tj&&t.j!=='kamar'?q[1](o):q[2](o)}`;SFX.klik();panel()};
function pergi(){G.tamu=null;z={x:.5,y:.5,s:1};G.tTamu=R(...G.c.tamu);glt=.5;kotor=true;panel()}
$('tBuka').onclick=()=>{const t=G?.tamu;if(!t||G.usai)return;SFX.gerbang();if(t.asli){G.dalam[t.n]=true;untung(10,`${ORANG[t.n].n} masuk.`)}else{rugi(24,`Kamu bukain hantu: ${CIRI[t.j]}!`);SFX.tawa(.8);if(!G.usai)munculJanggal(true)}pergi()};
$('tUsir').onclick=()=>{const t=G?.tamu;if(!t||G.usai)return;if(t.asli){rugi(12,`Itu ${ORANG[t.n].n} beneran. Dia tidur di masjid.`);G.dalam[t.n]=false}else{G.usir++;untung(12,`Benar, ${CIRI[t.j]}.`)}pergi()};
/* ---------- kejadian ---------- */
function munculJanggal(paksa){const q=kuntiDi();let ks=KAM.map(k=>k[0]).filter(k=>!G.ada[k]&&k!==kam&&!(q&&q[0]===k)&&!(k==='gerbang'&&(G.tamu||G.m===1)));if(!ks.length)return;const k=acak(ks);
 if(G.m>=3&&!paksa&&Math.random()<.28&&DI[k]){const c=Object.entries(DI[k]).filter(([i,n])=>!G.dalam[n]&&(!G.tamu||G.tamu.n!==n)&&!Object.values(G.ada).some(a=>a&&a.palsu===n));if(c.length){const[i,n]=acak(c);G.org[k]=null;G.ada[k]={id:i,palsu:n,t:S.b.hd?52:40};return}}
 let l=Object.keys(JANGGAL[k]).filter(i=>!G.tol.includes(k+i));if(!l.length)l=Object.keys(JANGGAL[k]);const id=acak(l);G.tol.push(k+id);if(G.tol.length>14)G.tol.shift();G.ada[k]={id,t:(S.b.hd?50:38)-G.m*1.5};G.org[k]=null}
const TEMPAT=k=>({parkiran:'parkiran',lorong1:'lorong bawah',dapur:'dapur',lorong2:'lorong atas',jemuran:'jemuran'})[k];
function waBaru(){if(G.m>=3&&Math.random()<.22)G.wa={dari:'Nomor tak dikenal',teks:acak(['Mas, kunci kamar 201 di mana ya? Saya mau masuk.','Kamar saya gelap. Bukakan pintu 201.','Mas yang jaga malam kan? Saya di belakang Mas.']),j:['Siap, saya bukakan','Kamar 201 kosong'],ok:()=>1,t:30};
 else{const k=acak(Object.keys(DI)),[n,t]=acak(WA[k]);G.wa={dari:ORANG[n].n,teks:t,k,j:['Aman, kosong','Jangan ke sana dulu'],ok:()=>G.ada[k]||(kuntiDi()&&kuntiDi()[0]===k)?1:0,t:32}}SFX.wa();kabar(`WA baru dari ${G.wa.dari}`);tombolHp()}
function tombolHp(){const b=$('bHp');b.innerHTML='HP'+(G&&G.wa?'<em>1</em>':'')}
function jawab(i){const w=G.wa;if(!w)return;const b=w.ok();G.wa=null;tutup();tombolHp();if(i===b)untung(7,w.k?(b?'Untung kamu larang.':'Betul, aman.'):'Benar, 201 itu kosong.');else if(w.k)rugi(12,b?`Di ${TEMPAT(w.k)} ada sesuatu! ${w.dari} teriak satu kos.`:`Padahal ${TEMPAT(w.k)} aman. ${w.dari} jadi parno.`);else{rugi(22,'Kamu bukain kamar 201…');SFX.tawa()}}
function sorot(){if(!G||G.usai||G.mati||lapis)return;if(G.aki<30){SFX.salah();kabar('Aki senter belum cukup.');return}G.aki-=30;sor=1;SFX.sorot();const q=kuntiDi();if(q&&q[0]===kam){G.ki=Math.max(-1,G.ki-(G.ki>10?7:4));G.tK=R(8,12)*(G.ki<0?1.6:1);glt=1;kotor=true;untung(6,'Dia mundur.');SFX.tawa(.35)}else kabar('Nggak ada siapa-siapa. Aki kebuang.')}
function kuntiJalan(){if(G.ki>=JALUR.length-1){if(G.koplo){G.koplo=false;G.ki=-1;G.tK=22;kotor=true;kabar('Speaker koplo nyala. Mbaknya kabur sambil joget.','b');[196,196,262,196,294,262].forEach((f,i)=>nada(f,i*.15,.14,.13,'square'));return}G.ki=-1;G.tK=20;kaget();rugi(35,'Dia masuk ke pos!');return}
 const l=kuntiDi();G.ki++;const n=kuntiDi();if(G.ada[n[0]]&&G.ki>0){G.ada[n[0]]=null}G.org[n[0]]=null;G.tK=G.c.kunti*R(.85,1.25);if(n[0]===kam||l&&l[0]===kam){glt=.8;kotor=true}
 if(n[0]==='gerbang')SFX.langkah();if(n[0]==='pos'){SFX.ketuk();kabar(n[1]==='kunti2'?'Dia di balik kaca pos! Sorot dari Jendela pos!':'Ada yang ngetuk kaca pos…',n[1]==='kunti2'?'s':'');G.tK=n[1]==='kunti2'?8:7}else if(Math.random()<.35)SFX.tawa(.25)}
function kaget(){const k=$('kaget'),i=siap('muka');SFX.kaget();k.style.backgroundImage=i?`url(${i.src})`:'';k.hidden=false;try{k.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.25)',opacity:1,offset:.7},{opacity:0}],{duration:850})}catch(e){}setTimeout(()=>k.hidden=true,820)}
$('mcb').onclick=()=>{if(!G||!G.mati)return;SFX.klik();G.mati--;$('mcb').textContent=G.mati>0?`Tekan lagi (${G.mati})`:'Naikkan MCB';if(!G.mati){$('jeglek').hidden=true;nada(60,0,.6,.2,'square',120);G.tM=R(...G.c.mati);kabar('Listrik nyala lagi.','b');kotor=true}};
/* ---------- waktu ---------- */
let lalu=performance.now(),tKecil=0;
function detak(dt){if(!G||G.usai)return;const lam=lapis?.22:1;dt*=lam;G.t+=dt;const c=G.c;G.aki=jepit(G.aki+dt*(S.b.aki?4.3:2.7),0,100);
 if(G.t>=c.lama){menang();return}const sisa=c.lama-G.t;
 if(G.tamu){G.tamu.sabar-=dt;if(G.tamu.sabar<=0){const t=G.tamu;if(t.asli)rugi(8,`${ORANG[t.n].n} kelamaan nunggu, akhirnya manjat pagar.`),G.dalam[t.n]=true;else rugi(14,'Yang di gerbang tadi tembus pagar.');if(!G.usai)pergi()}}else if((G.tTamu-=dt)<=0&&sisa>16&&!(kuntiDi()&&kuntiDi()[0]==='gerbang')){G.ada.gerbang=null;tamuBaru()}
 if((G.tJ-=dt)<=0){munculJanggal();G.tJ=R(...c.janggal)}
 for(const k in G.ada){const a=G.ada[k];if(!a)continue;if(a.palsu&&G.dalam[a.palsu]){G.ada[k]=null;if(k===kam)kotor=true;continue}if((a.t-=dt)<=0){G.ada[k]=null;if(k===kam)kotor=true;rugi(12,`${NAMA[k]}: ${a.palsu?'penyamar '+ORANG[a.palsu].n:JANGGAL[k][a.id].toLowerCase()}, kelewat.`);if(G.usai)return}}
 if((G.tO-=dt)<=0){G.tO=R(9,16);const k=acak(Object.keys(DI));if(G.org[k]){if(k!==kam)G.org[k]=null}else if(k!==kam&&!G.ada[k]&&!(kuntiDi()&&kuntiDi()[0]===k)){const l=Object.entries(DI[k]).filter(([i,n])=>G.dalam[n]&&!Object.values(G.org).some(o=>o&&o.n===n));if(l.length){const[i,n]=acak(l);G.org[k]={id:i,n}}}}
 const q=kuntiDi();if((G.tK-=dt*(G.mati?1.9:1)*(q&&q[0]===kam&&kam!=='pos'?.6:1))<=0)kuntiJalan();if(!G||G.usai)return;
 if(G.wa){if((G.wa.t-=dt)<=0){const w=G.wa;G.wa=null;tombolHp();tutupHp();rugi(7,`${w.dari} kesal, WA-nya nggak dibalas.`)}}else if((G.tW-=dt)<=0&&sisa>30){waBaru();G.tW=R(...c.chat)}
 if(!G.mati&&(G.tM-=dt)<=0){if(lapis){G.tM=2}else{G.mati=5;z={x:.5,y:.5,s:1};SFX.jeglek();$('jeglek').hidden=false;$('mcb').textContent='Naikkan MCB';kotor=true}}
 if(c.hujan>.7&&(G.tP-=dt)<=0){G.tP=R(14,34);kilat=1;setTimeout(()=>SFX.petir(),R(250,1100))}
 if(lapor&&(lapor.t-=dt/lam)<=0)hasilLapor()}
function jamnya(){if(!G)return'22:00';const l=G.m===6?210:G.c.lama,m=22*60+G.t/l*360;return String((m/60|0)%24).padStart(2,'0')+':'+String(m%60|0).padStart(2,'0')}
let uKunci='';
function gambar(w,dt){const k=G?kam:'pos',l=kunci(k,lihatAwal),s=k+l;if(s!==uKunci||kotor){const ok=lukis(cx,k,l);if(!G)layarTv();if(ok){uKunci=s;kotor=false}if(gl){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,cc)}}
 glt=Math.max(0,glt-dt*1.7);sor=Math.max(0,sor-dt*2.4);kilat=Math.max(0,kilat-dt*1.6);const luar=['gerbang','jemuran','lorong2'].includes(k),hj=(G?G.c.hujan:.5)*(luar?1:0),cct=k==='pos'?0:1,q=kuntiDi(),dekat=q&&q[0]===k;
 let ked=1;if(cct){if(Math.sin(w*2.1)+Math.sin(w*5.3)>1.86)ked=.62;if(dekat&&Math.random()<.10)ked=R(.25,.8)}ked+=luar||!cct?kilat*(Math.random()*.5+.7):0;
 const t=G&&G.tamu&&k==='gerbang'&&G.tamu.muncul?POTONG.gerbang[G.tamu.n+'_'+G.tamu.v].hit:null;
 if(gl){gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(U.w,w%600);gl.uniform1f(U.bis,cct?(S.b.hd?.13:.22)+(dekat?.12:0):.09);gl.uniform1f(U.gli,glt);gl.uniform1f(U.ir,G&&G.mati&&cct?1:0);gl.uniform1f(U.ked,G&&G.mati&&!cct?.35:ked);gl.uniform1f(U.huj,hj);gl.uniform1f(U.sor,sor);gl.uniform1f(U.cctv,cct);gl.uniform1f(U.eks,EKS[k]);gl.uniform3f(U.z,z.x,z.y,z.s);t&&G.tamu.asli?gl.uniform4f(U.na,(t[0]+t[2]/2)/1600,(t[1]+t[3]*.35)/900,.075,.30):gl.uniform4f(U.na,-9,-9,.1,.1);gl.drawArrays(gl.TRIANGLES,0,3)}else c2.drawImage(cc,(z.x-.5/z.s)*1280,(z.y-.5/z.s)*720,1280/z.s,720/z.s,0,0,1280,720)}
let tvI=1;function layarTv(){const k=KAM[tvI][0],i=siap(k);if(!i)return;cx.save();cx.setTransform(1,0,0,1,0,0);cx.beginPath();[[139,325],[345,327],[348,470],[145,497]].forEach(([x,y],n)=>n?cx.lineTo(x,y):cx.moveTo(x,y));cx.clip();cx.setTransform(206/1600,2/1600,6/900,172/900,139,325);cx.globalAlpha=.92;cx.drawImage(i,0,0,1600,900);const p=POTONG[k].kunti2,g=siap(k+'_kunti2');if(p&&g&&tvI===4)cx.drawImage(g,p.x,p.y,p.w,p.h);cx.restore()}
function putar(n){const dt=Math.min(.1,(n-lalu)/1000);lalu=n;if(!jeda)detak(dt);const w=n/1000;if(!G&&Math.floor(w/3.2)%5+1!==tvI){tvI=Math.floor(w/3.2)%5+1;kotor=true}
 if(!jeda){gambar(w,dt);if((tKecil-=dt)<=0&&G){tKecil=.5;gambarCam()}}
 if(kabarT>0&&(kabarT-=dt)<=0)$('kabar').classList.remove('on');
 if(G){const osd=kam!=='pos';$('nm').textContent=osd?`CAM ${KAM.findIndex(k=>k[0]===kam)+1}  ${NAMA[kam]}`:'';$('jam').textContent=jamnya();$('rec').hidden=!osd;$('rec').lastElementChild.textContent=lihatAwal?'FOTO AWAL':'REC';$('nTx').textContent=Math.round(G.nyali);$('nyali').firstChild.style.width=G.nyali/maks()*100+'%';$('nyali').firstChild.style.background=G.nyali<35?'#b5331f':'';$('aTx').textContent=Math.round(G.aki)+'%';$('aki').firstChild.style.width=G.aki+'%';$('sGaji').textContent=`Rp${S.gaji+G.gaji} rb`;$('bSorot').disabled=G.aki<30;if(G.tamu)$('sabar').firstChild.style.width=G.tamu.sabar/G.tamu.maks*100+'%';
  if(A){const k=['gerbang','jemuran','lorong2'].includes(kam)?1:.45,b=A.currentTime;hujanG.gain.setTargetAtTime(G.c.hujan*.34*k,b,.4)}}
 if(A&&lagu&&!jeda&&A.state==='running'&&n-tLagu>150){tLagu=n;let t=.12,d=false,k=1;if(G&&!G.usai){const q=kuntiDi();d=G.ki>=0;t=.08+(d?.12+G.ki/12*.62:0)+(q&&q[0]===kam?.2:0)+(G.mati?.28:0)+(G.nyali<35?.15:0)}else if(!G)d=true;else k=.6;lagu.maju(A.currentTime,Math.min(1,t),d,k)}
 requestAnimationFrame(putar)}
/* ---------- lembar ---------- */
let jeda=false;const el=(h)=>{$('kIsi').className='kertas';$('kIsi').innerHTML=h;$('kartu').hidden=false;$('kartu').scrollTop=0;lapis=true};
function tutup(){$('kartu').hidden=true;lapis=false;jeda=false;hpBuka=false}let hpBuka=false;const tutupHp=()=>hpBuka&&tutup();
const src=n=>(self.ASET||{})[n]||`a/${n}.webp`;
$('bBuku').onclick=()=>{if(!G||G.usai)return;SFX.klik();el(`<h2>Buku kos</h2><div id="daftar">${ON.map(n=>{const o=ORANG[n];return`<article><img src="${src('ktp_'+n)}" alt="Foto ${o.n}"><div><h3>${o.n}, ${o.k}</h3><p>${o.ket}</p><p class="st ${G.dalam[n]?'dalam':'luar'}">${G.dalam[n]?'Sudah di dalam':'Masih di luar'}</p></div></article>`}).join('')}</div><p style="margin:12px 0">Kamar 201: <b>kosong, jangan dibuka</b>. Waktu melambat selama buku terbuka.</p><button class="tbl" id="ok">Tutup buku</button>`);$('ok').onclick=()=>{SFX.klik();tutup()}};
$('bHp').onclick=()=>{if(!G||G.usai)return;SFX.klik();el('');hpBuka=true;const k=$('kIsi');k.className='hp';const w=G.wa;k.innerHTML=`<header><span>${w?w.dari:'WhatsApp'}</span><button id="ok">Tutup</button></header><main>${w?`<div class="msg"><b>${w.dari}</b>${w.teks}</div><p style="font-size:14.5px">${w.k?`Cek kamera ${NAMA[w.k]} dulu sebelum jawab.`:''}</p><div class="jwb"><button id="j0">${w.j[0]}</button><button id="j1">${w.j[1]}</button></div>`:'<p>Belum ada pesan baru.</p>'}</main>`;$('ok').onclick=()=>{SFX.klik();tutup()};if(w){$('j0').onclick=()=>jawab(0);$('j1').onclick=()=>jawab(1)}};
$('bPos').onclick=()=>pilih('pos');$('bSorot').onclick=sorot;
const bb=$('bBanding'),aw=v=>e=>{if(lihatAwal===v)return;lihatAwal=v;kotor=true;glt=.2;bb.classList.toggle('on',v)};bb.addEventListener('pointerdown',aw(true));for(const e of['pointerup','pointerleave','pointercancel'])bb.addEventListener(e,aw(false));bb.addEventListener('contextmenu',e=>e.preventDefault());
$('bSuara').onclick=()=>{bunyi=!bunyi;if(vol)vol.gain.value=bunyi?.9:0;$('bSuara').textContent='Suara: '+(bunyi?'nyala':'mati')};
$('bJeda').onclick=()=>{if(!G||G.usai)return;el(`<h2>Jeda dulu</h2><p style="margin-bottom:14px">Mbaknya juga ikut nunggu.</p><div class="brs"><button class="tbl" id="ok">Lanjut jaga</button><button class="tbl k" id="kl">Ke menu</button></div>`);jeda=true;$('ok').onclick=tutup;$('kl').onclick=()=>{tutup();menu()}};
addEventListener('keydown',e=>{if(!G||G.usai)return;if(e.key==='Escape'&&lapis&&!jeda)return tutup();if(lapis)return;const i=+e.key;if(i>=1&&i<=6)pilih(KAM[i-1][0]);else if(e.key==='0'||e.key==='7')pilih('pos');else if(e.code==='Space'){e.preventDefault();sorot()}else if(e.key==='b')$('bBuku').click();else if(e.key==='h')$('bHp').click();else if(e.key==='f'&&!e.repeat)aw(true)()});addEventListener('keyup',e=>{if(e.key==='f')aw(false)()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G&&!G.usai&&!lapis)$('bJeda').click();if(A)document.hidden?A.suspend():A.resume()});
function intro(m){const c=MALAM[m];G=null;kotor=true;$('judul').hidden=true;$('sMalam').textContent=m===6?'Lembur':'Malam '+m;for(const k in POTONG)for(const n in POTONG[k])if(k!=='pos'||m>1)muat(k+'_'+n);for(const n of ON)muat('ktp_'+n);muat('muka');
 el(`<h2>${m===6?'Lembur tanpa batas':m===5?'Malam 5, Jumat Kliwon':'Malam '+m}</h2><div class="pesan">${c.isi.map(t=>`<div class="msg"><b>Bu Kos</b>${t}</div>`).join('')}</div><button class="tbl" id="ok">Mulai jaga</button>`);$('ok').onclick=()=>{audio();SFX.klik();tutup();baru(m)}}
function selesai(){G.usai=true;$('tamu').hidden=true;$('jeglek').hidden=true;if(lapor){lapor.c.remove();lapor=null}tutup()}
const rek=()=>`<div class="rek"><div><b>${G.benar}</b>Keputusan benar</div><div><b>${G.salah}</b>Kesalahan</div><div><b>Rp${G.gaji} rb</b>Gaji malam ini</div></div>`;
function kalah(t){if(G.usai)return;selesai();const l=G.m===6;if(l){const j=Math.round(G.t);S.gaji+=G.gaji;const rc=j>S.lembur;if(rc)S.lembur=j;simpan();el(`<h2>Lembur selesai</h2><p>${t} Kamu bertahan ${j} detik${rc?', rekor baru':`. Rekormu ${S.lembur} detik`}.</p>${rek()}<div class="brs"><button class="tbl" id="ok">Lembur lagi</button><button class="tbl k" id="kl">Ke menu</button></div>`)}
 else el(`<h2>Nyali habis, kamu kabur</h2><p>${t} Kamu ketemu lagi di warung depan, masih pegang senter.</p>${rek()}<div class="brs"><button class="tbl" id="ok">Ulang malam ${G.m}</button><button class="tbl k" id="kl">Ke menu</button></div>`);const m=G.m;$('ok').onclick=()=>intro(m);$('kl').onclick=()=>{tutup();menu()};if(l)Papan.skor($('kIsi').querySelector('.brs'),Math.round(G.t))}
function menang(){selesai();SFX.pagi();const m=G.m;S.gaji+=G.gaji;if(m<5)S.m=Math.max(S.m,m+1);else{S.tamat=1;S.m=5}simpan();
 if(m===5){el(`<h2>Pukul 04.00, gajian</h2><div class="pesan"><div class="msg"><b>Kamu</b>Bu, lima malam beres. Gaji ditransfer ke rekening biasa ya.</div><div class="msg"><b>Bu Kos</b>Maaf, ini siapa ya?</div><div class="msg"><b>Kamu</b>Penjaga malam, Bu. Kan Ibu yang WA tiap malam.</div><div class="msg"><b>Bu Kos</b>Mas, saya baru ganti nomor hari ini. HP saya yang lama hilang sebulan lalu. Terakhir ketinggalan di kamar 201.</div></div>${rek()}<p style="margin-bottom:14px">Mode Lembur terbuka. Kalau berani balik lagi.</p><div class="brs"><button class="tbl" id="ok">Lembur</button><button class="tbl k" id="kl">Ke menu</button></div>`);$('ok').onclick=()=>intro(6);$('kl').onclick=()=>{tutup();menu()};setTimeout(()=>SFX.tawa(.5),1800);return}
 toko(m)}
function toko(m){el(`<h2>Malam ${m} selamat</h2>${rek()}<p>Belanja dulu di warung depan. Uangmu <b>Rp${S.gaji} rb</b>.</p><div id="toko">${Object.entries(TOKO).map(([k,[n,d,h]])=>`<button data-k="${k}" ${S.b[k]||S.gaji<h?'disabled':''}><b>${n}</b><span>${d}</span><i>${S.b[k]?'Punya':`Rp${h} rb`}</i></button>`).join('')}</div><div class="brs"><button class="tbl" id="ok">Lanjut malam ${m+1}</button><button class="tbl k" id="kl">Ke menu</button></div>`);
 $('toko').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const k=b.dataset.k;S.gaji-=TOKO[k][2];S.b[k]=1;simpan();SFX.benar();toko(m)};$('ok').onclick=()=>intro(m+1);$('kl').onclick=()=>{tutup();menu()}}
function cara(){el(`<h2>Cara jaga malam</h2><div class="pesan"><div class="msg"><b>Gerbang</b>Ketuk badan bagian atas buat lihat wajah, bagian bawah buat lihat kaki dan bayangan. Cocokkan dengan Buku kos, lalu Bukakan atau Usir.</div><div class="msg"><b>Kejanggalan</b>Ada benda atau sosok yang berubah? Ketuk tepat di situ. Tahan Foto awal buat lihat keadaan normal.</div><div class="msg"><b>Mbak baju putih</b>Buka kameranya, tekan Sorot lampu. Kalau sudah di jendela pos, sorot dari Jendela pos.</div><div class="msg"><b>Di laptop</b>Angka 1 sampai 6 pindah kamera, 7 jendela pos, Spasi sorot, F foto awal, B buku, H HP.</div></div><button class="tbl" id="ok">Paham</button>`);$('ok').onclick=tutup}
function menu(){$('app').classList.add('menu');G=null;kam='pos';z={x:.5,y:.5,s:1};kotor=true;uKunci='';$('judul').hidden=false;$('tamu').hidden=true;$('jeglek').hidden=true;$('app').classList.remove('adaTamu');for(const i of['nm','jam'])$(i).textContent='';$('rec').hidden=true;
 $('jTbl').innerHTML=`<button class="tbl" id="mLanjut">${S.m>1&&!S.tamat?'Lanjut malam '+S.m:S.tamat?'Lembur':'Mulai malam 1'}</button>${S.m>1?'<button class="tbl k" id="mPilih">Pilih malam</button>':''}<button class="tbl k" id="mPrk">Peringkat</button><button class="tbl k" id="mCara">Cara main</button>`;$('mPrk').onclick=()=>{audio();Papan.buka()};$('mLanjut').onclick=()=>{audio();intro(S.tamat?6:S.m)};$('mCara').onclick=()=>{audio();cara()};
 if($('mPilih'))$('mPilih').onclick=()=>{el(`<h2>Pilih malam</h2><div class="brs">${[1,2,3,4,5].filter(i=>i<=S.m).map(i=>`<button class="tbl" data-m="${i}">Malam ${i}</button>`).join('')}</div><p style="margin:14px 0">Uang Rp${S.gaji} rb.${S.lembur?` Rekor lembur ${S.lembur} detik.`:''}</p><button class="tbl k" id="ok">Kembali</button>`);$('kIsi').onclick=e=>{const m=e.target.dataset?.m;if(m){$('kIsi').onclick=null;audio();intro(+m)}};$('ok').onclick=()=>{$('kIsi').onclick=null;tutup()}}}
KAM.forEach(k=>muat(k[0]));muat('pos');muat('lorong2_kunti2');$('sMalam').textContent='Malam '+S.m;menu();requestAnimationFrame(putar);
addEventListener('pointerdown',()=>audio(),{once:true});
/* dipanggil pembungkus Android */
self.appBack=()=>{if(Papan.tutup())return 1;if(!$('kartu').hidden){const b=$('kl')||$('ok');if(jeda||hpBuka||G===null||G.usai){(jeda||hpBuka?$('ok'):b)?.click()}else tutup();return 1}if(G&&!G.usai){$('bJeda').click();return 1}return 0};
self.appPause=()=>{if(G&&!G.usai&&!lapis)$('bJeda').click();if(A)A.suspend()};
