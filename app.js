'use strict';
const N=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'],T=[4,9,2,7,11,4],S=['E','A','D','G','B','e'], DEG=['1','♭2','2','♭3','3','4','♯4/♭5','5','♭6','6','♭7','7'];
const mod=x=>(x%12+12)%12, rand=a=>a[Math.floor(Math.random()*a.length)], range=n=>Array.from({length:n},(_,i)=>i), shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const CHORDS={Major:[0,4,7],Minor:[0,3,7],Sus2:[0,2,7],Sus4:[0,5,7],Add9:[0,4,7,14],'Dominant 7':[0,4,7,10],'Major 7':[0,4,7,11],'Minor 7':[0,3,7,10],Diminished:[0,3,6],Augmented:[0,4,8]};
const SCALES={Major:[0,2,4,5,7,9,11],'Natural minor':[0,2,3,5,7,8,10],'Major pentatonic':[0,2,4,7,9],'Minor pentatonic':[0,3,5,7,10],Blues:[0,3,5,6,7,10],Dorian:[0,2,3,5,7,9,10],Mixolydian:[0,2,4,5,7,9,10]};
const SHAPES={C:{f:[-1,3,2,0,1,0],r:0},A:{f:[-1,0,2,2,2,0],r:9},G:{f:[3,2,0,0,0,3],r:7},E:{f:[0,2,2,1,0,0],r:4},D:{f:[-1,-1,0,2,3,2],r:2}};
const UNITS=[
{id:'notes',icon:'A♯',title:'Fretboard foundations',sub:'Notes on every string'},
{id:'intervals',icon:'1·3',title:'Intervals',sub:'Guided lessons + fretboard practice'},
{id:'chords',icon:'sus',title:'Chord building',sub:'Major, minor, sus and add9'},
{id:'barre',icon:'E/A',title:'Barre chords',sub:'Major and minor E/A shapes'},
{id:'caged',icon:'C',title:'CAGED system',sub:'Five connected shapes'},
{id:'triads',icon:'△',title:'Triads and inversions',sub:'Three notes, many voicings'},
{id:'scales',icon:'♮',title:'Scales & pentatonics',sub:'Connect melodies with harmony'},
{id:'harmony',icon:'I·V',title:'Harmony & application',sub:'Keys, progressions and blues'}
];
const UI_ART={"learn":"<path d=\"M3 5q5-1 9 2v15q-4-3-9-2zM21 5q-5-1-9 2v15q4-3 9-2z\"/>","practice":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>","explore":"<path d=\"M14 3l7 7-9 9q-4 4-8 0t0-8zM10 7l7 7M7 10l7 7M6 15l3 3M17 6l3-3\"/>","progress":"<path d=\"M7 3h10v6a5 5 0 0 1-10 0zM7 5H3v3a4 4 0 0 0 4 4M17 5h4v3a4 4 0 0 1-4 4M12 14v5M7 21h10M9 19h6\"/>","notes":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M3 9h18M3 15h18M9 4v16M15 4v16\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"currentColor\"/>","intervals":"<path d=\"M4 18V6M20 18V6M4 12h16m-4-4 4 4-4 4M8 8l-4 4 4 4\"/>","chords":"<path d=\"M4 3v18M12 3v18M20 3v18M4 9h16M4 15h16\"/><circle cx=\"4\" cy=\"6\" r=\"2.4\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"12\" r=\"2.4\" fill=\"currentColor\"/><circle cx=\"20\" cy=\"18\" r=\"2.4\" fill=\"currentColor\"/>","barre":"<path d=\"M5 3v18M12 3v18M19 3v18M4 8h16M4 15h16\"/><rect x=\"3\" y=\"5\" width=\"18\" height=\"5\" rx=\"2.5\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"18\" r=\"2.5\" fill=\"currentColor\"/>","caged":"<rect x=\"2.5\" y=\"3\" width=\"7\" height=\"7\" rx=\"2\"/><rect x=\"14.5\" y=\"14\" width=\"7\" height=\"7\" rx=\"2\"/><path d=\"M9.5 6.5h5q3 0 3 3V14M14.5 17.5h-5q-3 0-3-3V10\"/>","triads":"<path d=\"M12 4 3.5 19h17z\"/><circle cx=\"12\" cy=\"4\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"3.5\" cy=\"19\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"20.5\" cy=\"19\" r=\"2.5\" fill=\"currentColor\"/>","scales":"<path d=\"m3 18 5-6 4 3 5-8 4 3\"/><circle cx=\"3\" cy=\"18\" r=\"1.8\" fill=\"currentColor\"/><circle cx=\"8\" cy=\"12\" r=\"1.8\" fill=\"currentColor\"/><circle cx=\"12\" cy=\"15\" r=\"1.8\" fill=\"currentColor\"/><circle cx=\"17\" cy=\"7\" r=\"1.8\" fill=\"currentColor\"/><circle cx=\"21\" cy=\"10\" r=\"1.8\" fill=\"currentColor\"/>","harmony":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3v4M21 12h-4M12 21v-4M3 12h4M10 15V8l6-2v7\"/><circle cx=\"8\" cy=\"15\" r=\"2\" fill=\"currentColor\"/><circle cx=\"14\" cy=\"13\" r=\"2\" fill=\"currentColor\"/>","saved":"<path d=\"M6 3h12v18l-6-4-6 4z\"/>","history":"<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5M12 7v5l4 2\"/>","quiz":"<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"2\"/><path d=\"m8 8 1 1 2-2m2 1h3m-8 6 1 1 2-2m2 1h3\"/>","speed":"<circle cx=\"12\" cy=\"13\" r=\"8\"/><path d=\"M12 13l4-4M9 2h6M12 2v3\"/>","spark":"<path d=\"M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z\"/>"};
function uiIcon(key){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(UI_ART[key]||UI_ART.learn)+'</svg>'}
function form(a){return a.map(x=>x===14?'9':DEG[mod(x)]).join(' – ')}
// Diatonic spelling: note names derived from a key must use the correct letter
// (F♯ vs G♭, E♯ vs F) while absolute fretboard labels keep the fixed N names.
const LETTERS=['C','D','E','F','G','A','B'],LETTER_PC=[0,2,4,5,7,9,11];
const INTERVAL_LETTERS=[0,1,1,2,2,3,4,4,5,5,6,6];
const SCALE_LETTERS={Major:[0,1,2,3,4,5,6],'Natural minor':[0,1,2,3,4,5,6],'Major pentatonic':[0,1,2,4,5],'Minor pentatonic':[0,2,3,4,6],'Blues':[0,2,3,4,4,6],Dorian:[0,1,2,3,4,5,6],Mixolydian:[0,1,2,3,4,5,6]};
const CHORD_LETTERS={Major:[0,2,4],Minor:[0,2,4],Sus2:[0,1,4],Sus4:[0,3,4],Add9:[0,2,4,1],'Dominant 7':[0,2,4,6],'Major 7':[0,2,4,6],'Minor 7':[0,2,4,6],Diminished:[0,2,4],Augmented:[0,2,4]};
const TRIAD_LETTERS=[0,2,4];
function pcOfName(name){let m=/^([A-G])([♯♭𝄪𝄫]*)$/.exec(String(name));if(!m)return null;let pc=LETTER_PC[LETTERS.indexOf(m[1])],acc=0;for(const c of m[2])acc+=c==='♯'?1:c==='♭'?-1:c==='𝄪'?2:-2;return mod(pc+acc)}
const SPELL_ACC={'0':'','1':'♯','-1':'♭','2':'𝄪','-2':'𝄫'};
function spellNote(r,letterOffset,delta){let name=N[r],letter=LETTERS.indexOf(name[0]),l=(letter+letterOffset)%7,target=mod(r+delta),a=mod(target-LETTER_PC[l]);if(a>6)a-=12;return a in SPELL_ACC?LETTERS[l]+SPELL_ACC[a]:N[target]}
function spellInterval(r,d){return spellNote(r,INTERVAL_LETTERS[d],d)}
function spellScaleTone(r,name,delta){return spellNote(r,SCALE_LETTERS[name][SCALES[name].indexOf(delta)],delta)}
function spellChordTone(r,type,delta){return spellNote(r,CHORD_LETTERS[type][CHORDS[type].indexOf(delta)],delta)}
function spellTriadTone(r,minor,delta){return spellNote(r,TRIAD_LETTERS[[0,minor?3:4,7].indexOf(delta)],delta)}
// Pitch-graded note questions: options never contain enharmonic duplicates and
// grading accepts any respelling of the same pitch class.
function noteOptions(name,pc){return makeChoices(name,N.filter((n,i)=>i!==pc),4)}
function noteMc(key,prompt,name,pc,explain,extra={}){return mc(key,prompt,name,noteOptions(name,pc),explain,{...extra,pitch:true,correctPc:pc})}
function shapeAt(name,r){let sh=SHAPES[name],shift=mod(r-sh.r);return {name,root:r,shift,frets:sh.f.map(f=>f<0?-1:f+shift)}}
function noteAt(s,f){return mod(T[s]+f)}
function makeChoices(correct,choices,n=4){return shuffle([correct,...shuffle([...new Set(choices)].filter(x=>x!==correct)).slice(0,n-1)])}
function qBase(unit,prompt,correct,options,explain,extra={}){let q={unit,prompt,correct:String(correct),options,explain,...extra};q.id=JSON.stringify([unit,prompt,q.correct,q.board||null,q.shape||null,q.sub||null]);return q}
function noteQuestion(){let s=rand(range(6)),f=rand(range(13)),r=noteAt(s,f);if(Math.random()<.52)return qBase('notes','Name the highlighted note.',N[r],N,'The '+S[s]+' string at fret '+f+' is '+N[r]+'.',{board:{mark:[s,f]},sub:S[s]+' string · Fret '+f});let target=rand(range(12));return qBase('notes','Find '+N[target]+' on the '+S[s]+' string.',N[target],null,'Look for '+N[target]+' along the highlighted string. Open strings and the 12th fret are octaves.',{board:{tap:'note',string:s,target}})}
function intervalQuestion(stage){
 const core=[2,3,4,5,7],d=rand(core),mode=stage===undefined?rand(['same','same','cross','note']):stage;
 if(mode==='note'){let r=rand(range(12)),name=spellInterval(r,d);return qBase('intervals','What note is the '+INTERVAL_NAMES[d]+' of '+N[r]+'?',name,noteOptions(name,mod(r+d)),INTERVAL_NAMES[d]+' = '+d+' semitones above '+N[r]+' in this key, which is '+name+'.',{hint:'Find '+N[r]+' on any string, then move '+d+' frets higher.',intervalDelta:d,pitch:true,correctPc:mod(r+d)})}
 let s=mode==='cross'?rand(range(5)):rand(range(6)),gap=mode==='cross'?(s===3?4:5):0,base=mode==='cross'?rand([4,5,6,7]):rand(range(13-d)),target=base+d-gap,t=mode==='cross'?s+1:s,r=noteAt(s,base),note=noteAt(t,target);
 let explanation=mode==='cross'?'The next thinner string is '+gap+' semitones higher at the same fret. '+gap+(target-base>=0?' + '+(target-base):' − '+(base-target))+' = '+d+' semitones. ':'Count '+target+' − '+base+' = '+d+' frets. ';
 return qBase('intervals','What interval is the highlighted note from the gold root?',DEG[d],makeChoices(DEG[d],core.map(i=>DEG[i])),explanation+N[r]+' to '+N[note]+' is a '+INTERVAL_NAMES[d].toLowerCase()+'.',{board:{anchor:[s,base],mark:[t,target],root:r},sub:'Root: '+N[r]+' · '+stringTitle(s)+' string, fret '+base,hint:mode==='cross'?'On adjacent strings, the same fret is five semitones higher (except G → B, which is four). Add or subtract the change in fret number.':'Count the fret spaces between the two dots. Each fret is a semitone.',intervalDelta:d});
}
function chordQuestion(){let type=rand(Object.keys(CHORDS)),r=rand(range(12)),ch=CHORDS[type],tones=ch.map(x=>spellChordTone(r,type,x)),names=tones.join(' · ');let v=Math.random();if(v<.34)return qBase('chords','What is the formula for a '+type.toLowerCase()+' chord?',form(ch),makeChoices(form(ch),Object.values(CHORDS).map(form)),type+' = '+form(ch)+'.');if(v<.68)return qBase('chords','Which chord contains '+names+'?',N[r]+' '+type,makeChoices(N[r]+' '+type,Object.keys(CHORDS).map(x=>N[r]+' '+x)),names+' form '+N[r]+' '+type+'.',{sub:'Root: '+N[r]});let d=rand(ch);return qBase('chords','Which note is part of '+N[r]+' '+type.toLowerCase()+'?',tones[ch.indexOf(d)],null,'The chord tones are '+names+'.',{board:{tap:'chord',root:r,allowed:ch.map(x=>mod(r+x))},pitch:true,correctPc:mod(r+d)})}
function barreQuestion(){let name=rand(['E','A']),r=rand(range(12)),minor=rand([true,false]),f=mod(r-SHAPES[name].r)||12;if(Math.random()<.65)return qBase('barre','At which fret do you barre '+N[r]+(minor?' minor':' major')+'?',String(f),range(12).map(x=>String(x+1)),'The root is on the '+(name==='E'?'low E':'A')+' string at fret '+f+'.',{sub:'Use the '+name+(minor?' minor':' major')+' shape.'});let d=shapeAt(name,r);if(minor)d.frets[name==='E'?3:4]--;let s=rand(d.frets.map((f,i)=>f>=0?i:-1).filter(i=>i>=0)),delta=mod(noteAt(s,d.frets[s])-r);return qBase('barre','Identify the highlighted chord tone.',DEG[delta],['1',minor?'♭3':'3','5'],'The '+S[s]+' string at fret '+d.frets[s]+' is '+N[noteAt(s,d.frets[s])]+'.',{shape:d,highlight:s,sub:N[r]+(minor?' minor':' major')+' · '+name+' shape'})}
function cagedQuestion(){let name=rand(Object.keys(SHAPES)),r=rand(range(12)),d=shapeAt(name,r);if(Math.random()<.5){let s=rand(d.frets.map((f,i)=>f>=0?i:-1).filter(i=>i>=0)),delta=mod(noteAt(s,d.frets[s])-r);return qBase('caged','Identify the highlighted chord tone.',DEG[delta],['1','3','5'],'The '+S[s]+' string at fret '+d.frets[s]+' is '+N[noteAt(s,d.frets[s])]+'.',{shape:d,highlight:s,sub:N[r]+' major · '+name+' shape'})}return qBase('caged','Which CAGED shape is this?',name,Object.keys(SHAPES),name+' shape shifted '+d.shift+' fret'+(d.shift===1?'':'s')+' from its open position.',{shape:d,sub:N[r]+' major'})}
function makeTriad(r,minor,set){let allowed=[r,mod(r+(minor?3:4)),mod(r+7)],a=[];for(let f=0;f<=12;f++)for(let g=0;g<=12;g++)for(let h=0;h<=12;h++){let frets=[f,g,h],p=frets.map((x,i)=>noteAt(set+i,x));if(new Set(p).size===3&&p.every(x=>allowed.includes(x))&&Math.max(...frets)-Math.min(...frets)<=4)a.push(frets)}return a.length?rand(a):null}
function triadQuestion(){let r=rand(range(12)),minor=rand([true,false]),set=rand(range(4)),fs=makeTriad(r,minor,set);if(!fs)return triadQuestion();let frets=range(6).map(i=>i>=set&&i<set+3?fs[i-set]:-1);let bass=mod(noteAt(set,fs[0])-r),inv=bass===0?'Root position':bass===7?'Second inversion':'First inversion';if(Math.random()<.5)return qBase('triads','Which inversion is this?',inv,['Root position','First inversion','Second inversion'],'The lowest note is '+N[noteAt(set,fs[0])]+' ('+DEG[bass]+').',{shape:{root:r,frets},sub:N[r]+(minor?' minor':' major')});let s=rand([set,set+1,set+2]),delta=mod(noteAt(s,frets[s])-r);return qBase('triads','What is the highlighted triad tone?',DEG[delta],['1',minor?'♭3':'3','5'],'This voicing contains '+[r,mod(r+(minor?3:4)),mod(r+7)].map(x=>spellTriadTone(r,minor,mod(x-r))).join(', ')+'.',{shape:{root:r,frets},highlight:s,sub:N[r]+(minor?' minor':' major')})}
function scaleQuestion(){let name=rand(Object.keys(SCALES)),r=rand(range(12)),scale=SCALES[name];if(Math.random()<.35)return qBase('scales','What is the formula for the '+name.toLowerCase()+' scale?',form(scale),makeChoices(form(scale),Object.values(SCALES).map(form)),name+' = '+form(scale)+'.');let s=rand(range(6)),f=rand(range(13)),delta=mod(noteAt(s,f)-r);if(Math.random()<.5)return qBase('scales','Is this note in '+N[r]+' '+name.toLowerCase()+'?',scale.includes(delta)?'Yes':'No',['Yes','No'],'The note is '+N[noteAt(s,f)]+' ('+DEG[delta]+'). The scale contains '+scale.map(x=>spellScaleTone(r,name,x)).join(', ')+'.',{board:{mark:[s,f],root:r}});let target=rand(scale);return qBase('scales','Find the '+DEG[target]+' of '+N[r]+' '+name.toLowerCase()+' on the fretboard.',spellScaleTone(r,name,target),null,'The '+DEG[target]+' of '+N[r]+' '+name.toLowerCase()+' is '+spellScaleTone(r,name,target)+' ('+N[mod(r+target)]+' on the neck).',{board:{tap:'note',target:mod(r+target),root:r},pitch:true,correctPc:mod(r+target)})}
function harmonyQuestion(){let r=rand(range(12)),i=rand(range(7)),quality=['major','minor','minor','major','major','minor','diminished'],degree=['I','ii','iii','IV','V','vi','vii°'],n=spellScaleTone(r,'Major',SCALES.Major[i]);if(Math.random()<.6){let c=n+' '+quality[i];return qBase('harmony','What is the '+degree[i]+' chord in '+N[r]+' major?',c,makeChoices(c,SCALES.Major.map((d,j)=>spellScaleTone(r,'Major',d)+' '+quality[j])),'The '+degree[i]+' starts on scale degree '+(i+1)+': '+c+'.')}let d=rand([0,3,4]),root=spellScaleTone(r,'Major',SCALES.Major[d]),pc=mod(r+SCALES.Major[d]);return qBase('harmony','What is the '+['I','','','IV','V'][d]+' chord in a '+N[r]+' 12-bar blues?',root+'7',makeChoices(root+'7',N.map((x,j)=>(j===pc?root:x)+'7')),'The I, IV and V roots are '+[0,3,4].map(x=>spellScaleTone(r,'Major',SCALES.Major[x])).join(', ')+'.')}
const GEN={notes:noteQuestion,intervals:intervalQuestion,chords:chordQuestion,barre:barreQuestion,caged:cagedQuestion,triads:triadQuestion,scales:scaleQuestion,harmony:harmonyQuestion};
const fresh=()=>({version:1,attempts:0,correct:0,streak:0,best:0,units:{},review:{},days:{}});
let storageError=false,recoveryRaw=null,recoveryDurable=false,persistBlocked=false,unpreservedRaw=null;
function syncStorageStatus(){let el=document.getElementById('storageStatus');if(el){el.hidden=!storageError&&!loadFailed;el.textContent=persistBlocked?'Unreadable saved data could not be preserved, so saving is paused to protect it. Export a backup to keep this session\'s progress.':storageError?'Progress could not be saved on this device. Free up browser storage, or export a backup from Progress to keep your history.':loadFailed?'Saved progress could not be read, so this session started fresh. The original data was preserved — use Download recovered original on the Progress page to keep a copy of it.':''}}
let P=fresh(),loadFailed=false;
function today(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function save(){if(persistBlocked){syncStorageStatus();return false}try{localStorage.setItem('fretboard-lab-v2',JSON.stringify(P));storageError=false}catch(e){storageError=true}syncStorageStatus();return !storageError}
function unitStats(id){return P.units[id]||{n:0,c:0,recent:[]}}
function mastery(id){let u=unitStats(id);return u.n>=10&&u.recent.length>=10&&u.recent.slice(-10).filter(Boolean).length>=8}
function dayStreak(){let day=today();if(!(P.days[day]>0))day=plusDays(day,-1);let n=0;while(P.days[day]>0||frozen(day)){if(P.days[day]>0)n++;day=plusDays(day,-1)}return n}
function mark(q,ok,selected=null){recordRewardAnswer(q,ok);recordStudyAnswer(q,ok,selected,!!P.review[q.id]);P.attempts++;P.correct+=ok?1:0;P.streak=ok?P.streak+1:0;P.best=Math.max(P.best,P.streak);let u=unitStats(q.unit);u.n++;u.c+=ok?1:0;u.recent=[...u.recent,ok].slice(-20);P.units[q.unit]=u;let old=P.review[q.id];if(!ok)P.review[q.id]={q,misses:(old?.misses||0)+1,passes:0};else if(old){old.passes++;if(old.passes>=2)delete P.review[q.id]}let day=today();P.days[day]=(P.days[day]||0)+1;if(q.skill)updateSkill(q.skill,ok,day);if(q.intervalDelta!==undefined)updateInterval(q.intervalDelta,ok);let keys=Object.keys(P.review);if(keys.length>300)for(let k of keys.slice(0,keys.length-300))delete P.review[k];syncRewards();save()}
const app=document.getElementById('app');let page='learn',unitId='notes',session=null,atlas={tab:'chord',root:0,type:'Major',shape:'C',scale:'Major',display:'intervals',triadType:'Major',triadSet:3,triadInversion:0,triadNext:7,cagedShape:'all',pentOpen:false},feedback='';
function nav(p){if(p!=='trophy-detail')trophyRevealActive=false;stopEar();stopSpeedTimer();page=p;feedback='';render();scrollTo(0,0)}
function begin(kind,id){
 stopEar();stopSpeedTimer();if(kind==='daily-five'){const keys=practicePlan('daily').slice(0,5);beginSavedQueue('daily-five',makeQueue(keys));return}if(kind==='ear'){beginStudySession('ear');return}if(kind==='speed'){startSpeed();return}
 let plan=kind==='custom'?customPlan():['lesson','daily','adaptive','spaced'].includes(kind)||kind==='unit'&&id!=='intervals'?practicePlan(kind,id):null;
 const total=kind==='review'?Math.min(10,Object.keys(P.review).length):['spaced','custom'].includes(kind)?plan.length:kind==='daily'?Math.min(dailyGoal(),10):10;
 session={kind,id,i:0,score:0,total,seen:new Set(),answers:[],log:[],plan,reviewFilter:'all',trainerOptions:kind==='trainer'?{...trainer}:null,gen:['unit','daily','adaptive'].includes(kind)&&!!plan};
 if(kind==='daily')session.dailyMisses=Object.values(P.review).slice(-2).map(x=>x.q);if(!total){nav('practice');return}page='quiz';nextQuestion()
}
function nextQuestion(){
 stopEar();let q=null;
 if(['micro','checkpoint','ear'].includes(session.kind)){session.q=session.queue[session.i];session.answered=false;session.selected=null;session.last=null;render();scrollTo(0,0);return}
 if(session.kind==='speed'){q=speedQuestion(session.speedTopic);session.q=q;session.answered=false;session.selected=null;session.last=null;render();scrollTo(0,0);return}
 if(['retry','saved','daily-five'].includes(session.kind)){q=session.queue[session.i];session.q=q;session.answered=false;session.selected=null;session.last=null;render();scrollTo(0,0);return}
 if(session.kind==='review'){
  const pool=Object.values(P.review).filter(x=>!session.seen.has(x.q.id));
  q=rand(pool)?.q;
 }
 if(!q&&session.kind==='daily'&&session.dailyMisses?.length&&session.i>=session.total-2){const missed=session.dailyMisses[session.i-(session.total-2)];if(missed&&!session.seen.has(missed.id))q=missed}
 if(!q)for(let attempt=0;attempt<60;attempt++){
  if(session.kind==='trainer'){const t=session.trainerOptions;q=trainerQuestion(t.mode,trainerDelta(t.focus))}
  else if(session.kind==='unit'&&session.id==='intervals'){
   if(session.i===8)q=lessonQuestion('intervals:0');
   else if(session.i===9)q=lessonQuestion('intervals:3');
   else{
    const stage=session.i<3?'same':session.i<6?'cross':'note';
    q=attachSkill(intervalQuestion(stage),'intervals:'+(stage==='cross'?2:1));
    if(q.board?.anchor)q.intervalDelta=mod(noteAt(...q.board.mark)-noteAt(...q.board.anchor));
   }
  }else if(session.plan){
   const fill=session.i-(session.plan.protected||0);
   if(session.gen&&[1,3,5].includes(fill))q=GEN[session.kind==='unit'?session.id:skillUnit(session.plan[session.i])]();
   else q=session.kind==='custom'?customPracticeQuestion(session.plan[session.i]):session.kind==='daily'||session.kind==='adaptive'?adaptiveQuestion(session.plan[session.i]):lessonQuestion(session.plan[session.i]);
  }
  else q=lessonQuestion(chooseSkill(skillKeys()));
  if(!session.seen.has(q.id)&&!(session.kind==='daily'&&session.i<session.total-2&&session.dailyMisses?.some(m=>m.id===q.id)))break
 }
 session.q=q;session.seen.add(q.id);session.answered=false;session.selected=null;session.last=null;render();scrollTo(0,0)
}
function submit(value,position=null){if(session.answered)return;if(session.kind==='speed'&&Date.now()>=session.deadline){finishSpeed();return}let q=session.q,ok;if(position){let [s,f]=position,target=noteAt(s,f);ok=q.board.tap==='chord'?q.board.allowed.includes(target):target===q.board.target&&(q.board.string===undefined||q.board.string===s)}else ok=q.pitch?pcOfName(value)===q.correctPc:String(value)===q.correct;session.answered=true;session.selected=position||String(value);session.last=ok;session.score+=ok?1:0;session.answers.push(ok);(session.log ||= []).push({q,ok,selected:session.selected});const reached=(P.days[today()]||0)===dailyGoal()-1;const previousLevel=rewardLevel().i,previousStreak=dayStreak();mark(q,ok,session.selected);const level=rewardLevel(),streak=dayStreak();if(level.i>previousLevel)session.celebration={title:"Level "+level.i,subtitle:level.name,icon:"progress"};if(streak>previousStreak&&[3,7,30,100].includes(streak))session.celebration={title:streak+"-day streak!",subtitle:"You are building a real habit.",icon:"spark"};playFeedback(ok);if(reached)session.goalHit=true;render()}
function advance(){if(!session.answered)return;if(session.kind==='speed'&&Date.now()>=session.deadline){finishSpeed();return}session.i++;if(session.i>=session.total){stopEar();stopSpeedTimer();finishStudySession();recordHistory();page='result';render();scrollTo(0,0)}else nextQuestion()}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let lastResult=null;
function retryMissed(){let missed=(session.log||[]).filter(e=>!e.ok).map(e=>e.q);if(!missed.length||page!=='result')return;lastResult=session;session={kind:'retry',id:null,i:0,score:0,total:missed.length,seen:new Set(),answers:[],log:[],plan:null,reviewFilter:'all',queue:missed,answered:false,selected:null,last:null,q:null,gen:false};page='quiz';nextQuestion()}
function answerLabel(q,sel){if(sel===null||sel===undefined)return '—';if(Array.isArray(sel))return N[noteAt(sel[0],sel[1])]+''+stringTitle(sel[0])+' string · fret '+sel[1];return String(sel)}
function reviewVisual(q,sel){if(q.board?.locate)return findIntervalDiagram(q.board,true,q.options||[],sel);if(q.board?.anchor)return intervalQuizDiagram(q.board,true);if(q.board?.tap)return fretboard(q.board,true,Array.isArray(sel)?sel:null);if(q.shape)return shapeView(q.shape,q.highlight,true,q.unit==='triads'&&q.highlight===undefined);return ''}
function reviewItem(e,i){let q=e.q,ok=e.ok,unit=UNITS.find(u=>u.id===q.unit),correctText=q.board?.tap==='chord'?'Correct answers: '+q.board.allowed.map(pc=>N[pc]).join(' · '):'Correct answer: '+safe(q.correct)+(q.board?.tap==='note'?' · any matching fret':'');return '<div class="card review-item '+(ok?'':'review-missed')+'"><div class="review-head"><span class="review-mark '+(ok?'ok':'bad')+'" aria-hidden="true">'+(ok?'✓':'✕')+'</span><div class="review-title"><span class="review-num">'+(i+1)+'</span><h3>'+safe(q.prompt)+'</h3>'+(q.sub?'<p class="board-caption">'+safe(q.sub)+'</p>':'')+'</div></div>'+reviewVisual(q,e.selected)+(q.intervalDelta!==undefined?'<p class="worked-line"><b>'+q.intervalDelta+' semitones</b> = '+INTERVAL_NAMES[q.intervalDelta]+' · degree '+DEG[q.intervalDelta]+'</p>':'')+'<div class="review-answers"><span class="'+(ok?'':'review-wrong-answer')+'">Your answer: '+safe(answerLabel(q,e.selected))+'</span><span>'+correctText+'</span></div><p class="review-explain">'+safe(q.explain)+'</p>'+bookmarkButton(q)+(q.skill?'<button class="secondary" data-resume-lesson="'+safe(q.skill)+'">Open lesson: '+safe(skillTitle(q.skill))+'</button>':'<button class="secondary" data-unit="'+safe(q.unit)+'">Open '+safe(unit?unit.title:q.unit)+' lesson</button>')+'</div>'}
function reviewResults(){let log=session.log||[],missed=log.filter(e=>!e.ok).length,f=session.reviewFilter||'all',items=log.map((e,i)=>({e,i})).filter(x=>f==='all'||!x.e.ok);return '<div class="card review-panel"><div class="feature-heading"><h2>Question review</h2><div class="segmented review-filter"><button data-review-filter="all" class="'+(f==='all'?'selected':'')+'" aria-pressed="'+(f==='all')+'">All '+log.length+'</button><button data-review-filter="missed" class="'+(f==='missed'?'selected':'')+'" aria-pressed="'+(f==='missed')+'">Missed '+missed+'</button></div></div>'+(items.length?items.map(x=>reviewItem(x.e,x.i)).join(''):'<p class="board-caption">No missed questions — every answer was correct.</p>')+'</div>'}
function dotStyle(d){return d===0?'root':d===3||d===4?'third':d===7?'fifth':'other'}
function stringTitle(s){return s===0?'Low E':s===5?'High e':S[s]}
function fretboard(config={},answered=false,selected=null){
 const build=(first,last,layout)=>{
  let out='<div class="neck-section '+layout+'" style="--fret-count:'+(last-first+1)+'"><div class="neck-heading"><span>Frets '+first+'–'+last+'</span><span>High e ↑</span></div><div class="neck-grid"><span></span>';
  for(let f=first;f<=last;f++)out+='<div class="neck-num">'+f+'</div>';
  for(let s=5;s>=0;s--){
   const active=config.string===undefined||s===config.string;
   out+='<div class="neck-string '+(config.tap&&active?'target-string':'')+'" title="'+stringTitle(s)+'">'+S[s]+'</div>';
   for(let f=first;f<=last;f++){
    const n=noteAt(s,f),d=config.root===undefined?null:mod(n-config.root),mark=config.mark&&config.mark[0]===s&&config.mark[1]===f,sel=Array.isArray(selected)&&selected[0]===s&&selected[1]===f,available=config.allowed?.includes(n),valid=config.tap==='chord'?available:config.tap==='note'&&n===config.target&&active,visible=config.showAll||config.showSet?.includes(n)||config.shape?.frets[s]===f,button=config.tap&&!answered&&active;
    let dot='',spoken='';
    const anchored=config.anchor&&config.anchor[0]===s&&config.anchor[1]===f;
    if(anchored){spoken='Root '+N[n];dot='<span class="neck-dot root interval-anchor">1</span>'}
    else if(mark){spoken=answered?N[n]:'Highlighted note';dot='<span class="neck-dot '+(answered?'answer':'ask')+'">'+(answered?N[n]:'?')+'</span>'}
    else if(answered&&config.tap&&(valid||sel)){spoken=N[n];dot='<span class="neck-dot '+(valid?'answer':'incorrect')+'">'+N[n]+'</span>'}
    else if(visible){let label=config.labels?.[d]??(config.display==='intervals'&&d!==null?DEG[d]:N[n]);spoken=label;dot='<span class="neck-dot '+(d===null?'other':dotStyle(d))+'">'+label+'</span>'}
    let classes='neck-fret'+(f===0?' open':'')+(config.tap&&!active?' inactive':'')+(button?' tappable':'')+(sel&&answered?(valid?' selected-correct':' selected-wrong'):'');
    out+='<button type="button" class="'+classes+'" style="--gauge:'+(2.35-s*.27)+'px" '+(button?'data-fret="'+s+','+f+'"':'disabled')+' aria-label="'+stringTitle(s)+' string, fret '+f+(spoken?', '+spoken:'')+'">'+dot+'</button>';
   }
  }
  out+='<span></span>';
  for(let f=first;f<=last;f++)out+='<div class="neck-inlay" aria-hidden="true">'+([3,5,7,9].includes(f)?'●':f===12?'● ●':'')+'</div>';
  return out+'</div></div>';
 };
 return '<div class="neck-board">'+build(0,12,'neck-wide')+build(0,6,'neck-mobile')+build(7,12,'neck-mobile')+'</div>';
}
function shapeView(d,highlight,answered,hideLabels=false,display='intervals'){
 const played=d.frets.filter(f=>f>=0),lo=Math.min(...played),hi=Math.max(...played),start=lo<=1?1:lo,rows=Math.max(4,hi-start+1);
 const degree=(s,f)=>mod(noteAt(s,f)-d.root);
 const marker=(s,f,open=false)=>{
  const delta=degree(s,f), hidden=s===highlight&&!answered;
  const label=hidden?'?':hideLabels?'•':display==='notes'?(d.type?spellChordTone(d.root,d.type,delta):N[noteAt(s,f)]):DEG[delta];
  return '<span class="chord-dot '+(open?'open-dot ':'')+(hidden?'ask':dotStyle(delta))+'"'+(hidden?' aria-label="Highlighted note"':'')+'>'+label+'</span>';
 };
 let out='<div class="chord-visual"><div class="chord-grid chord-strings"><span></span>'+S.map(s=>'<span>'+s+'</span>').join('')+'</div>';
 out+='<div class="chord-grid chord-open"><span></span>'+d.frets.map((f,s)=>'<div class="chord-open-cell">'+(f<0?'<span class="chord-muted" aria-label="Muted string">×</span>':f===0?marker(s,f,true):'')+'</div>').join('')+'</div>';
 out+='<div class="chord-rows '+(start===1?'has-nut':'')+'">';
 for(let f=start;f<start+rows;f++){
  out+='<div class="chord-grid chord-row"><div class="chord-fret-label">'+f+'</div>'+d.frets.map((p,s)=>'<div class="chord-cell" style="--gauge:'+(2.2-s*.25)+'px">'+(p===f?marker(s,f):'')+'</div>').join('')+'</div>';
 }
 out+='</div><div class="chord-grid chord-tab"><span class="chord-tab-label">TAB</span>'+d.frets.map(f=>'<span>'+ (f<0?'×':f)+'</span>').join('')+'</div><div class="chord-caption"><span>Low E → High e</span><span>○ Open · × Muted</span></div></div>';
 return out;
}
function legend(){return '<div class="legend"><span><i class="root"></i>Root</span><span><i class="third"></i>Third</span><span><i class="fifth"></i>Fifth</span></div>'}
function header(title,sub,kicker){return '<div class="kicker">'+kicker+'</div><h1>'+title+'</h1><p class="intro">'+sub+'</p>'}
function unitCards(){return '<div class="unit-list">'+UNITS.map(u=>{let st=unitStats(u.id),recent=st.recent.slice(-10).filter(Boolean).length,pct=Math.round(Math.min(st.n,10)*10);return '<button class="unit" data-start="unit" data-id="'+u.id+'"><span class="unit-icon">'+uiIcon(u.id)+'</span><span class="unit-meta"><h3>'+u.title+'</h3><p>'+u.sub+'</p>'+(page==='learn'?'<div class="unit-lesson-status">'+readCount(u.id)+' / 4 lesson checks complete</div>':'')+'<div class="meter"><i style="width:'+(page==='learn'?readCount(u.id)*25:pct)+'%"></i></div></span>'+(mastery(u.id)?'<span class="badge mastered">Mastered</span>':'<span class="chev">›</span>')+'</button>'}).join('')+'</div>'}
const INTERVAL_NAMES=['Root / unison','Minor second','Major second','Minor third','Major third','Perfect fourth','Tritone','Perfect fifth','Minor sixth','Major sixth','Minor seventh','Major seventh','Octave'];
const CORE_INTERVALS=[2,3,4,5,7];
const intervalLearn={step:0,base:3,distance:4,pair:0,chord:'Major',display:'intervals',checks:{}};
const INTERVAL_LESSONS=['Start with a root','Learn the interval numbers','Move across strings','Find intervals inside chords'];
const INTERVAL_TASKS=['On the A string, play fret 3 (C) and fret 7 (E). Count the four fret spaces. Now start on fret 5 (D) and move four frets again.','Choose C or D on the A string. Locate its second, minor third, major third, fourth and fifth by counting frets. Say the interval and the fret distance out loud.','Play low E fret 5 (A). Find its fifth on A fret 7, then compare G fret 5 (C) and B fret 5 (E). Notice the different spacing.','Play D major, D minor, Dsus2 and Dsus4 slowly. Keep the other fingers fixed and identify the changing interval.'];
const INTERVAL_CHECKS=[
 {q:'You move from fret 3 to fret 7 on the same string. How many semitones did you move?',opts:['3','4','7'],a:'4',why:'7 − 3 = 4. Count the spaces you move, not the starting fret.'},
 {q:'How many frets above a root is its major third?',opts:['2','3','4','5'],a:'4',why:'A major third is four semitones above the root. The 3 is its scale degree, not its fret distance.'},
 {q:'On the G and B strings, what interval is the note at the same fret on B, relative to the G-string note?',opts:['Minor third','Major third','Perfect fourth','Perfect fifth'],a:'Major third',why:'G to B is four semitones in standard tuning, unlike most adjacent string pairs.'},
 {q:'In a D major chord, the high e string at fret 2 is F♯. What is its interval from D?',opts:['Root (1)','Second (2)','Third (3)','Fifth (5)'],a:'Third (3)',why:'D to F♯ is four semitones, so it is the major third. That is why moving this finger changes the chord quality.'}
];
function intervalStrip(s,base,dist,max=7){
 const root=noteAt(s,base);
 let h='<div class="teaching-neck" style="--teach-cols:'+(max+1)+'" aria-label="Same-string interval examples"><div class="teaching-row teaching-fret-numbers">'+range(max+1).map(i=>'<span>'+ (base+i)+'</span>').join('')+'</div><div class="teaching-row teaching-string">'+range(max+1).map(i=>'<div class="teaching-cell '+(i===0?'teach-root':i===dist?'teach-selected':'')+'"><span>'+N[noteAt(s,base+i)]+'</span></div>').join('')+'</div><div class="teaching-row teaching-distances">'+range(max+1).map(i=>'<span class="'+(i===dist?'active-distance':'')+'">'+i+'</span>').join('')+'</div></div>';
 return '<div class="teaching-labels"><span>Fret number</span><span>'+stringTitle(s)+' string</span></div>'+h+'<div class="teaching-labels"><span>Semitones from '+N[root]+'</span><span>'+dist+' frets</span></div>';
}
function intervalChoices(selected,list=CORE_INTERVALS){
 return '<div class="interval-options">'+list.map(d=>'<button class="interval-choice '+(d===selected?'chosen':'')+'" data-distance="'+d+'" aria-pressed="'+(d===selected)+'"><strong>'+DEG[d]+'</strong><span>'+INTERVAL_NAMES[d]+'</span><small>'+d+' semitones</small></button>').join('')+'</div>';
}
function intervalFacts(){
 return '<div class="interval-reference">'+CORE_INTERVALS.map(d=>'<div><strong>'+DEG[d]+'</strong><span>'+INTERVAL_NAMES[d]+'</span><b>'+d+' frets</b></div>').join('')+'<div><strong>8 / 1</strong><span>Octave / root again</span><b>12 frets</b></div></div>';
}
function pairDiagram(pair,d){
 const s=pair===0?0:3,base=5,gap=pair===0?5:4,target=base+d-gap,root=noteAt(s,base),lo=Math.min(base,target,base-2),hi=Math.max(base,target,base+2);
 let html='<div class="pair-neck" style="--pair-cols:'+(hi-lo+1)+'"><span></span>'+range(hi-lo+1).map(i=>'<span class="pair-fret-num">'+(lo+i)+'</span>').join('');
 for(const string of [s+1,s]){
 html+='<span class="pair-label">'+S[string]+'</span>';
 for(let f=lo;f<=hi;f++){
 const isRoot=string===s&&f===base, isTarget=string===s+1&&f===target;
 html+='<div class="pair-cell '+(f===base?'pair-aligned':'')+'">'+(isRoot?'<span class="neck-dot root">1</span>':isTarget?'<span class="neck-dot '+dotStyle(d)+'">'+DEG[d]+'</span>':'')+'</div>';
 }}
 html+='</div>';
 return html+'<div class="worked-math"><b>'+gap+' semitones</b> across strings '+(d-gap===0?' + 0 frets':d-gap>0?' + '+(d-gap)+' fret'+(d-gap===1?'':'s'):' − '+(gap-d)+' fret'+(gap-d===1?'':'s'))+' = <strong>'+d+' semitones</strong></div><p class="teaching-note">Root: '+N[root]+' on the '+S[s]+' string, fret '+base+' · '+INTERVAL_NAMES[d]+': '+N[noteAt(s+1,target)]+' on the '+S[s+1]+' string, fret '+target+'.</p>';
}
function intervalQuizDiagram(board,answered){
 const [s,f]=board.anchor,[t,g]=board.mark,lo=Math.min(f,g),hi=Math.max(f,g),root=noteAt(s,f),target=noteAt(t,g);
 let h='<div class="pair-neck interval-quiz-neck" style="--pair-cols:'+(hi-lo+1)+'" aria-label="Root and target interval"><span></span>'+range(hi-lo+1).map(i=>'<span class="pair-fret-num">'+(lo+i)+'</span>').join('');
 for(const string of s===t?[s]:[t,s]){
 h+='<span class="pair-label" aria-label="'+stringTitle(string)+' string">'+S[string]+'</span>';
 for(let fret=lo;fret<=hi;fret++){
 const isRoot=string===s&&fret===f,isTarget=string===t&&fret===g;
 h+='<div class="pair-cell '+(fret===f?'pair-aligned':'')+'">'+(isRoot?'<span class="neck-dot root" aria-label="Root '+N[root]+'">1</span>':isTarget?'<span class="neck-dot '+(answered?dotStyle(mod(target-root)):'ask')+'">'+(answered?(board.count?mod(target-root):DEG[mod(target-root)]):'?')+'</span>':'')+'</div>';
 }}
 return h+'</div>';
}
function lessonCheck(i){
 const item=INTERVAL_CHECKS[i],v=intervalLearn.checks[i];
 return '<div class="card lesson-check"><div class="kicker">Check your understanding</div><h3>'+item.q+'</h3><div class="choices '+(item.opts.length===3?'three':'')+'">'+item.opts.map((opt,j)=>'<button class="choice '+(v===opt?(v===item.a?'correct':'wrong'):'')+'" data-lesson-check="'+j+'">'+safe(opt)+'</button>').join('')+'</div>'+(v!==undefined?'<div class="feedback '+(v===item.a?'good':'bad')+'" role="status"><b>'+(v===item.a?'Correct!':'Not quite — try again.')+'</b>'+item.why+'</div>':'')+'</div>';
}
function renderIntervalLesson(){
 const s=intervalLearn,step=s.step,d=s.distance,base=s.base,root=noteAt(1,base);
 let body='';
 if(step===0) body='<div class="card lesson-panel"><h2>An interval measures distance.</h2><p>Pick any note as your starting point. We call it the <strong>root (1)</strong>. Each fret you move toward the guitar body raises the pitch by one semitone (half step).</p><div class="controls"><label>Starting fret on the A string<select data-lesson-config="base">'+opts([0,3,5,7].map(f=>({value:f,label:N[noteAt(1,f)]+' · Fret '+f})),base)+'</select></label></div><div class="step-example"><strong>Try moving '+d+' frets.</strong><div class="small-chip-row">'+range(8).map(i=>'<button data-distance="'+i+'" class="'+(i===d?'selected':'')+'">'+i+'</button>').join('')+'</div></div>'+intervalStrip(1,base,d)+'<div class="worked-math"><span>'+N[root]+' (fret '+base+')</span><strong>'+d+' semitones</strong><span>'+N[noteAt(1,base+d)]+' (fret '+(base+d)+')</span></div><p class="teaching-note">The root is zero semitones away from itself. It is called 1 because it is scale degree one.</p></div>';
 if(step===1) body='<div class="card lesson-panel"><h2>Interval number ≠ fret distance.</h2><p>In chord formulas, numbers like 2, 3 and 5 refer to positions in the major scale measured from the root. A major third is degree 3, but it is <strong>four frets</strong> above the root.</p><div class="scale-example"><span class="teaching-label">C major scale</span><div class="scale-line">'+[0,2,4,5,7,9,11,12].map((x,i)=>'<div class="'+([0,2,4].includes(i)?'scale-emphasis':'')+'"><b>'+N[mod(x)]+'</b><small>'+(i+1)+'</small></div>').join('')+'</div><p>Count scale notes: C is 1, E is 3, G is 5. Count fret spaces instead to get semitones.</p></div><h3>Explore the five essential intervals</h3>'+intervalChoices(d)+'<div class="controls"><label>Root on the A string<select data-lesson-config="base">'+opts([0,3,5,7].map(f=>({value:f,label:N[noteAt(1,f)]+' · Fret '+f})),base)+'</select></label></div>'+intervalStrip(1,base,d)+'<div class="worked-math"><strong>'+INTERVAL_NAMES[d]+'</strong><span>'+N[root]+' → '+N[noteAt(1,base+d)]+'</span><b>'+d+' semitones</b></div><p class="teaching-note">A flat before a degree lowers it by one semitone: ♭3 is three frets above the root; 3 is four.</p></div><div class="card"><h2>Memorize these first</h2>'+intervalFacts()+'</div>';
 if(step===2) body='<div class="card lesson-panel"><h2>The same intervals form shapes.</h2><p>On most adjacent strings, the same fret on the next thinner string is <strong>five semitones higher</strong> (a perfect fourth). The G-to-B pair is the exception: four semitones.</p><div class="segmented"><button class="'+(s.pair===0?'selected':'')+'" data-pair="0">Low E → A</button><button class="'+(s.pair===1?'selected':'')+'" data-pair="1">G → B</button></div><h3>Choose an interval</h3>'+intervalChoices(d)+pairDiagram(s.pair,d)+'<div class="lesson-tip"><b>Useful pattern:</b> A perfect fifth is two frets higher on the next thinner string for E→A, A→D, D→G and B→e. Across G→B, it is three frets higher.</div></div>';
 if(step===3){const variants={'Major':{frets:[-1,-1,0,2,3,2],formula:'1 · 3 · 5',why:'F♯ on high e, fret 2, is the major third.'},'Minor':{frets:[-1,-1,0,2,3,1],formula:'1 · ♭3 · 5',why:'F on high e, fret 1, is the minor third.'},'Sus2':{frets:[-1,-1,0,2,3,0],formula:'1 · 2 · 5',why:'E on open high e replaces F♯ with the second.'},'Sus4':{frets:[-1,-1,0,2,3,3],formula:'1 · 4 · 5',why:'G on high e, fret 3, replaces F♯ with the fourth.'}},v=variants[s.chord];body='<div class="card lesson-panel"><h2>Now look inside a D chord.</h2><p>The D and A notes stay the same. The high e string is the only note you change. Watch its interval change as you change the chord.</p><div class="segmented chord-lesson-tabs">'+Object.keys(variants).map(t=>'<button data-lesson-chord="'+t+'" class="'+(t===s.chord?'selected':'')+'">'+t+'</button>').join('')+'</div><div class="worked-math"><strong>D '+s.chord+'</strong><b>'+v.formula+'</b></div><div class="segmented"><button data-lesson-display="intervals" class="'+(s.display==='intervals'?'selected':'')+'">Intervals</button><button data-lesson-display="notes" class="'+(s.display==='notes'?'selected':'')+'">Note names</button></div>'+shapeView({root:2,frets:v.frets},undefined,true,false,s.display)+legend()+'<p class="teaching-note">'+v.why+'</p><div class="lesson-tip"><b>Why it matters:</b> To embellish a chord, locate the third first. Move it down one fret for minor, down two for sus2, or up one for sus4. For a true sus chord, replace or omit every third.</div><p class="teaching-note">A ninth (9) is an octave plus a second (14 semitones): the same note name as 2. Add9 keeps the third and adds that note; sus2 replaces the third instead.</p></div>';}
 app.innerHTML='<button class="back" data-page="learn">‹ Learning path</button><div class="lesson-progress"><span>Interval guide</span><span>Step '+(step+1)+' of 4</span></div><div class="meter lesson-meter"><i style="width:'+((step+1)*25)+'%"></i></div><h1>'+INTERVAL_LESSONS[step]+'</h1>'+favoriteButton({kind:'lesson',key:'intervals:'+step})+'<div class="lesson-steps">'+INTERVAL_LESSONS.map((x,i)=>'<button data-lesson-step="'+i+'" class="'+(i===step?'current':'')+'" aria-label="Step '+(i+1)+': '+x+'">'+(lessonAnswers('intervals')[i]===INTERVAL_CHECKS[i].a&&i!==step?'✓ ':'')+'<span class="step-number">'+(i+1)+'</span><span class="step-title">'+safe(x)+'</span></button>').join('')+'</div>'+lessonAction('intervals:'+step)+'<div class="interval-layout"><div class="interval-main">'+body+'</div><div class="interval-side"><div class="card guitar-task"><h2>Try it on your guitar</h2><p>'+INTERVAL_TASKS[step]+'</p></div>'+lessonCheck(step)+'</div></div>'+lessonQuizButton('intervals:'+step)+'<div class="stack lesson-actions">'+(step<3?'<button class="primary" data-lesson-step="'+(step+1)+'">Next: '+INTERVAL_LESSONS[step+1]+'</button>':'<button class="primary" data-start="unit" data-id="intervals">Practice intervals</button>')+(step>0?'<button class="secondary" data-lesson-step="'+(step-1)+'">Previous lesson</button>':'<button class="secondary" data-start="unit" data-id="intervals">Skip to interval practice</button>')+'</div>';
}
function changeIntervalStep(n){intervalLearn.step=n;rememberLesson('intervals',n);if(n>0&&!CORE_INTERVALS.includes(intervalLearn.distance))intervalLearn.distance=4;render();scrollTo(0,0)}

function render(){const ceremony=page==='chest'||page==='quest-chest'||page==='quest-reveal'||(page==='trophy-detail'&&trophyRevealActive);document.body?.classList.toggle('ceremony-active',ceremony);const celebrating=page==='result'&&session?.celebration&&!session.celebrationDismissed;document.querySelectorAll('header,#nav').forEach(el=>el.inert=!!celebrating);app.className='view-'+page+(page==='unit'?(unitId==='intervals'?' interval-unit':' guided-unit'):page==='quiz'&&(session.q.shape||session.q.board?.anchor)?' compact-quiz':'');showHabitHeader();document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===(['unit','curriculum','placement-intro','placement','placement-results','guitar-labs','guitar-lab'].includes(page)?'learn':['trainer','custom','speed','saved','history','history-detail'].includes(page)?'practice':['trophies','chest','trophy-detail','share-progress','mastery','heatmap','ranks','quests','quest-chest','quest-reveal'].includes(page)?'progress':(['quiz','result'].includes(page)?(['lesson','micro','checkpoint'].includes(session?.kind)?'learn':'practice'):page==='favorites'?'explore':page))));
document.querySelectorAll('#nav .nav-inner button').forEach(b=>{if(b.classList.contains('active'))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
if(page==='learn')renderHome();
if(page==='curriculum')app.innerHTML='<button class="back" data-page="learn">‹ Learn</button><h1>All lessons</h1><p class="intro">Choose any of the eight topics. Everything is unlocked.</p><div class="path-card">'+roadmapMarkup()+'</div>';
if(page==='onboarding')renderOnboarding();
if(page==='settings')renderSettings();
if(page==='heatmap')renderHeatmap();
if(page==='mastery')renderMastery();
if(page==='trophies')renderTrophies();
if(page==='quests')renderQuests();
if(page==='quest-chest')renderQuestChest();
if(page==='quest-reveal')renderQuestReveal();
if(page==='ranks')renderRanks();
if(page==='chest')renderChest();
if(page==='trophy-detail')renderTrophyDetail();
if(page==='share-progress')renderShareProgress();
if(page==='guitar-labs')renderLabs();
if(page==='guitar-lab')renderLab();

if(page==='unit'&&unitId==='intervals'){renderIntervalLesson()}
else if(page==='unit'){renderGuidedLesson()}
if(page==='placement-intro')placementIntro();
if(page==='placement')renderPlacement();
if(page==='placement-results')renderPlacementResults();
if(page==='practice')renderPracticeHome();
if(page==='saved')renderSaved();
if(page==='history')renderHistory();
if(page==='history-detail')renderHistoryDetail();
if(page==='favorites')renderFavorites();
if(page==='speed')renderSpeedSettings();
if(page==='trainer')renderTrainer();
if(page==='custom')renderCustomQuiz();
if(page==='quiz'){let q=session.q,unit=UNITS.find(u=>u.id===q.unit),correct=session.last,answered=session.answered,reveal=answered&&session.kind!=='checkpoint';app.innerHTML='<div class="quiz-top"><button class="back" style="margin:0" data-page="'+(session.kind==='custom'?'custom':session.kind==='saved'?'saved':['lesson','micro','checkpoint'].includes(session.kind)?'learn':'practice')+'">✕</button><div class="meter"><i style="width:'+(session.kind==='speed'?100*speedRemaining()/session.speedSeconds:((session.i+(answered?1:0))/session.total)*100)+'%"></i></div><span class="count">'+(session.kind==='speed'?'<span id="speedClock">'+speedRemaining()+' s</span> · '+(session.i+1):(session.i+1)+' / '+session.total)+'</span>'+(session.kind==='speed'?'<button class="secondary speed-finish" data-finish-speed>Finish</button>':'')+'</div><div class="kicker">'+safe(sessionTitle())+'</div>'+studyQuizIntro(q)+'<h1 class="question">'+safe(q.prompt)+'</h1>'+(q.sub?'<p class="question-sub">'+safe(q.sub)+'</p>':'')+'<div class="quiz-workspace">'+(q.board?'<div class="card quiz-visual">'+(q.board.locate?findIntervalDiagram(q.board,reveal,q.options,session.selected):q.board.anchor?intervalQuizDiagram(q.board,reveal):fretboard(q.board,reveal,session.selected))+'<p class="board-caption">'+(q.board.locate?'Tap a marked candidate fret or select an answer.':q.board.tap?'Tap a fret to answer.':q.board.anchor?'Gold 1 = root · ? = the target note.':'Read the note on the marked string and fret.')+'</p></div>':q.shape?'<div class="card quiz-visual">'+shapeView(q.shape,q.highlight,reveal,q.unit==='triads'&&q.highlight===undefined)+legend()+'</div>':'')+'<div class="quiz-interactions">'+earMarkup(q,answered)+(q.unit==='intervals'&&session.kind!=='checkpoint'&&!q.ear?'<details class="card quiz-hint"><summary>Need a hint?</summary><p>'+safe(q.hint||'An interval is measured in semitones from the root. Use the chart below.')+'</p>'+fullIntervalFacts()+'</details>':'')+(q.options?'<div class="choices '+(q.options.some(v=>v.length>18)?'one':q.options.length>=5?'three':'')+'">'+q.options.map(v=>'<button class="choice '+(reveal?(v===q.correct?'correct':v===session.selected?'wrong':''):answered&&v===session.selected?'trainer-selected':'')+'" data-answer="'+safe(v)+'" '+(answered?'disabled':'')+'>'+safe(v)+'</button>').join('')+'</div>':'')+'<div class="feedback '+(reveal?(correct?'good':'bad'):'')+'" role="status">'+studyFeedback(q,answered,correct)+'</div>'+(answered&&session.kind!=='checkpoint'?bookmarkButton(q):'')+'<button class="primary" data-next '+(answered?'':'disabled')+'>'+(session.i===session.total-1?'See results':'Next question')+'</button></div></div>';}
if(page==='result'){app.innerHTML='<div class="result"><div class="kicker">Session complete</div><h1>'+ (session.total>0&&session.score/session.total>=.8?'Great work.':'Keep building.')+'</h1>'+(session.goalHit?'<div class="goal-celebration" role="status">✓ Daily goal completed!</div>':'')+'<div class="big">'+session.score+'/'+session.total+'</div><p>'+(session.total?Math.round(session.score/session.total*100):0)+'% correct. '+((storageError||persistBlocked)?'Progress is kept in memory only — it could not be saved on this device.':'Your progress has been saved.')+' Missed questions are added to adaptive review.</p>' +studyResultMarkup()+(session.kind==='custom'?customResults():'')+(session.log.length?reviewResults():'<p>No answers submitted. Try another round when you’re ready.</p>')+rewardResultMarkup()+'<div class="stack">'+resultActions()+'</div></div>'}
if(page==='result'&&session.celebration&&!session.celebrationDismissed){app.innerHTML+='<section class="level-celebration" role="dialog" aria-modal="true" aria-label="Achievement celebration"><div class="celebration-medal">'+uiIcon(session.celebration.icon)+'</div><h1>'+safe(session.celebration.title)+'</h1><p>'+safe(session.celebration.subtitle)+'</p><button class="primary" data-celebration-dismiss>Continue to results</button></section>';const underneath=app.querySelector?.('.result');if(underneath)underneath.inert=true;app.querySelector?.('[data-celebration-dismiss]')?.focus({preventScroll:true})}
if(page==='explore')renderAtlas();
if(page==='progress'){
 let days7=[],max=1;for(let i=6;i>=0;i--){let day=plusDays(today(),-i),[y,m,d]=day.split('-').map(Number),dt=new Date(y,m-1,d),n=P.days[day]||0;days7.push({n,label:i===0?'Today':i===1?'Yesterday':dt.toLocaleDateString('en-US',{weekday:'short'}),date:dt.toLocaleDateString('en-US',{month:'short',day:'numeric'})});max=Math.max(max,n)}
 let due=dueSkills().slice(0,5),weak=weakestSkills().slice(0,4);
 let skillPct=r=>r.n?(r.recent.length?Math.round(r.recent.filter(Boolean).length/r.recent.length*100):0):null;
 app.innerHTML='<h1>Progress</h1><p class="intro">Your practice, achievements and skills.</p>'+'<div class="stats"><div class="stat"><b>'+P.attempts+'</b><span>Questions</span></div><div class="stat"><b>'+(P.attempts?Math.round(P.correct/P.attempts*100):0)+'%</b><span>Accuracy</span></div><div class="stat"><b>'+P.best+'</b><span>Best answer streak</span></div><div class="stat"><b>'+dayStreak()+'</b><span>Practice-day streak</span></div></div><div class="card progress-wide"><h2>This week</h2><p class="board-caption">Questions answered each day. Streak freezes protect a missed day.</p><div class="week-bars">'+days7.map(x=>'<div class="week-day"><div class="week-bar-wrap"><div class="week-bar" style="height:'+Math.max(4,Math.round(x.n/max*100))+'%" title="'+x.date+': '+x.n+' questions"></div></div><b>'+x.n+'</b><span>'+x.label+'</span></div>').join('')+'</div></div>'+rewardSummary()+rankSummary()+'<div class="card progress-wide reward-links"><h2>Quests &amp; rewards</h2>'+uiShortcut('progress','Daily &amp; monthly quests','Open earned reward chests.','quests')+uiShortcut('history','Practice history','Review completed sessions.','history')+'</div><details class="card progress-wide detail-panel"><summary>Streak &amp; challenges</summary>'+milestonesMarkup()+challengeMarkup()+freezeMarkup()+'</details>'+weeklyMarkup()+'<div class="card progress-wide"><h2>Skill mastery</h2><div class="stack"><button class="secondary" data-page="mastery">View skill mastery &amp; checkpoints</button><button class="secondary" data-page="heatmap">View fretboard mastery</button></div></div><details class="card progress-wide detail-panel"><summary>Topic progress</summary><div class="detail-grid">'+UNITS.map(u=>{let st=unitStats(u.id),pct=st.n?Math.round(st.c/st.n*100):0;return '<div class="card"><div class="section-title" style="margin-top:0"><h3>'+u.title+'</h3><span>'+pct+'%</span></div><div class="meter"><i style="width:'+pct+'%"></i></div><p class="board-caption">'+st.c+' / '+st.n+' correct'+(mastery(u.id)?' · Mastered':'')+'</p></div>'}).join('')+'</div></details><details class="card progress-wide detail-panel"><summary>Skills</summary><p class="board-caption">Recent accuracy per lesson concept, from your spaced-repetition schedule. Concepts you have not practiced are marked as such rather than scored 0%.</p>'+UNITS.map(u=>'<div class="skill-group"><h3>'+uiIcon(u.id)+' '+safe(u.title)+'</h3><div class="skill-rows">'+skillKeys().filter(k=>skillUnit(k)===u.id).map(k=>{let r=skillRecord(k),pct=skillPct(r);return '<div class="skill-row"><span>'+safe(skillTitle(k))+'</span>'+(pct===null?'<b class="skill-new">Not practiced</b>':'<b>'+pct+'%</b><small>'+(r.due&&r.due<=today()?'Due today':'Next '+safe(r.due||'—'))+'</small>')+'</div>'}).join('')+'</div></div>').join('')+'</details><details class="card progress-wide detail-panel"><summary>Interval accuracy</summary><p class="board-caption">Recent accuracy by interval from scored interval questions.</p>'+intervalStatsMarkup()+'</details><details class="card progress-wide detail-panel"><summary>Needs review</summary>'+(due.length||weak.length?'<div class="weak-list">'+due.map(k=>'<div><span>Due · '+safe(skillTitle(k))+'</span><button class="secondary" data-start="lesson" data-id="'+safe(k)+'">Practice</button></div>').join('')+weak.map(k=>'<div><span>Weak · '+safe(skillTitle(k))+'</span><button class="secondary" data-start="lesson" data-id="'+safe(k)+'">Practice</button></div>').join('')+'</div><button class="primary" data-start="adaptive">Weak spots</button>':'<p class="board-caption">Nothing due right now. Answer scored questions and your review schedule will appear here.</p>')+'</details><details class="card progress-wide detail-panel"><summary>Backup & restore</summary><p class="intro">Progress is stored on this device. Export a backup and import it on your other device to move your progress.</p><div class="stack"><button class="secondary" data-export>Export backup</button>'+(recoveryRaw!==null?'<button class="secondary" data-export-recovery>Download recovered original</button>':'')+(unpreservedRaw!==null&&unpreservedRaw!==recoveryRaw?'<button class="secondary" data-export-unreadable>Download unreadable current data</button>':'')+'<button class="secondary" data-import>Import backup</button><input id="importFile" type="file" accept=".json,application/json" hidden></div><p class="board-caption" id="transferStatus" role="status">'+safe(feedback)+'</p></details><details class="card progress-wide detail-panel"><summary>Skill assessment</summary><p class="board-caption">'+(P.placement?'Last completed '+safe(P.placement.date)+'. Review your starting point any time.':'Optional assessment for a suggested learning path.')+'</p><button class="secondary" data-page="'+(P.placement?'placement-results':'placement-intro')+'">'+(P.placement?'View assessment results':'Take skill assessment')+'</button></details><p class="release-label">Fretboard Lab · Version 3.1.0</p>'}
}
function opts(items,current){return items.map(x=>'<option value="'+safe(x.value)+'" '+(String(x.value)===String(current)?'selected':'')+'>'+safe(x.label)+'</option>').join('')}
function renderAtlas(){
 const root=Number(atlas.root),mode=atlas.tab,type=mode==='triad'?atlas.triadType:mode==='caged'?'Major':atlas.type,formula=mode==='scale'?SCALES[atlas.scale]:CHORDS[type],show=mode==='notes'?(atlas.allNotes?range(12):[root]):formula.map(d=>mod(root+d));
 const tabs=[['notes','Notes'],['scale','Scales'],['chord','Chords'],['caged','CAGED'],['triad','Triads']];
 let controls='<div class="controls"><label>Root<select data-config="root">'+opts(N.map((n,i)=>({label:n,value:i})),root)+'</select></label>'+(mode==='chord'?'<label>Chord<select data-config="type">'+opts(Object.keys(CHORDS).map(x=>({value:x,label:x})),type)+'</select></label>':mode==='scale'?'<label>Scale<select data-config="scale">'+opts(Object.keys(SCALES).map(x=>({value:x,label:x})),atlas.scale)+'</select></label>':mode==='triad'?'<label>Quality<select data-config="triadType">'+opts(['Major','Minor'].map(x=>({value:x,label:x})),type)+'</select></label>':'')+(mode==='notes'?'':'<label>Show<select data-config="display">'+opts([{value:'intervals',label:'Intervals'},{value:'notes',label:'Note names'}],atlas.display)+'</select></label>')+'</div>';
 if(mode==='notes')controls+='<label class="note-toggle"><input type="checkbox" data-all-notes '+(atlas.allNotes?'checked':'')+'> Show all notes</label>';
 let theory=mode==='notes'?'':'<div class="formula">'+form(formula)+'</div><p class="board-caption">'+formula.map(x=>mode==='scale'?spellScaleTone(root,atlas.scale,x):spellChordTone(root,type,x)).join(' · ')+'</p>';
 const labels=mode==='notes'?null:Object.fromEntries(formula.map(d=>[mod(d),atlas.display==='notes'?(mode==='scale'?spellScaleTone(root,atlas.scale,d):spellChordTone(root,type,d)):(d===14?'9':DEG[mod(d)])]));
 let visual=mode==='caged'?cagedExplorer(root,atlas.display):mode==='triad'?triadExplorer(root,type,atlas.display):fretboard({root:mode==='notes'?(atlas.allNotes?undefined:root):root,showSet:show,display:mode==='notes'?'notes':atlas.display,labels})+legend();
 let extra=mode==='scale'?'<details class="card detail-panel" '+(atlas.pentOpen?'open':'')+' data-pent-open><summary>Practice the five positions</summary>'+renderPentatonicExample({root,scale:atlas.scale})+'</details>':mode==='chord'?'<details class="card detail-panel" '+(builder.open?'open':'')+' data-builder-open><summary>Build this chord</summary>'+chordBuilder(root,type)+'</details>':'';
 app.innerHTML='<div class="screen-heading"><h1>Explore</h1><button class="secondary" data-page="favorites">'+uiIcon('saved')+' Favorites</button></div><p class="intro">Discover chords, scales and notes in any key.</p>'+'<div class="segmented atlas-tabs" aria-label="Explore mode">'+tabs.map(([v,l])=>'<button data-atlas="'+v+'" aria-pressed="'+(mode===v)+'" class="'+(mode===v?'selected':'')+'">'+l+'</button>').join('')+'</div><div class="card">'+controls+theory+visual+favoriteButton(atlasFavorite())+'</div>'+extra+'<details class="card detail-panel"><summary>Interval reference</summary>'+DEG.map((d,i)=>'<div class="table-row"><strong>'+d+'</strong><span>'+i+' semitone'+(i===1?'':'s')+'</span></div>').join('')+'</details>';
}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b||b.disabled)return;if(libraryClick(b)||questFeatureClick(b)||rewardsClick(b)||studyClick(b)||habitClick(b))return;if(b.hasAttribute('data-placement-start')){beginPlacement();return}else if(b.dataset.placementChoice!==undefined){placementChoose(b.dataset.placementChoice);return}else if(b.hasAttribute('data-placement-next')){placementNext();return}else if(b.dataset.refresherIndex!==undefined){refresherIndex=Number(b.dataset.refresherIndex);refresherOpen=true;render();return}else if(b.dataset.buildFret!==undefined){builder.open=true;toggleBuildFret(b.dataset.buildFret);return}else if(b.hasAttribute('data-build-check')){builder.open=true;checkBuild();return}else if(b.hasAttribute('data-build-reset')){builder.open=true;resetBuilder();render();return}else if(b.dataset.cagedShape){if(page==='unit')atlas.cagedOpen=true;atlas.cagedShape=b.dataset.cagedShape;render();return}else if(b.hasAttribute('data-finish-speed')){finishSpeed();return}else if(b.dataset.page)nav(b.dataset.page);else if(b.hasAttribute('data-custom-select'))customSelect(b.dataset.customSelect);else if(b.dataset.customExpand)customExpand(b.dataset.customExpand);else if(b.dataset.unit){startGuided(b.dataset.unit)}else if(b.dataset.resumeLesson){resumeLesson(b.dataset.resumeLesson)}else if(b.dataset.trainerMode){trainer.mode=b.dataset.trainerMode;render()}else if(b.dataset.guideStep!==undefined){builder.open=false;atlas.cagedOpen=false;resetBuilder();changeGuidedStep(Number(b.dataset.guideStep))}else if(b.dataset.guideExample!==undefined){builder.open=false;atlas.cagedOpen=false;resetBuilder();guided.example=Number(b.dataset.guideExample);resetPentatonic();render()}else if(b.dataset.pentStage!==undefined){if(page==='explore')atlas.pentOpen=true;pentStage(Number(b.dataset.pentStage))}else if(b.dataset.pentPosition!==undefined){if(page==='explore')atlas.pentOpen=true;pentPosition(Number(b.dataset.pentPosition))}else if(b.dataset.pentDirection){if(page==='explore')atlas.pentOpen=true;pentDirection(b.dataset.pentDirection)}else if(b.dataset.pentDisplay){if(page==='explore')atlas.pentOpen=true;pentLearn.display=b.dataset.pentDisplay;render()}else if(b.dataset.pentMove){if(page==='explore')atlas.pentOpen=true;pentMove(Number(b.dataset.pentMove))}else if(b.dataset.guideDisplay){guided.display=b.dataset.guideDisplay;render()}else if(b.dataset.guideCheck!==undefined){saveLessonAnswer(unitId,guided.step,LESSONS[unitId][guided.step].check.opts[Number(b.dataset.guideCheck)]);render()}else if(b.dataset.lessonStep!==undefined)changeIntervalStep(Number(b.dataset.lessonStep));else if(b.dataset.distance!==undefined){intervalLearn.distance=Number(b.dataset.distance);render()}else if(b.dataset.pair!==undefined){intervalLearn.pair=Number(b.dataset.pair);render()}else if(b.dataset.lessonChord){intervalLearn.chord=b.dataset.lessonChord;render()}else if(b.dataset.lessonDisplay){intervalLearn.display=b.dataset.lessonDisplay;render()}else if(b.dataset.lessonCheck!==undefined){intervalLearn.checks[intervalLearn.step]=INTERVAL_CHECKS[intervalLearn.step].opts[Number(b.dataset.lessonCheck)];saveLessonAnswer('intervals',intervalLearn.step,intervalLearn.checks[intervalLearn.step]);render()}else if(b.dataset.start)begin(b.dataset.start,b.dataset.id);else if(b.hasAttribute('data-retry'))retryMissed();else if(b.hasAttribute('data-result-back')){if(lastResult){session=lastResult;lastResult=null;page='result';render()}}else if(b.dataset.reviewFilter!==undefined){session.reviewFilter=b.dataset.reviewFilter;render()}else if(b.dataset.answer!==undefined)submit(b.dataset.answer);else if(b.dataset.fret){submit(null,b.dataset.fret.split(',').map(Number))}else if(b.hasAttribute('data-next'))advance();else if(b.dataset.atlas){atlas.tab=b.dataset.atlas;resetBuilder();builder.open=false;render()}else if(b.hasAttribute('data-export')){let url=URL.createObjectURL(new Blob([JSON.stringify(P,null,2)],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download='fretboard-lab-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}else if(b.hasAttribute('data-export-recovery')){if(recoveryRaw!==null){let url=URL.createObjectURL(new Blob([recoveryRaw],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download='fretboard-lab-recovered-original.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}}else if(b.hasAttribute('data-export-unreadable')){if(unpreservedRaw!==null){let url=URL.createObjectURL(new Blob([unpreservedRaw],{type:'application/json'}));let a=document.createElement('a');a.href=url;a.download='fretboard-lab-unreadable-current.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)}}else if(b.hasAttribute('data-import'))document.getElementById('importFile').click()});
document.addEventListener('change',async e=>{let el=e.target;if(el.hasAttribute('data-pent-root')){pentLearn.root=Number(el.value);pentLearn.step=0;render();return}if(el.hasAttribute('data-pent-string')){pentLearn.string=Number(el.value);pentLearn.step=0;if(page==='explore')atlas.pentOpen=true;render();return}if(el.hasAttribute('data-habit-name')||el.hasAttribute('data-habit-time')){habitInput(el);return}if(el.hasAttribute('data-all-notes')){atlas.allNotes=el.checked;render()}else if(el.hasAttribute('data-speed-config')){speedSettings[el.dataset.speedConfig]=el.value;render()}else if(el.hasAttribute('data-custom-format')){customQuiz.format=el.value;render()}else if(el.hasAttribute('data-custom-difficulty')){customQuiz.difficulty=el.value;render()}else if(el.hasAttribute('data-custom-unit')||el.hasAttribute('data-custom-skill')||el.hasAttribute('data-custom-count'))customChange(el);else if(el.hasAttribute('data-trainer-focus')){trainer.focus=el.value;render()}else if(el.dataset.lessonConfig){intervalLearn[el.dataset.lessonConfig]=Number(el.value);render()}else if(el.dataset.config){atlas[el.dataset.config]=el.value;if(['root','type'].includes(el.dataset.config))resetBuilder();if(['root','scale'].includes(el.dataset.config))resetPentatonic();if(el.dataset.config==='display')pentLearn.display=atlas.display;if(el.dataset.config==='triadNext')atlas.connectOpen=true;render()}else if(el.id==='importFile'&&el.files[0]){try{let data=JSON.parse(await el.files[0].text());if(!validBackup(data))throw Error('Not a valid Fretboard Lab backup.');if(!confirm(persistBlocked?'Saving is paused to protect unreadable data. Importing will replace the original stored history, even if it could not be recovered. Download the original first if possible. Replace it with this backup?':'Replace the practice history on this device with the imported backup?'))return;P=data;loadFailed=false;persistBlocked=false;feedback=save()?'Progress imported successfully.':'Progress imported, but it could not be saved on this device — export a backup to keep it.'}catch(err){feedback='Could not import: '+err.message}render()}});
const speedSettings={seconds:'60',topic:'mixed'};
let speedTimer=null;
function renderPracticeHome(){
 const miss=Object.keys(P.review).length;
 app.innerHTML='<h1>Practice</h1><p class="intro">Choose how you want to practice today.</p><div class="practice-lead"><section class="hero daily-five"><div class="focus-heading"><div><div class="focus-label">QUICK SESSION</div><h2>Daily 5</h2><p>Five personalized multiple-choice questions.</p></div><span class="focus-icon">'+uiIcon('spark')+'</span></div><button class="primary" data-start="daily-five">Start Daily 5</button></section>'+personalDailyMarkup()+'</div><div class="section-title"><h2>Choose a practice mode</h2></div><div class="practice-shortcuts">'+uiShortcut('quiz','Build your quiz','Choose topics, length and answer format.','custom')+uiShortcut('speed','Speed challenge','30, 60 or 120 seconds.','speed')+uiShortcut('intervals','Interval trainer','Learn the distance between notes.','trainer')+uiShortcut('saved','Saved questions','Revisit bookmarked questions.','saved')+uiShortcut('history','Practice history','See recent completed sessions.','history')+'</div><details class="card detail-panel"><summary>Review &amp; focused practice</summary><div class="practice-grid"><div class="card practice-feature"><h2>Interval listening</h2><p>Hear two notes and identify their interval.</p><button class="primary" data-start="ear">Start listening quiz</button></div>'+spacedPanel()+adaptivePanel()+'<div class="card practice-feature"><h2>Mistake review</h2><p>'+miss+' questions to revisit.</p><button class="primary" data-start="review" '+(miss?'':'disabled')+'>Review mistakes</button></div></div></details><details class="card detail-panel"><summary>Practice by topic</summary>'+unitCards()+'</details>';
}
function uiShortcut(icon,title,sub,target){return '<button class="unit" data-page="'+target+'"><span class="unit-icon">'+uiIcon(icon)+'</span><span class="unit-meta"><h3>'+title+'</h3><p>'+sub+'</p></span><span class="chev">›</span></button>'}

function renderSpeedSettings(){
 app.innerHTML='<button class="back" data-page="practice">‹ Practice</button>'+header('Speed challenge','Answer as many questions as you can before time runs out. Only submitted answers count.','Timed practice')+'<div class="card"><div class="controls"><label>Duration<select data-speed-config="seconds">'+opts([30,60,120].map(n=>({value:n,label:n+' seconds'})),speedSettings.seconds)+'</select></label><label>Topic<select data-speed-config="topic">'+opts([['mixed','Mixed'],['notes','Notes'],['intervals','Intervals'],['chords','Chord tones']].map(([value,label])=>({value,label})),speedSettings.topic)+'</select></label></div><button class="primary" data-start="speed">Start challenge</button></div>';
}
function speedQuestion(topic){
 const mode=topic==='mixed'?rand(['notes','intervals','chords']):topic;
 if(mode==='notes')return fretQuestion('notes:0',rand(range(6)),rand(range(13)));
 if(mode==='chords')return chordToneQuestion('chords:0','Major',rand(range(12)));
 return trainerQuestion('note',rand(CORE_INTERVALS),'intervals:1');
}
function stopSpeedTimer(){if(speedTimer!==null){clearInterval(speedTimer);speedTimer=null}}
function speedRemaining(){return Math.max(0,Math.ceil((session.deadline-Date.now())/1000))}
function startSpeed(){
 const seconds=Number(speedSettings.seconds);
 session={kind:'speed',id:null,i:0,score:0,total:100,seen:new Set(),answers:[],log:[],reviewFilter:'all',speedTopic:speedSettings.topic,speedSeconds:seconds,deadline:Date.now()+1000*seconds};
 page='quiz';nextQuestion();
 if(typeof setInterval==='function')speedTimer=setInterval(()=>{if(page!=='quiz'||session?.kind!=='speed'){stopSpeedTimer();return}let n=speedRemaining();if(!n){finishSpeed();return}let el=document.getElementById('speedClock');if(el)el.textContent=n+' s';const bar=app.querySelector?.('.quiz-top .meter i');if(bar)bar.style.width=100*n/session.speedSeconds+'%';},250);
}
function finishSpeed(){
 if(page!=='quiz'||session?.kind!=='speed')return;
 stopSpeedTimer();session.total=session.log.length;recordHistory();page='result';render();scrollTo(0,0);
}
function customPracticeQuestion(key){
 if(customQuiz.format==='mixed'&&key==='notes:0'&&Math.random()<.65){
  const s=rand(range(6)),f=rand(range(13)),n=noteAt(s,f);
  return attachSkill(qBase('notes','Tap any '+N[n]+' on the highlighted string.',N[n],null,'The '+stringTitle(s)+' string contains '+N[n]+' at fret '+f+'.',{board:{tap:'note',string:s,target:n}}),key);
 }
 if(customQuiz.format==='mixed'&&key==='intervals:1'&&Math.random()<.65)return trainerQuestion('find',trainerDelta('core'),key);
 return customQuiz.difficulty==='applied'?appliedQuestion(key):lessonQuestion(key);
}
function appliedQuestion(key){let q;for(let i=0;i<15;i++){q=lessonQuestion(key);if(q.shape||q.board)return q}return q}
function adaptiveQuestion(key){const r=skillRecord(key);return r.recent.length>=5&&r.recent.filter(Boolean).length/r.recent.length>=.8?appliedQuestion(key):lessonQuestion(key)}
function cagedExplorer(root,display,inLesson=false){
 const shapes=['C','A','G','E','D'].map(name=>shapeAt(name,root)).sort((a,b)=>Math.min(...a.frets.filter(f=>f>=0))-Math.min(...b.frets.filter(f=>f>=0)));
 const points=[],used=atlas.cagedShape==='all'?shapes:shapes.filter(x=>x.name===atlas.cagedShape);
 for(const sh of used)sh.frets.forEach((f,s)=>{if(f<0||points.some(p=>p[0]===s&&p[1]===f))return;const d=mod(noteAt(s,f)-root);points.push([s,f,display==='notes'?spellChordTone(root,'Major',d):DEG[d],dotStyle(d)])});
 const lo=Math.min(...points.map(p=>p[1])),hi=Math.max(...points.map(p=>p[1]));
 return '<div class="segmented atlas-tabs" role="group" aria-label="CAGED shapes">'+[['all','All'],...shapes.map(x=>[x.name,x.name])].map(([k,l])=>'<button data-caged-shape="'+k+'" aria-pressed="'+(atlas.cagedShape===k)+'" class="'+(atlas.cagedShape===k?'selected':'')+'">'+l+'</button>').join('')+'</div>'+studyNeck(points,lo,hi)+legend()+'<p class="board-caption">All shapes contain the same three chord tones. Overlapping dots are shared notes, not a single playable fingering.</p>'+ (atlas.cagedShape==='all'?'<div class="caged-shape-list">'+shapes.map(sh=>'<button class="secondary" data-caged-shape="'+sh.name+'">'+sh.name+' · frets '+Math.min(...sh.frets.filter(f=>f>=0))+'–'+Math.max(...sh.frets)+'</button>').join('')+'</div>':shapeView({...used[0],type:'Major'},undefined,true,false,display));
}
function triadVoicings(root,type,set,inversion){
 const target=CHORDS[type],bass=target[inversion],out=[];
 for(let f=0;f<=16;f++)for(let g=Math.max(0,f-4);g<=Math.min(16,f+4);g++)for(let h=Math.max(0,f-4,g-4);h<=Math.min(16,f+4,g+4);h++){
  const ds=[f,g,h].map((n,i)=>mod(noteAt(set+i,n)-root));
  if(ds[0]===bass&&new Set(ds).size===3&&ds.every(d=>target.includes(d)))out.push([f,g,h]);
 }
 return out.sort((a,b)=>Math.max(...a)-Math.max(...b)||Math.min(...a)-Math.min(...b));
}
function triadExplorer(root,type,display){
 const set=Number(atlas.triadSet),inv=Number(atlas.triadInversion),fs=triadVoicings(root,type,set,inv)[0],next=Number(atlas.triadNext);
 const controls='<div class="controls"><label>Strings<select data-config="triadSet">'+opts(range(4).map(i=>({value:i,label:S[i]+' · '+S[i+1]+' · '+S[i+2]})),set)+'</select></label><label>Inversion<select data-config="triadInversion">'+opts(['Root position','First inversion','Second inversion'].map((label,i)=>({value:i,label})),inv)+'</select></label></div>';
 if(!fs)return controls+'<p>No compact voicing in this range; try another string set.</p>';
 const data={root,type,frets:range(6).map(s=>s>=set&&s<set+3?fs[s-set]:-1)};
 const candidates=range(3).flatMap(i=>triadVoicings(next,type,set,i)),cost=a=>a.reduce((n,f,i)=>n+Math.abs(f-fs[i]),0),near=candidates.sort((a,b)=>cost(a)-cost(b))[0];
 return controls+shapeView(data,undefined,true,false,display)+legend()+'<details class="detail-panel" data-triad-connect '+(atlas.connectOpen?'open':'')+'><summary>Connect to another chord</summary><label class="controls">Next root<select data-config="triadNext">'+opts(N.map((label,i)=>({value:i,label})),next)+'</select></label>'+(near?'<p class="board-caption">Nearby '+N[next]+' '+type.toLowerCase()+' voicing with least movement on these strings · '+cost(near)+' total frets of movement.</p>'+shapeView({root:next,type,frets:range(6).map(s=>s>=set&&s<set+3?near[s-set]:-1)},undefined,true,false,display):'<p>Try a different root.</p>')+'</details>';
}
function lessonBuilderType(){const example=LESSONS.chords[guided.step].examples[guided.example],tones=[...new Set(example.frets.flatMap((f,i)=>f<0?[]:[mod(noteAt(i,f)-example.root)]))];return Object.keys(CHORDS).find(k=>CHORDS[k].length===tones.length&&CHORDS[k].every(d=>tones.includes(mod(d))))||(guided.step===3?'Dominant 7':'Major')}
const builder={open:false,root:0,type:'Major',selected:{},feedback:''};
function resetBuilder(){builder.selected={};builder.feedback=''}
function chordBuilder(root,type){
 if(builder.root!==root||builder.type!==type){resetBuilder();builder.root=root;builder.type=type}
 const grid=(lo,hi)=>'<div class="pair-neck study-neck builder-grid" style="--pair-cols:'+(hi-lo+1)+'"><span></span>'+range(hi-lo+1).map(i=>'<span class="pair-fret-num">'+(lo+i)+'</span>').join('')+range(6).reverse().map(s=>'<span class="pair-label">'+S[s]+'</span>'+range(hi-lo+1).map(i=>{let f=lo+i,selected=builder.selected[s]===f;return '<button class="pair-cell build-fret '+(selected?'build-selected':'')+'" data-build-fret="'+s+','+f+'" aria-label="'+stringTitle(s)+' string fret '+f+'" aria-pressed="'+selected+'">'+(selected?'<span class="neck-dot other">'+N[noteAt(s,f)]+'</span>':'')+'</button>'}).join('')).join('')+'</div>';
 return '<p class="board-caption">Find every chord tone, one fret per string. Tap a selected fret again to mute it. This is an unscored pitch-class exercise, not a fingering or audio test; a ninth shares the pitch class of a second.</p><div class="formula">'+form(CHORDS[type])+'</div>'+grid(0,6)+grid(7,12)+'<div class="builder-actions"><button class="secondary" data-build-reset>Reset</button><button class="primary" data-build-check>Check chord</button></div><p role="status" class="board-caption">'+safe(builder.feedback||'Select frets to build '+N[root]+' '+type.toLowerCase()+'.')+'</p>';
}
function toggleBuildFret(value){const [s,f]=value.split(',').map(Number);if(builder.selected[s]===f)delete builder.selected[s];else builder.selected[s]=f;builder.feedback='';render();app.querySelector?.('[data-build-fret="'+value+'"]')?.focus()}
function checkBuild(){
 const target=CHORDS[builder.type].map(mod),actual=Object.entries(builder.selected).map(([s,f])=>mod(noteAt(Number(s),f)-builder.root)),missing=target.filter(d=>!actual.includes(d)),extra=[...new Set(actual.filter(d=>!target.includes(d)))];
 builder.feedback=!missing.length&&!extra.length?'Correct! You found every required chord tone.':(missing.length?'Missing: '+missing.map(d=>builder.type==='Add9'&&d===2?'9':DEG[d]).join(', ')+'. ':'')+(extra.length?'Extra tones: '+extra.map(d=>DEG[d]).join(', ')+'.':'');render();
}
document.addEventListener('toggle',e=>{if(e.target.hasAttribute?.('data-learning-path'))learningPathOpen=e.target.open;if(e.target.hasAttribute?.('data-refresher'))refresherOpen=e.target.open;if(e.target.hasAttribute?.('data-triad-connect'))atlas.connectOpen=e.target.open;if(e.target.hasAttribute?.('data-caged-lesson'))atlas.cagedOpen=e.target.open;if(e.target.hasAttribute?.('data-builder-open'))builder.open=e.target.open;if(e.target.hasAttribute?.('data-pent-open'))atlas.pentOpen=e.target.open;},true);

const DATE_RE=/^\d{4}-\d{2}-\d{2}$/;
function validDate(s){if(!DATE_RE.test(s))return false;const[y,m,d]=s.split('-').map(Number),dt=new Date(y,m-1,d,12);return dt.getFullYear()===y&&dt.getMonth()===m-1&&dt.getDate()===d}
function boundedString(s,max){return typeof s==='string'&&s.length<=max}
function validBoard(b){if(b===undefined)return true;if(!b||typeof b!=='object')return false;
 const pc=x=>Number.isInteger(x)&&x>=0&&x<=11,coord=c=>Array.isArray(c)&&c.length===2&&Number.isInteger(c[0])&&c[0]>=0&&c[0]<=5&&Number.isInteger(c[1])&&c[1]>=0&&c[1]<=24;
 if(b.tap!==undefined){if(!['note','chord'].includes(b.tap))return false;
  if(b.tap==='note'&&!pc(b.target))return false;
  if(b.tap==='chord'&&(!pc(b.root)||!Array.isArray(b.allowed)||!b.allowed.length||b.allowed.length>12||b.allowed.some(x=>!pc(x))))return false}
 if(b.locate!==undefined&&typeof b.locate!=='boolean')return false;
 if(b.count!==undefined&&typeof b.count!=='boolean')return false;
 if(b.allowed!==undefined&&(!Array.isArray(b.allowed)||b.allowed.length>12||b.allowed.some(x=>!pc(x))))return false;
 if(b.target!==undefined&&!pc(b.target))return false;
 if(b.string!==undefined&&(!Number.isInteger(b.string)||b.string<0||b.string>5))return false;
 if(b.root!==undefined&&!pc(b.root))return false;
 if(b.anchor!==undefined&&!coord(b.anchor))return false;
 if(b.mark!==undefined&&!coord(b.mark))return false;
 if(b.anchor!==undefined&&b.mark===undefined)return false;
 if(b.locate===true&&(!b.anchor||!b.mark))return false;
 return true}
function validQuestion(q){if(!q||typeof q!=='object'||!UNITS.some(u=>u.id===q.unit)||typeof q.id!=='string'||q.id.length>700||!boundedString(q.prompt,500)||!boundedString(q.explain,1000)||typeof q.correct!=='string'||q.correct.length>80)return false;
 if(q.options!=null&&(!Array.isArray(q.options)||q.options.length>16||q.options.some(o=>!boundedString(o,100))||(q.options.length>0&&(!q.options.includes(q.correct)||new Set(q.options).size!==q.options.length))))return false;
 if(q.sub!==undefined&&!boundedString(q.sub,300))return false;
 if(q.hint!==undefined&&!boundedString(q.hint,500))return false;
 if(q.skill!==undefined&&(typeof q.skill!=='string'||!skillKeys().includes(q.skill)))return false;
 if(q.intervalDelta!==undefined&&(!Number.isInteger(q.intervalDelta)||q.intervalDelta<0||q.intervalDelta>11))return false;
 if(q.pitch!==undefined&&q.pitch!==true)return false;
 if(q.correctPc!==undefined&&(!Number.isInteger(q.correctPc)||q.correctPc<0||q.correctPc>11))return false;
 if((q.pitch===true||q.correctPc!==undefined)&&(q.pitch!==true||pcOfName(q.correct)!==q.correctPc))return false;
 if(q.location!==undefined&&(!Array.isArray(q.location)||q.location.length!==2||!Number.isInteger(q.location[0])||q.location[0]<0||q.location[0]>5||!Number.isInteger(q.location[1])||q.location[1]<0||q.location[1]>12))return false;
 if(q.ear!==undefined&&(!q.ear||!Number.isInteger(q.ear.midi)||q.ear.midi<48||q.ear.midi>59||![2,3,4,5,7,10,11].includes(q.ear.delta)||q.intervalDelta!==q.ear.delta||q.correct!==INTERVAL_NAMES[q.ear.delta]))return false;
 if(q.highlight!==undefined&&(!Number.isInteger(q.highlight)||q.highlight<0||q.highlight>5))return false;
 if(q.shape!==undefined){let s=q.shape;if(!s||typeof s!=='object'||!Number.isInteger(s.root)||s.root<0||s.root>11||!Array.isArray(s.frets)||s.frets.length!==6||s.frets.some(f=>!Number.isInteger(f)||f<-1||f>24))return false}
 return validBoard(q.board)&&!!(q.options||q.board?.tap||q.shape)}
function validBackup(d){if(!d||d.version!==1)return false;
 if(d.placement!==undefined&&!validPlacement(d.placement))return false;
 if(d.profile!==undefined&&!validProfile(d.profile))return false;
 if(d.study!==undefined&&!validStudy(d.study))return false;
 if(d.rewards!==undefined&&!validRewards(d.rewards))return false;
 if(d.feedbackPrefs!==undefined&&(!d.feedbackPrefs||typeof d.feedbackPrefs.sound!=='boolean'||typeof d.feedbackPrefs.haptic!=='boolean'))return false;
 if(d.library!==undefined&&!validLibrary(d.library))return false;
 if(d.questProgress!==undefined&&!validQuestProgress(d.questProgress))return false;
 if(JSON.stringify(d).length>2000000)return false;
 for(const k of ['attempts','correct','streak','best'])if(!Number.isSafeInteger(d[k])||d[k]<0)return false;
 if(d.correct>d.attempts||d.streak>d.best)return false;
 if(!d.units||typeof d.units!=='object'||!d.review||typeof d.review!=='object'||!d.days||typeof d.days!=='object')return false;
 if(Object.keys(d.units).some(k=>!UNITS.some(u=>u.id===k)))return false;
 for(let u of Object.values(d.units)){if(!u||!Number.isSafeInteger(u.n)||!Number.isSafeInteger(u.c)||u.n<0||u.c<0||u.c>u.n||!Array.isArray(u.recent)||u.recent.length>30||u.recent.some(x=>typeof x!=='boolean'))return false}
 const reviewEntries=Object.entries(d.review);
 for(const [k,v] of reviewEntries){if(!boundedString(k,700)||!v||typeof v!=='object'||!Number.isSafeInteger(v.passes)||v.passes<0||!Number.isSafeInteger(v.misses)||v.misses<1||!validQuestion(v.q))return false}
 const dayEntries=Object.entries(d.days);
 if(dayEntries.some(([k,n])=>!validDate(k)||!Number.isSafeInteger(n)||n<0||n>1000000))return false;
 if(d.lessonAnswers!==undefined){if(!d.lessonAnswers||typeof d.lessonAnswers!=='object'||Object.keys(d.lessonAnswers).length>10)return false;
  for(const [id,ans]of Object.entries(d.lessonAnswers)){const items=id==='intervals'?INTERVAL_CHECKS:LESSONS[id]?.map(x=>x.check);if(!items||!ans||typeof ans!=='object'||Object.keys(ans).length>8||Object.entries(ans).some(([i,v])=>!/^\d$/.test(i)||Number(i)>=items.length||!boundedString(v,80)||!items[Number(i)].opts.includes(v)))return false}}
 if(d.lessonPositions!==undefined){if(!d.lessonPositions||typeof d.lessonPositions!=='object'||Object.keys(d.lessonPositions).length>10||Object.entries(d.lessonPositions).some(([id,i])=>!(id==='intervals'||LESSONS[id])||!Number.isInteger(i)||i<0||i>=(id==='intervals'?INTERVAL_CHECKS.length:LESSONS[id].length)))return false}
 if(d.skillStats!==undefined){if(!d.skillStats||typeof d.skillStats!=='object'||Object.keys(d.skillStats).length>skillKeys().length)return false}
 if(d.intervalStats!==undefined){if(!d.intervalStats||typeof d.intervalStats!=='object'||Object.keys(d.intervalStats).length>11)return false}
 return validPracticeData(d)}
// Local study library. Optional in v1 backups so existing progress migrates unchanged.
function libraryData(){return P.library||=( {questions:[],favorites:[],history:[]} )}
function validFavorite(x){
 if(!x||typeof x!=='object')return false;
 if(x.kind==='lesson')return skillKeys().includes(x.key);
 return x.kind==='atlas'&&['notes','scale','chord','caged','triad'].includes(x.tab)&&Number.isInteger(x.root)&&x.root>=0&&x.root<12&&Object.hasOwn(CHORDS,x.type)&&Object.hasOwn(SCALES,x.scale)&&['Major','Minor'].includes(x.triadType)&&['notes','intervals'].includes(x.display);
}
function validLog(e){return !!e&&validQuestion(e.q)&&typeof e.ok==='boolean'&&(typeof e.selected==='string'&&e.selected.length<=100||Array.isArray(e.selected)&&e.selected.length===2&&Number.isInteger(e.selected[0])&&e.selected[0]>=0&&e.selected[0]<6&&Number.isInteger(e.selected[1])&&e.selected[1]>=0&&e.selected[1]<=12)}
function validLibrary(l){
 return !!l&&Array.isArray(l.questions)&&l.questions.length<=40&&l.questions.every(validQuestion)&&new Set(l.questions.map(q=>q.id)).size===l.questions.length&&Array.isArray(l.favorites)&&l.favorites.length<=40&&l.favorites.every(validFavorite)&&Array.isArray(l.history)&&l.history.length<=10&&l.history.every(h=>h&&validDate(h.date)&&boundedString(h.title,200)&&Number.isInteger(h.total)&&h.total>=1&&h.total<=100&&Number.isInteger(h.score)&&h.score>=0&&h.score<=h.total&&Array.isArray(h.log)&&h.log.length<=30&&h.log.length<=h.total&&h.log.every(validLog))&&JSON.stringify(l).length<=700000;
}
function atlasFavorite(){return {kind:'atlas',tab:atlas.tab,root:Number(atlas.root),type:atlas.type,scale:atlas.scale,triadType:atlas.triadType,display:atlas.display}}
function favoriteKey(x){return x.kind==='lesson'?'lesson:'+x.key:['atlas',x.tab,x.root,x.tab==='scale'?x.scale:x.tab==='chord'?x.type:x.tab==='triad'?x.triadType:'',x.display].join(':')}
function favoriteButton(x){let active=(P.library?.favorites||[]).some(y=>favoriteKey(y)===favoriteKey(x));return '<button class="secondary save-action" data-favorite="'+safe(JSON.stringify(x))+'" aria-pressed="'+active+'">'+uiIcon('saved')+(active?'Saved to favorites':'Save to favorites')+'</button>'}
function bookmarkButton(q){let active=(P.library?.questions||[]).some(x=>x.id===q.id);return '<button class="secondary save-action" data-bookmark="'+safe(q.id)+'" aria-pressed="'+active+'">'+uiIcon('saved')+(active?'Question saved':'Save question')+'</button>'}
function beginSavedQueue(kind,queue){stopEar();stopSpeedTimer();if(!queue.length)return;session={kind,id:null,i:0,score:0,total:queue.length,seen:new Set(),answers:[],log:[],queue,reviewFilter:'all'};page='quiz';nextQuestion()}
function renderSaved(){const qs=P.library?.questions||[];app.innerHTML='<button class="back" data-page="practice">‹ Practice</button><h1>Saved questions</h1><p class="intro">Keep up to 40 questions that you want to practice again.</p>'+(qs.length?'<button class="primary" data-saved-start>Practice saved questions ('+qs.length+')</button><div class="saved-list">'+qs.map((q,i)=>'<article class="card saved-row"><div><h3>'+safe(q.prompt)+'</h3><p class="board-caption">'+safe(UNITS.find(u=>u.id===q.unit).title)+'</p></div><button class="secondary" data-remove-question="'+i+'" aria-label="Remove saved question '+(i+1)+'">Remove</button></article>').join('')+'</div>':'<div class="card empty-state">'+uiIcon('saved')+'<h2>Nothing saved yet</h2><p>Tap Save question after an answer or in your results.</p><button class="primary" data-page="practice">Start practicing</button></div>')}
function recordHistory(){if(!session||session.historyRecorded||!session.log?.length)return;session.historyRecorded=true;const log=session.log.filter(validLog).slice(0,30),h={date:today(),title:session.kind==='daily'?'Daily practice':session.kind==='review'?'Mistake review':session.kind==='custom'?'Custom quiz':sessionTitle(),total:session.log.length,score:session.score,log};if(!log.length)return;const data=libraryData();data.history.unshift(h);data.history=data.history.slice(0,10);while(JSON.stringify(data).length>700000&&data.history.length)data.history.pop();save()}
let historyIndex=0;
function renderHistory(){const hs=P.library?.history||[];app.innerHTML='<button class="back" data-page="practice">‹ Practice</button><h1>Practice history</h1><p class="intro">Your last 10 completed sessions, starting with version 3.0.</p>'+(hs.length?hs.map((h,i)=>'<button class="unit history-row" data-history-index="'+i+'"><span class="unit-icon">'+uiIcon('history')+'</span><span class="unit-meta"><h3>'+safe(h.title)+'</h3><p>'+safe(h.date)+' · '+h.total+' questions</p></span><strong>'+h.score+'/'+h.total+'</strong><span class="chev">›</span></button>').join(''):'<div class="card empty-state">'+uiIcon('history')+'<h2>No completed sessions yet</h2><p>Finish a quiz to see your history here.</p><button class="primary" data-page="practice">Start practicing</button></div>')}
function renderHistoryDetail(){const h=P.library?.history[historyIndex];if(!h){nav('history');return}app.innerHTML='<button class="back" data-page="history">‹ Practice history</button><h1>'+safe(h.title)+'</h1><p class="intro">'+safe(h.date)+' · '+h.score+' / '+h.total+' correct</p>'+(h.log.length<h.total?'<p class="board-caption">Showing the first '+h.log.length+' saved answers.</p>':'')+h.log.map((e,i)=>reviewItem(e,i)).join('')}
function favoriteName(x){if(x.kind==='lesson')return skillTitle(x.key);return N[x.root]+' '+(x.tab==='chord'?x.type+' chord':x.tab==='scale'?x.scale:x.tab==='triad'?x.triadType+' triads':x.tab==='caged'?'CAGED':'notes')}
function renderFavorites(){const fs=P.library?.favorites||[];app.innerHTML='<button class="back" data-page="explore">‹ Explore</button><h1>Favorites</h1><p class="intro">Your saved lessons, chords and scales.</p>'+(fs.length?fs.map((x,i)=>'<article class="card saved-row"><button class="favorite-open" data-open-favorite="'+i+'"><span class="unit-icon">'+uiIcon(x.kind==='lesson'?'learn':x.tab==='chord'?'chords':x.tab==='scale'?'scales':x.tab==='triad'?'triads':x.tab)+'</span><span><b>'+safe(favoriteName(x))+'</b><small>'+ (x.kind==='lesson'?'Lesson':'Fretboard reference')+'</small></span></button><button class="secondary" data-remove-favorite="'+i+'" aria-label="Remove '+safe(favoriteName(x))+'">Remove</button></article>').join(''):'<div class="card empty-state">'+uiIcon('saved')+'<h2>No favorites yet</h2><p>Save any lesson, chord or scale to find it here.</p><button class="primary" data-page="explore">Explore the fretboard</button></div>')}
function feedbackSettings(){const prefs=P.feedbackPrefs||{sound:false,haptic:false};return '<div class="feedback-options"><button class="secondary" data-feedback-option="sound" aria-pressed="'+prefs.sound+'">Sound effects · '+(prefs.sound?'On':'Off')+'</button><button class="secondary" data-feedback-option="haptic" aria-pressed="'+prefs.haptic+'">Haptics · '+(prefs.haptic?'On':'Off')+'</button></div><p class="board-caption">Optional feedback. Some devices, including iPhone web apps, do not support browser vibration.</p>'}
let effectsContext=null;
function playFeedback(success){const p=P.feedbackPrefs;if(!p)return;if(p.haptic)try{navigator.vibrate?.(success?25:45)}catch(e){}if(!p.sound)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const a=effectsContext||=(new AC());a.resume().catch(()=>{});const length=Math.round(a.sampleRate*.075),buf=a.createBuffer(1,length,a.sampleRate),out=buf.getChannelData(0);for(let i=0;i<length;i++)out[i]=(Math.random()*2-1)*Math.exp(-i/(length*(success ? .10 : .19)));const src=a.createBufferSource(),g=a.createGain(),f=a.createBiquadFilter();src.buffer=buf;f.type='lowpass';f.frequency.value=success?2300:650;g.gain.value=.12;src.connect(f);f.connect(g);g.connect(a.destination);src.start()}catch(e){}}
function libraryClick(b){
 if(b.hasAttribute('data-celebration-dismiss')){if(session)session.celebrationDismissed=true;render();return true}
 if(b.dataset.feedbackOption!==undefined){const k=b.dataset.feedbackOption;if(!['sound','haptic'].includes(k))return true;const prefs=P.feedbackPrefs||=( {sound:false,haptic:false} );prefs[k]=!prefs[k];if(prefs[k])playFeedback(true);save();render();return true}
 if(b.dataset.bookmark!==undefined){const id=b.dataset.bookmark,d=libraryData(),i=d.questions.findIndex(q=>q.id===id);if(i>=0)d.questions.splice(i,1);else{const q=[session?.q,...(session?.log||[]).map(e=>e.q),...(placementSession?.log||[]).map(e=>e.q),...(d.history[historyIndex]?.log||[]).map(e=>e.q)].find(q=>q?.id===id);if(!validQuestion(q))return true;d.questions.unshift(q);d.questions=d.questions.slice(0,40)}save();render();return true}
 if(b.dataset.favorite!==undefined){let x;try{x=JSON.parse(b.dataset.favorite)}catch(e){return true}if(!validFavorite(x))return true;const d=libraryData(),i=d.favorites.findIndex(y=>favoriteKey(y)===favoriteKey(x));if(i>=0)d.favorites.splice(i,1);else{d.favorites.unshift(x);d.favorites=d.favorites.slice(0,40)}save();render();return true}
 if(b.hasAttribute('data-saved-start')){beginSavedQueue('saved',[...(P.library?.questions||[])]);return true}
 if(b.dataset.removeQuestion!==undefined){libraryData().questions.splice(Number(b.dataset.removeQuestion),1);save();render();return true}
 if(b.dataset.historyIndex!==undefined){historyIndex=Number(b.dataset.historyIndex);nav('history-detail');return true}
 if(b.dataset.openFavorite!==undefined){let x=P.library?.favorites[Number(b.dataset.openFavorite)];if(validFavorite(x)){if(x.kind==='lesson')resumeLesson(x.key);else{const {kind,...values}=x;Object.assign(atlas,values);resetBuilder();resetPentatonic();nav('explore')}}return true}
 if(b.dataset.removeFavorite!==undefined){libraryData().favorites.splice(Number(b.dataset.removeFavorite),1);save();render();return true}
 return false
}
// Restore happens only after every declaration above is initialized: validators
// reference consts (DATE_RE, INTERVAL_CHECKS) that are in the temporal dead zone
// earlier in this file. The recovery key is read on every boot so a preserved
// original stays exportable. An unreadable primary is only ever overwritten once
// a byte-verified recovery copy exists; otherwise persistence is blocked while
// the session continues in memory and remains exportable.
try{
 let rec=null,recoveryReadFailed=false;try{rec=localStorage.getItem('fretboard-lab-v2-recovery')}catch(e){recoveryReadFailed=true}
 if(rec!==null){recoveryRaw=rec;recoveryDurable=true}
 const raw=localStorage.getItem('fretboard-lab-v2');
 if(raw!==null){let stored=null,ok=false;try{stored=JSON.parse(raw);ok=!!(stored&&stored.version===1&&validBackup(stored))}catch(e){}
  if(ok)P=stored;
  else{loadFailed=true;
   if(!recoveryDurable&&!recoveryReadFailed){recoveryRaw=raw;try{localStorage.setItem('fretboard-lab-v2-recovery',raw);recoveryDurable=localStorage.getItem('fretboard-lab-v2-recovery')===raw}catch(e){recoveryDurable=false}}
   // An older, different recovery copy cannot protect this unreadable primary.
   persistBlocked=!recoveryDurable||recoveryRaw!==raw;
   if(persistBlocked)unpreservedRaw=raw;
  }
 }
}catch(e){loadFailed=true;persistBlocked=true}
syncStorageStatus();
if(!loadFailed&&!P.profile?.onboarded&&!P.attempts&&!P.placement&&!Object.keys(P.lessonAnswers||{}).length&&!Object.keys(P.lessonPositions||{}).length){onboardingDraft=profile();page='onboarding'}
render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
