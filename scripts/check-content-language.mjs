/** Offline language and registry guard, including stale/historical assignments. */
import {readdir,readFile} from 'node:fs/promises';
import {fileURLToPath,pathToFileURL} from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
import {validateContentLanguage} from '../src/content-language.js';
const root=fileURLToPath(new URL('../',import.meta.url));
const order=rows=>[...rows].sort((a,b)=>a.assignmentId.localeCompare(b.assignmentId)||a.version.localeCompare(b.version));
export async function checkAssignmentLanguages(directory=root,{registry,log=true}={}){
 const folder=path.join(directory,'modules/course-notes/assignments');
 const records=[],preparations=[];
 for(const name of (await readdir(folder)).filter(name=>name.endsWith('.json')).sort()){
  const data=JSON.parse(await readFile(path.join(folder,name),'utf8'));
  assert.equal(data.schema,1,`${name}: unsupported assignment schema`);
  assert.ok(Array.isArray(data.records),`${name}: missing records`);
  assert.ok(data.preparations===undefined||Array.isArray(data.preparations),`${name}: invalid preparations`);
  for(const [kind,rows] of [['assignment',data.records],['assignment_preparation',data.preparations||[]]]){
   for(const record of rows)validateContentLanguage(record,{kind});
  }
  records.push(...data.records);preparations.push(...(data.preparations||[]));
 }
 const browser=registry||await import(pathToFileURL(path.join(directory,'src/assignment-content.js')).href);
 assert.deepEqual(order(browser.reviewedAssignmentContent),order(records),'Browser assignment registry differs from canonical JSON');
 assert.deepEqual(order(browser.reviewedAssignmentPreparations),order(preparations),'Browser preparation registry differs from canonical JSON');
 if(log)console.log(`Checked content language and registry equality for all ${records.length} assignment versions and ${preparations.length} preparations.`);
 return {records:records.length,preparations:preparations.length};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))await checkAssignmentLanguages();
