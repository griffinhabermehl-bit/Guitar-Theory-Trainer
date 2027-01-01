const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={app:{innerHTML:''},streak:{textContent:''}};
const context=vm.createContext({assert,console,document:{getElementById:id=>nodes[id],querySelectorAll:()=>[],addEventListener:()=>{}},navigator:{},localStorage:{getItem:()=>null,setItem:()=>{}},scrollTo:()=>{}});
vm.runInContext(fs.readFileSync('lessons.js','utf8'),context);
vm.runInContext(fs.readFileSync('practice.js','utf8'),context);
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
for(let i=0;i<10;i++){let q=session.q;assert(app.innerHTML.includes('quiz-workspace'));assert(app.innerHTML.includes('quiz-interactions'));if(i<6){assert(q.board.anchor);assert.equal(q.board.mark[0]-q.board.anchor[0],i<3?0:1)}else if(i<8)assert(!q.board);else{assert.equal(q.skill,'intervals:'+(i===8?0:3));if(i===8)assert(q.board.anchor&&q.board.count)}submit(q.correct);advance()}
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
nav('trainer');assert(app.innerHTML.includes('Interval trainer'));nav('practice');assert(app.innerHTML.includes('Spaced review'));assert(app.innerHTML.includes('Adaptive practice'));assert(app.innerHTML.includes('Interval trainer'));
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
nav('explore');assert(app.innerHTML.includes('Explore the fretboard'));assert(app.innerHTML.includes('CAGED shape'));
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
P=fresh();begin('daily');assert(session.gen);for(let i=0;i<10;i++){assert.equal(Boolean(session.q.skill),![1,3,5].includes(i),'daily question '+i);answerCurrent();advance()}assert.equal(session.score,10);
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
`,context);
const pageHtml=require('fs').readFileSync('index.html','utf8');
assert.equal((pageHtml.match(/<img class="mark"/g)||[]).length,2,'both brand logos should use the image mark');
console.log('PASS: desktop sidebar logo uses the custom guitar image.');
