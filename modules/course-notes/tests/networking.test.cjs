const test=require('node:test'),assert=require('node:assert/strict');
const api=()=>import('../networking.js');
class Element extends EventTarget{
 constructor(tag,doc){super();this.tagName=tag;this.ownerDocument=doc;this.children=[];this.attributes={};this.style={};this.textContent='';}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n);}}
 setAttribute(k,v){this.attributes[k]=String(v);}getAttribute(k){return this.attributes[k]??null;}
 replaceChildren(...nodes){this.children=[];this.append(...nodes);}remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);}
}
const document=()=>{const d={createElement:t=>new Element(t,d),createElementNS:(_,t)=>new Element(t,d)};return d;};
const text=n=>[n.textContent,...n.children.map(text)].join(' ');
const find=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(x=>find(x,p))];
test('LAN port budget includes every wired endpoint and uplink at capacity boundaries',async()=>{
 const {evaluateLan:e}=await api();const defaultModel=e();assert.equal(defaultModel.requiredPorts,9);assert.equal(defaultModel.freePorts,15);assert.equal(defaultModel.labPorts,26);assert.equal(defaultModel.labFreePorts,22);
 for(const [p,need]of [[1,5],[4,8],[5,9],[9,13]])for(const mainPorts of [8,16,24]){const r=e({wiredPrinters:p,mainPorts});assert.equal(r.requiredPorts,need);assert.equal(r.enoughPorts,need<=mainPorts);assert.equal(r.freePorts,mainPorts-need);assert.equal(r.wirelessPrinters,10-p);assert.equal(r.endDevices,85);}
});
test('packet model follows only explicit slide18 edges and reports no path for both failures',async()=>{
 const {evaluateRoute:e}=await api();assert.deepEqual(e().route,['A','R1','R2','R4','B']);assert.deepEqual(e({mode:'packets',router2Online:false}).route,['A','R1','R3','R4','B']);assert.deepEqual(e({mode:'packets',router3Online:false}).route,['A','R1','R2','R4','B']);assert.equal(e({mode:'packets',router2Online:false,router3Online:false}).route,null);
});
test('fragment assembly preserves arrival, orders only present parts and never invents a missing part',async()=>{
 const {assembleFragments:a}=await api(),input=[3,1,4,2],r=a(input);assert.deepEqual(r.arrival,input);assert.deepEqual(r.ordered,[1,2,3,4]);assert.deepEqual(input,[3,1,4,2]);assert.equal(r.complete,true);
 assert.deepEqual(a([3,1]).missing,[2,4]);assert.deepEqual(a([3,1]).ordered,[1,3]);assert.equal(a([]).complete,false);
 for(const x of [null,'1234',[1,1],[0,2],[1,2,3,5],[1,2,3,4,1],[1,,3],[1,'2'],[NaN]])assert.throws(()=>a(x),TypeError);
});
test('network descriptors reject unknown modes, cross-mode fields, coercion and sparse arrival',async()=>{
 const {normalizeNetworkingOptions:n}=await api();for(const x of [null,[],{mode:'ip'},{wiredPrinters:0},{wiredPrinters:10},{wiredPrinters:2.5},{wiredPrinters:'5'},{mainPorts:32},{extra:true},{mode:'lan',arrival:[1]},{mode:'packets',mainPorts:24},{mode:'packets',router2Online:'false'},{mode:'packets',arrival:[1,,3]}])assert.throws(()=>n(x),TypeError);
 const arrival=[1,3],r=n({mode:'packets',arrival});arrival[0]=4;assert.deepEqual(r.arrival,[1,3]);
});
test('LAN controls recalculate, mark insufficient capacity and reset without retained listeners',async()=>{
 const {mountNetworking:m}=await api(),doc=document(),host=doc.createElement('main'),cleanup=m(host),root=host.children[0],status=find(root,n=>n.attributes['aria-live']==='polite')[0],slider=find(root,n=>n.type==='range')[0],select=find(root,n=>n.tagName==='select')[0];
 assert.match(text(status),/9 portů/);select.value='8';select.dispatchEvent(new Event('change'));assert.match(text(status),/nestačí/);assert.match(text(status),/chybí 1/);
 slider.value='4';slider.dispatchEvent(new Event('input'));assert.match(text(status),/stačí/);assert.match(text(status),/zbývá 0/);
 find(root,n=>n.tagName==='button')[0].dispatchEvent(new Event('click'));assert.equal(slider.value,'5');assert.equal(select.value,'24');assert.match(text(root),/skutečný počet AP/);
 const before=text(status);cleanup();cleanup();slider.value='9';slider.dispatchEvent(new Event('input'));assert.equal(host.children.length,0);assert.equal(text(status),before);
});
test('packet controls keep invalid input visible until corrected and distinguish route loss from assembly',async()=>{
 const {mountNetworking:m}=await api(),doc=document(),host=doc.createElement('main'),cleanup=m(host,{mode:'packets'}),root=host.children[0],status=find(root,n=>n.attributes['aria-live']==='polite')[0],inputs=find(root,n=>n.tagName==='input'),svg=find(root,n=>n.tagName==='svg')[0],buttons=find(root,n=>n.tagName==='button');
 const [r2,r3,arrival]=inputs;arrival.value='1,1';arrival.dispatchEvent(new Event('input'));assert.equal(arrival.getAttribute('aria-invalid'),'true');assert.equal(svg.style.display,'none');r2.checked=false;r2.dispatchEvent(new Event('change'));assert.equal(svg.style.display,'none');assert.match(text(status),/různá čísla/);
 arrival.value='3,1';arrival.dispatchEvent(new Event('input'));assert.match(text(status),/Chybí části: 2, 4/);buttons[1].dispatchEvent(new Event('click'));assert.doesNotMatch(text(status),/Počítačové sítě posílají pakety/);
 arrival.value='3,1,4,2';arrival.dispatchEvent(new Event('input'));r3.checked=false;r3.dispatchEvent(new Event('change'));assert.match(text(status),/není cesta/);buttons[1].dispatchEvent(new Event('click'));assert.match(text(status),/Počítačové sítě posílají pakety/);assert.match(text(status),/ne skutečné hlavičky IP/);assert.match(text(status),/ne simulaci TCP/);
 buttons[0].dispatchEvent(new Event('click'));assert.notEqual(arrival.value,'3, 1, 4, 2');buttons[2].dispatchEvent(new Event('click'));assert.equal(r2.checked,true);assert.equal(r3.checked,true);assert.equal(arrival.value,'3, 1, 4, 2');const before=text(status);cleanup();cleanup();arrival.value='1';arrival.dispatchEvent(new Event('input'));assert.equal(text(status),before);
});
test('registry validates and mounts networking modes without adding external state',async()=>{
 const {validateInteraction:v,mountInteraction:m}=await import('../interactions.js');assert.deepEqual(v({kind:'networking',title:'Síť'}).defaults,{mode:'lan',wiredPrinters:5,mainPorts:24});assert.throws(()=>v({kind:'networking',title:'Síť',defaults:{mode:'unknown'}}));const d=document(),host=d.createElement('main'),cleanup=m(host,{kind:'networking',title:'Síť',defaults:{mode:'packets'}});assert.equal(host.children.length,1);cleanup();assert.equal(host.children.length,0);
});


test('shuffle preserves exactly the received fragments, including incomplete and empty input; only reset restores initial parts',async()=>{
 const {mountNetworking:m}=await api(),doc=document(),host=doc.createElement('main'),cleanup=m(host,{mode:'packets'}),root=host.children[0],arrival=find(root,n=>n.tagName==='input'&&n.type==='text')[0],buttons=find(root,n=>n.tagName==='button'),status=find(root,n=>n.attributes['aria-live']==='polite')[0];
 for(const values of [[3,1,2],[3,1],[2],[]]){
  arrival.value=values.join(', ');arrival.dispatchEvent(new Event('input'));
  for(let i=0;i<4;i++){buttons[0].dispatchEvent(new Event('click'));const actual=arrival.value.trim()?arrival.value.split(',').map(Number):[];assert.deepEqual([...actual].sort((a,b)=>a-b),[...values].sort((a,b)=>a-b));buttons[1].dispatchEvent(new Event('click'));assert.match(text(status),/Chybí části/);assert.doesNotMatch(text(status),/Počítačové sítě posílají pakety/);}
 }
 arrival.value='1,1';arrival.dispatchEvent(new Event('input'));const before=text(status);buttons[0].dispatchEvent(new Event('click'));assert.equal(arrival.value,'1,1');assert.equal(arrival.getAttribute('aria-invalid'),'true');assert.equal(text(status),before);
 buttons[2].dispatchEvent(new Event('click'));assert.equal(arrival.value,'3, 1, 4, 2');assert.equal(arrival.getAttribute('aria-invalid'),'false');buttons[1].dispatchEvent(new Event('click'));assert.match(text(status),/Počítačové sítě posílají pakety/);cleanup();
});
