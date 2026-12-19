const test=require('node:test'),assert=require('node:assert/strict');
const api=()=>import('../src/assignments.js');
const h=c=>c.repeat(64),ref=(id,sha)=>({id:h(id),sha256:h(sha)});
function fixture(){
 const refs=[ref('a','b'),ref('c','d'),ref('e','f')];
 const record={source_id:h('a'),sha256:h('b'),subject:'law',topic:'international-law',reviewed:true,reviewed_on:'2026-12-18',language:'en',title:'Court worksheet',prompt:'Answer the following questions in order.',steps:['Read the case.'],blocker:'The EU and Ethiopian case facts are missing; no factual conclusion is supplied.',source_refs:refs,
 items:[{id:'question-1',prompt:'Which court hears the case?',answer:'The model answer follows the supplied facts.',explanation:'Jurisdiction depends on those facts.',source_refs:[refs[1],refs[2]]}],solutions:['docx','pdf'].map((format,i)=>({id:'worked-'+format,title:'Worked worksheet',format,sha256:h(i?'2':'1'),size:123,url:`https://github.com/hphugosm/study/releases/download/studylo-learning-v1/${h(i?'2':'1')}.${format}`,source_refs:refs}))};
 const unit={id:'law-resource',origin:'moodle',listed_current:true,available:true,subjectId:record.subject,topicId:record.topic,materials:refs.map((r,i)=>({sourceId:r.id,sha256:r.sha256,url:`https://github.com/hphugosm/study/releases/download/studylo-materials-v1/${r.sha256}.${['docx','docx','pptx'][i]}`}))};
 const entries=refs.map(r=>({kind:'file',id:r.id,sha256:r.sha256,subject:record.subject,topic:record.topic,title:'Source'}));return {record,unit,entries};
}
const options=f=>({resourceAssignments:[f.record],feed:f.entries,details:[],preparations:[]});
test('document model answers and completed files use all exact topic sources with honest missing facts and no invented activity/date',async()=>{const {assignmentsForUnit:a,validateResourceAssignment:v}=await api(),f=fixture(),[task]=a(f.unit,options(f));assert.equal(task.id,'resource-'+f.record.source_id);assert.equal(task.deadline,null);assert.equal(task.version,undefined);assert.equal(task.origin,'reviewed-resource');assert.deepEqual(task.items,f.record.items);assert.deepEqual(task.solutions,f.record.solutions);assert.equal(task.blocker,f.record.blocker);assert.deepEqual(v(f.record).source_refs,f.record.source_refs);
 // Standalone validation cannot accept a record with its primary identity omitted.
 assert.throws(()=>v({...f.record,source_refs:f.record.source_refs.slice(1)}));
 for(const field of ['items','solutions']){const changed=structuredClone(f.record);changed[field][0].source_refs=[ref('3','4')];assert.throws(()=>v(changed));}
 for(const patch of [{due:123},{version:h('a')},{blocker:''},{items:[]},{solutions:[{...f.record.solutions[0],url:'https://example.org/result.pdf'}]},{solutions:[{...f.record.solutions[0],sha256:h('8')}]},{items:[{...f.record.items[0],answer:'<script>bad</script>'}]}])assert.throws(()=>v({...f.record,...patch}));
});
test('every extra citation is checked against real topic materials and held or changed feed sources fail closed',async()=>{const {assignmentsForUnit:a}=await api();for(const mutate of [f=>f.unit.materials.pop(),f=>f.unit.materials[1].sha256=h('9'),f=>f.unit.materials[2].url='https://example.org/unapproved.pptx',f=>f.entries[1].policy_excluded=true,f=>f.entries[2].available=false,f=>f.entries[1].sha256=h('9'),f=>f.entries[2].topic='other',f=>f.entries.shift()]){const f=fixture();mutate(f);assert.deepEqual(a(f.unit,options(f)),[]);}
 // Approved manually sanitized topic references need not masquerade as raw Moodle entries.
 const f=fixture();f.entries=f.entries.slice(0,1);assert.equal(a(f.unit,options(f)).length,1);
});
class Element extends EventTarget{constructor(tag){super();this.tagName=tag;this.children=[];this.dataset={};}append(...items){for(const item of items){this.children.push(item);if(item&&typeof item==='object')item.parentNode=this;}}replaceChildren(...items){this.children=[];this.append(...items);}setAttribute(){}remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(n=>n!==this);}}
const all=n=>[n,...n.children.filter(x=>typeof x==='object').flatMap(all)];
test('existing task UI shows original instructions, blocker, each answer and safe completed downloads together',async()=>{const {mountAssignments:m}=await api(),f=fixture(),previous=global.document;global.document={createElement:tag=>new Element(tag)};try{const host=new Element('div'),calls=[];const cleanup=await m(host,{unit:f.unit,resourceAssignments:[f.record],fetcher:async(url,opts)=>{calls.push([String(url),opts]);return {ok:true,json:async()=>({schema:1,entries:f.entries})};}});const nodes=all(host);assert.equal(calls.length,1);assert.equal(calls[0][1].credentials,'omit');assert.equal(nodes.find(n=>n.className==='task-summary').children[1].textContent,f.record.prompt);assert.equal(nodes.find(n=>n.className==='task-inputs-needed').children[1].textContent,f.record.blocker);assert.equal(nodes.filter(n=>n.className==='task-answer-item').length,1);assert.equal(nodes.find(n=>n.className==='task-model-answer').children[1].textContent,f.record.items[0].answer);assert.equal(nodes.find(n=>n.className==='task-answer-explanation').children[1].textContent,f.record.items[0].explanation);assert.deepEqual(nodes.filter(n=>n.className==='task-download').map(n=>n.href),f.record.solutions.map(s=>s.url));assert.ok(nodes.filter(n=>n.className==='task-download').every(n=>n.rel==='noopener noreferrer'));assert.equal(nodes.some(n=>n.className==='task-solution-missing'),false);cleanup();assert.equal(host.children.length,0);}finally{global.document=previous;}});
test('manual primary requires actual approved catalog kind and still rejects withdrawn or conflicting feed evidence',async()=>{const {assignmentsForUnit:a,validateResourceAssignment:v}=await api();const f=fixture();f.entries=[];assert.deepEqual(a(f.unit,options(f)),[]);f.unit.materials[0].sourceKind='moodle-archive';assert.deepEqual(a(f.unit,options(f)),[]);f.unit.materials[0].sourceKind='manual';assert.equal(a(f.unit,options(f)).length,1);assert.throws(()=>v({...f.record,sourceKind:'manual'}));for(const mutate of [g=>g.unit.materials[0].url='https://example.org/worksheet.docx',g=>g.unit.materials.pop(),g=>g.unit.materials[0].sha256=h('9'),g=>g.unit.available=false,g=>g.entries=[{kind:'file',id:g.record.source_id,sha256:g.record.sha256,subject:g.record.subject,topic:g.record.topic,policy_excluded:true}],g=>g.entries=[{kind:'file',id:g.record.source_id,sha256:h('9'),subject:g.record.subject,topic:g.record.topic}],g=>g.entries=[{kind:'file',id:g.record.source_id,sha256:g.record.sha256,subject:g.record.subject,topic:g.record.topic,available:false}]]){const g=structuredClone(f);mutate(g);assert.deepEqual(a(g.unit,options(g)),[]);}});

test('a completed document task may omit its blocker only with valid answers and completed files',async()=>{
 const {assignmentsForUnit:a,validateResourceAssignment:v}=await api(),f=fixture();delete f.record.blocker;
 const reviewed=v(f.record),[task]=a(f.unit,options(f));
 assert.equal(Object.hasOwn(reviewed,'blocker'),false);assert.equal(Object.hasOwn(task,'blocker'),false);
 assert.deepEqual(task.items,f.record.items);assert.deepEqual(task.solutions,f.record.solutions);assert.equal(task.deadline,null);assert.equal(task.version,undefined);
 for(const field of ['items','solutions']){const missing=structuredClone(f.record);delete missing[field];assert.throws(()=>v(missing),/incomplete_resource_assignment/);}
 assert.throws(()=>v({...f.record,solutions:[]}),/incomplete_resource_assignment/);
 for(const blocker of ['', '   ', '<script>bad</script>', null])assert.throws(()=>v({...f.record,blocker}));
 for(const mutate of [g=>g.entries[0].policy_excluded=true,g=>g.entries[0].available=false,g=>g.entries[0].sha256=h('9'),g=>g.unit.materials.pop()]){const changed=structuredClone(f);mutate(changed);assert.deepEqual(a(changed.unit,options(changed)),[]);}
});
test('a completed document task renders its answers and files without a missing-inputs or incomplete-solution notice',async()=>{
 const {mountAssignments:m}=await api(),f=fixture(),previous=global.document;delete f.record.blocker;
 global.document={createElement:tag=>new Element(tag)};
 try{const host=new Element('div');const cleanup=await m(host,{unit:f.unit,resourceAssignments:[f.record],fetcher:async()=>({ok:true,json:async()=>({schema:1,entries:f.entries})})});
  const nodes=all(host);assert.equal(nodes.find(n=>n.className==='task-summary').children[1].textContent,f.record.prompt);
  assert.equal(nodes.filter(n=>n.className==='task-answer-item').length,f.record.items.length);
  assert.deepEqual(nodes.filter(n=>n.className==='task-model-answer').map(n=>n.children[1].textContent),f.record.items.map(i=>i.answer));
  assert.deepEqual(nodes.filter(n=>n.className==='task-download').map(n=>n.href),f.record.solutions.map(s=>s.url));
  assert.equal(nodes.some(n=>n.className==='task-inputs-needed'||n.className==='task-solution-missing'),false);
  cleanup();assert.equal(host.children.length,0);
 }finally{global.document=previous;}
});
