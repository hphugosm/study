# Úkoly u každého tématu

Společná záložka **Úkoly** od 11. 11. 2026 nahrazuje původní „Můj postup“. Je dostupná také u témat bez hotových výpisků a u původních interaktivních kategorií. Odkazy s `tab=progress` otevřou Úkoly; neznámá záložka přejde na Studovat. Otevření domácího úkolu z kalendáře směřuje rovnou na Úkoly.

Každá karta obsahuje název, doložený termín, rozbalovací zadání a dostupné studijní řešení. Hotové soubory jsou přístupné rovnou. Chybějící zadání, datum či řešení se výslovně uvedou. Starší termín neznamená, že uživatel nic neodevzdal. UI nečte známky, odevzdání ani osobní stav účtu a nic do Moodlu neposílá. Uložené znalosti uvnitř cvičení zůstávají zachované.

## Zdroje a přiřazení

- `src/assignments.js` načítá veřejný `modules/moodle-sync/feed.json` a vybírá pouze schválené položky `kind: assignment` s přesnou dvojicí `subject` a `topic`. Soubory se za úkoly nepovažují podle názvu.
- Původní kategorie zahrnují pouze výslovně přiřazené doplňky z `subject-layout.js`; souhrnná kategorie může zahrnout své vyjmenované jednotky. Nepřiřazuj automaticky všechny úkoly předmětu každému tématu.
- Výchozí export má 32 zkontrolovaných položek Moodlu ve 20 tématech; 24 má termín. Jde o dostupné školní záznamy včetně historických, ne tvrzení o 32 nových či neodevzdaných domácích úkolech. Tato metadata neobsahují plná zadání.
- Samostatně se zobrazí výslovné události `type: homework` z kalendáře. Záznam bez času zachová datum bez domyšlené hodiny.
- Uživatelem potvrzená aktivita s HEX maticí je doložená dvěma přesnými očištěnými sešity a čtyřmi ověřenými výsledky z existující lekce. Její termín není doložený. Tento konkrétní zdroj není zaměněný za jiný záznam `mod_assign`.

UTC sekundy z Moodlu se zobrazují pomocí `Europe/Prague`, tedy včetně skutečného letního času. Nejprve se řadí budoucí termíny, poté úkoly bez termínu a nakonec historické termíny od nejnovějšího. Neznámý termín je `null`, ne dnešní datum ani půlnoc.

## Doplnění celého zadání a řešení

Soukromý synchronizační projekt schvaluje přesnou verzi každého zveřejnitelného metadatového záznamu. Veřejná položka má neprůhledný `version`, který se změní při změně zdrojového zadání i při zachovaném názvu a datu. Neschválená nová verze se neexportuje.

Po přečtení celého zadání a nezávislé obsahové i soukromé kontrole přidej záznam do `src/assignment-content.js`. Použij aktuální veřejné `assignmentId`, `version`, `subject`, `topic`, `reviewed: true`, datum `reviewed_on`, přesné veřejné `prompt` a volitelně `steps`. Vysvětlené textové řešení patří do `solution: {paragraphs, steps}`; hotové soubory do `solutions`.

Samostatně zkontrolované záznamy uchovávej také jako čitelný JSON v `modules/course-notes/assignments/`. `src/assignment-content.js` obsahuje stejná `records` jako běžný JavaScript pro prohlížeč. Oba soubory generuj z jednoho schváleného výsledku a před publikací ověř jejich shodu i načtení přes `assignmentsForUnit` se skutečným feedem a materiály tématu. Změna zdrojové verze musí staré řešení skrýt, dokud nová verze neprojde kontrolou.

Textové zadání bez přílohy může mít `source_refs: []`: jeho zdrojem je přesná zkontrolovaná verze zadání. Soubory řešení potřebují skutečné reference na schválené podklady příslušného tématu (`id`, `sha256`, případně `page` a `locator`), správný SHA, velikost, formát a kanonický odkaz do `studylo-learning-v1` v GitHub Releases. Nepoužívej otisk popisu jako falešný SHA souboru. Publikační doklady a citlivé podklady zůstávají v soukromém projektu.

U četby „A Good Man Is Hard to Find“ je zveřejněné celé ověřené zadání a samostatně zkontrolovaná příprava s původními cvičnými otázkami. Zadání požaduje vlastní četbu, nikoli písemný soubor; příprava proto nepotvrzuje, že uživatel četl, a není učitelským klíčem. Zmínka o 5. květnu bez roku nevytváří událost ani nemění samostatný metadatový deadline. Původní povídka se nezveřejňuje.

Obsah se připojí pouze při shodě všech čtyř identifikátorů. Starší řešení se nepřeváže na jiné zadání; chybějící či změněná verze zobrazí čekající stav. Nic nevydávej za uživatelovo odevzdání ani za oficiální učitelský klíč.

## Kontroly

Spusť `npm run check`, `npm test` a `npm run build`. Zaměřené prohlížečové kontroly jsou `tests/assignments.spec.mjs`; ruční workflow **Verify live Studilo → assignments** ověřuje desktop, mobilní Chromium a mobilní WebKit. Ověř skutečný veřejný výsledek před záznamem dokončení.

## Příprava z přílohy při neúplném zadání

`reviewedAssignmentPreparations` v `src/assignment-content.js` zpřístupňuje samostatně ověřenou studijní přípravu, pokud bylo přečteno celé přiložené zadání, ale chybí původní popis úkolu v Moodlu nebo osobní pozorování. Nevyplňuje `prompt`, `solution` ani `solutions` skutečného úkolu. Záložka Úkoly ji označuje „Studijní příprava“ a nadále uvádí chybějící úplné zadání a hotové řešení.

Záznam vyžaduje přesné `assignmentId`, `version`, předmět a téma, `scope: attachment-study-preparation`, výslovnou kontrolu, datum, popis rozsahu, konkrétní schválené `source_refs` a soubory s kanonickými adresami, SHA a velikostí. Změna verze zadání starou přípravu skryje. Soubory musí existovat a projít nezávislou kontrolou i ověřením Release; samotný záznam publikaci neprovádí. U domácího pokusu ponech vlastní předpoklad, pozorování a závěr uživateli, teoretická očekávání označ odděleně. Dokončení celého úkolu do redakční fronty nezapisuj.

Příprava může obsahovat také `items` se skutečnými otázkami přílohy, modelovou odpovědí a vysvětlením. Používají stejné přísné kontroly pořadí, jedinečných ID a přesných zdrojů jako úplné zadání. Zobrazují se uvnitř označené studijní přípravy; chybějící úplné zadání i chybějící dokončení skutečného úkolu zůstávají výslovně uvedeny.

Je-li stejný soubor připojen i v `lesson.solutions`, označ jej `preparation: true`. Výpisky jej pak zobrazí jako studijní přípravu ke stažení; běžná dokončená řešení si zachovají původní označení.

### Answers in the original assignment

Reviewed records may declare `language: "cs"` or `"en"` and an `items` array. Each
item has a unique lowercase slug `id`, plain-text `prompt` and `answer`, optional
plain-text `explanation`, and nonempty `source_refs` matching the record's exact
reviewed source IDs and SHA-256 versions. HTML, unknown item fields, duplicate IDs,
empty answers and foreign sources fail validation. Items are ordered as supplied.

The task panel shows each original question immediately followed by its model
answer and explanation. The full teacher instructions remain available in the
collapsed original-assignment panel, and completed downloads remain available.
When items exist, the older separate text solution is not repeated. Records without
items retain their existing presentation. Student content receives the declared
HTML language and English answer labels for `en`; calendar and application controls
remain Czech. An English subject's actual prompts, answers and downloads must be
reviewed in English; setting the language field alone does not translate them.

### Language policy enforced offline

`src/content-language.js` requires explicitly reviewed English content for exact
subject IDs `area-studies`, `american-literature`, `law`, `sociology`, `grammar`,
and `writing`. The last two are future policy entries, not invented courses or
aliases. Authored readers are checked during catalog generation and source
verification; reviewed assignments are checked when rendered. Both build and
project checks compare every canonical assignment/preparation record with the
browser registry, including historical versions absent from the current feed.
For these subjects missing language metadata or `cs` fails the check. Other
subjects may omit it. Original quotations and the original bilingual Law
vocabulary remain valid; no ASCII or word-based language detection is used.
The Czech calendar, settings and navigation remain application controls.

### Tasks explicitly assigned inside a source document

A reviewed PDF can itself contain an assignment without being a Moodle `assign`
activity. Such records live separately in canonical `resource_records` and in the
browser `reviewedResourceAssignments` registry. They use `source_id` + exact
`sha256`, subject/topic, explicit review/date/language, the original plain-text
prompt, steps and nonempty source references. Incomplete tasks require a concrete
`blocker`. Optional `items` pair each original question with its answer and
explanation; optional `solutions` provide reviewed completed files through the
same download UI as ordinary assignments. A fully reviewed document task may omit
`blocker` only when both nonempty valid `items` and nonempty valid completed
`solutions` are supplied. A supplied blocker must remain nonempty plain text;
missing facts stay visible alongside the available model answers. Omitting the
blocker does not relax source, review, language or download validation. These records cannot specify an activity version,
deadline or calendar type. The stable card ID is `resource-<source_id>` and origin is
`reviewed-resource`, never a fabricated Moodle assignment.

Standalone validation requires the exact primary `source_id`/`sha256` among the
record references. Every item and completed download must cite a nonempty subset
of those references; downloads require canonical immutable SHA-named
`studylo-learning-v1` Release URLs, size and format. Declaring references does not
approve them. Before displaying the task, runtime checks **every** cited ID/SHA
against the actual same available, current listed topic's approved materials.
The primary source also requires the exact current public feed file. An explicitly
reviewed manual source may instead use its exact published topic material identity
and canonical Release URL, with `sourceKind: manual` emitted by the catalog
generator from the validated source index. A record flag cannot grant this
exception; missing kinds and `moodle-archive` retain the feed requirement. Any
matching feed file that is excluded, unavailable, changed or filed in another
topic suppresses the task even for a manual source. Removed, held, unavailable, changed or differently filed
sources do not display the old task. No extra document fetch is performed. The
full teacher prompt remains in the task's instructions panel, while missing
personal inputs remain visible. Relative instructions such as “the day before
presenting” do not establish an absolute calendar deadline; these tasks do not
enter the calendar.

### Previously reviewed source versions

An explicitly curated `source_kind: "moodle-archive"` retains an already reviewed immutable school source as provenance for existing notes after the activity becomes unavailable. It preserves the exact source ID, SHA and location; it does not restore an unavailable Moodle activity, enter the current raw feed, or attach a solution to a changed assignment version. The private publisher must validate its current exact approval and holds before retaining it. Unreviewed sources and changed bytes remain rejected.

The catalog marks each such topic with `has_archived_sources: true`; offline checks require this flag to match the actual archived rows. Both publication routes check these catalog scopes even with empty or unchanged feeds, so an archive-only topic cannot bypass a later approval withdrawal or hold.
