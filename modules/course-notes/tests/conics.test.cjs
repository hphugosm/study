const test=require('node:test'),assert=require('node:assert/strict');
const api=()=>import('../conics.js');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
test('ellipse distance definition, translated equation and major-axis foci agree in both orientations',async()=>{
 const {evaluateConics:e}=await api();
 for(const orientation of ['horizontal','vertical'])for(const [a,b]of [[5,3],[2,2],[6,.25]])for(const t of [0,37,90,183,270,360]){
  const r=e({shape:'ellipse',m:2,n:-1,a,b,orientation,t});
  const [x,y]=r.point.map((v,i)=>v-[2,-1][i]);
  near(orientation==='horizontal'?x*x/(a*a)+y*y/(b*b):y*y/(a*a)+x*x/(b*b),1);
  near(dist(r.point,r.foci[0])+dist(r.point,r.foci[1]),2*a);near(r.e*r.e,a*a-b*b);
  near(r.foci[0][orientation==='horizontal'?1:0],orientation==='horizontal'?-1:2);
 }
});
test('hyperbola positive and negative branches satisfy signed equation and absolute focal difference',async()=>{
 const {evaluateConics:e}=await api();
 for(const orientation of ['horizontal','vertical'])for(const sign of [-1,1])for(const t of [0,90,180,270,360]){
  const r=e({shape:'hyperbola',m:-2,n:3,a:3,b:4,orientation,sign,t}),[x,y]=r.point.map((v,i)=>v-[-2,3][i]);
  near(orientation==='horizontal'?x*x/9-y*y/16:y*y/9-x*x/16,1);
  near(Math.abs(dist(r.point,r.foci[0])-dist(r.point,r.foci[1])),6);near(r.e,5);
  assert.equal(Math.sign(orientation==='horizontal'?x:y),sign);
 }
});
test('parabola uses full focus-directrix p: focal distance p/2 and equal point distances for all directions',async()=>{
 const {evaluateConics:e}=await api();
 for(const orientation of ['horizontal','vertical'])for(const sign of [-1,1])for(const p of [.25,2,6])for(const t of [0,90,180,270,360]){
  const r=e({shape:'parabola',m:2,n:-1,p,orientation,sign,t}),[x,y]=r.point.map((v,i)=>v-[2,-1][i]);
  near(orientation==='horizontal'?y*y:x*x,2*sign*p*(orientation==='horizontal'?x:y));
  const directrix=(orientation==='horizontal'?2:-1)+r.directrixOffset;
  near(dist(r.center,r.foci[0]),p/2);near(dist(r.point,r.foci[0]),Math.abs(r.point[orientation==='horizontal'?0:1]-directrix));
  near(r.distances[0],r.distances[1]);
 }
});
test('circle retains radius under translation and orientation; normalization rejects coercible and unsafe values',async()=>{
 const {evaluateConics:e,normalizeConicsOptions:n}=await api();
 for(const t of [0,40,90,240,360]){const r=e({shape:'circle',m:3,n:-3,a:6,t,orientation:'vertical'});near(dist(r.point,r.center),6);near(r.constant,6);}
 for(const value of [null,[],{shape:['ellipse']},{shape:{toString:()=> 'circle'}},{shape:'__proto__'},{shape:'unknown'},{m:'1'},{a:0},{a:Infinity},{b:NaN},{p:.1},{m:4},{t:361},{orientation:'diagonal'},{sign:0},{shape:'ellipse',a:1,b:2},{extra:true}])assert.throws(()=>n(value),TypeError);
 const source=Object.freeze({shape:'parabola',p:4});assert.notEqual(n(source),source);assert.equal(n(source).p,4);
});
class Element extends EventTarget{
 constructor(tag,doc){super();this.tagName=tag;this.ownerDocument=doc;this.children=[];this.attributes={};this.style={};this.textContent='';}
 append(...nodes){for(const node of nodes){node.parent=this;this.children.push(node);}}
 setAttribute(k,v){this.attributes[k]=String(v);}getAttribute(k){return this.attributes[k]??null;}removeAttribute(k){delete this.attributes[k];}
 replaceChildren(...nodes){this.children=[];this.append(...nodes);}remove(){if(this.parent)this.parent.children=this.parent.children.filter(n=>n!==this);}
}
const find=(n,p)=>[...(p(n)?[n]:[]),...n.children.flatMap(c=>find(c,p))];
const text=n=>[n.textContent,...n.children.map(text)].join(' ');
test('native labelled controls recover from invalid input, reset, and remove listeners on cleanup',async()=>{
 const {mountConics}=await api(),doc={};doc.createElement=t=>new Element(t,doc);doc.createElementNS=(_,t)=>new Element(t,doc);const host=doc.createElement('main');const cleanup=mountConics(host),root=host.children[0];
 const inputs=find(root,n=>n.tagName==='input'),a=inputs.find(n=>n.id.endsWith('-a')),shape=find(root,n=>n.tagName==='select'&&n.id.endsWith('-shape'))[0],svg=find(root,n=>n.tagName==='svg')[0],status=find(root,n=>n.attributes['aria-live']==='polite')[0];
 assert.ok(inputs.every(n=>n.id));assert.equal(svg.getAttribute('viewBox'),'0 0 480 480');assert.match(svg.getAttribute('aria-label'),/stejné měřítko/);
 a.value='';a.dispatchEvent(new Event('input'));assert.equal(svg.style.display,'none');assert.equal(a.getAttribute('aria-invalid'),'true');
 a.value='5';a.dispatchEvent(new Event('input'));assert.equal(svg.style.display,'block');assert.equal(a.getAttribute('aria-invalid'),null);
 shape.value='parabola';shape.dispatchEvent(new Event('change'));assert.match(text(status),/p\/2/);
 const reset=find(root,n=>n.tagName==='button')[0];assert.equal(reset.type,'button');reset.dispatchEvent(new Event('click'));assert.equal(shape.value,'ellipse');assert.equal(a.value,'3');
 const before=text(status);cleanup();cleanup();assert.equal(host.children.length,0);a.value='6';a.dispatchEvent(new Event('input'));shape.value='circle';shape.dispatchEvent(new Event('change'));reset.dispatchEvent(new Event('click'));assert.equal(text(status),before);
});
