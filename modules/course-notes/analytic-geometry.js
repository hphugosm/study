/** Original coordinate illustration. Screen projections never supply metric values. */
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const fail=()=>{throw new TypeError('Souřadnice musí být konečná čísla od −8 do 8 a odpovídat rozměru.');};
const point=(v,n)=>{if(!Array.isArray(v)||v.length!==n||Array.from(v).some(x=>typeof x!=='number'||!Number.isFinite(x)||Math.abs(x)>8))fail();return [...v];};
export function normalizeGeometryOptions(options={}) {
  if(!record(options)||Object.keys(options).some(k=>!['mode','a','b'].includes(k)))fail();
  const mode=options.mode===undefined?'2d':options.mode;if(mode!=='2d'&&mode!=='3d')fail();
  const n=mode==='2d'?2:3;
  return {mode,a:point(options.a===undefined?(n===2?[-2,2]:[1,3,0]):options.a,n),b:point(options.b===undefined?(n===2?[3,-3]:[-4,2,1]):options.b,n)};
}
export function evaluateGeometry(options={}) {
  const config=normalizeGeometryOptions(options),delta=config.b.map((v,i)=>v-config.a[i]);
  const squared=delta.map(v=>v*v),squaredDistance=squared.reduce((sum,v)=>sum+v,0);
  return {...config,delta,squared,squaredDistance,distance:Math.sqrt(squaredDistance),midpoint:config.a.map((v,i)=>(v+config.b[i])/2)};
}
/** Fit points, component legs and symmetric axes together; one scale preserves isometry. */
export function createSpatialProjection(options={mode:'3d'}) {
  const result=evaluateGeometry(options);if(result.mode!=='3d')throw new TypeError('Projekce vyžaduje tři souřadnice.');
  const radius=Math.min(8,Math.max(2,Math.ceil(Math.max(...result.a.map(Math.abs),...result.b.map(Math.abs))+1)));
  const axes=[];for(let i=0;i<3;i++)for(const sign of [-1,1]){const p=[0,0,0];p[i]=sign*radius;axes.push(p);}
  const components=[[...result.a]];for(let i=0;i<3;i++){const p=[...components.at(-1)];p[i]=result.b[i];components.push(p);}
  const raw=p=>[Math.sqrt(3)/2*(p[0]-p[1]),(p[0]+p[1])/2-p[2]];
  const extent=[...axes,...components,result.midpoint].map(raw);
  const min=[0,1].map(i=>Math.min(...extent.map(p=>p[i]))),max=[0,1].map(i=>Math.max(...extent.map(p=>p[i])));
  const scale=360/Math.max(max[0]-min[0],max[1]-min[1]);
  const project=p=>{const q=raw(point(p,3));return q.map((v,i)=>220+(v-(min[i]+max[i])/2)*scale);};
  return {radius,scale,axes,components,project};
}
const fmt=v=>Number(v.toFixed(4)).toLocaleString('cs-CZ',{maximumFractionDigits:4});
const COLORS=['#b94735','#246caa','#7650a2'];
let widgetID=0;
export function mountGeometry(container,options={}) {
  const initial=normalizeGeometryOptions(options);let state=normalizeGeometryOptions(initial),disposed=false;
  if(!container?.ownerDocument||typeof container.append!=='function')throw new TypeError('Chybí místo pro souřadnicovou pomůcku.');
  const doc=container.ownerDocument,listeners=[],fields=[],id=`analytic-geometry-${++widgetID}`;
  const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const on=(n,event,handler)=>{n.addEventListener(event,handler);listeners.push(()=>n.removeEventListener(event,handler));};
  const root=el('section');root.className='interaction-widget analytic-geometry';root.setAttribute('aria-label','Souřadnice, vzdálenost a střed úsečky');root.style.minWidth='0';
  const modeLabel=el('label','Prostředí '),mode=el('select');mode.id=id+'-mode';modeLabel.htmlFor=mode.id;
  for(const [value,label] of [['2d','Rovina (2D)'],['3d','Prostor (3D)']]){const o=el('option',label);o.value=value;mode.append(o);}mode.value=state.mode;
  const controls=el('div');controls.style.display='flex';controls.style.flexWrap='wrap';controls.style.gap='12px';
  const actions=el('div');actions.style.display='flex';actions.style.flexWrap='wrap';actions.style.gap='8px';
  const snap=el('button','Zaokrouhlit na celočíselnou mřížku'),reset=el('button','Obnovit příklad');for(const b of [snap,reset]){b.type='button';b.style.minHeight='44px';b.style.maxWidth='100%';b.style.whiteSpace='normal';}actions.append(snap,reset);
  const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 440 440');svg.setAttribute('role','img');svg.style.width='100%';svg.style.maxWidth='480px';svg.style.display='block';svg.style.background='#f8fafc';svg.style.borderRadius='12px';
  const status=el('div');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');status.style.overflowWrap='anywhere';status.style.background='#f8fafc';status.style.color='#182b3a';status.style.padding='12px';status.style.borderRadius='12px';
  const caution=el('p');
  const sn=(tag,attrs,text)=>{const n=doc.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;};
  let spatial;
  const project=p=>state.mode==='2d'?[220+22*p[0],220-22*p[1]]:spatial.project(p);
  const line=(p,q,color,width=2,dash)=>{const [x1,y1]=project(p),[x2,y2]=project(q);const attrs={x1,y1,x2,y2,stroke:color,'stroke-width':width};if(dash)attrs['stroke-dasharray']=dash;svg.append(sn('line',attrs));};
  const draw=result=>{
    svg.replaceChildren();const n=result.a.length,zero=Array(n).fill(0);
    if(n===3)spatial=createSpatialProjection({mode:result.mode,a:result.a,b:result.b});
    const radius=n===2?8:spatial.radius;
    if(n===2)for(let v=-8;v<=8;v++){line([v,-8],[v,8],'#dde3e8',1);line([-8,v],[8,v],'#dde3e8',1);if(v&&v%2===0){const [x]=project([v,0]),[,y]=project([0,v]);svg.append(sn('text',{x,y:236,fill:'#475569','font-size':11,'text-anchor':'middle'},String(v)),sn('text',{x:207,y:y+4,fill:'#475569','font-size':11,'text-anchor':'end'},String(v)));}}
    for(let axis=0;axis<n;axis++){const p=[...zero],q=[...zero];p[axis]=-radius;q[axis]=radius;line(p,q,COLORS[axis],1.5);const [x,y]=project(q);svg.append(sn('text',{x:x+7,y:y-7,fill:COLORS[axis],'font-size':16,'font-weight':700},['x','y','z'][axis]));}
    const [ox,oy]=project(zero);svg.append(sn('text',{x:ox+6,y:oy+14,fill:'#475569','font-size':12},'0'));
    let previous=[...result.a];for(let i=0;i<n;i++){const next=[...previous];next[i]=result.b[i];line(previous,next,COLORS[i],4,'7 4');previous=next;}
    line(result.a,result.b,'#182b3a',3);
    for(const [name,p,color,dy]of [['A',result.a,'#182b3a',-12],['B',result.b,'#182b3a',20],['S',result.midpoint,'#357043',-12]]){const [x,y]=project(p);svg.append(sn('circle',{cx:x,cy:y,r:name==='S'?5:6,fill:color,stroke:'#fff','stroke-width':2}),sn('text',{x:x+9,y:y+dy,fill:color,'font-size':14,'font-weight':700},name));}
    if(n===2&&result.delta.every(v=>v!==0)){const c=[result.b[0],result.a[1]],sx=Math.sign(result.a[0]-c[0])*.35,sy=Math.sign(result.b[1]-c[1])*.35;line([c[0]+sx,c[1]],[c[0]+sx,c[1]+sy],'#475569',1);line([c[0]+sx,c[1]+sy],[c[0],c[1]+sy],'#475569',1);}
    svg.setAttribute('aria-label',`${n===2?'Souřadnicová rovina':'Schematická izometrická projekce prostoru'}. A (${result.a.map(fmt).join('; ')}), B (${result.b.map(fmt).join('; ')}), S (${result.midpoint.map(fmt).join('; ')}). Vzdálenost ${fmt(result.distance)}; hodnoty jsou také vypsané pod obrázkem.`);
  };
  const render=()=>{
    if(disposed)return;
    const result=evaluateGeometry(state);status.replaceChildren();
    status.append(el('h3','1. Rozdíly souřadnic'));
    result.delta.forEach((value,i)=>{const p=el('p');const badge=el('strong',`Δ${['x','y','z'][i]}`);badge.style.color=COLORS[i];p.append(badge,el('span',` = ${fmt(result.b[i])} − (${fmt(result.a[i])}) = ${fmt(value)}. Délka složky: ${fmt(Math.abs(value))}.`));status.append(p);});
    status.append(el('h3','2. Vzdálenost: Pythagorova věta'));
    const formula=el('p');formula.append(el('span','d = √('));result.delta.forEach((v,i)=>{const term=el('strong',`${i?' + ':''}Δ${['x','y','z'][i]}²`);term.style.color=COLORS[i];formula.append(term);});formula.append(el('span',`) = √(${result.delta.map(v=>`(${fmt(v)})²`).join(' + ')}) = √${fmt(result.squaredDistance)} ≈ ${fmt(result.distance)}.`));status.append(formula,el('p','Znaménko rozdílu ukazuje směr. Pro délku se rozdíly umocní, takže se záporná složka neodečítá.'));
    status.append(el('h3','3. Střed úsečky: průměr souřadnic'));
    const middle=el('p');result.midpoint.forEach((v,i)=>{const part=el('span',`${['x','y','z'][i]}ₛ = (${fmt(result.a[i])} + (${fmt(result.b[i])}))/2 = ${fmt(v)}${i===result.midpoint.length-1?'':'; '}`);part.style.color=COLORS[i];middle.append(part);});status.append(middle,el('p',`S = (${result.midpoint.map(fmt).join('; ')}). Střed leží v polovině úsečky, ne v polovině její vzdálenosti od počátku.`));
    if(result.distance===0)status.append(el('p','Body A a B splývají. Vzdálenost je 0 a střed S je tentýž bod; pravoúhlý trojúhelník je degenerovaný.'));
    caution.textContent=state.mode==='2d'?'Obě osy mají stejné měřítko. Přerušované barevné úsečky představují složky pravoúhlého trojúhelníku; tmavá úsečka je AB.':'Schematická izometrická projekce, nikoli perspektiva. Úhly a délky na obrazovce nejsou skutečné prostorové úhly a délky. Barevné složky sledují tři navzájem kolmé osy; vzdálenost se počítá ze souřadnic, nikoli z kresby.';
    draw(result);
  };
  const buildControls=()=>{
    for(const field of fields.splice(0))field.remove();controls.replaceChildren();
    for(const key of ['a','b']){const group=el('fieldset'),legend=el('legend',`Bod ${key.toUpperCase()}`);group.style.minWidth='0';group.style.margin='0';group.style.flex='1 1 190px';group.style.maxWidth='100%';group.style.boxSizing='border-box';group.append(legend);
      state[key].forEach((value,i)=>{const label=el('label',`${['x','y','z'][i]} `),input=el('input');input.type='number';input.min='-8';input.max='8';input.step='any';input.inputMode='decimal';input.value=String(value);input.id=`${id}-${key}-${i}`;label.htmlFor=input.id;input.setAttribute('aria-label',`Bod ${key.toUpperCase()}, souřadnice ${['x','y','z'][i]}`);input.style.width='72px';input.style.maxWidth='100%';input.style.minHeight='44px';label.style.display='inline-block';label.style.margin='4px';
        const handler=()=>{const raw=input.value.trim(),v=Number(raw);if(!raw||!Number.isFinite(v)||Math.abs(v)>8){input.setAttribute('aria-invalid','true');status.replaceChildren(el('p','Zadej všechny souřadnice jako čísla od −8 do 8. Obrázek je do opravy skrytý.'));svg.style.display='none';return;}input.setAttribute('aria-invalid','false');state[key][i]=v;const invalid=fields.some(f=>f.input.getAttribute('aria-invalid')==='true');if(invalid)return;svg.style.display='block';render();};
        input.addEventListener('input',handler);fields.push({input,remove:()=>input.removeEventListener('input',handler)});label.append(input);group.append(label);
      });controls.append(group);
    }
  };
  on(mode,'change',()=>{if(mode.value!=='2d'&&mode.value!=='3d')return;const n=mode.value==='2d'?2:3;state={mode:mode.value,a:Array.from({length:n},(_,i)=>state.a[i]??0),b:Array.from({length:n},(_,i)=>state.b[i]??0)};svg.style.display='block';buildControls();render();});
  on(snap,'click',()=>{state={...state,a:state.a.map(Math.round),b:state.b.map(Math.round)};buildControls();svg.style.display='block';render();});
  on(reset,'click',()=>{state=normalizeGeometryOptions(initial);mode.value=state.mode;buildControls();svg.style.display='block';render();});
  root.append(el('p','Měň souřadnice bodů A a B (−8 až 8). Barvy os spojují změny souřadnic s výpočtem. S označuje střed úsečky. Zobrazená čísla jsou zaokrouhlena nejvýše na čtyři desetinná místa.'),modeLabel,mode,controls,actions,svg,caution,status);container.append(root);buildControls();render();
  return ()=>{if(disposed)return;disposed=true;for(const field of fields.splice(0))field.remove();for(const remove of listeners.splice(0))remove();root.remove();};
}
