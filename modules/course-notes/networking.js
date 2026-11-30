/** Source-backed classroom models. No packets are sent and no device is inspected. */
const record=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
const fail=()=>{throw new TypeError('Neplatné nastavení síťového modelu.');};
const integer=(v,min,max)=>{if(!Number.isInteger(v)||v<min||v>max)fail();return v;};
const bool=v=>{if(typeof v!=='boolean')fail();return v;};
const arrivalOrder=value=>{if(!Array.isArray(value)||value.length>4)fail();const out=Array.from(value);if(out.some(v=>!Number.isInteger(v)||v<1||v>4)||new Set(out).size!==out.length)fail();return out;};
export function normalizeNetworkingOptions(options={}) {
 if(!record(options))fail();const mode=options.mode??'lan';
 if(mode==='lan'){
  if(Object.keys(options).some(k=>!['mode','wiredPrinters','mainPorts'].includes(k)))fail();
  const wiredPrinters=integer(options.wiredPrinters??5,1,9),mainPorts=options.mainPorts??24;if(![8,16,24].includes(mainPorts))fail();
  return {mode,wiredPrinters,mainPorts};
 }
 if(mode==='packets'){
  if(Object.keys(options).some(k=>!['mode','router2Online','router3Online','arrival'].includes(k)))fail();
  return {mode,router2Online:bool(options.router2Online??true),router3Online:bool(options.router3Online??true),arrival:arrivalOrder(options.arrival??[3,1,4,2])};
 }
 fail();
}
export function evaluateLan(options={}) {
 const r=normalizeNetworkingOptions(options);if(r.mode!=='lan')fail();
 const requiredPorts=r.wiredPrinters+4;
 return {...r,wirelessPrinters:10-r.wiredPrinters,requiredPorts,freePorts:r.mainPorts-requiredPorts,enoughPorts:r.mainPorts>=requiredPorts,labPorts:26,labCapacity:48,labFreePorts:22,endDevices:85};
}
export function evaluateRoute(options={mode:'packets'}) {
 const r=normalizeNetworkingOptions(options);if(r.mode!=='packets')fail();
 const route=r.router2Online?['A','R1','R2','R4','B']:r.router3Online?['A','R1','R3','R4','B']:null;
 return {...r,route};
}
/** Numbers represent application-model fragment order, not fields in an IP header. */
export function assembleFragments(arrival) {
 const order=arrivalOrder(arrival),missing=[1,2,3,4].filter(n=>!order.includes(n));
 return {arrival:order,ordered:[...order].sort((a,b)=>a-b),missing,complete:missing.length===0};
}
const FRAGMENTS=['Počítačové ','sítě ','posílají ','pakety.'];
let nextId=0;
export function mountNetworking(container,options={}) {
 const initial=normalizeNetworkingOptions(options);let state=normalizeNetworkingOptions(initial),disposed=false;
 if(!container?.ownerDocument||typeof container.append!=='function')fail();
 const doc=container.ownerDocument,listeners=[],id=`networking-${++nextId}`;
 const el=(tag,text)=>{const n=doc.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const on=(n,type,handler)=>{n.addEventListener(type,handler);listeners.push(()=>n.removeEventListener(type,handler));};
 const root=el('section');root.className='interaction-widget networking';root.setAttribute('aria-label',state.mode==='lan'?'Návrh školní sítě a počet portů':'Cesty paketů a pořadí částí zprávy');root.style.minWidth='0';
 const controls=el('div');controls.style.display='flex';controls.style.flexWrap='wrap';controls.style.gap='12px';
 const actions=el('div');actions.style.display='flex';actions.style.flexWrap='wrap';actions.style.gap='8px';
 const reset=el('button','Obnovit model');reset.type='button';
 const svg=doc.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox',state.mode==='lan'?'0 0 400 440':'0 0 400 360');svg.setAttribute('role','img');svg.style.width='100%';svg.style.maxWidth='480px';svg.style.display='block';svg.style.background='#f8fafc';svg.style.borderRadius='12px';
 const status=el('div');status.setAttribute('aria-live','polite');status.setAttribute('aria-atomic','true');status.style.background='#f8fafc';status.style.color='#182b3a';status.style.borderRadius='12px';status.style.padding='12px';status.style.overflowWrap='anywhere';
 const sn=(tag,attrs,text)=>{const n=doc.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(text!==undefined)n.textContent=text;return n;};
 const line=(a,b,color='#8a99a8',width=3,dash)=>{const attrs={x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:color,'stroke-width':width};if(dash)attrs['stroke-dasharray']='6 5';svg.append(sn('line',attrs));};
 const box=(x,y,label,detail,color='#235f89')=>{svg.append(sn('rect',{x:x-54,y:y-29,width:108,height:58,rx:10,fill:'#fff',stroke:color,'stroke-width':2}),sn('text',{x,y:y-3,'text-anchor':'middle','font-size':18,'font-weight':700,fill:color},label));if(detail)svg.append(sn('text',{x,y:y + 19,'text-anchor':'middle','font-size':16,fill:'#182b3a'},detail));};
 const labelControl=(text,input)=>{const label=el('label',text+' ');input.id=id+'-'+controls.children.length;label.htmlFor=input.id;input.setAttribute('aria-label',text);input.style.minHeight='44px';input.style.maxWidth='100%';label.style.maxWidth='100%';label.append(input);controls.append(label);return input;};
 const button=text=>{const b=el('button',text);b.type='button';b.style.minHeight='44px';b.style.maxWidth='100%';b.style.whiteSpace='normal';actions.append(b);return b;};
 let printerInput,portSelect,router2,router3,arrivalInput,assembled=false;
 const error=message=>{status.replaceChildren(el('p',message));svg.style.display='none';};
 const drawLan=r=>{
  svg.replaceChildren();const main=[200,185],router=[200,75],lab1=[65,300],lab2=[200,300],ap=[335,300],printers=[335,400];
  line([200,10],router);line(router,main);for(const p of [lab1,lab2,ap,printers])line(main,p);
  svg.append(sn('text',{x:213,y:22,fill:'#182b3a','font-size':17},'Internet'));
  box(...router,'Router','+ firewall');box(...main,'Main switch',`${r.requiredPorts} / ${r.mainPorts} portů`,r.enoughPorts?'#2c6e49':'#a23b32');
  box(...lab1,'Učebna 1','25 PC');box(...lab2,'Učebna 2','25 PC');box(...ap,'Wi-Fi AP','logický bod');box(...printers,'Tiskárny',`${r.wiredPrinters} kabelem`);
  svg.setAttribute('aria-label',`Logický návrh školní sítě. Dvě učebny po 25 počítačích, hlavní switch, router, jeden ilustrační Wi-Fi AP a ${r.wiredPrinters} kabelových tiskáren. Hlavní switch potřebuje ${r.requiredPorts} portů z ${r.mainPorts}.`);
 };
 const routePoints={A:[35,180],R1:[120,180],R2:[205,70],R3:[205,290],R4:[290,180],B:[370,180]};
 const drawRoute=r=>{
  svg.replaceChildren();const edges=[['A','R1'],['R1','R2'],['R2','R4'],['R1','R3'],['R3','R4'],['R4','B']];
  for(const [a,b]of edges)line(routePoints[a],routePoints[b]);
  if(r.route)for(let i=1;i<r.route.length;i++)line(routePoints[r.route[i-1]],routePoints[r.route[i]],'#2c6e49',6);
  for(const [name,[x,y]]of Object.entries(routePoints)){const offline=(name==='R2'&&!r.router2Online)||(name==='R3'&&!r.router3Online);svg.append(sn('circle',{cx:x,cy:y,r:24,fill:offline?'#f8e4e1':'#fff',stroke:offline?'#a23b32':'#235f89','stroke-width':2}),sn('text',{x,y:y+7,'text-anchor':'middle','font-size':21,'font-weight':700,fill:offline?'#8b2d25':'#182b3a'},name));if(offline)svg.append(sn('text',{x,y:y+46,'text-anchor':'middle','font-size':16,fill:'#8b2d25'},'vypnuto'));}
  svg.setAttribute('aria-label',r.route?`Model cesty podle schématu ze snímku 18: ${r.route.join(' → ')}.`:'V tomto modelu není cesta z A do B: R2 i R3 jsou vypnuté.');
 };
 const render=()=>{
  if(disposed)return;if(arrivalInput?.getAttribute('aria-invalid')==='true'){error('Zadej nejvýše čtyři různá čísla 1 až 4 oddělená čárkou, například 3,1,4,2.');return;}svg.style.display='block';status.replaceChildren();
  if(state.mode==='lan'){
   const r=evaluateLan(state);drawLan(r);status.append(el('h3',r.enoughPorts?'Porty hlavního switche stačí':'Porty hlavního switche nestačí'),el('p',`${r.wiredPrinters} kabelových tiskáren + 2 učební uplinky + 1 AP + 1 router = ${r.requiredPorts} portů. Zvolený switch má ${r.mainPorts} portů: ${r.enoughPorts?'zbývá '+r.freePorts:'chybí '+(-r.freePorts)}.`),el('p',`Každá učebna: 25 PC + 1 uplink = 26 ze 48 portů; 22 zbývá. Bezdrátově: 25 notebooků a ${r.wirelessPrinters} tiskáren. Koncových zařízení je stále 85 (50 PC + 25 notebooků + 10 tiskáren).`),el('p','Jde o jednu modelovou variantu. Jeden AP je pouze logická značka; skutečný počet AP určí pokrytí a požadovaná kapacita. Počet portů sám nedokazuje dostatečnou propustnost.'));
  }else{
   const r=evaluateRoute(state),a=assembleFragments(state.arrival);drawRoute(r);
   status.append(el('h3','1. Cesta v daném schématu'),el('p',r.route?r.route.join(' → '):'R2 i R3 jsou vypnuté: v tomto konkrétním modelu není cesta A → B.'),el('p','Zelená ukazuje jednu dostupnou cestu. Volba R2 jako první je pravidlo této pomůcky, nikoli univerzální algoritmus Internetu. Model nezkoumá výpadek společných routerů R1 a R4 ani všechny možné poruchy. Přeházení částí níže je samostatný model pořadí, nikoli důsledek či důkaz konkrétní trasy.'),el('h3','2. Pořadí čtyř částí zprávy'),el('p',`Příchod: ${a.arrival.join(' → ')||'žádná část'}.`));
   if(!a.complete)status.append(el('p',`Chybí části: ${a.missing.join(', ')}. Úplnou zprávu nelze sestavit; pomůcka je nedoplňuje.`));
   else if(assembled)status.append(el('p','Pořadí podle čísel: '+a.ordered.join(' → ')),el('p',a.ordered.map(n=>FRAGMENTS[n-1]).join('')));
   else status.append(el('p',a.arrival.map(n=>`[${n}] ${FRAGMENTS[n-1]}`).join(' | ')));
   status.append(el('p','Čísla částí i text jsou autorská výuková pomůcka, ne skutečné hlavičky IP. IP samo nezaručuje pořadí ani opakování přenosu. TCP zajišťuje uspořádaný proud bajtů; UDP samo takovou záruku neposkytuje. Tlačítko představuje jen ruční uspořádání dostupných částí, ne simulaci TCP ani potvrzení doručení po vypnutí routeru.'));
  }
 };
 if(state.mode==='lan'){
  printerInput=el('input');printerInput.type='range';printerInput.min='1';printerInput.max='9';printerInput.step='1';printerInput.value=String(state.wiredPrinters);labelControl('Počet kabelových tiskáren',printerInput);
  portSelect=el('select');for(const n of [8,16,24]){const o=el('option',String(n)+' portů');o.value=String(n);portSelect.append(o);}portSelect.value=String(state.mainPorts);labelControl('Kapacita hlavního switche',portSelect);
  on(printerInput,'input',()=>{try{state={...state,wiredPrinters:integer(Number(printerInput.value),1,9)};render();}catch{error('Zvol celé číslo kabelových tiskáren od 1 do 9.');}});
  on(portSelect,'change',()=>{try{const mainPorts=Number(portSelect.value);state=normalizeNetworkingOptions({...state,mainPorts});render();}catch{error('Zvol kapacitu 8, 16 nebo 24 portů.');}});
 }else{
  router2=el('input');router2.type='checkbox';router2.checked=state.router2Online;labelControl('Router R2 zapnutý',router2);
  router3=el('input');router3.type='checkbox';router3.checked=state.router3Online;labelControl('Router R3 zapnutý',router3);
  arrivalInput=el('input');arrivalInput.type='text';arrivalInput.value=state.arrival.join(', ');arrivalInput.style.width='170px';labelControl('Pořadí příchozích částí (1–4)',arrivalInput);
  const shuffle=button('Zamíchat pořadí'),assemble=button('Složit podle pořadí');
  on(router2,'change',()=>{state={...state,router2Online:router2.checked};render();});on(router3,'change',()=>{state={...state,router3Online:router3.checked};render();});
  on(arrivalInput,'input',()=>{try{const raw=arrivalInput.value.trim();if(raw&&!/^[1-4](?:\s*,\s*[1-4])*$/.test(raw))fail();state={...state,arrival:arrivalOrder(raw?raw.split(',').map(Number):[])};arrivalInput.setAttribute('aria-invalid','false');assembled=false;render();}catch{arrivalInput.setAttribute('aria-invalid','true');error('Zadej nejvýše čtyři různá čísla 1 až 4 oddělená čárkou, například 3,1,4,2.');}});
  on(shuffle,'click',()=>{if(arrivalInput.getAttribute('aria-invalid')==='true')return;const a=state.arrival;state={...state,arrival:a.length===4?[a[2],a[0],a[3],a[1]]:a.length>1?[...a.slice(1),a[0]]:[...a]};arrivalInput.value=state.arrival.join(', ');assembled=false;render();});
  on(assemble,'click',()=>{if(arrivalInput.getAttribute('aria-invalid')==='true')return;assembled=true;render();});
 }
 on(reset,'click',()=>{state=normalizeNetworkingOptions(initial);assembled=false;if(printerInput){printerInput.value=String(state.wiredPrinters);portSelect.value=String(state.mainPorts);}else{router2.checked=state.router2Online;router3.checked=state.router3Online;arrivalInput.value=state.arrival.join(', ');arrivalInput.setAttribute('aria-invalid','false');}render();});
 reset.style.minHeight='44px';reset.style.whiteSpace='normal';actions.append(reset);
 root.append(el('p',state.mode==='lan'?'Měň rozdělení tiskáren a kapacitu switche. Model zachovává požadavky úlohy: dvě učebny po 25 PC,25 Wi-Fi notebooků,10 tiskáren a připojení k Internetu.':'Vypni router a najdi zbývající cestu podle konkrétního schématu. Pak zkoušej pořadí čtyř ilustračních částí zprávy; chybějící část se nevymýšlí.'),controls,actions,svg,status);container.append(root);render();
 return ()=>{if(disposed)return;disposed=true;for(const remove of listeners.splice(0))remove();root.remove();};
}
