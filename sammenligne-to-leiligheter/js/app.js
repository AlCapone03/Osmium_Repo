// EKSEMPELDATA – bytt ut når «Avklare data per leilighet» er endelig
const ETASJER=[6,5,4,3,2,1], AREAL=[92,78,64,55], UTSIKT=['Sjø','Sjø','Park','By'];
const SPARE_FAKTOR=0.8125; // fra Melanies eksempel: 6 750 000 -> 5 484 375
const LEIL=[];
for(const e of ETASJER)for(let k=0;k<4;k++){const a=AREAL[k];
  LEIL.push({nr:String(e*100+k+1),etasje:e,areal:a,utsikt:UTSIKT[k],sol:k<2?'Kveld':'Morgen',
  rom:a>85?4:a>70?3:2,solgt:(e+k)%4===0,pris:Math.round((a*72000+e*50000+(k<2?250000:0))/10000)*10000});}
const f={sol:'Alle',utsikt:'Alle',maks:80};let valgt=null;let sammenlign=[];
const $=id=>document.getElementById(id);
const kr=n=>n.toLocaleString('nb-NO').replace(/[  ]/g,' ')+' kr';
const mill=v=>(v/10).toFixed(1).replace('.',',')+' mill.';
const solTxt=l=>l.sol==='Kveld'?'Kveldssol':'Morgensol';
const ok=l=>!l.solgt&&(f.sol==='Alle'||l.sol===f.sol)&&(f.utsikt==='Alle'||l.utsikt===f.utsikt)&&(f.maks>=80||l.pris<=f.maks*100000);
const iSam=l=>sammenlign.some(x=>x.nr===l.nr);
function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600);}
function grid(){const g=$('grid');g.innerHTML='';
  for(const e of ETASJER){const r=document.createElement('div');r.className='rad';
    r.innerHTML='<span class="etg">'+e+'.</span>';
    for(const l of LEIL.filter(x=>x.etasje===e)){const b=document.createElement('button');
      b.className='apt'+(l.solgt?' solgt':!ok(l)?' dempet':'')+(valgt&&valgt.nr===l.nr?' valgt':'');
      b.innerHTML='<b>'+l.nr+'</b><small>'+l.rom+'-roms · '+l.areal+' m²</small><small>'+(l.solgt?'Solgt':solTxt(l)+' · '+l.utsikt)+'</small>'+(iSam(l)?'<span class="cmp">⇄</span>':'');
      b.disabled=l.solgt;b.setAttribute('aria-label','Leilighet '+l.nr+(l.solgt?', solgt':'')+(iSam(l)?', i sammenligning':''));
      b.onclick=()=>{valgt=l;ny()};r.appendChild(b);}
    g.appendChild(r);}
  $('teller').textContent=LEIL.filter(ok).length+' ledige leiligheter passer';}
function detalj(){const d=$('detalj');
  if(!valgt){d.innerHTML='<h2>Velg en leilighet</h2><p class="sub">Trykk på en ledig leilighet i bygget.</p>';return;}
  const l=valgt,inn=iSam(l),full=sammenlign.length>=2&&!inn;
  d.innerHTML='<p class="kicker">Leilighet</p><h2>'+l.nr+'</h2><dl class="spec">'+
   '<div><dt>Etasje</dt><dd>'+l.etasje+'.</dd></div><div><dt>Rom</dt><dd>'+l.rom+'-roms</dd></div>'+
   '<div><dt>Areal</dt><dd>'+l.areal+' m²</dd></div><div><dt>Solforhold</dt><dd>'+solTxt(l)+'</dd></div>'+
   '<div><dt>Utsikt</dt><dd>'+l.utsikt+'</dd></div></dl><div class="pris">'+kr(l.pris)+'</div>'+
   '<div class="pm">'+kr(Math.round(l.pris/l.areal/100)*100)+' per m²</div>'+
   '<button class="btn ghost" id="b-cmp"'+(full?' disabled':'')+'>'+(inn?'Fjern fra sammenligning':full?'Sammenligning er full (2)':'Legg til i sammenligning')+'</button>'+
   '<button class="btn ghost" id="b-spar">Se hvor mye du kan spare med EIER</button>'+
   '<button class="btn" id="b-int">Meld interesse</button>';
  $('b-cmp').onclick=()=>{if(inn)sammenlign=sammenlign.filter(x=>x.nr!==l.nr);else if(sammenlign.length<2)sammenlign.push(l);ny();};
  $('b-spar').onclick=()=>{const n=Math.round(l.pris*SPARE_FAKTOR);
    $('spar').innerHTML='<div class="row"><span>Ordinær pris</span><s>'+kr(l.pris)+'</s></div>'+
     '<div class="row"><span>Pris med EIER</span><b>'+kr(n)+'</b></div>'+
     '<div class="row big"><span>Du sparer</span><span>'+kr(l.pris-n)+'</span></div>';
    $('ov').classList.add('on');};
  $('b-int').onclick=()=>toast('Takk! Interesse for leilighet '+l.nr+' er meldt (prototype).');}
function tray(){const t=$('tray');t.innerHTML='<span class="lbl">Sammenligning ('+sammenlign.length+'/2)</span>';
  sammenlign.forEach(l=>{const c=document.createElement('span');c.className='tchip';
    c.innerHTML='Leil. '+l.nr+'<button aria-label="Fjern leilighet '+l.nr+'">×</button>';
    c.querySelector('button').onclick=()=>{sammenlign=sammenlign.filter(x=>x.nr!==l.nr);ny();};t.appendChild(c);});
  if(sammenlign.length<2){const h=document.createElement('span');h.className='hint';h.textContent=sammenlign.length?'Velg én til.':'Velg en leilighet og trykk «Legg til i sammenligning».';t.appendChild(h);}
  const b=document.createElement('button');b.className='btn';b.textContent='Sammenlign';b.disabled=sammenlign.length<2;b.onclick=visSammenligning;t.appendChild(b);}
function visSammenligning(){const [a,b]=sammenlign;
  const rad=(navn,va,vb,tekst,bedre)=>{const ca=bedre&&va!==vb&&bedre(va,vb)?' class="best"':'',cb=bedre&&va!==vb&&bedre(vb,va)?' class="best"':'';
    return '<tr><th scope="row">'+navn+'</th><td'+ca+'>'+tekst(a,va)+'</td><td'+cb+'>'+tekst(b,vb)+'</td></tr>';};
  const pm=l=>Math.round(l.pris/l.areal/100)*100;
  $('cmpbody').innerHTML='<table class="cmpt"><thead><tr><th></th><th scope="col">Leil. '+a.nr+'</th><th scope="col">Leil. '+b.nr+'</th></tr></thead><tbody>'+
   rad('Pris',a.pris,b.pris,(l,v)=>kr(v),(x,y)=>x<y)+
   rad('Pris per m²',pm(a),pm(b),(l,v)=>kr(v),(x,y)=>x<y)+
   rad('Pris med EIER',Math.round(a.pris*SPARE_FAKTOR),Math.round(b.pris*SPARE_FAKTOR),(l,v)=>kr(v),(x,y)=>x<y)+
   rad('Areal',a.areal,b.areal,(l,v)=>v+' m²',(x,y)=>x>y)+
   rad('Rom',a.rom,b.rom,(l,v)=>v+'-roms',(x,y)=>x>y)+
   rad('Etasje',a.etasje,b.etasje,(l,v)=>v+'.')+
   rad('Solforhold',a.sol,b.sol,l=>solTxt(l))+
   rad('Utsikt',a.utsikt,b.utsikt,l=>l.utsikt)+'</tbody></table>';
  $('ov2').classList.add('on');}
function ny(){if(valgt&&!ok(valgt))valgt=null;grid();detalj();tray();}
function budTekst(){$('budut').textContent=f.maks>=80?'Alle priser':'Opptil '+mill(f.maks);}
document.querySelectorAll('[data-filter]').forEach(g=>g.querySelectorAll('.chip').forEach(c=>c.onclick=()=>{
  f[g.dataset.filter]=c.dataset.v;g.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',String(x===c)));ny();}));
$('bud').oninput=e=>{f.maks=+e.target.value;budTekst();ny();};
$('reset').onclick=()=>{f.sol='Alle';f.utsikt='Alle';f.maks=80;$('bud').value=80;budTekst();
  document.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',String(c.dataset.v==='Alle')));ny();};
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on')));
document.querySelectorAll('.ov').forEach(o=>o.onclick=e=>{if(e.target===o)o.classList.remove('on')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'))});
$('mini').innerHTML=LEIL.slice(0,12).map(l=>'<i class="'+(l.solgt?'s':'')+'"></i>').join('');
function rute(){const h=location.hash==='#bygg'?'bygg':'landing';
  document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===h));window.scrollTo(0,0);}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{location.hash='#'+b.dataset.go});
addEventListener('hashchange',rute);rute();budTekst();ny();
(function(){const p=window.PRESET;if(!p)return;
 if(p!=='landing'){location.hash='#bygg';rute();
  valgt=LEIL.find(l=>l.nr==='503');
  if(p==='sammenlign'){sammenlign=[LEIL.find(l=>l.nr==='601'),LEIL.find(l=>l.nr==='503')];}
  ny();
  if(p==='sammenlign')visSammenligning();}
})();
