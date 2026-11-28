const test=require('node:test'),assert=require('node:assert/strict');
const api=()=>import('../analytic-geometry.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,`${a} != ${b}`);
class Element extends EventTarget {
 constructor(tag,doc){super();this.tagName=tag;this.ownerDocument=doc;this.children=[];this.attributes={};this.style={};this.textContent='';}
 append(...nodes){for(const n of nodes){n.parent=this;this.children.push(n);}}
 setAttribute(k,v){this.attributes[k]=String(v);}getAttribute(k){return this.attributes[k]??null;}
 replaceChildren(...nodes){this.children=[];this.append(...nodes);}remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);}
}
const document=()=>{const d={createElement:t=>new Element(t,d),createElementNS:(_,t)=>new Element(t,d)};return d;};
const text=n=>[n.textContent,...n.children.map(text)].join(' ');
const find=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(x=>find(x,p))];
test('source 2D example keeps signed deltas, positive length and coordinate midpoint',async()=>{
 const {evaluateGeometry:e}=await api(),r=e();assert.deepEqual(r.delta,[5,-5]);assert.deepEqual(r.squared,[25,25]);assert.equal(r.squaredDistance,50);near(r.distance,5*Math.sqrt(2));assert.deepEqual(r.midpoint,[.5,-.5]);
});
test('source 3D example uses all three dimensions and halves each coordinate sum',async()=>{
 const {evaluateGeometry:e}=await api(),r=e({mode:'3d'});assert.deepEqual(r.a,[1,3,0]);assert.deepEqual(r.b,[-4,2,1]);assert.deepEqual(r.delta,[-5,-1,1]);near(r.distance,3*Math.sqrt(3));assert.deepEqual(r.midpoint,[-1.5,2.5,.5]);
 const z=e({mode:'3d',a:[0,0,0],b:[0,0,5]});assert.equal(z.distance,5);assert.deepEqual(z.midpoint,[0,0,2.5]);
});
test('distance is symmetric and translation invariant; midpoint handles same points and negatives',async()=>{
 const {evaluateGeometry:e}=await api();for(const mode of ['2d','3d']){const n=mode==='2d'?2:3,a=[-3,2,1].slice(0,n),b=[1,-4,5].slice(0,n),r=e({mode,a,b}),s=e({mode,a:b,b:a});near(r.distance,s.distance);assert.deepEqual(r.midpoint,s.midpoint);near(e({mode,a:a.map(x=>x+1),b:b.map(x=>x+1)}).distance,r.distance);const same=e({mode,a,b:a});assert.equal(same.distance,0);assert.deepEqual(same.midpoint,a);}
});
test('rejects malformed, sparse, nonfinite, dimension-mismatched coordinates without coercion or mutation',async()=>{
 const {normalizeGeometryOptions:n}=await api();for(const v of [null,[],{mode:'4d'},{mode:['2d']},{a:[1,2,3]},{a:[,2]},{a:['1',2]},{a:[NaN,2]},{a:[Infinity,2]},{b:[9,0]},{extra:true}])assert.throws(()=>n(v),TypeError);
 const a=[-2,2],b=[3,-3],r=n({a,b});a[0]=8;b[0]=8;assert.deepEqual(r.a,[-2,2]);assert.deepEqual(r.b,[3,-3]);
});
test('controls update formulas, guard invalid inputs, snap/reset and label 3D projection explicitly',async()=>{
 const {mountGeometry}=await api(),doc=document(),host=doc.createElement('main'),cleanup=mountGeometry(host);
 const root=host.children[0],mode=find(root,n=>n.tagName==='select')[0],svg=find(root,n=>n.tagName==='svg')[0],status=find(root,n=>n.attributes['aria-live']==='polite')[0];
 let inputs=find(root,n=>n.tagName==='input');assert.equal(inputs.length,4);assert.equal(inputs[0].getAttribute('aria-label'),'Bod A, souřadnice x');assert.match(text(status),/√50/);
 inputs[0].value='';inputs[0].dispatchEvent(new Event('input'));assert.equal(inputs[0].getAttribute('aria-invalid'),'true');assert.equal(svg.style.display,'none');assert.match(text(status),/Zadej všechny/);
 inputs[1].value='bad';inputs[1].dispatchEvent(new Event('input'));inputs[0].value='-1.6';inputs[0].dispatchEvent(new Event('input'));assert.equal(svg.style.display,'none');
 inputs[1].value='2';inputs[1].dispatchEvent(new Event('input'));assert.equal(svg.style.display,'block');assert.match(text(status),/4,6/);
 const buttons=find(root,n=>n.tagName==='button');buttons[0].dispatchEvent(new Event('click'));inputs=find(root,n=>n.tagName==='input');assert.equal(inputs[0].value,'-2');
 mode.value='3d';mode.dispatchEvent(new Event('change'));assert.equal(find(root,n=>n.tagName==='input').length,6);assert.match(svg.getAttribute('aria-label'),/izometrická/);assert.match(text(root),/nejsou skutečné prostorové/);
 buttons[1].dispatchEvent(new Event('click'));assert.equal(mode.value,'2d');assert.equal(find(root,n=>n.tagName==='input').length,4);assert.match(text(status),/√50/);
 const before=text(status);cleanup();cleanup();assert.equal(host.children.length,0);inputs[0].value='8';inputs[0].dispatchEvent(new Event('input'));mode.value='3d';mode.dispatchEvent(new Event('change'));assert.equal(text(status),before);
});
test('registry validates geometry and mounts without affecting existing types',async()=>{
 const {validateInteraction,mountInteraction}=await import('../interactions.js');const d=validateInteraction({kind:'analytic-geometry',title:'Souřadnice'});assert.deepEqual(d.defaults,{mode:'2d',a:[-2,2],b:[3,-3]});assert.throws(()=>validateInteraction({...d,defaults:{mode:'3d',a:[1,2]}}));const doc=document(),host=doc.createElement('main'),cleanup=mountInteraction(host,d);assert.equal(host.children.length,1);cleanup();assert.equal(host.children.length,0);
});
test('spatial fit bounds every actual component and symmetric axis without distorting isometry',async()=>{
 const {createSpatialProjection:p}=await api();
 for(const [a,b] of [[[-2,2,0],[3,-3,0]],[[1,3,0],[-4,2,1]],[[8,-8,8],[-8,8,-8]],[[0,0,0],[0,0,0]],[[-.1,.2,0],[.2,-.1,.3]]]){
  const fit=p({mode:'3d',a,b});assert.equal(fit.radius,Math.min(8,Math.max(2,Math.ceil(Math.max(...a.map(Math.abs),...b.map(Math.abs))+1))));
  for(const q of [...fit.axes,...fit.components,a,b,a.map((x,i)=>(x+b[i])/2)])for(const v of fit.project(q))assert.ok(v>=40-1e-9&&v<=400+1e-9,`${v} outside drawing bounds`);
  const origin=fit.project([0,0,0]),vectors=[[1,0,0],[0,1,0],[0,0,1]].map(q=>fit.project(q).map((x,i)=>x-origin[i]));
  const lengths=vectors.map(q=>Math.hypot(...q));near(lengths[0],lengths[1]);near(lengths[1],lengths[2]);
  for(const [i,j] of [[0,1],[0,2],[1,2]])near(vectors[i].reduce((s,x,k)=>s+x*vectors[j][k],0)/(lengths[i]*lengths[j]),-.5);
 }
 const small=p({mode:'3d',a:[-2,2,0],b:[3,-3,0]});assert.ok(small.scale>30,'Small example should fill more than the old 12px/unit sketch');
 assert.throws(()=>p({mode:'2d'}),TypeError);
});
