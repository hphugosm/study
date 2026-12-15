/** Local illustration of axis-aligned nondegenerate conics. No network or HTML injection. */
const shapeNames={circle:'Kružnice',ellipse:'Elipsa',parabola:'Parabola',hyperbola:'Hyperbola'};
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const fail=()=>{throw new TypeError('Zadej střed/vrchol od −3 do 3, kladné rozměry 0,25–6 a u elipsy a≥b.');};
export function normalizeConicsOptions(options={}){
 if(!record(options)||Object.keys(options).some(k=>!['shape','m','n','a','b','p','orientation','sign','t'].includes(k)))fail();
 const c={shape:'ellipse',m:0,n:0,a:3,b:2,p:2,orientation:'horizontal',sign:1,t:40,...options};
 if(typeof c.shape!=='string'||!Object.hasOwn(shapeNames,c.shape)||!['horizontal','vertical'].includes(c.orientation)||![1,-1].includes(c.sign))fail();
 for(const k of ['m','n','a','b','p','t'])if(typeof c[k]!=='number'||!Number.isFinite(c[k]))fail();
 if(Math.abs(c.m)>3||Math.abs(c.n)>3||['a','b','p'].some(k=>c[k]<.25||c[k]>6)||c.t<0||c.t>360||c.shape==='ellipse'&&c.b>c.a)fail();
 return c;
}
const transform=(c,u,v)=>c.orientation==='horizontal'?[c.m+u,c.n+v]:[c.m+v,c.n+u];
const pointAt=(c,t,sign=c.sign)=>{
 const angle=t*Math.PI/180,q=(t-180)/120;
 if(c.shape==='circle')return [c.m+c.a*Math.cos(angle),c.n+c.a*Math.sin(angle)];
 if(c.shape==='ellipse')return transform(c,c.a*Math.cos(angle),c.b*Math.sin(angle));
 if(c.shape==='hyperbola')return transform(c,sign*c.a*Math.cosh(q),c.b*Math.sinh(q));
 const v=(t-180)/45;return transform(c,sign*v*v/(2*c.p),v);
};
const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
export function evaluateConics(options={}){
 const c=normalizeConicsOptions(options),point=pointAt(c,c.t),center=[c.m,c.n];
 if(c.shape==='circle')return {...c,point,center,foci:[],distances:[distance(point,center)],constant:c.a};
 if(c.shape==='parabola'){
  const focus=transform(c,c.sign*c.p/2,0),axial=c.orientation==='horizontal'?point[0]-c.m:point[1]-c.n;
  return {...c,point,center,foci:[focus],distances:[distance(point,focus),Math.abs(axial+c.sign*c.p/2)],directrixOffset:-c.sign*c.p/2};
 }
 const e=Math.sqrt(c.shape==='ellipse'?c.a*c.a-c.b*c.b:c.a*c.a+c.b*c.b),foci=[transform(c,-e,0),transform(c,e,0)],distances=foci.map(f=>distance(point,f));
 return {...c,point,center,e,foci,distances,constant:2*c.a};
}
const fmt=v=>Number((Math.abs(v)<1e-10?0:v).toFixed(3)).toLocaleString('cs-CZ',{maximumFractionDigits:3});
const shift=(name,v)=>`(${name}${v<0?'+':'−'}${fmt(Math.abs(v))})`;
let widgetId=0;
export function mountConics(container,options={}){
 const initial=normalizeConicsOptions(options);let state={...initial},disposed=false;
 if(!container?.ownerDocument||typeof container.append!=='function')throw new TypeError('Chybí místo pro kuželosečky.');
 const doc=container.ownerDocument,listeners=[],id=`conics-${++widgetId}`,fields={};
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const on=(n,event,handler)=>{n.addEventListener(event,handler);listeners.push(()=>n.removeEventListener(event,handler));};
 const root=el('section');root.className='interaction-widget conics';root.style.minWidth='0';root.setAttribute('aria-label','Kuželosečky: rovnice a vzdálenosti');
 const controls=el('div');controls.style.display='flex';controls.style.flexWrap='wrap';controls.style.gap='10px';
 const makeSelect=(key,label,values)=>{const wrap=el('label',label+' '),input=el('select');input.id=id+'-'+key;wrap.htmlFor=input.id;input.style.minHeight='44px';for(const [v,t] of values){const o=el('option',t);o.value=v;input.append(o);}input.value=String(state[key]);fields[key]=input;wrap.append(input);controls.append(wrap);on(input,'change',update);};
 const makeNumber=(key,label,min,max,color)=>{const wrap=el('label',label+' '),input=el('input');input.type='number';input.inputMode='decimal';input.min=String(min);input.max=String(max);input.step='.25';input.value=String(state[key]);input.id=id+'-'+key;wrap.htmlFor=input.id;input.style.width='76px';input.style.maxWidth='100%';input.style.minHeight='44px';if(color)wrap.style.color=color;fields[key]=input;wrap.append(input);controls.append(wrap);on(input,'input',update);};
 const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 480 480');svg.setAttribute('role','img');svg.style.width='100%';svg.style.maxWidth='520px';svg.style.display='block';svg.style.background='#f8fafc';svg.style.borderRadius='12px';
 const status=el('div');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');status.style.overflowWrap='anywhere';status.style.background='#f8fafc';status.style.color='#182b3a';status.style.padding='12px';status.style.borderRadius='12px';
 const sweepWrap=el('label','Pohyb bodu X po křivce '),sweep=el('input');sweep.type='range';sweep.min='0';sweep.max='360';sweep.step='1';sweep.value=String(state.t);sweep.id=id+'-t';sweepWrap.htmlFor=sweep.id;sweep.style.width='100%';sweep.style.minHeight='44px';fields.t=sweep;sweepWrap.append(sweep);on(sweep,'input',update);
 const reset=el('button','Obnovit příklad');reset.type='button';reset.style.minHeight='44px';on(reset,'click',()=>{state={...initial};for(const [k,f] of Object.entries(fields))f.value=String(state[k]);update();});
 const sn=(tag,attrs,text)=>{const n=doc.createElementNS('http://www.w3.org/2000/svg',tag);for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;};
 function draw(r){
  svg.replaceChildren();const paths=(r.shape==='hyperbola'?[-1,1]:[r.sign]).map(sign=>Array.from({length:181},(_,i)=>pointAt(r,i*2,sign)));
  const points=[...paths.flat(),r.center,...r.foci];if(r.shape==='parabola')points.push(transform(r,r.directrixOffset,0));
  const extent=Math.max(2,...points.flatMap(p=>p.map(Math.abs)))+1,scale=205/extent,pr=p=>[240+p[0]*scale,240-p[1]*scale];
  const line=(p,q,color,width=2,dash)=>{const[a,b]=pr(p),[c,d]=pr(q),attrs={x1:a,y1:b,x2:c,y2:d,stroke:color,'stroke-width':width};if(dash)attrs['stroke-dasharray']=dash;svg.append(sn('line',attrs));};
  const step=Math.max(1,Math.ceil(extent/5));for(let i=-Math.floor(extent/step);i<=Math.floor(extent/step);i++){const v=i*step;line([v,-extent],[v,extent],'#e1e6eb',1);line([-extent,v],[extent,v],'#e1e6eb',1);if(v){const[x]=pr([v,0]),[,y]=pr([0,v]);svg.append(sn('text',{x,y:255,fill:'#475569','font-size':11,'text-anchor':'middle'},fmt(v)),sn('text',{x:231,y:y+4,fill:'#475569','font-size':11,'text-anchor':'end'},fmt(v)));}}
  line([-extent,0],[extent,0],'#64748b',1.5);line([0,-extent],[0,extent],'#64748b',1.5);svg.append(sn('text',{x:456,y:233,fill:'#334155','font-size':14},'x'),sn('text',{x:250,y:23,fill:'#334155','font-size':14},'y'));
  if(r.shape==='hyperbola')for(const s of[-1,1])line(transform(r,-extent,s*r.b/r.a*-extent),transform(r,extent,s*r.b/r.a*extent),'#a26416',1.5,'6 5');
  if(r.shape==='parabola')line(transform(r,r.directrixOffset,-extent),transform(r,r.directrixOffset,extent),'#a26416',2,'6 5');
  for(const path of paths)svg.append(sn('path',{d:path.map((p,i)=>{const[x,y]=pr(p);return `${i?'L':'M'}${x.toFixed(2)},${y.toFixed(2)}`;}).join(' '),fill:'none',stroke:'#246caa','stroke-width':3}));
  if(r.shape==='circle')line(r.center,r.point,'#246caa',3);
  else for(const f of r.foci)line(f,r.point,'#7650a2',2,'5 3');
  if(r.shape==='parabola'){const foot=r.orientation==='horizontal'?[r.m+r.directrixOffset,r.point[1]]:[r.point[0],r.n+r.directrixOffset];line(foot,r.point,'#a26416',2,'5 3');}
  else if(r.shape!=='circle'){line(r.center,transform(r,r.a,0),'#246caa',4);line(r.center,transform(r,0,r.b),'#a26416',4);}
  const mark=(p,name,color,dy=-10)=>{const[x,y]=pr(p);svg.append(sn('circle',{cx:x,cy:y,r:5,fill:color,stroke:'#fff','stroke-width':1.5}),sn('text',{x:x+7,y:y+dy,fill:color,'font-size':13,'font-weight':700},name));};
  mark(r.center,r.shape==='parabola'?'V':'S','#334155',18);if(r.shape==='ellipse'&&r.e===0)mark(r.foci[0],'F₁=F₂','#7650a2',-12);else r.foci.forEach((f,i)=>mark(f,r.foci.length===1?'F':`F${i+1}`,'#7650a2',-12));mark(r.point,'X','#b94735',-10);
  svg.setAttribute('aria-label',`${shapeNames[r.shape]}, bod X=[${r.point.map(fmt).join(';')}]. Obě osy mají stejné měřítko. Přesná definice a hodnoty jsou pod obrázkem.`);
 }
 function update(){
  if(disposed)return;
  try{
   const next={};for(const[k,f]of Object.entries(fields)){if(f.value.trim()==='')fail();next[k]=['shape','orientation'].includes(k)?f.value:Number(f.value);}
   const r=evaluateConics(next);state=normalizeConicsOptions(next);for(const f of Object.values(fields))f.removeAttribute('aria-invalid');
   fields.b.disabled=!['ellipse','hyperbola'].includes(r.shape);fields.p.disabled=r.shape!=='parabola';fields.orientation.disabled=r.shape==='circle';fields.sign.disabled=['circle','ellipse'].includes(r.shape);
   status.replaceChildren();const x=shift('x',r.m),y=shift('y',r.n),axis=r.orientation==='horizontal'?x:y,cross=r.orientation==='horizontal'?y:x;
   const equation=r.shape==='circle'?`${x}²+${y}²=${fmt(r.a*r.a)}`:r.shape==='ellipse'?`${axis}²/${fmt(r.a*r.a)}+${cross}²/${fmt(r.b*r.b)}=1`:r.shape==='hyperbola'?`${axis}²/${fmt(r.a*r.a)}−${cross}²/${fmt(r.b*r.b)}=1`:`${cross}²=${fmt(r.sign*2*r.p)}${axis}`;
   const equationNode=el('p');equationNode.setAttribute('aria-label',equation);const term=(text,color)=>{const span=el('strong',text);if(color)span.style.color=color;equationNode.append(span);};if(r.shape==='circle'){term(`${x}²+${y}²=`);term(fmt(r.a*r.a),'#246caa');}else if(r.shape==='parabola'){term(`${cross}²=`);term(fmt(r.sign*2*r.p),'#a26416');term(axis);}else{term(`${axis}²/${fmt(r.a*r.a)}`,'#246caa');term(r.shape==='ellipse'?'+':'−');term(`${cross}²/${fmt(r.b*r.b)}`,'#a26416');term('=1');}status.append(el('h3',shapeNames[r.shape]),equationNode,el('p',`${r.shape==='parabola'?'V':'S'}=[${r.center.map(fmt).join(';')}], X=[${r.point.map(fmt).join(';')}].`));
   if(r.shape==='circle')status.append(el('p',`|SX|=${fmt(r.distances[0])}=r. Modrá úsečka je poloměr; modrá pravá strana rovnice je jeho druhá mocnina.`));
   else if(r.shape==='parabola')status.append(el('p',`F=[${r.foci[0].map(fmt).join(';')}], d: ${r.orientation==='horizontal'?'x':'y'}=${fmt((r.orientation==='horizontal'?r.m:r.n)+r.directrixOffset)}.`),el('p',`|XF|≈${fmt(r.distances[0])}; kolmá vzdálenost X od d≈${fmt(r.distances[1])}. Obě se rovnají. |VF|=p/2=${fmt(r.p/2)}.`));
   else{const [u,v]=r.distances;status.append(el('p',`Modrá poloosa a=${fmt(r.a)}, okrová poloosa b=${fmt(r.b)}; lineární e=${fmt(r.e)}. F₁=[${r.foci[0].map(fmt).join(';')}], F₂=[${r.foci[1].map(fmt).join(';')}].`),el('p',r.shape==='ellipse'?`|XF₁|+|XF₂|≈${fmt(u)}+${fmt(v)}=${fmt(u+v)}=2a.`:`||XF₁|−|XF₂||≈|${fmt(u)}−${fmt(v)}|=${fmt(Math.abs(u-v))}=2a. Okrové přerušované přímky jsou asymptoty.`));}
   svg.style.display='block';draw(r);
  }catch(error){status.replaceChildren(el('p',error.message));svg.style.display='none';for(const f of Object.values(fields))f.setAttribute('aria-invalid','true');}
 }
 makeSelect('shape','Křivka',Object.entries(shapeNames));makeSelect('orientation','Hlavní osa / otevření',[['horizontal','Vodorovně'],['vertical','Svisle']]);makeSelect('sign','Směr / větev',[['1','Kladná (vpravo / nahoru)'],['-1','Záporná (vlevo / dolů)']]);
 makeNumber('m','m',-3,3);makeNumber('n','n',-3,3);makeNumber('a','a / poloměr',.25,6,'#246caa');makeNumber('b','b',.25,6,'#a26416');makeNumber('p','p (ohnisko–přímka)',.25,6,'#a26416');
 root.append(el('p','Vyber křivku, měň střed či vrchol a rozměry. U elipsy zvol a≥b. Posuvník mění pouze polohu bodu X, nikoli tvar křivky.'),controls,sweepWrap,reset,svg,status,el('p','Obě osy mají stejné měřítko; výřez se přizpůsobuje rozměrům. Nekonečná parabola a hyperbola jsou zobrazeny jen zčásti. Čísla jsou zaokrouhlena na tři desetinná místa; p je celá vzdálenost ohniska od řídící přímky.'));
 container.append(root);update();return()=>{if(disposed)return;disposed=true;for(const remove of listeners.splice(0))remove();root.remove();};
}
