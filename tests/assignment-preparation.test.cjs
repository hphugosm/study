const test=require('node:test');const assert=require('node:assert/strict');
const H=c=>c.repeat(64);
const row={id:H('a'),kind:'assignment',version:H('b'),subject:'chemistry',topic:'topic',title:'Pokus',due:1795897500};
const source={sourceId:H('c'),sha256:H('d'),url:`https://github.com/hphugosm/study/releases/download/studylo-materials-v1/${H('d')}.docx`};
const unit={id:'unit',subjectId:'chemistry',topicId:'topic',materials:[source]};
const ref={id:H('c'),sha256:H('d'),page:1,locator:'pracovní list, vykreslená strana 1'};
const preparation={assignmentId:row.id,version:row.version,subject:'chemistry',topic:'topic',scope:'attachment-study-preparation',reviewed:true,reviewed_on:'2026-11-16',title:'Studijní příprava',description:'Teorie a protokol; vlastní pozorování doplň.',source_refs:[ref],downloads:[{id:'protocol',title:'Protokol k doplnění',format:'docx',url:`https://github.com/hphugosm/study/releases/download/studylo-learning-v1/${H('e')}.docx`,sha256:H('e'),size:100,source_refs:[ref]}]};
async function tasks(entry=row,record=preparation,target=unit){const {assignmentsForUnit}=await import('../src/assignments.js');return assignmentsForUnit(target,{units:[target],feed:[entry],details:[],preparations:[record],now:0});}
test('attachment preparation leaves the unread full prompt and finished solution absent',async()=>{const [task]=await tasks();assert.equal(task.prompt,null);assert.equal(task.solution,undefined);assert.deepEqual(task.solutions,[]);assert.equal(task.preparation.downloads[0].title,'Protokol k doplnění');assert.match(task.preparation.description,/vlastní pozorování/);});
test('changed assignment version and foreign topic never inherit a previous preparation',async()=>{assert.equal((await tasks({...row,version:H('f')}))[0].preparation,undefined);assert.equal((await tasks(row,{...preparation,topic:'other'}))[0].preparation,undefined);});
test('preparation rejects unreviewed content, full-prompt fields and unapproved source identities',async()=>{for(const changes of [{reviewed:false},{scope:'finished-homework'},{prompt:'Invented prompt'},{source_refs:[{...ref,sha256:H('f')}]}])await assert.rejects(tasks(row,{...preparation,...changes}));});
test('preparation files retain canonical immutable URLs and exact source subsets',async()=>{for(const file of [{...preparation.downloads[0],url:'https://example.com/file.docx'},{...preparation.downloads[0],source_refs:[{id:H('f'),sha256:H('f')}]}])await assert.rejects(tasks(row,{...preparation,downloads:[file]}));});
test('reviewed denaturation prompt requires a real photo without turning preparation into a finished experiment',async()=>{
 const {readFile}=require('node:fs/promises');const {units}=await import('../src/data.js');const {assignmentsForUnit}=await import('../src/assignments.js');
 const feed=JSON.parse(await readFile(new URL('../modules/moodle-sync/feed.json','file://'+__filename)));
 const manifest=JSON.parse(await readFile(new URL('../modules/course-notes/learning-assets.json','file://'+__filename)));
 const topic=units.find(u=>u.id==='moodle-chemistry-7c81652c3859af6be5d57780191a659f');
 const task=assignmentsForUnit(topic,{units,feed}).find(t=>t.preparation);assert.ok(task);
 assert.match(task.prompt,/Pokud zkusíte pokus doma, výsledek vyfoťte/);
 assert.equal(task.solution,null);assert.deepEqual(task.solutions,[]);
 assert.match(task.preparation.description,/fotografii skutečného výsledku/);
 assert.match(task.preparation.description,/pět pozorování, závěr a fotografii doplň/);
 for(const file of task.preparation.downloads){const asset=manifest.assets.find(a=>a.name===file.sha256+'.docx');assert.equal(asset.kind,'solution');assert.equal(asset.size,file.size);assert.ok(file.source_refs.every(r=>asset.source_sha256s.includes(r.sha256)));}
});

test('preparation output never forwards unexpected download metadata',async()=>{const file={...preparation.downloads[0],unexpected:'ignored'};const [task]=await tasks(row,{...preparation,downloads:[file]});assert.equal('unexpected' in task.preparation.downloads[0],false);});

test('partial protocol is marked as preparation in both task and notes downloads',async()=>{const {readFile}=require('node:fs/promises');const {validateContent}=await import('../modules/course-notes/index.js');const content=JSON.parse(await readFile(new URL('../modules/course-notes/content/chemistry/section-7c81652c3859af6be5d57780191a659f.json','file://'+__filename)));const file=content.lessons.flatMap(l=>l.solutions||[]).find(s=>s.sha256==='0121bd65d80461fb15d2b266ae37245fdabe980ade235cf3738fb2ac7b78185c');assert.equal(file.preparation,true);validateContent(content);file.preparation='true';assert.throws(()=>validateContent(content),/invalid_preparation_flag/);});

function pairedPreparation(){return {...structuredClone(preparation),language:'en',items:[{id:'q-2',prompt:'Second original question?',answer:'Second answer.',explanation:'Its explanation.',source_refs:[{...ref}]},{id:'q-1',prompt:'First original question?',answer:'First answer.',source_refs:[{...ref}]}]};}
test('attachment question pairs preserve authored order and remain separate from the unread Moodle assignment',async()=>{
 const record=pairedPreparation(),[task]=await tasks(row,record);
 assert.deepEqual(task.preparation.items,record.items);assert.deepEqual(task.preparation.items.map(i=>i.id),['q-2','q-1']);
 assert.equal(task.items,undefined);assert.equal(task.prompt,null);assert.equal(task.solution,undefined);assert.deepEqual(task.solutions,[]);
 assert.equal((await tasks({...row,version:H('f')},record))[0].preparation,undefined);
});
test('attachment pairs reject malformed items and text using the same reviewed-item contract',async()=>{
 const changes=[r=>r.items=null,r=>r.items=[],r=>r.items=Array.from({length:101},(_,i)=>({...r.items[0],id:'q-'+i})),r=>r.items[1].id=r.items[0].id,r=>r.items[0].id='Q_1',r=>r.items[0].answer='',r=>r.items[0].prompt='<b>Question</b>',r=>r.items[0].explanation='\u0000',r=>r.items[0].unknown='value',r=>r.items[0]=null,r=>r.items[0].source_refs=[],r=>r.items[0].source_refs[0].sha256=H('f'),r=>r.items[0].source_refs[0].id=H('f'),r=>r.items[0].source_refs[0].page=0,r=>r.items[0].source_refs[0].extra='unknown'];
 for(const mutate of changes){const record=pairedPreparation();mutate(record);await assert.rejects(tasks(row,record));}
});
test('item provenance must belong to preparation references, even when another source is approved for the topic',async()=>{
 const other={sourceId:H('f'),sha256:H('9'),url:`https://github.com/hphugosm/study/releases/download/studylo-materials-v1/${H('9')}.pdf`},target={...unit,materials:[source,other]},record=pairedPreparation();
 record.items[0].source_refs=[{id:other.sourceId,sha256:other.sha256}];await assert.rejects(tasks(row,record,target),/assignment_review_provenance_mismatch/);
 await assert.rejects(tasks(row,pairedPreparation(),{...unit,materials:[{...source,sha256:H('8')}]}),/assignment_review_provenance_mismatch/);
});
class PreparationElement extends EventTarget{
 constructor(tag){super();this.tagName=tag;this.children=[];this.dataset={};this.attributes={};}
 append(...items){for(const item of items){this.children.push(item);if(item&&typeof item==='object')item.parentNode=this;}}
 replaceChildren(...items){this.children=[];this.append(...items);}
 setAttribute(key,value){this.attributes[key]=value;}
 remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(item=>item!==this);}
}
test('attachment answers and explanations render inside preparation while the original assignment remains missing',async()=>{
 const {mountAssignments}=await import('../src/assignments.js'),previous=global.document;
 global.document={createElement:tag=>new PreparationElement(tag)};
 try{
  const record=pairedPreparation(),host=new PreparationElement('div'),all=n=>[n,...n.children.filter(v=>typeof v==='object').flatMap(all)];
  const cleanup=await mountAssignments(host,{unit,details:[],preparations:[record],resourceAssignments:[],fetcher:async()=>({ok:true,json:async()=>({schema:1,entries:[row]})})});
  const nodes=all(host),support=nodes.find(n=>n.className==='task-preparation');
  assert.equal(support.lang,'en');assert.equal(support.dataset.scope,'attachment-study-preparation');assert.equal(support.attributes['aria-label'],'Attachment study preparation');
  const pairs=support.children.filter(n=>n.className==='task-answer-item');assert.equal(pairs.length,2);
  assert.deepEqual(pairs.map(p=>p.dataset.itemId),record.items.map(i=>i.id));
  for(const [index,pair]of pairs.entries()){
   assert.equal(pair.children[0].textContent,record.items[index].prompt);
   assert.equal(pair.children[1].children[0].textContent,'Model answer');assert.equal(pair.children[1].children[1].textContent,record.items[index].answer);
  }
  assert.equal(pairs[0].children[2].children[0].textContent,'Explanation');assert.equal(pairs[0].children[2].children[1].textContent,record.items[0].explanation);
  assert.equal(pairs[1].children.length,2);
  assert.equal(nodes.some(n=>n.className==='task-worked-assignment'||n.className==='task-text-solution'),false);
  assert.match(nodes.find(n=>n.className==='task-summary').children[1].textContent,/Úplné zadání zatím není zveřejněné/);
  assert.ok(nodes.some(n=>n.className==='task-solution-missing'));assert.equal(nodes.filter(n=>n.className==='task-download').length,1);
  cleanup();assert.equal(host.children.length,0);
 }finally{global.document=previous;}
});
