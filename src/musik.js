'use strict';
/* Musik horor yang dibuat langsung oleh browser: pelog, gong, senandung, gesekan, detak jantung. */
class Musik{
 constructor(C,out){this.C=C;const g=(v,to)=>{const n=C.createGain();n.gain.value=v;if(to)n.connect(to);return n};this.g=g;
  this.out=g(.0001,out);this.ir=C.createConvolver();const L=C.sampleRate*4.2|0,b=C.createBuffer(2,L,C.sampleRate);
  for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<L;i++){const x=i/L,k=.55-.42*x;l+=((Math.random()*2-1)-l)*k;d[i]=l*Math.pow(1-x,2.6)*(i<900?i/900:1)}}
  this.ir.buffer=b;this.ir.connect(g(1.5,this.out));this.kirim=g(1,this.ir);this.kering=g(1,this.out);
  const n=C.createBuffer(1,C.sampleRate*4,C.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.n=n;
  const lfo=(f,a,p)=>{const o=C.createOscillator();o.frequency.value=f;o.connect(g(a,p));o.start()};
  /* bantalan sumbang yang bernapas */
  this.pad=g(.0,this.kirim);this.pad.connect(g(.55,this.out));const lp=C.createBiquadFilter();lp.type='lowpass';lp.frequency.value=620;lp.Q.value=2;lp.connect(this.pad);lfo(.043,330,lp.frequency);
  [[73.4,.20,'sawtooth'],[73.9,.18,'sawtooth'],[110,.13,'sawtooth'],[116.8,.11,'sawtooth'],[155.6,.10,'triangle'],[220.7,.06,'sawtooth'],[233.4,.055,'sawtooth']].forEach(([f,a,t],i)=>{const o=C.createOscillator(),v=g(a,lp);o.type=t;o.frequency.value=f;lfo(.031+i*.017,f*.006,o.frequency);lfo(.05+i*.023,a*.7,v.gain);o.connect(v);o.start()});
  /* angin melolong */
  const s=C.createBufferSource();s.buffer=n;s.loop=true;const bp=C.createBiquadFilter();bp.type='bandpass';bp.frequency.value=560;bp.Q.value=9;lfo(.07,190,bp.frequency);lfo(.19,70,bp.frequency);this.angin=g(.22,this.kirim);s.connect(bp).connect(this.angin);s.start();
  /* gesekan biola yang naik saat dia dekat */
  this.gesek=g(0,this.kirim);this.gesek.connect(g(.5,this.out));const tr=g(.6,this.gesek),hp=C.createBiquadFilter();hp.type='bandpass';hp.frequency.value=1500;hp.Q.value=.7;hp.connect(tr);lfo(9.3,.38,tr.gain);this.gs=[];
  for(const f of[622,659,698,740,1245,1319,1397]){const o=C.createOscillator();o.type='sawtooth';o.frequency.value=f;lfo(R(.2,.6),f*.007,o.frequency);o.connect(g(.05,hp));o.start();this.gs.push(o)}
  this.tN=C.currentTime+1;this.tG=C.currentTime+.3;this.tS=C.currentTime+9;this.tJ=C.currentTime+2;this.tE=C.currentTime+6;this.i=0;this.teg=0}
 env(v,t,a,p,d){v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(p,t+a);v.gain.exponentialRampToValueAtTime(.0005,t+a+d)}
 bilah(f,t,p,d=4){const C=this.C;for(const[r,a,q]of[[1,1,1],[1.008,.75,1],[2.76,.32,.45],[5.42,.14,.2]]){const o=C.createOscillator(),v=this.g(0,this.kirim);v.connect(this.kering);o.frequency.setValueAtTime(f*r,t);o.frequency.linearRampToValueAtTime(f*r*.985,t+d);this.env(v,t,.006,p*a,d*q);o.connect(v);o.start(t);o.stop(t+d*q+.1)}}
 gong(t,p){const C=this.C;for(const[f,a,d]of[[58,1,9],[58.9,.9,9],[92,.5,6],[139,.42,5],[171,.3,4],[247,.2,3]]){const o=C.createOscillator(),v=this.g(0,this.kirim);v.connect(this.kering);o.frequency.setValueAtTime(f*1.03,t);o.frequency.exponentialRampToValueAtTime(f*.97,t+d);this.env(v,t,.05,p*a,d);o.connect(v);o.start(t);o.stop(t+d+.2)}}
 suara(nada,t,p){/* senandung perempuan */const C=this.C,o=C.createOscillator(),o2=C.createOscillator(),vb=C.createOscillator(),vg=this.g(0),m=this.g(0),e=this.g(0,this.kirim);e.connect(this.g(.3,this.out));o.type='sawtooth';o2.type='triangle';vb.frequency.value=5.3;vb.connect(vg);vg.connect(o.frequency);vg.connect(o2.frequency);
  for(const[f,q,a]of[[330,5,1],[840,8,.5],[2650,9,.10]]){const b=C.createBiquadFilter();b.type='bandpass';b.frequency.value=f;b.Q.value=q;m.connect(b);b.connect(this.g(a,e))}o.connect(this.g(.6,m));o2.connect(this.g(.8,m));let k=t;const f0=nada[0][0];for(const x of[o,o2])x.frequency.setValueAtTime(f0*.94,t);m.gain.setValueAtTime(0,t);e.gain.value=p;
  for(const[f,l]of nada){for(const x of[o,o2])x.frequency.setTargetAtTime(f,k,.09);vg.gain.setTargetAtTime(f*.004,k,.05);vg.gain.setTargetAtTime(f*.017,k+l*.45,.2);m.gain.setTargetAtTime(1,k,.12);m.gain.setTargetAtTime(.45,k+l*.8,.1);k+=l}
  for(const x of[o,o2])x.frequency.setTargetAtTime(f0*.7,k-.2,.5);m.gain.setTargetAtTime(0,k,.35);for(const x of[o,o2,vb]){x.start(t);x.stop(k+2.5)}return k-t}
 bisik(t,p){const C=this.C,s=C.createBufferSource(),v=this.g(0,this.kirim);v.connect(this.g(.5,this.out));s.buffer=this.n;s.loop=true;for(const f of[1700,3300,5200]){const b=C.createBiquadFilter();b.type='bandpass';b.Q.value=5;b.frequency.setValueAtTime(f,t);for(let i=1;i<9;i++)b.frequency.linearRampToValueAtTime(f*R(.8,1.25),t+i*.2);s.connect(b).connect(v)}let k=t;v.gain.setValueAtTime(0,t);for(let i=0;i<8;i++){v.gain.linearRampToValueAtTime(p*R(.4,1),k+.05);v.gain.linearRampToValueAtTime(p*.05,k+R(.12,.2));k+=R(.17,.3)}v.gain.linearRampToValueAtTime(0,k+.2);s.start(t);s.stop(k+.4)}
 derit(t,p){const C=this.C,o=C.createOscillator(),b=C.createBiquadFilter(),v=this.g(0,this.kirim);o.type='sawtooth';b.type='bandpass';b.frequency.value=900;b.Q.value=7;let k=t;o.frequency.setValueAtTime(70,t);v.gain.setValueAtTime(0,t);for(let i=0;i<22;i++){o.frequency.linearRampToValueAtTime(R(60,150),k);b.frequency.linearRampToValueAtTime(R(600,1500),k);v.gain.linearRampToValueAtTime(p*R(.2,1)*Math.sin(Math.PI*(i+.5)/22),k);k+=R(.04,.12)}v.gain.linearRampToValueAtTime(0,k+.1);o.connect(b).connect(v);o.start(t);o.stop(k+.2)}
 balik(t,p){/* gelombang terbalik lalu putus */const C=this.C,D=2.8;for(const f of[146.8,155.6,311,466]){const o=C.createOscillator(),v=this.g(0,this.kirim);v.connect(this.kering);o.type='triangle';o.frequency.setValueAtTime(f*.9,t);o.frequency.linearRampToValueAtTime(f*1.03,t+D);v.gain.setValueAtTime(.0005,t);v.gain.exponentialRampToValueAtTime(p,t+D);v.gain.linearRampToValueAtTime(0,t+D+.03);o.connect(v);o.start(t);o.stop(t+D+.1)}}
 jantung(t,p){for(const[d,a]of[[0,1],[.27,.7]]){const C=this.C;for(const[f,q]of[[62,1],[118,.45]]){const o=C.createOscillator(),v=this.g(0,this.kering);o.frequency.setValueAtTime(f*1.5,t+d);o.frequency.exponentialRampToValueAtTime(f*.7,t+d+.16);this.env(v,t+d,.012,p*a*q,.2);o.connect(v);o.start(t+d);o.stop(t+d+.3)}}}
 /* teg 0..1, dia: mbaknya sedang berkeliaran */
 maju(now,teg,dia,kuat=1){this.teg+=(teg-this.teg)*.06;const T=this.teg,s=(p,v,k=1.2)=>p.setTargetAtTime(v,now,k);s(this.out.gain,.62*kuat,.8);s(this.pad.gain,.15+T*.15);s(this.angin.gain,.20+T*.12);s(this.gesek.gain,Math.max(0,T-.32)*.62);
  const Pl=[146.8,155.6,174.6,220,233.1,293.7,311.1],lagu=[5,-1,6,5,-1,4,-1,-1,3,4,3,-1,1,-1,-1,-1,5,-1,6,-1,4,3,-1,1,0,-1,-1,-1];
  while(this.tN<now+.5){const x=lagu[this.i++%lagu.length];if(x>=0){this.bilah(Pl[x]*(Math.random()<.12?1.03:1)*2,this.tN,.10+T*.03,4.6);if(Math.random()<.2)this.bilah(Pl[Math.min(6,x+1)]*4,this.tN+.07,.018,2)}this.tN+=.86*R(.94,1.12)*(1-T*.25)}
  if(this.tG<now+.5){this.gong(this.tG,.14);this.tG+=R(17,25)}
  if(this.tS<now+.5){if(dia){const f=Math.random()<.5?1:1.122,l=[[293.7,1.1],[311.1,.55],[293.7,.9],[233.1,1.3],[220,.6],[233.1,.6],[155.6*1.5,.5],[174.6,1.8]].map(([a,b])=>[a*f*1.5,b*R(.95,1.1)]);const d=this.suara(l,this.tS,.24+T*.34);this.tS+=d+R(5,11)*(1.2-T*.6)}else this.tS=now+R(3,6)}
  if(this.tE<now+.5){const r=Math.random(),k=.8+T*.6;if(r<.34)this.bisik(this.tE,.06*k);else if(r<.67)this.derit(this.tE,.30*k);else this.balik(this.tE,.05*k);this.tE+=R(8,17)*(1.1-T*.5)}
  if(T>.42){if(this.tJ<now)this.tJ=now+.05;while(this.tJ<now+.5){this.jantung(this.tJ,.22+T*.2);this.tJ+=1.12-T*.52}}}
}
