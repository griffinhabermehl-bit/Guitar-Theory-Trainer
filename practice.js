// Lesson-specific question generation, adaptive selection and spaced review.
const REVIEW_DAYS=[0,1,3,7,14,30];
const TRAIN_MODES=[['mixed','Mixed practice'],['same','Same-string intervals'],['cross','Across strings'],['note','Name the note'],['find','Find the fret']];
const trainer={mode:'mixed',focus:'core'};
function skillKeys(){return UNITS.flatMap(u=>range(4).map(i=>u.id+':'+i))}
function skillTitle(key){const [id,i]=key.split(':');return id==='intervals'?INTERVAL_LESSONS[Number(i)]:LESSONS[id]?.[Number(i)]?.title||id}
function skillUnit(key){return key.split(':')[0]}
function skillRecord(key){return P.skillStats?.[key]||{n:0,c:0,recent:[],stage:0,due:null,lastAdvance:null}}
function plusDays(day,days){const [y,m,d]=day.split('-').map(Number),date=new Date(y,m-1,d+days,12);return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-')}
function updateSkill(key,ok,day=today()){
 if(!skillKeys().includes(key))return;
 P.skillStats ||= {};
 const old=skillRecord(key),r={...old,n:old.n+1,c:old.c+Number(ok),recent:[...old.recent,ok].slice(-10)};
 if(!ok){r.stage=0;r.due=day;r.lastAdvance=null}
 else if(!r.stage||!r.due){r.stage=1;r.due=plusDays(day,1);r.lastAdvance=day}
 else if(r.due<=day&&r.lastAdvance!==day){r.stage=Math.min(REVIEW_DAYS.length-1,r.stage+1);r.due=plusDays(day,REVIEW_DAYS[r.stage]);r.lastAdvance=day}
 P.skillStats[key]=r;
}
function updateInterval(delta,ok){if(!Number.isInteger(delta)||delta<1||delta>11)return;P.intervalStats ||= {};const old=P.intervalStats[delta]||{n:0,c:0,recent:[]};P.intervalStats[delta]={n:old.n+1,c:old.c+Number(ok),recent:[...old.recent,ok].slice(-10)}}
function dueSkills(day=today()){return skillKeys().filter(k=>{let r=skillRecord(k);return r.n>0&&r.due&&r.due<=day}).sort((a,b)=>skillRecord(a).due.localeCompare(skillRecord(b).due)||weakness(b)-weakness(a))}
function weakness(k){const r=skillRecord(k);if(!r.n)return P.placement?.answers[k]===false?3.6:P.placement?.answers[k]===true?1.1:1.8;const recent=r.recent,miss=recent.filter(x=>!x).length;return 1+4*(miss/recent.length)+(recent.at(-1)===false?1.7:0)}
function weakestSkills(){return skillKeys().filter(k=>{let r=skillRecord(k);return r.n>0&&r.recent.some(x=>!x)}).sort((a,b)=>weakness(b)-weakness(a))}
function weightedPick(items,weight){let w=items.map(weight),total=w.reduce((a,b)=>a+b,0),p=Math.random()*total;for(let i=0;i<items.length;i++){p-=w[i];if(p<=0)return items[i]}return items.at(-1)}
function chooseSkill(keys,counts={}){return weightedPick(keys,k=>weakness(k)*preferenceBoost(k)/(1+(counts[k]||0)*1.7))}
function practicePlan(kind,id){
 const all=skillKeys(),due=dueSkills(),counts={};
 if(kind==='spaced')return due.slice(0,10);
 if(kind==='lesson')return Array(10).fill(id);
 const keys=kind==='unit'?all.filter(k=>skillUnit(k)===id):all;
 let plan=kind==='daily'?due.slice(0,5):[];
 for(const k of plan)counts[k]=(counts[k]||0)+1;
 const weak=weakestSkills().filter(k=>keys.includes(k)).slice(0,8);
 const weakQuota=kind==='adaptive'?7:kind==='daily'?Math.min(3,10-plan.length):kind==='unit'?4:0;
 if(weak.length)for(let i=0;i<weakQuota&&plan.length<10;i++){let k=chooseSkill(weak,counts);plan.push(k);counts[k]=(counts[k]||0)+1}
 if(kind==='daily'&&plan.length<8){const focus=recommendedSkill().key;if(!plan.includes(focus)){plan.push(focus);counts[focus]=(counts[focus]||0)+1}}
 const protectedCount=plan.length;
 while(plan.length<10){let k=chooseSkill(keys,counts);plan.push(k);counts[k]=(counts[k]||0)+1}
 plan.protected=protectedCount;
 return plan;
}
function attachSkill(q,key){return {...q,skill:key,id:q.id+'|'+key}}
function mc(key,prompt,answer,options,explain,extra={}){
 const a=String(answer),choices=makeChoices(a,options.map(String),Math.min(4,new Set([a,...options.map(String)]).size));
 return attachSkill(qBase(skillUnit(key),prompt,a,choices,explain,extra),key)
}
function fretOptions(f,min=0,max=12){return range(max-min+1).map(i=>i+min).sort((a,b)=>Math.abs(a-f)-Math.abs(b-f)).slice(0,6).map(String)}
function fretQuestion(key,s,f){const n=noteAt(s,f);return mc(key,'What note is on the '+stringTitle(s)+' string at fret '+f+'?',N[n],N,'The open '+S[s]+' string rises '+f+' semitones to '+N[n]+'.',{board:{mark:[s,f]},sub:'Name the highlighted note.'})}
function formulaQuestion(key,type){return mc(key,'What is the formula for a '+type.toLowerCase()+' chord?',form(CHORDS[type]),Object.values(CHORDS).map(form),type+' = '+form(CHORDS[type])+'.')}
function chordToneQuestion(key,type,r){let a=CHORDS[type],d=rand(a),name=spellChordTone(r,type,d);return noteMc(key,'Which note is the '+(d===14?'9':DEG[mod(d)])+' of '+N[r]+' '+type.toLowerCase()+'?',name,mod(r+d),N[r]+' '+type.toLowerCase()+' contains '+a.map(x=>spellChordTone(r,type,x)).join(' · ')+'. The '+(d===14?'ninth':DEG[mod(d)])+' is '+name+'.')}
function chordShapeTone(key,shape,r,minor=false){let d=shapeAt(shape,r);if(minor)d.frets[shape==='E'?3:4]--;let s=rand(range(6).filter(i=>d.frets[i]>=0)),degree=mod(noteAt(s,d.frets[s])-r);return mc(key,'Identify the highlighted chord tone.',DEG[degree],['1','3','♭3','5'],N[noteAt(s,d.frets[s])]+' is '+DEG[degree]+' relative to '+N[r]+'.',{shape:d,highlight:s,sub:N[r]+(minor?' minor':' major')+' · '+shape+' shape'})}
function triadExample(key,r,minor,set,ask){let fs=makeTriad(r,minor,set);if(!fs)return chordToneQuestion(key,minor?'Minor':'Major',r);const frets=range(6).map(i=>i>=set&&i<set+3?fs[i-set]:-1),shape={root:r,frets},bass=mod(noteAt(set,fs[0])-r);if(ask==='inversion'){const a=bass===0?'Root position':bass===7?'Second inversion':'First inversion';return mc(key,'Which inversion is this?',a,['Root position','First inversion','Second inversion'],'The bass note is '+N[noteAt(set,fs[0])]+' ('+DEG[bass]+').',{shape,sub:N[r]+(minor?' minor':' major')})}let s=rand([set,set+1,set+2]),d=mod(noteAt(s,frets[s])-r);return mc(key,'What is the highlighted triad tone?',DEG[d],['1','3','♭3','5'],'The highlighted note is '+N[noteAt(s,frets[s])]+' ('+DEG[d]+').',{shape,highlight:s,sub:N[r]+(minor?' minor':' major')})}
const ROMANS=['I','ii','iii','IV','V','vi','vii°'],QUALITIES=['major','minor','minor','major','major','minor','diminished'];
function keyChord(key,r,idx){const a=spellScaleTone(r,'Major',SCALES.Major[idx])+' '+QUALITIES[idx];return mc(key,'What is the '+ROMANS[idx]+' chord in '+N[r]+' major?',a,SCALES.Major.map((d,i)=>spellScaleTone(r,'Major',d)+' '+QUALITIES[i]),'The '+ROMANS[idx]+' is based on scale degree '+(idx+1)+' and is '+a+'.')}
function lessonQuestion(key){
 if(VARIETY_KEYS.includes(key)&&Math.random()<.20){let q=varietyQuestion(key);if(q)return q}
 if(PLACEMENT_KEYS.includes(key)&&Math.random()<.18)return applicationQuestion(key);
 const [unit,ix]=key.split(':');if(Math.random()<.08){let c=unit==='intervals'?INTERVAL_CHECKS[Number(ix)]:LESSONS[unit][Number(ix)].check;return mc(key,c.q,c.a,c.opts,c.why)}

 const [id,step]=key.split(':'),i=Number(step),r=rand(range(12)),f=rand(range(13)),s=rand(range(6)),v=Math.random();
 if(id==='notes'){
  if(i===0){let str=rand(range(6)),fr=rand([0,12]);return v<.5?fretQuestion(key,str,fr):mc(key,'Which note is open string '+(6-str)+' (counting from the thinnest)?',N[T[str]],N,'Standard tuning from low to high is E A D G B E. String '+(6-str)+' is '+S[str]+'.')}
  if(i===1){return fretQuestion(key,s,f)}
  if(i===2){let str=rand([0,1]),fr=rand([0,3,5,7,9,12]);if(v<.55)return fretQuestion(key,str,fr);let target=rand(range(12)),correct=mod(target-T[str]);return mc(key,'Where is '+N[target]+' on the '+stringTitle(str)+' string within frets 0–11?',correct,fretOptions(correct,0,11),'Count upward from '+S[str]+' to '+N[target]+': fret '+correct+'.')}
  let str=rand(range(4)),jump=str>=2?3:2,base=rand(range(13-jump)),target=base+jump;
  return mc(key,'The '+stringTitle(str)+' string fret '+base+' is '+N[noteAt(str,base)]+'. Where is its higher octave on '+stringTitle(str+2)+'?',target,fretOptions(target), 'Two strings across and '+jump+' frets higher gives an octave'+(jump===3?' because the move crosses G–B.':'.'))
 }
 if(id==='intervals'){
  if(i===0){let d=rand(range(7).map(x=>x+1)),base=rand(range(13-d));return mc(key,'How many semitones separate fret '+base+' and fret '+(base+d)+' on the same string?',d,range(8),'Each fret is one semitone: '+(base+d)+' − '+base+' = '+d+'.',{board:{anchor:[s,base],mark:[s,base+d],root:noteAt(s,base),count:true}})}
  if(i===1){return trainerQuestion(rand(['same','note']),rand(CORE_INTERVALS),key)}
  if(i===2){return trainerQuestion('cross',rand(CORE_INTERVALS),key)}
  const variants=[{frets:[-1,-1,0,2,3,2],type:'major'},{frets:[-1,-1,0,2,3,1],type:'minor'},{frets:[-1,-1,0,2,3,0],type:'sus2'},{frets:[-1,-1,0,2,3,3],type:'sus4'}],z=rand(variants),shift=rand(range(6)),root=mod(2+shift),frets=z.frets.map(f=>f<0?-1:f+shift),j=rand([2,3,4,5]),d=mod(noteAt(j,frets[j])-root);
  return mc(key,'Identify the highlighted interval in this chord.',DEG[d],['1','2','♭3','3','4','5'],N[noteAt(j,frets[j])]+' is '+DEG[d]+' of '+N[root]+'.',{shape:{root,frets},highlight:j,sub:N[root]+' '+z.type+' · D shape',intervalDelta:d})
 }
 if(id==='chords'){
  if(i===0)return v<.12?formulaQuestion(key,'Major'):chordToneQuestion(key,'Major',r);
  if(i===1)return v<.5?chordToneQuestion(key,'Minor',r):chordShapeTone(key,rand(['E','A']),r,true);
  if(i===2){let type=rand(['Sus2','Sus4']);return v<.2?formulaQuestion(key,type):chordToneQuestion(key,type,r);}
  return chordToneQuestion(key,rand(['Add9','Dominant 7','Major 7','Diminished','Augmented']),r);
 }
 if(id==='barre'){
  if(i<2){let str=i,fr=1+rand(range(12)),root=noteAt(str,fr);return v<.5?mc(key,'Which major chord does a '+['E','A'][i]+'-shape barre at fret '+fr+' make?',N[root]+' major',N.map(n=>n+' major'), 'The '+stringTitle(str)+' string at fret '+fr+' is '+N[root]+'.'):mc(key,'At which fret do you barre '+N[root]+' major using the '+['E','A'][i]+' shape?',fr,fretOptions(fr,1,12),'The root is on the '+stringTitle(str)+' string at fret '+fr+'.')}
  if(i===2)return chordShapeTone(key,rand(['E','A']),r,rand([true,false]));
  let target=r,ef=mod(target-T[0]),af=mod(target-T[1]);ef=ef||12;af=af||12;let current=rand(range(13)),a=Math.abs(ef-current)===Math.abs(af-current)?'Both are equally close':Math.abs(ef-current)<Math.abs(af-current)?'E shape, fret '+ef:'A shape, fret '+af;
  return mc(key,'You are near fret '+current+'. Which barre shape for '+N[target]+' major is closest?',a,['E shape, fret '+ef,'A shape, fret '+af,'Both are equally close'],'Compare the distance from fret '+current+' to frets '+ef+' and '+af+'.')
 }
 if(id==='caged'){
  let name=rand(Object.keys(SHAPES)),d=shapeAt(name,r);
  if(i===0){let shift=rand(range(12));return mc(key,'Move the open '+name+' shape up '+shift+' fret'+(shift===1?'':'s')+'. What major chord results?',N[mod(SHAPES[name].r+shift)]+' major',N.map(n=>n+' major'),'The shape’s original root '+N[SHAPES[name].r]+' moves '+shift+' semitones.')}
  if(i===1){let str=d.frets.findIndex((fr,j)=>fr>=0&&noteAt(j,fr)===r);return mc(key,'Where is the lowest root in this '+name+' shape?',stringTitle(str)+' string, fret '+d.frets[str],range(6).filter(j=>d.frets[j]>=0).map(j=>stringTitle(j)+' string, fret '+d.frets[j]),'The lowest root is '+N[r]+' on the '+stringTitle(str)+' string.',{shape:d,sub:N[r]+' major · '+name+' shape'})}
  if(i===2)return mc(key,'Which CAGED shape is this '+N[r]+' major voicing?',name,Object.keys(SHAPES),'This is the '+name+' shape shifted '+d.shift+' frets.',{shape:d,sub:N[r]+' major'});
  return chordShapeTone(key,rand(['E','A']),r,rand([true,false]));
 }
 if(id==='triads'){
  if(i===0)return chordToneQuestion(key,rand(['Major','Minor']),r);
  if(i===1)return triadExample(key,r,rand([true,false]),3,'inversion');
  if(i===2)return triadExample(key,r,rand([true,false]),rand(range(4)),rand(['inversion','tone']));
  let offset=rand([5,7]),a=[0,4,7].map(x=>mod(r+x)),b=[0,4,7].map(x=>mod(r+offset+x)),common=a.find(x=>b.includes(x));
  return mc(key,'Which note is shared by '+N[r]+' major and '+N[mod(r+offset)]+' major?',N[common],N,'The chords are '+a.map(x=>N[x]).join(' · ')+' and '+b.map(x=>N[x]).join(' · ')+'. The common note is '+N[common]+'.')
 }
 if(id==='scales'){
  if(i===2&&v<.65)return pentatonicQuestion(key);
  const name=rand([['Major'],['Major','Natural minor'],['Major pentatonic','Minor pentatonic','Blues'],['Dorian','Mixolydian']][i]),sc=SCALES[name],d=rand(sc);
  if(v<.25)return mc(key,'What is the formula for '+name.toLowerCase()+'?',form(sc),Object.values(SCALES).map(form),name+' = '+form(sc)+'.');
  if(v<.6)return noteMc(key,'Which note is the '+DEG[d]+' of '+N[r]+' '+name.toLowerCase()+'?',spellScaleTone(r,name,d),mod(r+d),'The formula is '+form(sc)+'. Move '+d+' semitones from '+N[r]+', spelled '+spellScaleTone(r,name,d)+'.');
  const missing=rand(range(12).filter(x=>!sc.includes(x)));return mc(key,'Which note is NOT in '+N[r]+' '+name.toLowerCase()+'?',N[mod(r+missing)],sc.map(x=>spellScaleTone(r,name,x)),'The scale contains '+sc.map(x=>spellScaleTone(r,name,x)).join(' · ')+'. The missing note is '+N[mod(r+missing)]+'.')
 }
 if(id==='harmony'){
  if(i===0)return keyChord(key,r,rand(range(7)));
  if(i===1)return keyChord(key,r,rand([0,3,4,5]));
  if(i===2)return chordToneQuestion(key,'Major',r);
  let idx=rand([0,3,4]),root=spellScaleTone(r,'Major',SCALES.Major[idx]),pc=mod(r+SCALES.Major[idx]);return mc(key,'What is the '+ROMANS[idx]+'7 chord in '+N[r]+' blues?',root+'7',N.map((x,j)=>(j===pc?root:x)+'7'),'I, IV and V roots are '+[0,3,4].map(x=>spellScaleTone(r,'Major',SCALES.Major[x])).join(' · ')+'.')
 }
 throw Error('Unknown lesson '+key);
}
function trainerQuestion(mode,delta,key){
 let d=delta,chosen=mode==='mixed'?rand(['same','cross','note','find']):mode;
 key ||= 'intervals:'+(chosen==='cross'?2:1);
 if(chosen==='note'){const root=rand(range(12));return noteMc(key,'What note is the '+INTERVAL_NAMES[d].toLowerCase()+' of '+N[root]+'?',spellInterval(root,d),mod(root+d),INTERVAL_NAMES[d]+' = '+d+' semitones. '+N[root]+' → '+spellInterval(root,d)+'.',{intervalDelta:d,hint:'Find '+N[root]+' and count the interval’s semitone distance.'})}
 const s=chosen==='cross'?rand(range(5)):rand(range(6)),gap=chosen==='cross'?(s===3?4:5):0,t=chosen==='cross'?s+1:s;
 const low=Math.max(0,gap-d),high=Math.min(chosen==='find'?8:12,12+gap-d),base=low+rand(range(high-low+1)),target=base+d-gap,root=noteAt(s,base),note=noteAt(t,target),board={anchor:[s,base],mark:[t,target],root};
 const explanation=(chosen==='cross'?'Adjacent strings differ by '+gap+' semitones. '+gap+' + ('+(target-base)+') = '+d+'. ':'Count '+target+' − '+base+' = '+d+' frets. ')+'A distance of '+d+' semitones is a '+INTERVAL_NAMES[d].toLowerCase()+'.';
 if(chosen==='find')return mc(key,'Find the '+INTERVAL_NAMES[d].toLowerCase()+' above the gold root on the same string.',target,fretOptions(target,0,12),explanation,{board:{...board,locate:true},sub:'Root: '+N[root]+' · '+stringTitle(s)+' string, fret '+base,intervalDelta:d,hint:'Move up by the interval’s semitone distance.'});
 return mc(key,'What interval is the highlighted note from the gold root?',DEG[d],range(11).map(x=>DEG[x+1]),explanation,{board,sub:'Root: '+N[root]+' · '+stringTitle(s)+' string, fret '+base,intervalDelta:d,hint:chosen==='cross'?'Use five semitones between adjacent strings, except G–B which is four; add or subtract the fret difference.':'Count fret spaces, then use the interval reference.'})
}
function trainerDelta(focus){if(/^\d+$/.test(focus))return Number(focus);const ds=focus==='all'?range(11).map(i=>i+1):CORE_INTERVALS;return weightedPick(ds,d=>{let r=P.intervalStats?.[d];return !r?2:1+5*r.recent.filter(x=>!x).length/r.recent.length})}
function spacedPanel(){const due=dueSkills(),studied=skillKeys().filter(k=>skillRecord(k).n),future=studied.filter(k=>skillRecord(k).due>today()).sort((a,b)=>skillRecord(a).due.localeCompare(skillRecord(b).due));return '<div class="card practice-feature spaced-card"><div class="feature-heading"><h2>Spaced review</h2><span class="badge">'+due.length+' due</span></div><p>'+ (due.length?'Revisit '+due.length+' lesson concept'+(due.length===1?'':'s')+' due today.':future.length?'You’re caught up. Next review: '+safe(skillRecord(future[0]).due)+'.':'Answer scored practice questions to start your review schedule.')+'</p><p class="board-caption">Correct answers are reviewed after 1, 3, 7, 14 and 30 days. Misses return today.</p><button class="primary" data-start="spaced" '+(due.length?'':'disabled')+'>Review due concepts</button></div>'}
function adaptivePanel(){let weak=weakestSkills().slice(0,3);return '<div class="card practice-feature"><h2>Weak spots</h2><p>10 questions focused on the concepts you need most.</p>'+(weak.length?'<div class="weak-list">'+weak.map(k=>'<div><span>'+safe(skillTitle(k))+'</span><b>'+Math.round(skillRecord(k).recent.filter(Boolean).length/skillRecord(k).recent.length*100)+'%</b></div>').join('')+'</div>':'<p class="board-caption">Your weak topics will appear here after scored practice.</p>')+'<button class="primary" data-start="adaptive">Practice weak spots</button></div>'}
function trainerPanel(){return '<div class="card practice-feature"><h2>Interval trainer</h2><p>Choose an interval and learn to recognize it on the neck, across strings, or by note name.</p><button class="primary" data-page="trainer">Open interval trainer</button></div>'}
function intervalStatsMarkup(){return '<div class="interval-stats">'+range(11).map(i=>{const d=i+1,r=P.intervalStats?.[d],pct=r?.n&&r.recent.length?Math.round(r.recent.filter(Boolean).length/r.recent.length*100):null;return '<div><b>'+DEG[d]+'</b><span>'+INTERVAL_NAMES[d]+'</span><div class="meter"><i style="width:'+(pct??0)+'%"></i></div><span>'+ (pct===null?'New':pct+'%')+'</span></div>'}).join('')+'</div>'}
function renderTrainer(){app.innerHTML='<button class="back" data-page="practice">‹ Practice</button>'+header('Interval trainer','Practice the relationships between the root, the third and every other interval.','Targeted practice')+'<div class="card"><h2>Choose your drill</h2><div class="trainer-modes">'+TRAIN_MODES.map(([mode,label])=>'<button class="choice '+(trainer.mode===mode?'trainer-selected':'')+'" data-trainer-mode="'+mode+'" aria-pressed="'+(trainer.mode===mode)+'">'+label+'</button>').join('')+'</div><div class="controls"><label>Intervals<select data-trainer-focus>'+opts([{value:'core',label:'Core intervals (2, ♭3, 3, 4, 5)'},{value:'all',label:'All intervals (1–11 semitones)'},...range(11).map(i=>({value:String(i+1),label:DEG[i+1]+' · '+INTERVAL_NAMES[i+1]}))],trainer.focus)+'</select></label></div><button class="primary" data-start="trainer">Start 10-question drill</button></div><div class="card"><h2>Your interval accuracy</h2><p class="board-caption">Recent accuracy by interval, based on scored questions.</p>'+intervalStatsMarkup()+'</div>'}
function lessonQuizButton(key){let r=skillRecord(key);return '<div class="card lesson-quiz-card"><div><h2>Practice this lesson</h2><p>10 multiple-choice questions on this specific concept.'+(r.n?' · Recent accuracy '+Math.round(r.recent.filter(Boolean).length/r.recent.length*100)+'%.':'')+'</p></div><button class="primary" data-start="lesson" data-id="'+key+'">Start lesson quiz</button></div>'}

function findIntervalDiagram(board,answered,choices,selected=null){
 const [s,base]=board.anchor,[,target]=board.mark;
 const frets=range(13),html=(lo,hi)=>{
 let h='<div class="pair-neck locate-neck" style="--pair-cols:'+(hi-lo+1)+'"><span></span>'+frets.slice(lo,hi+1).map(f=>'<span class="pair-fret-num">'+f+'</span>').join('')+'<span class="pair-label">'+S[s]+'</span>';
 for(let f=lo;f<=hi;f++){let root=f===base,correct=answered&&f===target,wrong=answered&&selected!==null&&String(f)===String(selected)&&f!==target,canChoose=!answered&&choices.includes(String(f));h+='<button class="pair-cell '+(canChoose?'locate-choice':'')+(wrong?' locate-wrong':'')+'" '+(canChoose?'data-answer="'+f+'"':'disabled')+' aria-label="'+stringTitle(s)+' string fret '+f+(root?', root':'')+'">'+(correct?'<span class="neck-dot '+dotStyle(mod(noteAt(s,f)-board.root))+'">'+DEG[mod(noteAt(s,f)-board.root)]+'</span>':root?'<span class="neck-dot root">1</span>':wrong?'<span class="locate-wrong-mark">✕</span>':canChoose?'<span class="locate-candidate">?</span>':'')+'</button>'}
 return h+'</div>';
 };
 return '<div class="locate-wide">'+html(0,12)+'</div><div class="locate-mobile">'+html(0,6)+html(7,12)+'</div>';
}
function fullIntervalFacts(){return '<div class="interval-reference">'+range(12).map(d=>'<div><strong>'+DEG[d]+'</strong><span>'+INTERVAL_NAMES[d]+'</span><b>'+d+' frets</b></div>').join('')+'</div>'}
function sessionTitle(){if(session.kind==='formula')return 'Chord workshop';if(session.kind==='improv')return 'Improvisation · '+IMPROV_MODES[session.id||improv.mode];if(session.kind==='daily-five')return 'Daily 5';if(session.kind==='saved')return 'Saved questions';let study=studySessionTitle();if(study)return study;if(session.kind==='speed')return 'Speed challenge · '+session.speedTopic;if(session.kind==='retry')return 'Retry missed questions';if(session.kind==='custom')return 'Custom quiz · '+skillTitle(session.q.skill);if(session.kind==='lesson')return skillTitle(session.id)+' · Lesson quiz';if(session.kind==='trainer')return 'Interval trainer';if(session.kind==='spaced')return 'Spaced review';if(session.kind==='adaptive')return 'Weak spots';return UNITS.find(u=>u.id===session.q.unit).title}
function resultActions(){if(session.kind==='saved')return '<button class="primary" data-page="saved">Back to saved questions</button><button class="secondary" data-page="practice">Practice menu</button>';let study=studyActions();if(study)return study;if(session.kind==='speed')return '<button class="primary" data-page="speed">New challenge</button><button class="secondary" data-page="practice">Practice menu</button>';let missed=(session.log||[]).filter(e=>!e.ok).length,primary=session.kind==='retry'||session.kind==='spaced'?'<button class="primary" data-page="practice">Back to practice</button>':'<button class="primary" data-start="'+session.kind+'" '+(session.id?'data-id="'+safe(session.id)+'"':'')+'>Practice again</button>';return (missed?'<button class="secondary" data-retry>Retry '+missed+' missed question'+(missed===1?'':'s')+'</button>':'')+primary+(session.kind==='retry'?'<button class="secondary" data-result-back>Back to results</button>':session.kind==='lesson'?'<button class="secondary" data-resume-lesson="'+safe(session.id)+'">Return to lesson</button>':session.kind==='custom'?'<button class="secondary" data-page="custom">Edit quiz settings</button>':session.kind==='trainer'?'<button class="secondary" data-page="trainer">Change interval drill</button>':session.kind==='improv'?'<button class="secondary" data-page="improv">Return to improvisation</button>':session.kind==='formula'?'<button class="secondary" data-page="formula">Return to chord workshop</button>':'<button class="secondary" data-page="practice">Practice menu</button>')+'<button class="secondary" data-page="learn">Learning path</button>'}
function resumeLesson(key){let [id,i]=key.split(':');startGuided(id);if(id==='intervals')changeIntervalStep(Number(i));else changeGuidedStep(Number(i))}
function validPracticeData(d){
 for(const [k,r] of Object.entries(d.skillStats||{})){
  if(!skillKeys().includes(k)||!r||!Number.isSafeInteger(r.n)||r.n<1||!Number.isSafeInteger(r.c)||r.c<0||r.c>r.n||!Array.isArray(r.recent)||!r.recent.length||r.recent.length>20||r.recent.some(x=>typeof x!=='boolean')||!Number.isInteger(r.stage)||r.stage<0||r.stage>=REVIEW_DAYS.length||typeof r.due!=='string'||!validDate(r.due)||!(r.lastAdvance==null||validDate(r.lastAdvance)))return false;
 }
 for(const [k,r] of Object.entries(d.intervalStats||{}))if(!/^([1-9]|10|11)$/.test(k)||!r||!Number.isSafeInteger(r.n)||r.n<1||!Number.isSafeInteger(r.c)||r.c<0||r.c>r.n||!Array.isArray(r.recent)||!r.recent.length||r.recent.length>20||r.recent.some(x=>typeof x!=='boolean'))return false;
 return true
}

// Custom quizzes use the same scored lesson question bank, with balanced topic coverage.
const customQuiz={skills:new Set(),count:10,expanded:new Set(),format:'mc',difficulty:'standard'};
function customKeys(){return skillKeys().filter(k=>customQuiz.skills.has(k))}
function customPlan(){
 const keys=customKeys(),count=customQuiz.count,plan=[];
 if(!keys.length)return plan;
 while(plan.length<count)plan.push(...shuffle(keys).slice(0,count-plan.length));
 return plan;
}
function customPanel(){return '<div class="card practice-feature"><h2>Custom quiz</h2><p>Choose any combination of units or individual lessons and set the quiz length.</p><button class="primary" data-page="custom">Build a quiz</button></div>'}
function customSelect(mode){customQuiz.skills=new Set(mode==='all'?skillKeys():[]);renderCustomQuiz();app.querySelector('[data-custom-select="'+mode+'"]')?.focus()}
function customExpand(id){if(customQuiz.expanded.has(id))customQuiz.expanded.delete(id);else customQuiz.expanded.add(id);renderCustomQuiz();app.querySelector('[data-custom-expand="'+id+'"]')?.focus()}
function customChange(el){
 let attr=el.hasAttribute('data-custom-count')?'data-custom-count':el.hasAttribute('data-custom-unit')?'data-custom-unit':'data-custom-skill';
 let key=el.getAttribute(attr);
 if(attr==='data-custom-count'){if([5,10,20,30].includes(Number(el.value)))customQuiz.count=Number(el.value)}
 else{
 const keys=attr==='data-custom-unit'?skillKeys().filter(k=>skillUnit(k)===key):[key];
 for(const k of keys){if(el.checked)customQuiz.skills.add(k);else customQuiz.skills.delete(k)}
 }
 renderCustomQuiz();
 app.querySelector('['+attr+'="'+key+'"]')?.focus();
}
function renderCustomQuiz(){
 const keys=customKeys();
 app.innerHTML='<button class="back" data-page="practice">‹ Practice</button>'+header('Build a custom quiz','Pick the topics you want to practice. Choose multiple choice or a mix with fret taps where available. All scored answers count toward your progress.','Build your quiz')+'<div class="card custom-settings"><div class="feature-heading"><h2>Quiz length</h2><label class="custom-count"><span class="sr-only">Number of questions</span><select data-custom-count="">'+opts([5,10,20,30].map(n=>({value:n,label:n+' questions'})),customQuiz.count)+'</select></label></div><div class="controls"><label>Answer format<select data-custom-format>'+opts([{value:'mc',label:'Multiple choice'},{value:'mixed',label:'Mixed with fret taps'}],customQuiz.format)+'</select></label><label>Difficulty<select data-custom-difficulty>'+opts([{value:'standard',label:'Standard mix'},{value:'applied',label:'Applied · more diagrams'}],customQuiz.difficulty)+'</select></label></div></div><div class="custom-heading"><div><h2>Choose topics</h2><p class="board-caption" role="status">'+keys.length+' of 32 concepts selected</p></div><div class="custom-tools"><button class="secondary" data-custom-select="all">Select all</button><button class="secondary" data-custom-select="none">Clear</button></div></div><div class="custom-units">'+UNITS.map(u=>{
 const group=skillKeys().filter(k=>skillUnit(k)===u.id),n=group.filter(k=>customQuiz.skills.has(k)).length,open=customQuiz.expanded.has(u.id);
 return '<div class="card custom-unit'+(n?' is-selected':'')+'"><div class="custom-unit-top"><label class="custom-unit-check"><input type="checkbox" data-custom-unit="'+u.id+'" '+(n===4?'checked':'')+'><span class="unit-icon">'+uiIcon(u.id)+'</span><span><strong>'+safe(u.title)+'</strong><small>'+n+' / 4 concepts selected</small></span></label><button class="custom-expand" data-custom-expand="'+u.id+'" aria-expanded="'+open+'" aria-label="'+(open?'Hide':'Choose')+' lessons in '+safe(u.title)+'">'+(open?'−':'+')+'</button></div>'+(open?'<div class="custom-lessons">'+group.map(k=>'<label><input type="checkbox" data-custom-skill="'+k+'" '+(customQuiz.skills.has(k)?'checked':'')+'><span>'+safe(skillTitle(k))+'</span></label>').join('')+'</div>':'')+'</div>'
 }).join('')+'</div><div class="card custom-footer"><div><strong>'+customQuiz.count+' questions · '+keys.length+' concepts</strong><p class="board-caption">'+(keys.length>customQuiz.count?'Each quiz samples a different mix; choose more questions to cover every selected concept.':keys.length?'Questions will be spread across your selected topics.':'Select at least one topic or lesson to begin.')+'</p></div><button class="primary" data-start="custom" '+(keys.length?'':'disabled')+'>Start custom quiz</button></div>';
 for(const u of UNITS){const n=keys.filter(k=>skillUnit(k)===u.id).length;const input=app.querySelector?.('[data-custom-unit="'+u.id+'"]');if(input)input.indeterminate=n>0&&n<4}
}
function customResults(){
 const stats={};
 session.plan.forEach((k,i)=>{const u=skillUnit(k),s=stats[u]||{n:0,c:0};s.n++;s.c+=Number(session.answers[i]);stats[u]=s});
 return '<div class="card custom-results"><h2>Results by topic</h2>'+UNITS.filter(u=>stats[u.id]).map(u=>{let s=stats[u.id];return '<div class="table-row"><strong>'+safe(u.title)+'</strong><span>'+s.c+' / '+s.n+' correct</span></div>'}).join('')+'</div>';
}

// Mix interval formulas, sequence direction, fret locations and chord-tone questions.
function pentatonicQuestion(key){
 const name=rand(['Minor pentatonic','Major pentatonic']),formula=SCALES[name],root=rand(range(12)),mode=rand(['next','previous','distance','step','fret','chord','connect']);
 const d=rand(formula),i=formula.indexOf(d),scaleName=N[root]+' '+name.toLowerCase(),degrees=formula.map(x=>DEG[x]);
 if(mode==='next'||mode==='previous'){
  const up=mode==='next',other=formula[(i+(up?1:4))%5],word=up?'ascending':'descending';
  return mc(key,'When '+word+' '+name.toLowerCase()+', which interval do you play next after '+DEG[d]+'?',DEG[other],degrees,'The interval sequence is '+form(formula)+'. '+(up?'Ascending':'Descending')+' from '+DEG[d]+' gives '+DEG[other]+'.');
 }
 if(mode==='distance')return mc(key,'How many semitones from the root is '+DEG[d]+' in '+scaleName+'?',d,range(12),DEG[d]+' = '+d+' semitones from the root.');
 if(mode==='step'){
  const next=formula[(i+1)%5],gap=mod(next-d);
  return mc(key,'How many frets higher on one string is the next note after '+DEG[d]+' in '+name.toLowerCase()+'?',gap,[1,2,3,4],DEG[d]+' to '+DEG[next]+' is '+gap+' semitones (frets).');
 }
 if(mode==='fret'){
  const pos=rand(range(5)),p=rand(scalePositionBox(root,name,pos));
  return mc(key,'In position '+(pos+1)+' of '+scaleName+', what interval is on the '+stringTitle(p.s)+' string at fret '+p.f+'?',DEG[p.d],degrees,N[noteAt(p.s,p.f)]+' is '+DEG[p.d]+' of '+N[root]+', '+p.d+' semitones from the root.',p.f<=12?{board:{mark:[p.s,p.f],root}}:{});
 }
 if(mode==='connect'){
  const pos=rand(range(4)),s=rand(range(6)),shared=scaleStage(root,name,[pos,pos+1]).filter(p=>p.s===s&&p.positions.length>1);
  const p=shared[0];if(p){
   const choices=range(4).map(x=>p.f+x-1).filter(f=>f>=0);
   return mc(key,'Which fret on the '+stringTitle(s)+' string is shared by positions '+(pos+1)+' and '+(pos+2)+' of '+scaleName+'?',p.f,choices,N[noteAt(s,p.f)]+' ('+DEG[p.d]+') at fret '+p.f+' belongs to both shapes, so it is a useful connection point.');
  }
 }
 const chord=[0,name==='Minor pentatonic'?3:4,7],extra=rand(formula.filter(x=>!chord.includes(x)));
 return mc(key,'Which interval of '+scaleName+' is not part of its tonic triad?',DEG[extra],[...chord,extra].map(x=>DEG[x]),'The tonic chord is '+form(chord)+'. '+DEG[extra]+' is an added scale tone.');
}

function dailyFiveQueue(){
 const keys=practicePlan('daily').slice(0,5),queue=makeQueue(keys);
 // Make review actionable: bring back an exact missed MCQ, not only a related concept.
 const missed=Object.values(P.review).slice().reverse().find(x=>x.q?.options?.length>=2&&validQuestion(x.q)&&!queue.some(q=>q.id===x.q.id));
 if(missed)queue[4]=missed.q;
 return queue;
}
