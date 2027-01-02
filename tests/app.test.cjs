const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={app:{innerHTML:''},streak:{textContent:''},storageStatus:{hidden:true,textContent:''}};
const context=vm.createContext({assert,console,document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener:()=>{}},navigator:{},localStorage:{getItem:()=>null,setItem:()=>{}},scrollTo:()=>{}});
vm.runInContext(fs.readFileSync('lessons.js','utf8'),context);
vm.runInContext(fs.readFileSync('practice.js','utf8'),context);
vm.runInContext(fs.readFileSync('learning.js','utf8'),context);
vm.runInContext(fs.readFileSync('habit.js','utf8'),context);
vm.runInContext(fs.readFileSync('study.js','utf8'),context);
vm.runInContext(fs.readFileSync('rewards.js','utf8'),context);
vm.runInContext(fs.readFileSync('quests.js','utf8'),context);
vm.runInContext(fs.readFileSync('improv.js','utf8'),context);
vm.runInContext(fs.readFileSync('formula.js','utf8'),context);
vm.runInContext(fs.readFileSync('app.js','utf8'),context);
vm.runInContext(`
for(let shape of Object.keys(SHAPES))for(let root=0;root<12;root++){
 let d=shapeAt(shape,root); let notes=new Set(d.frets.flatMap((f,i)=>f>=0?[mod(noteAt(i,f)-root)]:[]));assert.deepEqual([...notes].sort((a,b)=>a-b),[0,4,7]);
}
for(let unit of UNITS){
 for(let i=0;i<250;i++){
  let q=GEN[unit.id](); assert(q.id&&q.prompt&&q.explain); assert(!q.prompt.includes('undefined')); assert(!q.explain.includes('undefined'));
  if(q.options){assert(q.options.includes(q.correct));assert.equal(new Set(q.options).size,q.options.length)}
  if(q.shape){let d=q.shape;assert(d.frets.length===6);for(let [s,f] of d.frets.entries())if(f>=0)assert([0,3,4,7].includes(mod(noteAt(s,f)-d.root)));if(q.highlight!==undefined)assert.equal(q.correct,DEG[mod(noteAt(q.highlight,d.frets[q.highlight])-d.root)]);}
  if(q.board?.tap){let valid=false;for(let s=0;s<6;s++)for(let f=0;f<=12;f++)if(q.board.tap==='chord'?q.board.allowed.includes(noteAt(s,f)):noteAt(s,f)===q.board.target&&(q.board.string===undefined||q.board.string===s))valid=true;assert(valid)}
 }
 begin('unit',unit.id);
 for(let i=0;i<10;i++){let q=session.q;if(q.options)submit(q.correct);else{let matched=false;for(let s=0;s<6&&!matched;s++)for(let f=0;f<=12&&!matched;f++){if(q.board.tap==='chord'?q.board.allowed.includes(noteAt(s,f)):noteAt(s,f)===q.board.target&&(q.board.string===undefined||q.board.string===s)){submit(null,[s,f]);matched=true;}}}assert(session.last);advance()}
 assert.equal(page,'result');assert.equal(session.score,10);assert(mastery(unit.id));
}
assert.equal(P.correct,80);assert.equal(P.attempts,80);
let q=noteQuestion();mark(q,false);assert(P.review[q.id]);mark(q,true);assert(P.review[q.id]);mark(q,true);assert(!P.review[q.id]);assert(validBackup(P));
for(let p of ['learn','practice','explore','progress']){nav(p);assert(app.innerHTML.length>100);assert.equal(app.className,'view-'+p)}
const before=P.attempts;
page='unit';unitId='intervals';
for(let i=0;i<4;i++){changeIntervalStep(i);assert(app.innerHTML.includes(INTERVAL_LESSONS[i]));assert(app.innerHTML.includes('interval-layout'));assert(app.className.includes('interval-unit'));assert(app.innerHTML.includes('Check your understanding'));intervalLearn.checks[i]=INTERVAL_CHECKS[i].a;render();assert(app.innerHTML.includes('Correct!'))}
assert.equal(P.attempts,before);
let lessonTotal=0,exampleTotal=0;
for(let id of Object.keys(LESSONS)){
 startGuided(id);assert.equal(page,'unit');
 for(let i=0;i<LESSONS[id].length;i++){
  const l=LESSONS[id][i];lessonTotal++;
  changeGuidedStep(i);assert(app.innerHTML.includes(safe(l.title)));assert(app.innerHTML.includes('guided-layout'));assert(app.innerHTML.includes('guide-worked'));assert(app.className.includes('guided-unit'));assert(app.innerHTML.includes('Try it on your guitar'));assert(l.check.opts.includes(l.check.a));
  for(let j=0;j<l.examples.length;j++){
   const e=l.examples[j];exampleTotal++;
   guided.example=j;
   for(let display of ['intervals','notes']){guided.display=display;render();assert(app.innerHTML.includes(safe(e.detail)));assert(!app.innerHTML.includes('undefined'))}
   if(e.kind==='chord'){assert.equal(e.frets.length,6);assert(e.frets.some((f,s)=>f>=0&&noteAt(s,f)===e.root))}
   if(e.kind==='map')for(let [s,f,n] of e.points)assert.equal(N[noteAt(s,f)],n);
  }
  saveLessonAnswer(id,i,l.check.a);render();assert(app.innerHTML.includes('Correct!'));
 }
 assert.equal(readCount(id),4);startGuided(id);assert.equal(guided.step,3);
}
assert.equal(lessonTotal,28);assert.equal(P.attempts,before);
console.log('PASS: '+lessonTotal+' expanded lessons, '+exampleTotal+' worked examples, both diagram displays, saved lesson checks and resume position.');

for(let stage of ['same','cross','note'])for(let i=0;i<200;i++){let q=intervalQuestion(stage);if(stage!=='note'){let [s,f]=q.board.anchor,[t,g]=q.board.mark;assert.equal(t,s+(stage==='cross'?1:0));assert(f>=0&&f<=12&&g>=0&&g<=12);assert.equal(DEG[mod(noteAt(t,g)-noteAt(s,f))],q.correct);assert(fretboard(q.board).includes('interval-anchor'));assert(intervalQuizDiagram(q.board,false).includes('>?</span>'));assert(intervalQuizDiagram(q.board,true).includes('>'+q.correct+'</span>'))}else{assert(!q.board);assert(q.hint)}}
begin('unit','intervals');
for(let i=0;i<10;i++){let q=session.q;assert(app.innerHTML.includes('quiz-workspace'));assert(app.innerHTML.includes('quiz-interactions'));if(i<6){assert(q.board.anchor);assert.equal(q.board.mark[0]-q.board.anchor[0],i<3?0:1)}else if(i<8)assert(!q.board);else{assert.equal(q.skill,'intervals:'+(i===8?0:3));if(i===8&&q.board)assert(q.board.count)}submit(q.correct);advance()}
assert.equal(session.score,10);
console.log('PASS: all four lesson steps, 600 staged interval questions and ordered interval drill covering skills 0-3.');

const oldP=P; P=fresh();
for(const key of skillKeys()){
 const unique=new Set();
 for(let j=0;j<100;j++){const q=lessonQuestion(key);assert.equal(q.skill,key);assert.equal(q.unit,skillUnit(key));assert(q.options.includes(q.correct));assert(q.options.length>=2&&q.options.length<=4);assert.equal(new Set(q.options).size,q.options.length);assert(!JSON.stringify(q).includes('undefined'));unique.add(q.id)}
 assert(unique.size>=10,key+' has only '+unique.size+' variants');
 begin('lesson',key);assert.equal(session.total,10);
 for(let j=0;j<10;j++){assert.equal(session.q.skill,key);submit(session.q.correct);advance()}
 assert.equal(session.score,10);assert(session.seen.size>=9);assert.equal(skillRecord(key).n,10);assert.equal(skillRecord(key).stage,1);
}
assert.equal(P.attempts,320);assert.equal(dueSkills().length,0);assert(validBackup(P));
P=fresh();
const k='intervals:2',k2='chords:1',now='2026-12-28';
updateSkill(k,true,now);assert.equal(skillRecord(k).due,'2026-12-29');updateSkill(k,true,now);assert.equal(skillRecord(k).due,'2026-12-29');
updateSkill(k,true,'2026-12-29');assert.equal(skillRecord(k).due,'2027-01-01');updateSkill(k,true,'2026-12-29');assert.equal(skillRecord(k).due,'2027-01-01');
updateSkill(k,false,'2026-12-29');assert.equal(skillRecord(k).stage,0);assert(dueSkills('2026-12-29').includes(k));updateSkill(k,true,'2026-12-29');assert.equal(skillRecord(k).due,'2026-12-30');
updateSkill(k2,false,today());assert(practicePlan('adaptive').filter(x=>[k,k2].includes(x)).length>=7);assert(practicePlan('spaced').includes(k2));begin('spaced');assert(session.total>=1);while(page==='quiz'){submit(session.q.correct);advance()}assert.equal(dueSkills().includes(k2),false);
for(const mode of ['same','cross','note','find'])for(let d=1;d<12;d++)for(let i=0;i<20;i++){
 let q=trainerQuestion(mode,d);assert(q.options.includes(q.correct));assert.equal(q.intervalDelta,d);if(q.board){const [s,f]=q.board.anchor,[t,g]=q.board.mark;assert(f>=0&&f<=12&&g>=0&&g<=12);assert.equal(mod(noteAt(t,g)-noteAt(s,f)),d);if(mode==='find'){assert.equal(q.correct,String(g));assert(findIntervalDiagram(q.board,false,q.options).includes('data-answer='))}}
}
const priorMajorThird=P.intervalStats?.[4]?.n||0;trainer.mode='find';trainer.focus='4';begin('trainer');assert(session.q.board.locate);assert.equal(session.q.intervalDelta,4);for(let i=0;i<10;i++){submit(session.q.correct);advance()}assert.equal(P.intervalStats[4].n,priorMajorThird+10);
nav('trainer');assert(app.innerHTML.includes('Interval trainer'));nav('practice');assert(app.innerHTML.includes('Spaced review'));assert(app.innerHTML.includes('Weak spots'));assert(app.innerHTML.includes('Interval trainer'));
assert(validBackup(P));P=oldP;
console.log('PASS: 32 lesson quizzes, 320 scored questions, spaced repetition schedule, adaptive weighting and 880 interval trainer questions.');
P=fresh();
nav('custom');assert(app.innerHTML.includes('Build a custom quiz'));assert(app.innerHTML.includes('data-start="custom" disabled'));assert.equal(customPlan().length,0);
customQuiz.skills=new Set(['intervals:1','chords:2','scales:2']);
customQuiz.expanded.add('chords');customQuiz.count=20;nav('custom');
assert(app.innerHTML.includes('3 of 32 concepts selected'));assert(app.innerHTML.includes('data-custom-skill="chords:2" checked'));
const plan=customPlan();assert.equal(plan.length,20);assert.equal(new Set(plan).size,3);
for(let k of customKeys())assert([6,7].includes(plan.filter(x=>x===k).length));
for(let n of [5,10,20,30]){
 customQuiz.count=n;begin('custom');assert.equal(session.total,n);
 for(let i=0;i<n;i++){const q=session.q;assert(customQuiz.skills.has(q.skill));assert(q.options.includes(q.correct));const answer=i===0?q.options.find(a=>a!==q.correct):q.correct;submit(answer);advance()}
 assert.equal(page,'result');assert.equal(session.score,n-1);assert(app.innerHTML.includes('Results by topic'));assert(app.innerHTML.includes('Edit quiz settings'));
}
assert.equal(P.attempts,65);assert.equal(P.correct,61);assert(validBackup(P));
customQuiz.skills=new Set(skillKeys());customQuiz.count=30;assert.equal(new Set(customPlan()).size,30);
nav('explore');assert(app.innerHTML.includes('<h1>Explore</h1>'));atlas.tab='caged';render();assert(app.innerHTML.includes('CAGED shapes'));atlas.tab='chord';
console.log('PASS: custom selections, 5/10/20/30-question quizzes, balanced topics, scored progress and Explore navigation.');
P=oldP;
for(let root=0;root<12;root++)for(const name of ['Minor pentatonic','Major pentatonic'])for(let pos=0;pos<5;pos++){
 const box=pentBox(root,name,pos);assert.equal(box.length,12);
 for(const p of box){assert(SCALES[name].includes(p.d));assert.equal(p.d,mod(noteAt(p.s,p.f)-root));assert(p.f>=0)}
 for(let j=1;j<box.length;j++){const x=box[j-1],y=box[j];assert([40,45,50,55,59,64][x.s]+x.f<[40,45,50,55,59,64][y.s]+y.f)}
}
assert.deepEqual(pentBox(9,'Minor pentatonic',0).map(p=>p.f),[5,8,5,7,5,7,5,7,5,8,5,8]);
startGuided('scales');changeGuidedStep(2);assert(app.innerHTML.includes('Ascending'));
for(let pos=0;pos<5;pos++)for(const dir of ['up','down']){pentLearn.position=pos;pentLearn.direction=dir;for(let j=0;j<12;j++){pentLearn.step=j;render();assert(app.innerHTML.includes('Note '+(j+1)+' / 12'));assert(app.innerHTML.includes('pent-current'));assert(!app.innerHTML.includes('undefined'))}}
for(const label of ['intervals','notes','frets']){pentLearn.display=label;render();assert(app.innerHTML.includes('pent-current'))}
for(let j=0;j<600;j++){let q=pentatonicQuestion('scales:2');assert.equal(q.skill,'scales:2');assert(q.options.includes(q.correct));assert.equal(new Set(q.options).size,q.options.length);assert(!JSON.stringify(q).includes('undefined'))}
console.log('PASS: 120 five-position scale maps, ascending and descending note walkthroughs, all display modes and 600 pentatonic quiz questions.');
console.log('PASS: 60 CAGED chord voicings, 2,000 generated questions, all 8 ten-question sessions, review and progress rendering.');

// Regression: live unit/daily sessions now blend interactive fretboard questions.
const answerCurrent=()=>{let q=session.q;if(q.options){submit(q.correct);return}let done=false;for(let s=0;s<6&&!done;s++)for(let f=0;f<=12&&!done;f++){let n=noteAt(s,f);if(q.board.tap==='chord'?q.board.allowed.includes(n):n===q.board.target&&(q.board.string===undefined||s===q.board.string)){submit(null,[s,f]);done=true}}assert(done,'no valid fret for '+q.prompt)};
P=fresh();
for(const u of UNITS.filter(x=>x.id!=='intervals')){begin('unit',u.id);let gen=0,tap=0;for(let i=0;i<10;i++){let q=session.q;if(!q.skill)gen++;if(q.board?.tap)tap++;answerCurrent();assert(session.last,u.id+' question '+i);advance()}assert.equal(gen,3,u.id+' should mix 3 interactive questions');assert.equal(session.score,10)}
begin('unit','intervals');for(let i=0;i<10;i++){if(i===8)assert.equal(session.q.skill,'intervals:0');if(i===9)assert.equal(session.q.skill,'intervals:3');answerCurrent();advance()}assert.equal(session.score,10);
P=fresh();begin('daily');assert(session.gen);for(let i=0;i<10;i++){assert.equal(Boolean(session.q.skill),![1,3,5].includes(i-session.plan.protected),'daily question '+i);answerCurrent();advance()}assert.equal(session.score,10);
// Interactive questions never displace due-review or weak-concept slots.
P=fresh();updateSkill('chords:0',true,'2026-12-20');updateSkill('notes:1',false,today());begin('daily');prot=session.plan.protected;assert(prot>=2,'expected due+weak protected slots');let dgen=0;for(let i=0;i<10;i++){let q=session.q;if(i<prot)assert.equal(q.skill,session.plan[i],'protected slot '+i+' displaced');else if(!q.skill){dgen++;assert(session.plan.protected<=i)}answerCurrent();advance()}assert(dgen>=1&&dgen<=3,'daily interactive count '+dgen);
P=fresh();for(const k of skillKeys().slice(0,8))updateSkill(k,false,today());begin('adaptive');prot=session.plan.protected;assert.equal(prot,7);let agen=0;for(let i=0;i<10;i++){if(!session.q.skill){agen++;assert(i>=prot)}else assert.equal(session.q.skill,session.plan[i]);answerCurrent();advance()}assert.equal(agen,1,'adaptive should keep 7 weak slots and add 1 interactive fill question');assert.equal(session.score,10);
// Live tap-to-fretboard path renders tappable cells and scores the tap.
P=fresh();page='quiz';unitId='notes';let tq;do{tq=noteQuestion()}while(!tq.board?.tap);
session={kind:'unit',id:'notes',i:0,total:1,seen:new Set(),answers:[],plan:null,q:tq,answered:false,selected:null,last:null,gen:false};render();
assert(app.innerHTML.includes('tappable'));assert.equal(document.querySelectorAll?.('.neck-fret.tappable')?.length||app.innerHTML.split('tappable').length-1>0,true);
let pos=[...Array(6).keys()].flatMap(s=>[...Array(13).keys()].map(f=>[s,f])).find(([s,f])=>noteAt(s,f)===tq.board.target&&(tq.board.string===undefined||s===tq.board.string));
submit(null,pos);assert(session.last);assert(app.innerHTML.includes('selected-correct'));
// Mistake review queue is capped so localStorage cannot grow without bound.
P=fresh();for(let i=0;i<320;i++){let q=noteQuestion();q.id+='|cap'+i;mark(q,false)}assert(Object.keys(P.review).length<=300);
// Every intervalQuestion mode records its interval delta for trainer stats.
for(let i=0;i<100;i++){let q=intervalQuestion();assert([2,3,4,5,7].includes(q.intervalDelta),'intervalDelta '+q.intervalDelta)}
// Review sessions replay interactive questions, including fret taps.
P=fresh();let rq;do{rq=chordQuestion()}while(!rq.board?.tap);mark(rq,false);begin('review');assert.equal(session.total,1);assert.equal(session.q.id,rq.id);answerCurrent();assert(session.last);advance();assert.equal(page,'result');
// Locate drills highlight a wrong pick after answering.
let lq=trainerQuestion('find',4),sel=lq.options.find(o=>o!==lq.correct);
assert(findIntervalDiagram(lq.board,true,lq.options,sel).includes('locate-wrong'));
assert(!findIntervalDiagram(lq.board,true,lq.options).includes('locate-wrong'));
// Triad lesson examples contain exactly the three expected chord tones.
for(const l of LESSONS.triads)for(const e of l.examples)if(e.kind==='chord'){let pcs=[...new Set(e.frets.flatMap((f,s)=>f<0?[]:[mod(noteAt(s,f)-e.root)]))];assert.equal(pcs.length,3,e.label);assert(pcs.includes(0),e.label);for(const p of pcs)assert([0,3,4,5,7].includes(p),e.label+' has unexpected tone '+p)}
console.log('PASS: live interactive questions in unit/daily sessions, tap answering, review cap, interval deltas, locate feedback and triad example tones.');

// Section 1a: storage failures are surfaced, never silently swallowed.
const realSet=localStorage.setItem;localStorage.setItem=()=>{throw Error('QuotaExceededError')};assert.equal(save(),false);assert.equal(storageError,true);let ss=document.getElementById('storageStatus');assert.equal(ss.hidden,false);assert(ss.textContent.includes('could not be saved'));localStorage.setItem=realSet;assert.equal(save(),true);assert.equal(storageError,false);assert.equal(ss.hidden,true);
// Section 1b: deep backup validation accepts real progress and rejects malformed data.
const good=JSON.parse(JSON.stringify(P));assert(validBackup(good));assert(validBackup(fresh()));
for(const bad of [null,{}, {version:2}, {...good,attempts:-1}, {...good,correct:good.attempts+1}, {...good,streak:good.best+1}, {...good,days:{'not-a-date':3}}, {...good,days:{'2026-13-40':3}}, {...good,days:{'2026-01-01':'abc'}}, {...good,units:{bogus:{n:1,c:0,recent:[true]}}}, {...good,review:{k:{q:{unit:'bogus',id:'x',prompt:'p',explain:'e',correct:'C',options:['C']},passes:0,misses:1}}}, {...good,review:{k:{q:{unit:'notes',id:'x',prompt:'p',explain:'e',correct:'C'},passes:0,misses:1}}}, {...good,lessonAnswers:{notes:{a:'not-an-option'}}}, {...good,lessonAnswers:{bogus:{0:'x'}}}, {...good,lessonPositions:{notes:99}}, {...good,lessonPositions:{bogus:0}}, {...good,skillStats:{bogus:{n:1,c:0,recent:[true],stage:0,due:'2026-01-01'}}}, {...good,intervalStats:{12:{n:1,c:1,recent:[true]}}}, {...good,intervalStats:{4:{n:1,c:2,recent:[true]}}}])assert.equal(validBackup(bad),false,JSON.stringify(bad).slice(0,80));
let many=JSON.parse(JSON.stringify(good));many.review={};for(let i=0;i<401;i++)many.review['k'+i]={q:{unit:'notes',id:'q'+i,prompt:'p',explain:'e',correct:'C',options:['C','D']},passes:0,misses:1};assert.equal(validBackup(many),true,'legitimate long-lived review history must stay loadable');assert.equal(validBackup({...good,padding:'x'.repeat(2100000)}),false,'oversized backups are rejected by the size bound');
// Section 1d: diatonic spelling with explicit degree context.
assert.equal(spellChordTone(11,'Sus4',5),'E');assert.equal(spellChordTone(11,'Sus4',7),'F♯');assert.equal(spellScaleTone(5,'Major',5),'B♭');assert.equal(spellScaleTone(7,'Major',11),'F♯');assert.equal(spellChordTone(1,'Major',4),'E♯');assert.equal(spellChordTone(1,'Major',0),'C♯');assert.equal(spellChordTone(10,'Major',4),'D');assert.equal(spellScaleTone(8,'Major',11),'G');assert.equal(spellInterval(0,6),'G♭');assert.equal(spellScaleTone(0,'Minor pentatonic',3),'E♭');assert.equal(spellChordTone(0,'Diminished',6),'G♭');
// Spelled questions keep pitch-class grading and never offer enharmonic duplicates.
for(let i=0;i<400;i++){let q=chordToneQuestion('chords:0',rand(Object.keys(CHORDS)),rand(range(12)));assert(q.pitch&&q.correctPc===mod(pcOfName(q.correct)));let pcs=q.options.map(pcOfName);assert.equal(new Set(pcs).size,q.options.length,'enharmonic duplicate options');assert(pcs.includes(q.correctPc))}
for(let i=0;i<200;i++){let q=lessonQuestion(rand(skillKeys().filter(k=>skillUnit(k)==='scales'||skillUnit(k)==='harmony'||skillUnit(k)==='chords')));if(q.pitch){assert.equal(pcOfName(q.correct),q.correctPc);assert(new Set(q.options.map(pcOfName)).size===q.options.length)}}
// Enharmonic answers are accepted on pitch-only questions.
P=fresh();let pq;do{pq=chordToneQuestion('chords:0','Major',rand(range(12)))}while(!(pq.pitch&&pcOfName(N[pq.correctPc])!==pq.correct));page='quiz';session={kind:'unit',id:'chords',i:0,total:1,score:0,seen:new Set(),answers:[],log:[],plan:null,q:pq,answered:false,selected:null,last:null,reviewFilter:'all',gen:false};submit(N[pq.correctPc]);assert.equal(session.last,true,'enharmonic equivalent rejected');assert.equal(session.score,1);
session={kind:'unit',id:'chords',i:0,total:1,score:0,seen:new Set(),answers:[],log:[],plan:null,q:pq,answered:false,selected:null,last:null,reviewFilter:'all',gen:false};submit(pq.options.find(o=>pcOfName(o)!==pq.correctPc));assert.equal(session.last,false);
// Section 2: per-question review, missed filter and safe retry.
P=fresh();begin('lesson','notes:1');let missed=0;for(let i=0;i<10;i++){let q=session.q;if(i===0){let wrong=q.options.find(o=>o!==q.correct);submit(wrong);missed++}else submit(q.correct);advance()}assert.equal(page,'result');assert.equal(missed,1);assert(app.innerHTML.includes('review-item'));assert(app.innerHTML.includes('Question review'));assert(app.innerHTML.includes('Your answer:'));assert(app.innerHTML.includes('Correct answer:'));assert(app.innerHTML.includes('data-review-filter'));assert(app.innerHTML.includes('data-retry'));assert(app.innerHTML.includes('review-explain'));assert(app.innerHTML.includes(session.log[0].q.prompt.replace(/&/g,'&amp;').slice(0,40))||app.innerHTML.includes('review-item'));
session.reviewFilter='missed';render();assert.equal(app.innerHTML.split('review-item').length-1,1,'missed filter shows only misses');session.reviewFilter='all';render();assert.equal(app.innerHTML.split('review-item').length-1,10);
const attBefore=P.attempts;retryMissed();assert.equal(session.kind,'retry');assert.equal(session.total,1);assert.equal(session.q.id,session.queue[0].id);submit(session.q.correct);assert.equal(session.last,true);advance();assert.equal(page,'result');assert.equal(P.attempts,attBefore+1,'retry scored exactly once');assert(app.innerHTML.includes('Back to results'));
// All-correct session offers no retry and an empty missed filter message.
begin('lesson','notes:0');for(let i=0;i<10;i++){submit(session.q.correct);advance()}assert.equal(page,'result');assert(!app.innerHTML.includes('data-retry'),'all-correct session should not offer retry');session.reviewFilter='missed';render();assert(app.innerHTML.includes('No missed questions'));
// Tap-question review renders the board and the tapped position.
P=fresh();page='quiz';let tapq;do{tapq=noteQuestion()}while(!tapq.board?.tap);session={kind:'unit',id:'notes',i:0,total:1,score:0,seen:new Set(),answers:[],log:[],plan:null,reviewFilter:'all',q:tapq,answered:false,selected:null,last:null,gen:false};let tpos=[...Array(6).keys()].flatMap(s=>[...Array(13).keys()].map(f=>[s,f])).find(([s,f])=>noteAt(s,f)!==tapq.board.target);submit(null,tpos);advance();assert.equal(page,'result');assert(app.innerHTML.includes('tappable')===false);assert(app.innerHTML.includes('selected-wrong')||app.innerHTML.includes('incorrect'));
// Review cards number from 1, chord taps list every valid answer, skill links open the teaching lesson.
begin('lesson','notes:1');for(let i=0;i<10;i++){if(i===0)submit(session.q.options.find(o=>o!==session.q.correct));else submit(session.q.correct);advance()}assert.equal(page,'result');assert(app.innerHTML.includes('review-num">1<'),'review numbering should start at 1');assert(app.innerHTML.includes('data-resume-lesson="notes:1"'),'skill review should link to the lesson, not a quiz');
P=fresh();page='quiz';let ctq;do{ctq=chordQuestion()}while(ctq.board?.tap!=='chord');session={kind:'unit',id:'chords',i:0,total:1,score:0,seen:new Set(),answers:[],log:[],plan:null,reviewFilter:'all',q:ctq,answered:false,selected:null,last:null,gen:false};let badPos=[...Array(6).keys()].flatMap(s=>[...Array(13).keys()].map(f=>[s,f])).find(([s,f])=>!ctq.board.allowed.includes(noteAt(s,f)));submit(null,badPos);advance();assert.equal(page,'result');assert(app.innerHTML.includes('Correct answers:'),'chord tap should list all valid chord tones');for(const pc of ctq.board.allowed)assert(app.innerHTML.includes(N[pc]+' ·')||app.innerHTML.includes(N[pc]+'<'));assert(app.innerHTML.includes('fret '+badPos[1]),'selected fret should be shown');assert(app.innerHTML.includes('data-unit="chords"'));
// Every generator output — including intervalDelta 0 root questions, shape taps and old-style payloads — must survive backup validation.
P=fresh();let zeroDelta=0;for(const key of skillKeys())for(let j=0;j<50;j++){let q=lessonQuestion(key);if(q.intervalDelta===0)zeroDelta++;mark(q,false)}for(let j=0;j<250;j++){let q=lessonQuestion('intervals:3');if(q.intervalDelta===0)zeroDelta++;mark(q,false)}for(const u of UNITS)for(let j=0;j<120;j++)mark(GEN[u.id](),false);for(let j=0;j<40;j++)mark(noteQuestion(),false);
assert(zeroDelta>0,'intervals:3 should produce root (intervalDelta 0) questions');
const swept=JSON.parse(JSON.stringify(P));assert(validBackup(swept),'generated misses must survive backup validation');assert(validQuestion({unit:'intervals',id:'z',prompt:'p',explain:'e',correct:'C',options:['C','D'],intervalDelta:0}),'intervalDelta 0 must validate');
assert(validBackup({...swept,review:{...swept.review,old:{q:{unit:'notes',id:'legacy1',prompt:'p',explain:'e',correct:'C',options:['C','D']},passes:1,misses:3},taps:{q:{unit:'notes',id:'legacy2',prompt:'p',explain:'e',correct:'C',board:{tap:'note',target:0}},passes:0,misses:1}}}),'old-format review entries must remain loadable');
P=swept;
// Double-accidental spelling stays diatonic and pitch-parseable.
assert.equal(spellChordTone(1,'Augmented',8),'G𝄪');assert.equal(pcOfName('G𝄪'),9);assert.equal(pcOfName('B𝄫'),9);assert.equal(spellChordTone(1,'Augmented',4),'E♯');
// Section 3: progress page uses real stored data.
P=fresh();for(let i=0;i<7;i++)P.days[plusDays(today(),-i)]=i+1;P.days[plusDays(today(),-8)]=5;updateSkill('notes:1',false,today());updateSkill('chords:2',true,'2026-12-20');nav('progress');assert(app.innerHTML.includes('This week'));assert(app.innerHTML.includes('Practice-day streak'));assert(app.innerHTML.includes('week-bar'));assert(app.innerHTML.includes('Not practiced'));assert(app.innerHTML.includes('Due ·'));assert(app.innerHTML.includes('Weak ·'));assert(app.innerHTML.includes('Interval accuracy'));assert(app.innerHTML.includes('data-start="lesson"'));assert.equal(dayStreak(),7);
// Section 4: shared explorer, chord construction, custom and timed practice.
P=fresh();
for(let root=0;root<12;root++){
 for(const type of ['Major','Minor'])for(let set=0;set<4;set++)for(let inv=0;inv<3;inv++){
  const v=triadVoicings(root,type,set,inv);assert(v.length,'missing triad '+[root,type,set,inv]);
  for(const f of v){const ds=f.map((n,i)=>mod(noteAt(set+i,n)-root));assert.equal(ds[0],CHORDS[type][inv]);assert.deepEqual([...ds].sort((a,b)=>a-b),CHORDS[type]);assert(Math.max(...f)-Math.min(...f)<=4)}
 }
 for(const tab of ['notes','scale','chord','caged','triad']){atlas.root=root;atlas.tab=tab;nav('explore');assert(!app.innerHTML.includes('undefined'));assert(app.innerHTML.includes('data-atlas="caged"'))}
 for(const name of ['all','C','A','G','E','D']){atlas.cagedShape=name;assert(cagedExplorer(root,'notes').includes('CAGED shapes'))}
 for(const type of Object.keys(CHORDS)){let targets=CHORDS[type].map(mod);chordBuilder(root,type);resetBuilder();checkBuild();assert(builder.feedback.includes('Missing'));
  targets.forEach((d,s)=>{builder.selected[s]=mod(root+d-T[s])});checkBuild();assert(builder.feedback.startsWith('Correct!'),root+' '+type);assert.equal(P.attempts,0)}
}
atlas.tab='scale';atlas.scale='Minor pentatonic';nav('explore');assert(app.innerHTML.includes('Practice the five positions'));
customQuiz.format='mixed';customQuiz.difficulty='applied';customQuiz.skills=new Set(['notes:0','intervals:1']);customQuiz.count=30;begin('custom');
let taps=0;while(page==='quiz'){if(!session.q.options)taps++;answerCurrent();advance()}assert(taps>0);assert.equal(session.score,30);assert(validBackup(P));
customQuiz.format='mc';customQuiz.difficulty='standard';
for(const topic of ['mixed','notes','intervals','chords']){speedSettings.topic=topic;begin('speed');assert(session.deadline>Date.now());answerCurrent();advance();answerCurrent();finishSpeed();assert.equal(page,'result');assert.equal(session.total,2);assert.equal(session.score,2);assert(validBackup(P))}
begin('speed');session.deadline=Date.now()-100;submit(session.q.correct);assert.equal(page,'result');assert.equal(session.total,0);assert(app.innerHTML.includes('No answers submitted'));
let dailyMissed=lessonQuestion('chords:0');mark(dailyMissed,false);begin('daily');for(let i=0;i<8;i++){answerCurrent();advance()}assert.equal(session.q.id,dailyMissed.id);answerCurrent();advance();answerCurrent();advance();assert.equal(session.score,10);
nav('progress');assert(app.innerHTML.includes('Version 3.3.0'));assert(app.innerHTML.includes('<summary>Skills</summary>'));
console.log('PASS: 288 triad combinations, CAGED explorer, chord-building for every key and quality, mixed custom quizzes, speed expiration and daily mistake integration.');
console.log('PASS: storage failure status, deep backup validation, diatonic spelling, question review with retry, and progress page v2.');
// Section 5: diagnostic is entirely separate from scored practice.
P=fresh();nav('learn');assert(app.innerHTML.includes('Take skill assessment'));
for(const key of PLACEMENT_KEYS)for(let i=0;i<120;i++){const q=applicationQuestion(key);assert.equal(q.skill,key);assert(validQuestion(q),key);assert(q.options.includes(q.correct));assert.equal(new Set(q.options).size,q.options.length);assert(q.options.length>=3);assert(!JSON.stringify(q).includes('undefined'));if(key==='scales:2')assert.equal(q.options.length,4);}
const oldHistory=JSON.stringify(P);
beginPlacement();assert.equal(placementSession.questions.length,16);assert.equal(new Set(placementSession.questions.map(q=>q.skill)).size,16);
placementNext();assert.equal(placementSession.index,0);
placementChoose('invalid');assert.equal(placementSession.choice,null);
placementChoose(PLACEMENT_UNKNOWN);assert(!app.innerHTML.includes('Not quite'));placementNext();assert.equal(placementSession.index,1);
nav('learn');assert.equal(JSON.stringify(P),oldHistory,'unfinished assessment must not save or score');
beginPlacement();for(let i=0;i<16;i++){const q=placementSession.questions[i];placementChoose(i===0?PLACEMENT_UNKNOWN:q.correct);placementNext();}
assert.equal(page,'placement-results');assert.equal(P.placement.answers['notes:2'],false);assert.equal(Object.values(P.placement.answers).filter(Boolean).length,15);assert.equal(P.attempts,0);assert.equal(P.streak,0);assert.equal(Object.keys(P.review).length,0);assert(validBackup(P));assert.equal(recommendedSkill().key,'notes:2');assert(weakness('notes:2')>weakness('notes:3'));
for(let i=0;i<5;i++)updateSkill('notes:2',true,today());assert.notEqual(recommendedSkill().key,'notes:2');
assert(!validBackup({...P,placement:{version:1,date:today(),answers:{'notes:2':false}}}));
assert(!validBackup({...P,placement:{...P.placement,date:'2027-02-30'}}));
nav('learn');assert(app.innerHTML.includes('RECOMMENDED LESSON'));assert(app.innerHTML.includes('Open chord refresher'));
for(const [name,root,type,frets] of OPEN_REFRESHER){const tones=[...new Set(frets.flatMap((f,i)=>f>=0?[mod(noteAt(i,f)-root)]:[]))].sort((a,b)=>a-b);assert.deepEqual(tones,CHORDS[type],name)}
nav('progress');assert(app.innerHTML.includes('View assessment results'));assert(app.innerHTML.includes('Version 3.3.0'));
console.log('PASS: 1,920 applied questions, all 16 placement concepts, skip/retake, separate diagnostic records, adaptive recommendations, and eight open chord diagrams.');

`,context);
// Fresh-context boot: storage is read only after every declaration initializes.
function freshApp(seed,failKeys=new Set(),failRead=new Set()){
 const nodes={app:{innerHTML:''},streak:{textContent:''},storageStatus:{hidden:true,textContent:''}},store=new Map(Object.entries(seed||{})),listeners={};
 const context=vm.createContext({assert,console,document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener:(t,f)=>{(listeners[t]||=[]).push(f)}},navigator:{},localStorage:{getItem:k=>{if(failRead.has(k))throw Error('Read failed');return store.has(k)?store.get(k):null},setItem:(k,v)=>{if(failKeys.has(k))throw Error('QuotaExceededError');store.set(k,String(v))},removeItem:k=>store.delete(k)},scrollTo:()=>{},confirm:()=>true,URL:{createObjectURL:()=>'blob:x',revokeObjectURL:()=>{}},Blob:function(){}});
 for(const f of ['lessons.js','practice.js','learning.js','habit.js','study.js','rewards.js','quests.js','improv.js','formula.js','app.js'])vm.runInContext(fs.readFileSync(f,'utf8'),context,{filename:f});
 return {context,nodes,store,listeners,run:s=>vm.runInContext(s,context)};
}
const placementApp=freshApp();placementApp.run("beginPlacement();for(let i=0;i<16;i++){placementChoose(i===0?PLACEMENT_UNKNOWN:placementSession.questions[i].correct);placementNext()}");
const placementSaved=placementApp.store.get('fretboard-lab-v2');assert(placementSaved);
const placementReload=freshApp({'fretboard-lab-v2':placementSaved});assert.equal(placementReload.run('P.attempts'),0);assert.equal(placementReload.run('P.placement.answers["notes:2"]'),false);assert.equal(placementReload.run('recommendedSkill().key'),'notes:2');assert(placementReload.nodes.app.innerHTML.includes('RECOMMENDED LESSON'));assert.equal(placementReload.run('loadFailed'),false);
const probe=freshApp(),seedAnswers=JSON.parse(probe.run('JSON.stringify({intervals:INTERVAL_CHECKS.map(c=>c.a),note:LESSONS.notes[1].check.a})'));
const gen=JSON.parse(probe.run(`JSON.stringify((()=>{let t;do{t=chordQuestion()}while(t.board?.tap!=='chord');let p=chordToneQuestion('chords:0','Major',rand(range(12)));return{tap:t,pitch:p,zero:{unit:'intervals',id:'legacy-zero',prompt:'p',explain:'e',correct:'C',options:['C','D'],intervalDelta:0}}})())`));
// Realistic legacy + new-format history, including interval lesson checks, skill/interval stats, positions, dates and missed taps.
const rich={version:1,attempts:1,correct:1,streak:1,best:1,units:{notes:{n:1,c:1,recent:[true]}},days:{'2026-12-31':1},
 lessonAnswers:{intervals:{0:seedAnswers.intervals[0],1:seedAnswers.intervals[1],2:seedAnswers.intervals[2],3:seedAnswers.intervals[3]},notes:{1:seedAnswers.note}},
 lessonPositions:{notes:1,intervals:2},
 skillStats:{'notes:1':{n:3,c:2,recent:[true,false,true],stage:1,due:'2026-12-30',lastAdvance:'2026-12-28'}},
 intervalStats:{'4':{n:5,c:4,recent:[true,true,false,true,true]}},
 review:{[gen.tap.id]:{q:gen.tap,passes:0,misses:1},[gen.pitch.id]:{q:gen.pitch,passes:0,misses:2},'legacy-zero':{q:gen.zero,passes:0,misses:1}}};
const app2=freshApp({'fretboard-lab-v2':JSON.stringify(rich)});
assert.equal(app2.run('loadFailed'),false,'valid stored progress must restore on fresh boot');
assert.equal(app2.run('P.attempts'),1);assert.equal(app2.run('JSON.stringify(Object.fromEntries(Object.entries(P).filter(([k])=>k!=="rewards"&&k!=="questProgress")))'),JSON.stringify(rich),'restored progress must be untouched');assert.equal(app2.run('validBackup(P)'),true);
app2.run('mark(noteQuestion(),false)');assert.equal(JSON.parse(app2.store.get('fretboard-lab-v2')).attempts,2,'practice must persist');
const app3=freshApp({'fretboard-lab-v2':app2.store.get('fretboard-lab-v2')});
assert.equal(app3.run('P.attempts'),2);assert.equal(app3.run('validBackup(P)'),true);assert(app3.run('Object.keys(P.review).length')>=4,'review queue survives reload');
// Unreadable or invalid storage is preserved verbatim and never silently overwritten.
for(const bad of ['{corrupt',JSON.stringify({version:2,attempts:9}),JSON.stringify({version:1,attempts:'x'})]){
 const app4=freshApp({'fretboard-lab-v2':bad});
 assert.equal(app4.run('loadFailed'),true,'bad storage should flag loadFailed');
 assert.equal(app4.store.get('fretboard-lab-v2-recovery'),bad,'original bytes must be preserved under the recovery key');
 assert.equal(app4.run('recoveryRaw'),bad);
 app4.run('mark(noteQuestion(),false)');
 assert.equal(app4.store.get('fretboard-lab-v2-recovery'),bad,'later saves must not destroy the preserved backup');
 assert.equal(JSON.parse(app4.store.get('fretboard-lab-v2')).attempts,1,'new session still saves normally');
 assert.equal(app4.run('validBackup(P)'),true);
}
// Retry-of-retry and Back-to-results preserve the original session.
const app5=freshApp(),click=(a,has)=>{for(const fn of a.listeners.click||[])fn({target:{closest:()=>({dataset:{},hasAttribute:n=>has.includes(n),disabled:false})}})};
app5.run(`begin('lesson','notes:0')`);
for(let i=0;i<10;i++)app5.run(`submit(session.q.options.find(o=>o!==session.q.correct));advance()`);
assert.equal(app5.run('page'),'result');click(app5,['data-retry']);assert.equal(app5.run('session.kind'),'retry');assert.equal(app5.run('session.total'),10);
for(let i=0;i<10;i++)app5.run(`submit(session.q.options.find(o=>o!==session.q.correct));advance()`);
assert.equal(app5.run('page'),'result');click(app5,['data-retry']);assert.equal(app5.run('session.kind'),'retry');assert.equal(app5.run('session.total'),10,'second retry replays the new misses');
for(let i=0;i<10;i++)app5.run(`submit(session.q.correct);advance()`);
assert.equal(app5.run('page'),'result');assert.equal(app5.run('session.score'),10);click(app5,['data-result-back']);
assert.equal(app5.run('page'),'result');assert.equal(app5.run('session.kind'),'retry');assert.equal(app5.run('session.score'),0,'Back to results restores the previous (all-missed) retry result');assert.equal(app5.run('session.total'),10);assert.equal(app5.run('session.log.length'),10);
assert.equal(app5.run('P.attempts'),30,'each answer scores exactly once across original, retry and re-retry');
// Recovery durability: when the preservation copy cannot be written, the unreadable
// original is never overwritten — persistence pauses while the session/export survive.
const appQ=freshApp({'fretboard-lab-v2':'corrupt-bytes'},new Set(['fretboard-lab-v2-recovery']));
assert.equal(appQ.run('loadFailed'),true);assert.equal(appQ.run('persistBlocked'),true);assert.equal(appQ.run('save()'),false);
appQ.run('mark(noteQuestion(),false)');
assert.equal(appQ.store.get('fretboard-lab-v2'),'corrupt-bytes','unpreserved original must never be overwritten');
assert.equal(appQ.run('P.attempts'),1,'session progress stays in memory');
assert.equal(appQ.run('recoveryRaw'),'corrupt-bytes','original remains exportable from memory');
assert(appQ.nodes.storageStatus.textContent.includes('paused'),'banner should warn that saving is paused');
// Durable recovery: original preserved, later saves proceed, reload keeps both export paths distinct.
const appR=freshApp({'fretboard-lab-v2':'corrupt-bytes'});
assert.equal(appR.run('persistBlocked'),false);assert.equal(appR.store.get('fretboard-lab-v2-recovery'),'corrupt-bytes','recovery write must be verified durable');
appR.run('mark(noteQuestion(),false)');
const savedR=appR.store.get('fretboard-lab-v2');assert.equal(JSON.parse(savedR).attempts,1);
const appR2=freshApp({'fretboard-lab-v2':savedR,'fretboard-lab-v2-recovery':'corrupt-bytes'});
assert.equal(appR2.run('loadFailed'),false,'valid primary boots normally even with a recovery key present');
assert.equal(appR2.run('recoveryRaw'),'corrupt-bytes','recovered original stays exportable across reloads');
assert.equal(appR2.run('P.attempts'),1);
appR2.run('nav("progress")');assert(appR2.nodes.app.innerHTML.includes('data-export-recovery'),'progress page should offer the recovered-original download');assert(appR2.nodes.app.innerHTML.includes('data-export>'),'normal export still offered');
// An existing recovery key is never overwritten by a newer invalid primary.
const appK=freshApp({'fretboard-lab-v2':'new-corrupt','fretboard-lab-v2-recovery':'old-recovery'});
assert.equal(appK.run('recoveryRaw'),'old-recovery');assert.equal(appK.store.get('fretboard-lab-v2-recovery'),'old-recovery');assert.equal(appK.run('persistBlocked'),true);appK.run('mark(noteQuestion(),false)');assert.equal(appK.store.get('fretboard-lab-v2'),'new-corrupt');assert.equal(appK.run('unpreservedRaw'),'new-corrupt');appK.run('nav("progress")');assert(appK.nodes.app.innerHTML.includes('data-export-unreadable'));assert.equal(appK.store.get('fretboard-lab-v2-recovery'),'old-recovery');
// Unreadable storage must never be replaced when a read is denied.
const appRead=freshApp({'fretboard-lab-v2':'unknown-original'},new Set(),new Set(['fretboard-lab-v2']));assert.equal(appRead.run('persistBlocked'),true);appRead.run('mark(noteQuestion(),true)');assert.equal(appRead.store.get('fretboard-lab-v2'),'unknown-original');
const appRecRead=freshApp({'fretboard-lab-v2':'new-corrupt','fretboard-lab-v2-recovery':'old-recovery'},new Set(),new Set(['fretboard-lab-v2-recovery']));assert.equal(appRecRead.run('persistBlocked'),true);appRecRead.run('mark(noteQuestion(),true)');assert.equal(appRecRead.store.get('fretboard-lab-v2'),'new-corrupt');assert.equal(appRecRead.store.get('fretboard-lab-v2-recovery'),'old-recovery');
// Failed imports never delete the recovery copy; successful imports keep it too.
(async()=>{
 const appI=freshApp({'fretboard-lab-v2':'corrupt-bytes','fretboard-lab-v2-recovery':'corrupt-bytes'});
 const fakeChange=async(text)=>{for(const fn of appI.listeners.change||[])await fn({target:{id:'importFile',hasAttribute:()=>false,dataset:{},files:[{text:async()=>text}]}})};
 await fakeChange('definitely not json');
 assert.equal(appI.store.get('fretboard-lab-v2-recovery'),'corrupt-bytes','failed import must not delete the recovery copy');
 assert.equal(appI.run('recoveryRaw'),'corrupt-bytes');
 const valid=appI.run('JSON.stringify(P)');
 await fakeChange(valid);
 assert.equal(appI.store.get('fretboard-lab-v2-recovery'),'corrupt-bytes','successful import must not silently delete the recovery copy');
 assert.equal(JSON.parse(appI.store.get('fretboard-lab-v2')).version,1,'imported progress persisted');
})().catch(e=>{console.error(e);process.exitCode=1});
const pageHtml=require('fs').readFileSync('index.html','utf8');
assert.equal((pageHtml.match(/<img class="mark"/g)||[]).length,2,'both brand logos should use the image mark');
assert(pageHtml.includes('id="storageStatus"'),'storage status element missing');
assert(pageHtml.includes('app.js?v=r20270102-33a')&&pageHtml.includes('style.css?v=r20270102-33a'),'assets should carry the release version');
const swSrc=require('fs').readFileSync('sw.js','utf8'),cssSrc=require('fs').readFileSync('style.css','utf8');
assert(swSrc.includes('20270102-v33'),'service worker cache should match this release');
for(const token of ['storage-status','review-item','week-bar','skill-row','progress-wide','locate-wrong'])assert(cssSrc.includes(token),'missing style: '+token);
console.log('PASS: desktop sidebar logo, storage status element, versioned assets and new styles.');

// v2 onboarding, habit tracking and reminders.
const habitApp=freshApp();
assert.equal(habitApp.run('page'),'onboarding');
habitApp.run("onboardingDraft.name='Griffin';onboardingDraft.goal=5;onboardingDraft.genres=['Blues'];onboardingDraft.interests=['Scales & improvisation'];onboardingDraft.reminder='19:30';finishOnboarding(true)");
assert.equal(habitApp.run('page'),'placement');
assert.equal(habitApp.run('P.attempts'),0);
assert.equal(habitApp.run('dailyGoal()'),5);
assert.equal(habitApp.run("preferenceBoost('scales:2')>preferenceBoost('notes:0')"),true);
habitApp.run("for(let i=0;i<16;i++){placementChoose(PLACEMENT_UNKNOWN);placementNext()}");
assert.equal(habitApp.run('P.attempts'),0);
habitApp.run("nav('learn');P.profile.challengeStart=today();save();begin('lesson','notes:0');for(let i=0;i<10;i++){submit(session.q.correct);advance()}");
assert.equal(habitApp.run('dayStreak()'),1);
assert.equal(habitApp.run('challengeCount()'),1);
assert.equal(habitApp.run('session.goalHit'),true);
assert(habitApp.nodes.app.innerHTML.includes('Daily goal completed'));
habitApp.run("nav('learn')");
assert(habitApp.nodes.app.innerHTML.includes('Hey, Griffin.'));
assert(habitApp.nodes.app.innerHTML.includes('10 / 5'));
assert(habitApp.nodes.app.innerHTML.includes('1 / 30'));
assert.equal(habitApp.run("validBackup({...P,profile:{...P.profile,goal:99}})"),false);
assert.equal(habitApp.run("validBackup({...P,profile:{...P.profile,genres:['bad']}})"),false);
assert.equal(habitApp.run("validBackup({...P,profile:{...P.profile,reminder:'25:99'}})"),false);
assert.equal(habitApp.run("calendarReminder('19:30','2027-01-01').includes('DTSTART:20270101T193000')"),true);
assert.equal(habitApp.run("calendarReminder('19:30').includes('RRULE:FREQ=DAILY')"),true);
assert.equal(habitApp.run("calendarReminder('')"),null);
const habitReload=freshApp({'fretboard-lab-v2':habitApp.store.get('fretboard-lab-v2')});
assert.equal(habitReload.run('page'),'learn');
assert.equal(habitReload.run('P.attempts'),10);
assert.equal(habitReload.run('profile().name'),'Griffin');
assert.equal(habitReload.run('challengeCount()'),1);
habitReload.run("P.days={};P.days[plusDays(today(),-4)]=4;P.days[plusDays(today(),-3)]=1;P.days[plusDays(today(),-2)]=1;P.days[today()]=2");
assert.equal(habitReload.run('dayStreak()'),1);
assert.equal(habitReload.run('longestPracticeStreak()'),3);
const legacy=freshApp({'fretboard-lab-v2':JSON.stringify({version:1,attempts:3,correct:2,streak:1,best:1,days:{},units:{},review:{}})});
assert.equal(legacy.run('page'),'learn');
assert.equal(legacy.run('P.attempts'),3);
assert.equal(legacy.run('dailyGoal()'),10);
console.log('PASS: onboarding, profile validation, diagnostic separation, preferences, milestones, goals, challenge, recurring calendar format and legacy migration.');
habitReload.run("begin('daily')");
assert.equal(habitReload.run('session.total'),5);

const studyApp=freshApp({'fretboard-lab-v2':JSON.stringify({version:1,attempts:0,correct:0,streak:0,best:0,days:{},units:{},review:{}})});
studyApp.run(`
for(const k of VARIETY_KEYS)for(let i=0;i<100;i++){
 const q=varietyQuestion(k);assert(validQuestion(q),k+' invalid '+JSON.stringify(q));
 assert(q.options.includes(q.correct));assert.equal(new Set(q.options).size,q.options.length);
 if(q.location&&k.startsWith('notes:'))assert.equal(Number(q.correct),q.location[1]);
}
for(let i=0;i<100;i++){const q=earQuestion();assert(validQuestion(q));assert.equal(q.ear.delta,q.intervalDelta)}
for(const k of skillKeys()){
 beginStudySession('micro',k);assert.equal(session.total,3);assert(app.innerHTML.includes('mini-teach'));
 for(let i=0;i<3;i++){assert(validQuestion(session.q));submit(session.q.correct);assert(session.last);advance()}
 assert.equal(page,'result');assert.equal(session.score,3);assert(app.innerHTML.includes('Interactive lesson complete'));
}
for(const u of UNITS){
 beginStudySession('checkpoint',u.id);assert.equal(session.total,12);
 for(const k of skillKeys().filter(k=>skillUnit(k)===u.id))assert.equal(session.queue.filter(q=>q.skill===k).length,3);
 for(let i=0;i<12;i++){submit(session.q.correct);assert(session.last);assert(app.innerHTML.includes('Answer recorded.'));assert(!app.innerHTML.includes('Need a hint?'));advance()}
 assert.equal(page,'result');assert.equal(P.study.checkpoints[u.id].score,12);assert.equal(P.study.checkpoints[u.id].best,12);assert(masteryEvidence(u.id).pct>=20);
}
const saved=JSON.stringify(P.study.checkpoints.notes);beginStudySession('checkpoint','notes');submit(session.q.correct);nav('learn');assert.equal(JSON.stringify(P.study.checkpoints.notes),saved);
P.study=newStudy();P.review={};P.days={};
const q=fretQuestion('notes:0',0,5);
mark(q,true);mark(q,false);mark(q,true);assert.equal(heatRecord('notes',0,5).n,3);assert.equal(heatRecord('notes',0,5).c,2);assert.equal(heatClass(heatRecord('notes',0,5)),'heat-learning');
mark(mc('notes:0','Text only','A',['A','B'],'Text'),true);assert.equal(Object.keys(P.study.heat.notes).length,1);
const hit=attachSkill(qBase('notes','Find C','C',null,'C',{board:{tap:'note',target:0}}),'notes:0');
mark(hit,true,[1,3]);assert.equal(heatRecord('notes',1,3).n,1);
assert.equal(questDay().third,'variety');
for(let i=0;i<5;i++)mark(earQuestion(),true);
assert.equal(questDay().intervals,5);assert(questDay().topics.includes('notes'));assert(questDay().topics.includes('intervals'));
nav('heatmap');assert(app.innerHTML.includes('2 / 78 locations sampled'));assert(app.innerHTML.includes('67%'));
nav('learn');assert(app.innerHTML.includes('Daily quests'));nav('mastery');assert(app.innerHTML.includes('Skill mastery'));
assert(validBackup(P));assert(!validStudy({...P.study,version:2}));
const bad=structuredCloneForTest(P.study);bad.heat.notes['0,99']={n:1,c:1,recent:[true]};assert(!validStudy(bad));
function structuredCloneForTest(x){return JSON.parse(JSON.stringify(x))}
`);
const studyReload=freshApp({'fretboard-lab-v2':studyApp.store.get('fretboard-lab-v2')});
assert.equal(studyReload.run("heatRecord('notes',0,5).n"),3);
assert.equal(studyReload.run('questDay().intervals'),5);
console.log('PASS: 2,100 varied questions, all 32 interactive lessons, eight checkpoints, answer concealment, actual fret heatmap, quest tracking, backup validation and reload.');

const rewardsApp=freshApp({'fretboard-lab-v2':JSON.stringify({version:1,attempts:43,correct:37,streak:1,best:20,days:{},units:{},review:{}})});
rewardsApp.run(`
assert.equal(rewardXP(),185);assert.equal(rewardLevel().i,2);assert.equal(pendingTrophies().length,2);
assert.equal(trophyDefs.length,34);assert.equal(new Set(trophyDefs.map(t=>t.id)).size,trophyDefs.length);
assert.equal((roadmapMarkup().match(/data-unit=/g)||[]).length,8);assert(!roadmapMarkup().includes('disabled'));
openChest('correct-1');assert.equal(page,'chest');assert.equal(rewardData().opened.length,0);assert(app.innerHTML.includes('chest-ceremony'));assert(app.innerHTML.includes('5 taps left'));tapChest();nav('trophies');assert(!tapChest());assert.equal(rewardData().opened.length,0);openChest('correct-1');assert.equal(chestTaps,0);
for(let i=0;i<4;i++)tapChest();assert.equal(page,'chest');assert.equal(chestTaps,4);assert(app.innerHTML.includes('One more tap!'));assert.equal(rewardData().opened.length,0);
tapChest();assert.equal(page,'trophy-detail');assert.equal(rewardData().opened.length,1);assert(app.innerHTML.includes('ceremony-revealed'));
assert.equal(tapChest(),false);assert.equal(rewardData().opened.length,1);assert.equal(rewardXP(),185);
assert(shareMessage('gift').includes('guitar you got me'));assert(shareMessage('milestone').includes('First Note'));
const q=fretQuestion('notes:0',0,5);mark(q,true);assert.equal(rewardXP(),190);assert.equal(reportData().tracked,1);assert.equal(reportData().c,1);
saveLessonAnswer('notes',0,LESSONS.notes[0].check.a);assert.equal(rewardXP(),215);
saveLessonAnswer('notes',0,LESSONS.notes[0].check.a);assert.equal(rewardXP(),215);
saveLessonAnswer('notes',0,LESSONS.notes[0].check.opts.find(x=>x!==LESSONS.notes[0].check.a));assert.equal(rewardXP(),215);
for(const t of GUITAR_TASKS){assert(t.opts.includes(t.a));labId=t.id;labAnswer=t.a;assert(completeLab());assert(!completeLab())}
assert.equal(rewardData().tasks.length,10);assert.equal(rewardXP(),415);assert.equal(P.attempts,44);
P.days={};for(let i=2;i<=4;i++)P.days[plusDays(today(),-i)]=1;syncRewards();assert.equal(freezeBalance(),1);assert.equal(freezeDate(),plusDays(today(),-1));assert(useFreeze());assert(!useFreeze());assert.equal(dayStreak(),3);assert.equal(freezeBalance(),0);
assert(validBackup(P));assert(!validRewards({...P.rewards,opened:['not-a-trophy']}));assert(!validRewards({...P.rewards,tasks:['bogus']}));
nav('trophies');assert(app.innerHTML.includes('Your trophy case'));nav('guitar-labs');assert(app.innerHTML.includes('Play It'));nav('share-progress');assert(app.innerHTML.includes('Save share card (PNG)'));nav('progress');assert(app.innerHTML.includes('Last 7 days'));assert(app.innerHTML.includes('Version 3.3.0'));
`);
const rewardReload=freshApp({'fretboard-lab-v2':rewardsApp.store.get('fretboard-lab-v2')});
assert.equal(rewardReload.run('rewardData().opened.length'),1);
assert.equal(rewardReload.run('rewardData().tasks.length'),10);
assert.equal(rewardReload.run('freezeBalance()'),0);
assert.equal(rewardReload.run('P.attempts'),44);
console.log('PASS: legacy XP migration, 34 trophy definitions, five-tap opening, permanent non-duplicated rewards, 10 guitar labs, freeze bridging, weekly data, sharing screens, and persisted state.');

const questApp=freshApp({'fretboard-lab-v2':JSON.stringify({version:1,attempts:0,correct:0,streak:0,best:0,days:{},units:{},review:{}})});
questApp.run(`
assert.equal(monthPoints(),0);
for(let i=0;i<5;i++)mark(earQuestion(),true);
for(let i=0;i<5;i++)mark(fretQuestion('notes:0',0,5),true);
assert.equal(monthPoints(),3);assert.equal(questProgress().days[today()].earned.length,3);assert.equal(pendingQuestChests().length,3);
const id=questChestId(today(),0),base=rewardXP();assert(openQuestChest(id));assert.equal(page,'quest-chest');assert(app.innerHTML.includes('ceremony-quest'));tapQuestChest();nav('quests');assert(!tapQuestChest());assert(openQuestChest(id));assert.equal(questChestTaps,0);for(let i=0;i<4;i++)tapQuestChest();assert.equal(rewardXP(),base);assert(app.innerHTML.includes('One more tap!'));tapQuestChest();assert.equal(page,'quest-reveal');assert(app.innerHTML.includes('ceremony-revealed'));assert.equal(rewardXP(),base+10);assert(!tapQuestChest());assert(!openQuestChest(id));assert.equal(monthPoints(),3);
assert.equal(questProgress().days[today()].opened.length,1);assert.equal(pendingQuestChests().length,2);
const p=questProgress(),month=monthKey(),[sample,sample2]=range(31).map(i=>month+'-'+String(i+1).padStart(2,'0')).filter(d=>validDate(d)&&d!==today());
p.days[sample]={goal:10,third:'variety',earned:[0,1,2],opened:[]};p.days[sample2]={goal:10,third:'review',earned:[0,1,2],opened:[]};
assert.equal(monthPoints(),9);let mid=monthChestId(month,0);assert(openQuestChest(mid));for(let i=0;i<5;i++)tapQuestChest();assert.equal(rewardXP(),base+60);assert(!openQuestChest(mid));
const currentWeek=weekStart();assert.equal(weekCorrect(currentWeek),10);assert.equal(p.rank.level,0);syncRank(plusDays(currentWeek,7));assert.equal(p.rank.level,1);assert(p.rank.last.advanced);syncRank(plusDays(currentWeek,7));assert.equal(p.rank.level,1);
assert(validQuestProgress(p));save();nav('quests');assert(app.innerHTML.includes('Monthly challenge')||app.innerHTML.includes('MONTHLY CHALLENGE'));assert(app.innerHTML.includes('Daily quests'));nav('ranks');assert(app.innerHTML.includes('Silver rank'));assert(app.innerHTML.includes('No live opponents'));assert(!validQuestProgress({...p,monthOpened:['month:'+month+':2']}));
`);
const questReload=freshApp({'fretboard-lab-v2':questApp.store.get('fretboard-lab-v2')});
assert.equal(questReload.run('questProgress().rank.level'),1);
assert.equal(questReload.run('questBonusXP()'),60);
assert.equal(questReload.run('monthPoints()'),9);
console.log('PASS: individual daily chest unlocks and claims, monthly thresholds and rewards, durable prior chests, rank promotion once per week, validation and migration.');

const giftApp=freshApp();
giftApp.run(`
const intro='Remember the guitar you got me? I’m still learning, and I wanted you to see how far I’ve come!!! I’m currently learning ';
assert.equal(shareMessage('gift'),intro+'guitar theory.');
for(const k of skillKeys()){assert(recordCompletedLesson(k));assert.notEqual(latestLessonTopic(),'guitar theory');assert(!shareMessage('gift').includes(' XP'))}
saveLessonAnswer('chords',2,LESSONS.chords[2].check.a);
assert.equal(shareMessage('gift'),intro+'how to play suspended chords.');
saveLessonAnswer('notes',0,LESSONS.notes[0].check.opts.find(x=>x!==LESSONS.notes[0].check.a));
assert.equal(rewardData().lastLesson,'chords:2');
beginStudySession('micro','scales:2');for(let i=0;i<3;i++){submit(session.q.correct);advance()}
assert.equal(page,'result');assert.equal(rewardData().lastLesson,'scales:2');
begin('lesson','triads:1');for(let i=0;i<10;i++){submit(session.q.correct);advance()}
assert.equal(page,'result');assert.equal(rewardData().lastLesson,'triads:1');
assert.equal(shareMessage('gift'),intro+'chord inversions.');
shareMode='gift';nav('share-progress');assert(!app.innerHTML.includes('share-stats'));assert(app.innerHTML.includes('chord inversions'));assert(app.innerHTML.includes('Share message'));
let sent,copied;navigator.share=d=>{sent=d};navigator.clipboard={writeText:t=>{copied=t}};shareSend();copyShare();assert.equal(sent.text,shareMessage('gift'));assert.equal(Object.keys(sent).length,1);assert.equal(copied,shareMessage('gift'));
shareMode='milestone';nav('share-progress');assert(app.innerHTML.includes('share-stats'));assert(shareMessage().includes(' XP'));
assert(validBackup(P));assert(!validRewards({...rewardData(),lastLesson:'bogus:1'}));
`);
const giftReload=freshApp({'fretboard-lab-v2':giftApp.store.get('fretboard-lab-v2')});
assert.equal(giftReload.run('rewardData().lastLesson'),'triads:1');
assert(giftReload.run("shareMessage('gift')").endsWith('chord inversions.'));
console.log('PASS: personalized gift messages for all 32 lessons, completion order, quiz completion, text-only sharing, preview and backup persistence.');

const iconApp=freshApp();
iconApp.run(`
assert.equal(Object.keys(LAB_MARKS).length,10);
assert.equal(new Set(GUITAR_TASKS.map(t=>LAB_MARKS[t.id].art)).size,10);
nav('guitar-labs');assert.equal((app.innerHTML.match(/<svg viewBox="0 0 48 48"/g)||[]).length,10);
for(const t of GUITAR_TASKS){assert(app.innerHTML.includes('data-lab="'+t.id+'">'+labMark(t.id)))}
labId='pent';labAnswer=null;nav('guitar-lab');assert(app.innerHTML.includes(labMark('pent')));labAnswer=GUITAR_TASKS.find(t=>t.id==='pent').a;assert(completeLab());nav('guitar-labs');assert(app.innerHTML.includes(labMark('pent',true)));assert(app.innerHTML.includes('· Completed'));assert.equal((app.innerHTML.match(/lab-mark-complete/g)||[]).length,1);
`);
console.log('PASS: ten distinct lab marks, matching detail pages and retained completion indicators.');

const v3=freshApp();
v3.run("P=fresh();nav('learn');assert(app.innerHTML.includes('home-main'));assert(app.innerHTML.includes('data-unit=\"scales\"'));assert(app.innerHTML.includes('Daily quests'));nav('practice');begin('daily-five');assert.equal(session.total,5);for(let i=0;i<5;i++){assert(session.q.options.length>=2);submit(session.q.correct);if(i===0){libraryClick({dataset:{bookmark:session.q.id},hasAttribute:()=>false});assert.equal(P.library.questions.length,1);assert(session.answered)}advance()}assert.equal(page,'result');assert.equal(P.attempts,5);assert.equal(P.library.history.length,1);assert.equal(P.library.history[0].title,'Daily 5');assert.equal(P.library.history[0].score,5);assert(validBackup(P));nav('history');assert(app.innerHTML.includes('Daily 5'));historyIndex=0;nav('history-detail');assert(app.innerHTML.includes('Correct answer'));nav('saved');assert(app.innerHTML.includes('Practice saved questions (1)'));libraryClick({dataset:{},hasAttribute:x=>x==='data-saved-start'});assert.equal(session.total,1);submit(session.q.correct);advance();assert.equal(P.attempts,6);assert.equal(P.library.history.length,2);nav('explore');atlas.tab='scale';atlas.root=9;atlas.scale='Minor pentatonic';const fav=atlasFavorite();libraryClick({dataset:{favorite:JSON.stringify(fav)},hasAttribute:()=>false});assert.equal(P.library.favorites.length,1);nav('favorites');assert(app.innerHTML.includes('A Minor pentatonic'));atlas.root=0;libraryClick({dataset:{openFavorite:'0'},hasAttribute:()=>false});assert.equal(atlas.root,9);assert.equal(atlas.scale,'Minor pentatonic');libraryClick({dataset:{favorite:JSON.stringify({kind:'lesson',key:'intervals:2'})},hasAttribute:()=>false});assert.equal(P.library.favorites.length,2);assert(validBackup(P));assert(!validBackup({...P,library:{...P.library,favorites:[{kind:'atlas',root:99}]}}));save()");
const v3Reload=freshApp({'fretboard-lab-v2':v3.store.get('fretboard-lab-v2')});assert.equal(v3Reload.run('P.attempts'),6);assert.equal(v3Reload.run('P.library.history.length'),2);assert.equal(v3Reload.run('P.library.questions.length'),1);assert.equal(v3Reload.run('P.library.favorites.length'),2);assert.equal(v3Reload.run('loadFailed'),false);
console.log('PASS: V3 Daily 5 MCQ, saved questions, recent session history, favorites, validation and reload.');

v3.run("nav('settings');assert(app.innerHTML.includes('Sound effects · Off'));libraryClick({dataset:{feedbackOption:'sound'},hasAttribute:()=>false});assert(P.feedbackPrefs.sound);libraryClick({dataset:{feedbackOption:'sound'},hasAttribute:()=>false});assert(!P.feedbackPrefs.sound);assert(validBackup(P));nav('curriculum');assert(app.innerHTML.includes('Everything is unlocked'));nav('practice');assert(app.innerHTML.includes('data-start=\"unit\" data-id=\"scales\"'));begin('daily-five');session.celebration={title:'Level 2',subtitle:'Chord Seeker',icon:'progress'};while(page==='quiz'){submit(session.q.correct);advance()}assert(app.innerHTML.includes('level-celebration'));libraryClick({dataset:{},hasAttribute:x=>x==='data-celebration-dismiss'});assert(!app.innerHTML.includes('level-celebration'));assert(app.innerHTML.includes('Session complete'));assert(validBackup(P))");
console.log('PASS: V3 unlocked curriculum, topic practice actions, optional feedback settings and celebration dismissal.');
vm.runInContext(`
for(const scale of Object.keys(SCALES))for(let root=0;root<12;root++){
 const boxes=range(5).map(i=>scalePositionBox(root,scale,i));
 for(let i=0;i<5;i++){
  const box=boxes[i];assert(box.length>=6);assert.equal(new Set(box.map(p=>p.s)).size,6);
  for(const p of box){assert(p.f>=0&&p.f<=24);assert(SCALES[scale].includes(p.d));assert.equal(p.d,mod(noteAt(p.s,p.f)-root))}
  for(let j=1;j<box.length;j++){const a=box[j-1],b=box[j];assert([40,45,50,55,59,64][a.s]+a.f<[40,45,50,55,59,64][b.s]+b.f)}
 }
 for(let i=0;i<4;i++){const merged=scaleStage(root,scale,[i,i+1]);for(let str=0;str<6;str++)assert(merged.some(p=>p.s===str&&p.positions.length===2),scale+' '+root+' '+i+' '+str)}
 const all=scaleStage(root,scale,[0,1,2,3,4]);assert.equal(new Set(all.map(p=>p.s+','+p.f)).size,all.length);assert.equal(new Set(all.map(p=>p.d)).size,SCALES[scale].length);
 for(let str=0;str<6;str++){const f=all.filter(p=>p.s===str);for(let i=f[0].f;i<=f.at(-1).f;i++){if(SCALES[scale].includes(mod(noteAt(str,i)-root)))assert(f.some(p=>p.f===i))}}
}
startGuided('scales');changeGuidedStep(2);assert(app.innerHTML.includes('1. Learn each position'));assert(app.innerHTML.includes('3. Combine the shapes'));
for(let stage=0;stage<12;stage++){pentStage(stage);for(let dir of ['up','down']){pentDirection(dir);assert(app.innerHTML.includes('Note 1 / '+pentLearn.length));if(stage>=5)assert(app.innerHTML.includes('scale-shared'));for(let j=1;j<pentLearn.length;j++)pentMove(1);assert(app.innerHTML.includes('Note '+pentLearn.length+' / '+pentLearn.length));pentMove(1);assert.equal(pentLearn.step,pentLearn.length-1)}}
pentLearn.root=7;pentLearn.step=0;render();assert(app.innerHTML.includes('G minor pentatonic'));assert(app.innerHTML.includes('Original example'));
nav('explore');atlas.tab='scale';atlas.scale='Major';atlas.root=7;resetPentatonic();pentStage(11);assert(app.innerHTML.includes('All five'));assert(app.innerHTML.includes('G major'));
for(let j=0;j<1000;j++){const q=pentatonicQuestion('scales:2');assert(validQuestion(q));if(q.prompt.startsWith('Which fret on the ')){assert(q.explain.includes('belongs to both shapes'));assert(q.options.includes(q.correct))}}
`,context);
console.log('PASS: 420 correctly tuned scale regions across seven scales and twelve keys, neighboring overlaps, complete combined note maps, all 12 stages, direction, transposition and new connection quizzes.');
vm.runInContext(`
for(const progression of Object.keys(IMPROV_PROGRESSIONS))for(let root=0;root<12;root++)for(let position=0;position<5;position++){
 const state={progression,root,position,bar:0};const first=improvContext(state);
 for(let bar=0;bar<first.chords.length;bar++){
  const ctx=improvContext({...state,bar});assert.equal(ctx.lo,first.lo);assert.equal(ctx.hi,first.hi);
  const points=improvPoints(ctx);assert(points.length);assert(ctx.lo>=0&&ctx.hi<=24);
  for(const p of points){assert.equal(noteAt(p.s,p.f),p.pc);assert.equal(p.inScale,SCALES[ctx.p.scale].includes(mod(p.pc-root)));assert.equal(!!p.tone,ctx.chord.tones.some(t=>t.pc===p.pc));assert.equal(pcOfName(p.name),p.pc)}
  for(const tone of ctx.chord.tones){assert.equal(pcOfName(tone.name),tone.pc);assert(points.some(p=>p.tone?.pc===tone.pc))}
  const arp=improvArpeggio(ctx);assert(arp.length);for(let i=1;i<arp.length;i++)assert(arp[i].pitch>arp[i-1].pitch);
  const voices=improvVoices(ctx);assert(voices.length);for(const v of voices){assert.equal(v.from.s,v.to.s);assert(ctx.next.tones.some(t=>t.pc===v.to.pc));assert(!improvPoints(ctx,ctx.next).some(p=>p.tone&&p.s===v.from.s&&Math.abs(p.f-v.from.f)<Math.abs(v.to.f-v.from.f)))}
 }
 for(const mode of Object.keys(IMPROV_MODES))for(let i=0;i<3;i++){const q=improvQuestion(mode,state);assert(validQuestion(q),JSON.stringify(q));assert(q.options.includes(q.correct));assert(q.options.length>=2);if(q.pitch)assert.equal(new Set(q.options.map(pcOfName)).size,q.options.length)}
}
Object.assign(improv,{root:9,progression:'blues',position:0,bar:0,mode:'targets',display:'degrees',step:0,voiceIndex:0});
const blues=improvContext();assert.equal(blues.chord.name,'A7');assert(improvPoints(blues).some(p=>p.tone?.name==='C♯'&&!p.inScale));improv.bar=4;assert.equal(improvContext().chord.name,'D7');assert(improvPoints(improvContext()).some(p=>p.tone?.name==='F♯'&&!p.inScale));
nav('learn');assert(app.innerHTML.includes('Play the changes'));nav('practice');assert(app.innerHTML.includes('Play the changes'));nav('curriculum');assert(app.innerHTML.includes('Applied improvisation'));
nav('improv');assert(app.innerHTML.includes('D7'));assert(app.innerHTML.includes('improv-outside'));assert(improvClick({dataset:{improvMode:'arpeggios'}}));assert(app.innerHTML.includes('Note ')||app.innerHTML.includes('note 1 /'));improvClick({dataset:{improvAction:'arp-next'}});assert.equal(improv.step,1);
improvClick({dataset:{improvMode:'voice'}});assert(app.innerHTML.includes('Try another voice'));improvClick({dataset:{improvAction:'follow'}});assert.equal(improv.bar,6);improvChange({dataset:{improvSetting:'progression'},value:'jazz'});assert.equal(improv.bar,0);
P=fresh();for(const mode of Object.keys(IMPROV_MODES)){begin('improv',mode);assert.equal(session.total,5);assert.equal(session.id,mode);while(page==='quiz'){assert(validQuestion(session.q));submit(session.q.correct);advance()}assert.equal(session.score,5);assert(app.innerHTML.includes('Return to improvisation'));if(session.celebration)libraryClick({dataset:{},hasAttribute:x=>x==='data-celebration-dismiss'});}
assert.equal(P.attempts,20);assert.equal(P.library.history.length,4);assert(P.library.history.every(x=>x.title.startsWith('Improvisation')));assert(validBackup(P));
`,context);
console.log('PASS: 240 key/progression/position combinations, harmonic overlays, correct spellings, ordered arpeggios, nearest-tone voice leading, 2,880 valid practice questions, and all four tracked quiz sessions.');
vm.runInContext(`{
P=fresh();onboardingDraft=profile();onboardingStep=0;nav('onboarding');assert(app.innerHTML.includes('1 / 3'));habitClick({dataset:{},hasAttribute:k=>k==='data-onboard-next'});assert(app.innerHTML.includes('2 / 3'));habitClick({dataset:{},hasAttribute:k=>k==='data-onboard-next'});assert(app.innerHTML.includes('3 / 3'));habitClick({dataset:{},hasAttribute:k=>k==='data-onboard-skip'});assert.equal(page,'learn');assert(profile().onboarded);
P=fresh();nav('learn');assert(app.innerHTML.includes('Start learning'));assert(app.innerHTML.includes('Take skill assessment'));assert(app.innerHTML.includes('data-learning-path'));assert.equal((app.innerHTML.match(/data-start="daily-five"/g)||[]).length,1);assert.equal((app.innerHTML.match(/data-unit=/g)||[]).length,8);nav('practice');assert(app.innerHTML.includes('More practice modes'));assert(app.innerHTML.includes('Chord workshop'));assert(app.innerHTML.includes('data-start="ear"'));
for(let root=0;root<12;root++)for(const type of Object.keys(FORMULA_VARIANTS)){
 const s=formulaShape(root,type),expected=FORMULA_VARIANTS[type].tones.map(mod).sort((a,b)=>a-b),actual=[...new Set(s.frets.flatMap((f,i)=>f<0?[]:[mod(noteAt(i,f)-root)]))].sort((a,b)=>a-b);
 assert.deepEqual(actual,expected,type+' '+root);assert.equal(formulaDelta(root,type).length,1);
 for(const t of formulaNotes(root,type))assert.equal(pcOfName(t.name),mod(root+t.d));
 for(let i=0;i<4;i++){const q=workshopQuestion(root,type,i);assert(validQuestion(q),JSON.stringify(q));assert(q.options.includes(q.correct));assert(!q.explain.includes('undefined'))}
 for(const display of ['intervals','notes']){Object.assign(formulaLab,{root,type,display});nav('formula');assert(app.innerHTML.includes('Chord workshop'));assert(!app.innerHTML.includes('undefined'));if(type==='Add9'&&display==='intervals')assert(app.innerHTML.includes('>9</span>'))}
}
P=fresh();Object.assign(formulaLab,{root:2,type:'Sus4',display:'intervals'});begin('formula');assert.equal(session.total,5);const missed=session.q;submit('Not sure yet');assert(!session.last);assert(app.innerHTML.includes('Let’s work it out.'));assert(P.review[missed.id]);advance();while(page==='quiz'){submit(session.q.correct);advance()}assert.equal(session.score,4);assert(app.innerHTML.includes('Return to chord workshop'));assert(validBackup(P));assert(dailyFiveQueue().some(q=>q.id===missed.id));
for(const progression of Object.keys(IMPROV_PROGRESSIONS))for(let root=0;root<12;root++)for(let set=0;set<4;set++){
 const ctx=improvContext({progression,root,position:2,bar:0}),pair=improvTriadPair(ctx,set);
 assert(pair.from.length===3&&pair.to.length===3);assert.equal(pair.movement,pair.to.reduce((n,f,i)=>n+Math.abs(f-pair.from[i]),0));
 for(const [chord,fs] of [[ctx.chord,pair.from],[ctx.next,pair.to]])assert.deepEqual(fs.map((f,i)=>noteAt(set+i,f)).sort((a,b)=>a-b),chord.tones.slice(0,3).map(t=>t.pc).sort((a,b)=>a-b));
 assert(improvTriadCandidates(ctx.next,set).every(fs=>fs.reduce((n,f,i)=>n+Math.abs(f-pair.from[i]),0)>=pair.movement));
}
Object.assign(improv,{mode:'voice',root:9,progression:'blues',position:0,bar:3,triadSet:3});nav('improv');assert(app.innerHTML.includes('Connect all three chord tones'));assert(app.innerHTML.includes('total frets of movement'));
}`,context);
console.log('PASS: 3-step skippable onboarding, focused home/practice, 84 correctly voiced chord transformations, 336 checked workshop questions, uncertain-answer review, and 192 verified triad voice-leading pairs.');
