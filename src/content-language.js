/** Authored learning content policy; application navigation remains Czech.
 * Exact subject IDs only. Grammar and writing are reserved for future courses.
 * Original source quotations and bilingual vocabulary remain verbatim: this is
 * explicit reviewed metadata, never a heuristic based on spelling or ASCII.
 */
export const contentLanguages=Object.freeze({
 'area-studies':'en','american-literature':'en',law:'en',sociology:'en',grammar:'en',writing:'en',
});
export function validateContentLanguage(content,{subject=content.subject,kind='content'}={}){
 if(content.language!==undefined&&!['cs','en'].includes(content.language))throw new Error(`invalid_${kind}_language`);
 const required=contentLanguages[subject];
 if(required&&content.language!==required)throw new Error(`${kind}_language_policy_mismatch: ${subject} requires ${required}`);
 return content;
}
