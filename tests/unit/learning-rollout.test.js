'use strict';
const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto');
const {UNITS}=require('../../server/catalog'),{definition}=require('../../server/progress');
const {loadCatalog}=require('../../scripts/review-bench');
const contract=require('../fixtures/learning-shell-content-contract.json');
const references=require('../../review-bench/references.json');
const hash=value=>crypto.createHash('sha256').update(value).digest('hex');

test('whole-book review catalog includes the selected question IDs in teaching order for all 72 units',async()=>{
  const catalog=await loadCatalog(process.cwd());
  assert.deepEqual(catalog.courses.map(c=>c.id),UNITS);
  for(const course of catalog.courses){
    const unit=definition(process.cwd(),course.id,'/lesson/');
    const expected = unit.stages.flatMap(stage => stage.activities.flatMap(([zone]) =>
      Array.from(unit.questions[zone] || [], question => question.id)));
    assert.deepEqual(Array.from(course.entries.filter(e=>e.kind==='question'), e=>e.questionId), Array.from(expected), course.id);
    assert.equal(new Set(course.entries.map(e=>e.id)).size,course.entries.length,course.id+' unique review entries');
    assert.equal(course.entries.filter(e=>e.kind==='reference').length,references[course.id].length,course.id+' authored reference panels');
  }
});

test('every paired course opts into the shared learning shell and exposes presentation progress',()=>{
  for(const id of UNITS){
    const html=fs.readFileSync(id+'/index.html','utf8'),source=fs.readFileSync(id+'/unit.js','utf8');
    for(const file of ['core/unit-session.js','core/learning-flow.js','core/learning-flow.css','core/practice-screen.js','core/practice-screen.css'])assert.ok(html.includes('/'+file),id+' loads '+file);
    assert.ok(html.indexOf('/core/unit-session.js')<html.indexOf('/'+id+'/unit.js'),id+' loads the session before its controller');
    assert.match(source,/core\.learningProgress\s*=/,id+' publishes readonly progress');
    assert.match(source,/allowReview:\s*true/,id+' exposes readonly current-round history');
  }
});

test('word-card derivatives preserve teaching geometry and leave original assets intact',()=>{
 const receipt=require('../../assets/learning-words/receipt.json');
 assert.equal(receipt.units.length,72);
 for(const unit of receipt.units)for(const art of unit.items){
  assert.ok(fs.existsSync('.'+art.original),art.original);assert.ok(fs.existsSync('.'+art.adopted),art.adopted);
  if(art.method!=='native-vector-lighting')continue;
  const original=fs.readFileSync('.'+art.original,'utf8'),adopted=fs.readFileSync('.'+art.adopted,'utf8');
  // Approved originals can retain CRLF while the generated SVG uses LF.
  const geometry=svg=>svg.replace(/\r\n/g,'\n').replace(/<defs>[\s\S]*?<\/defs>/g,'').replace(/fill="[^"]*"/g,'fill="unchanged"');
  assert.equal(geometry(adopted),geometry(original),art.word+' retains all silhouettes, text and teaching positions');
 }
});

// Source bytes also contain the current lesson copy and required-question selection.
// Pin the published teaching model so a changed line of dialogue, database key,
// stage or predecessor definition fails even when only ten questions are shown.
function teachingStructure(unit) {
  const {copy, questions, priorRequiredQuestions, typeCoverage, ...structure} = unit;
  if (typeCoverage) structure.adoptedTypes = typeCoverage.adopted;
  return structure;
}

test('required selections preserve published teaching definitions and existing reward artwork',()=>{
  assert.deepEqual(contract.units.map(u=>u.id),UNITS);
  for(const expected of contract.units){
    const u=definition(process.cwd(),expected.id,'/lesson/');
    assert.equal(u.version,expected.version,expected.id+' version');
    const published = {...u.questions, ...u.priorRequiredQuestions};
    assert.equal(hash(JSON.stringify(published)), expected.questions, expected.id+' published question text, order and answers');
    assert.equal(hash(JSON.stringify(teachingStructure(u))), expected.teaching, expected.id+' teaching, stages and progress');
    assert.equal(hash(JSON.stringify(u.learning.WORDS)),expected.words,expected.id+' word data');
    assert.equal(hash(JSON.stringify(u.reward)),expected.reward,expected.id+' reward rules');
    assert.equal(hash(fs.readFileSync(expected.rewardPath)),expected.rewardImage,expected.id+' original keepsake art');
  }
});
