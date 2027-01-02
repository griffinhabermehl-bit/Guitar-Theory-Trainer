// Optional diagnostic and next-lesson recommendations. No audio, account, or network.
const PLACEMENT_KEYS=['notes:2','notes:3','intervals:1','intervals:2','chords:2','chords:3','barre:0','barre:1','caged:0','caged:3','triads:1','triads:3','scales:2','scales:3','harmony:1','harmony:2'];
const PLACEMENT_UNKNOWN='Not sure yet';
let placementSession=null;
function applicationQuestion(key){
 const r=rand(range(12)),root=N[r],s=rand([0,1]),f=rand([3,5,7,9]),note=N[noteAt(s,f)];
 switch(key){
 case 'notes:2':{
  const other=1-s,answer=mod(noteAt(s,f)-T[other]);
  return mc(key,'Your chord root is '+note+' on the '+stringTitle(s)+' string at fret '+f+'. Where is the same note name on the '+stringTitle(other)+' string (frets 0–11)?',answer,range(12),'The other string starts at '+S[other]+'. Count to '+note+': fret '+answer+'.');
 }
 case 'notes:3':{
  const str=rand(range(4)),base=rand([3,5,7]),jump=str>=2?3:2,target=base+jump;
  return mc(key,'You want to double the note on '+stringTitle(str)+' fret '+base+' one octave higher. Which fret on '+stringTitle(str+2)+' gives the octave?',target,[base-1,base+1,base+2,base+3,base+4],'Move two strings toward the high e and '+jump+' frets up. The G–B tuning gap changes the offset.');
 }
 case 'intervals:1':{
  const d=rand([3,4,5,7]),name=spellInterval(r,d);
  return noteMc(key,'You know the root is '+root+'. Which note is its '+INTERVAL_NAMES[d].toLowerCase()+'?',name,mod(r+d),root+' → '+name+' is '+d+' semitones ('+DEG[d]+').',{intervalDelta:d});
 }
 case 'intervals:2':{
  const str=rand(range(5)),base=rand([5,7,9]),offset=rand([-2,-1,0,1,2]),gap=str===3?4:5,d=gap+offset;
  return mc(key,'Start on '+stringTitle(str)+' fret '+base+'. Move to '+stringTitle(str+1)+' fret '+(base+offset)+'. Which interval did you play?',DEG[d],['2','♭3','3','4','♯4/♭5','5'],gap+' semitones between these open strings, plus '+offset+' frets = '+d+' semitones, '+INTERVAL_NAMES[d].toLowerCase()+'.',{board:{anchor:[str,base],mark:[str+1,base+offset],root:noteAt(str,base)},intervalDelta:d});
 }
 case 'chords:2':{
  const type=rand(['Sus2','Sus4']),d=type==='Sus2'?2:5,old=spellChordTone(r,'Major',4),target=spellChordTone(r,type,d);
  return mc(key,'While playing '+root+' major, you want '+root+type.toLowerCase()+'. Which note change creates it?',old+' → '+target,[old+' → '+target,spellChordTone(r,'Major',7)+' → '+target,root+' → '+target,old+' → '+spellChordTone(r,'Minor',3)],'Keep the root and fifth. Replace the major third '+old+' with '+target+' ('+DEG[d]+').');
 }
 case 'chords:3':{
  const type=rand(['Add9','Dominant 7','Major 7']),d=CHORDS[type].at(-1),name=spellChordTone(r,type,d);
  return noteMc(key,'You have a '+root+' major triad. Which extra note makes it '+root+' '+type.toLowerCase()+'?',name,mod(r+d),type+' uses '+form(CHORDS[type])+'. Add '+name+' to the three existing chord tones.');
 }
 case 'barre:0':case 'barre:1':{
  const str=key==='barre:0'?0:1,shape=str?'A':'E',target=mod(r-T[str])||12;
  return mc(key,'You want '+root+' major using a movable '+shape+'-shape barre (frets 1–12). Where should the index finger barre?',target,range(12).map(i=>i+1),'The root is on the '+stringTitle(str)+' string, fret '+target+'.');
 }
 case 'caged:0':{
  const shape=rand(['C','A','G','E','D']),shift=rand([2,3,5,7]),result=mod(SHAPES[shape].r+shift);
  return mc(key,'You slide the entire open '+shape+' major shape up '+shift+' frets, including the open strings. Which chord now sounds?',N[result]+' major',N.map(n=>n+' major'),'The original root '+N[SHAPES[shape].r]+' rises '+shift+' semitones to '+N[result]+'. The formula stays 1–3–5.');
 }
 case 'caged:3':{
  const shape=shapeAt('E',r),third=shape.frets[3],target=third+1;
  return mc(key,'You are playing the movable E-shape '+root+' major chord. To create sus4, what should happen to the G-string fret '+third+'?', 'Raise it to fret '+target,['Raise it to fret '+target,'Lower it to fret '+(third-1),'Keep it unchanged','Mute the root'],'The G string holds the major third. Raising it one semitone gives the fourth; other notes in this shape are roots or fifths.');
 }
 case 'triads:1':{
  const minor=rand([true,false]),quality=minor?'Minor':'Major',inv=rand([0,1,2]),names=['Root position','First inversion','Second inversion'],bass=spellChordTone(r,quality,CHORDS[quality][inv]);
  return mc(key,'A '+root+' '+quality.toLowerCase()+' triad has '+bass+' as its lowest sounding note. What inversion is it?',names[inv],names,'The bass is the '+DEG[CHORDS[quality][inv]]+' of the chord. '+names[inv]+' has that degree in the bass.');
 }
 case 'triads:3':{
  const offset=rand([5,7]),next=mod(r+offset),a=[0,4,7].map(x=>mod(r+x)),b=[0,4,7].map(x=>mod(next+x)),common=a.find(x=>b.includes(x));
  return mc(key,'Changing from '+root+' major to '+N[next]+' major, which pitch can stay the same in both triads?',N[common],N,'Compare the pitch classes: '+a.map(x=>N[x]).join(' · ')+' and '+b.map(x=>N[x]).join(' · ')+'. '+N[common]+' is shared.');
 }
 case 'scales:2':{
  const minor=rand([true,false]),quality=minor?'Minor':'Major',name=quality+' pentatonic',d=rand(CHORDS[quality]),answer=spellScaleTone(r,name,d);
  return mc(key,'You are improvising in '+root+' '+name.toLowerCase()+' over a '+root+' '+quality.toLowerCase()+' chord. Which of these notes is a chord tone?',answer,[...SCALES[name].filter(x=>!CHORDS[quality].includes(x)).map(x=>spellScaleTone(r,name,x)),N[mod(r+1)]],'The pentatonic contains '+form(SCALES[name])+'. The underlying chord contains '+form(CHORDS[quality])+'. '+answer+' is one of those chord tones.');
 }
 case 'scales:3':{
  const dorian=rand([true,false]),name=dorian?'Dorian':'Mixolydian';
  return mc(key,'A '+root+' '+(dorian?'minor':'major')+' sound has '+(dorian?'a natural 6 and flat 7':'a flat 7 rather than a major 7')+'. Which mode matches?',name,['Dorian','Mixolydian','Major','Natural minor'],name+' uses '+form(SCALES[name])+'. Compare the third, sixth and seventh.');
 }
 case 'harmony:1':{
  const degree=rand([3,4,5]),quality=QUALITIES[degree],answer=spellScaleTone(r,'Major',SCALES.Major[degree])+' '+quality;
  return mc(key,'A progression is in '+root+' major. To move to the '+ROMANS[degree]+' chord, which chord do you play?',answer,SCALES.Major.map((d,i)=>spellScaleTone(r,'Major',d)+' '+QUALITIES[i]),'The '+ROMANS[degree]+' chord is based on degree '+(degree+1)+' of the major scale, which is '+answer+'.');
 }
 case 'harmony:2':{
  const next=mod(r+5),d=rand([0,4,7]),name=spellChordTone(next,'Major',d);
  return noteMc(key,'You are soloing in '+root+' major. The chord changes to '+N[next]+' major. Which note is the '+INTERVAL_NAMES[d].toLowerCase()+' of the new chord?',name,mod(next+d),'Target the current chord rather than only the key root. '+N[next]+' major is '+CHORDS.Major.map(x=>spellChordTone(next,'Major',x)).join(' · ')+'.');
 }
 default:return null;
 }
}
// An application question must have exactly one correct option.
function applicationPracticeQuestion(key){
 let q=applicationQuestion(key);return q||lessonQuestion(key);
}
function beginPlacement(){
 stopSpeedTimer();
 const questions=PLACEMENT_KEYS.map(key=>applicationPracticeQuestion(key));
 placementSession={questions,index:0,log:[],choice:null,complete:false};
 nav('placement');
}
function placementChoose(value){
 if(page!=='placement'||!placementSession||placementSession.complete)return;
 const p=placementSession,q=p.questions[p.index];
 if(value!==PLACEMENT_UNKNOWN&&!q.options.includes(value))return;
 p.choice=value;render();const chosen=[...app.querySelectorAll?.('[data-placement-choice]')||[]].find(b=>b.dataset.placementChoice===value);chosen?.focus();
}
function placementNext(){
 if(page!=='placement'||!placementSession||placementSession.choice===null||placementSession.complete)return;
 const p=placementSession,q=p.questions[p.index],v=p.choice,ok=v!==PLACEMENT_UNKNOWN&&(q.pitch?pcOfName(v)===q.correctPc:v===q.correct);
 p.log.push({q,selected:v,ok});p.choice=null;p.index++;
 if(p.index===p.questions.length){
  p.complete=true;P.placement={version:1,date:today(),answers:Object.fromEntries(p.log.map(e=>[e.q.skill,e.ok]))};save();nav('placement-results');
 }else{render();scrollTo(0,0)}
}
function validPlacement(p){
 return !!p&&p.version===1&&typeof p.date==='string'&&validDate(p.date)&&p.answers&&typeof p.answers==='object'&&!Array.isArray(p.answers)&&Object.keys(p.answers).length===PLACEMENT_KEYS.length&&PLACEMENT_KEYS.every(k=>Object.prototype.hasOwnProperty.call(p.answers,k)&&typeof p.answers[k]==='boolean');
}
function placementUnit(unit){
 if(!P.placement)return null;const keys=PLACEMENT_KEYS.filter(k=>skillUnit(k)===unit);
 return {num:keys.filter(k=>P.placement.answers[k]).length,total:keys.length};
}
function studiedSkill(k){const r=skillRecord(k);return r.recent.length>=5&&r.recent.filter(Boolean).length/r.recent.length>=.8}
function recommendedSkill(){
 const keys=skillKeys(),weak=keys.filter(k=>!studiedSkill(k)&&skillRecord(k).n>=3&&skillRecord(k).recent.filter(Boolean).length/skillRecord(k).recent.length<.8);
 if(weak.length)return {key:weak[0],why:'Recent practice suggests this concept needs another pass.'};
 const gaps=P.placement?PLACEMENT_KEYS.filter(k=>!P.placement.answers[k]&&!studiedSkill(k)):[];
 if(gaps.length)return {key:gaps[0],why:'Your skill assessment identified this as a useful next concept.'};
 const p=profile(),eligible=keys.filter(k=>!studiedSkill(k)&&!(P.placement?.answers[k]&&skillRecord(k).n===0));
 if(!P.placement&&p.interests.length&&p.experience!=='Just started'){
  const preferred=eligible.find(k=>p.interests.some(i=>INTEREST_UNITS[i].includes(skillUnit(k))));
  if(preferred)return {key:preferred,why:'Based on the topics you want to improve.'};
 }
 const key=eligible[0];
 if(key)return {key,why:'Build breadth with a concept you have not yet practiced consistently.'};
 return {key:keys[0],why:'Your recent recall is strong. Review to keep it fresh.'};
}
function recommendationCard(){
 const r=recommendedSkill(),u=UNITS.find(u=>u.id===skillUnit(r.key)),hasHistory=P.attempts>0||P.placement||Object.keys(P.lessonAnswers||{}).length;
 const label=hasHistory?'Continue learning':'Start learning';
 return '<section class="hero learning-focus"><div class="focus-heading"><div><div class="focus-label">RECOMMENDED LESSON</div><h2>'+safe(skillTitle(r.key))+'</h2><p>'+safe(u.title)+' · about 3–5 minutes</p></div><span class="focus-icon">'+uiIcon(u.id)+'</span></div><div class="focus-progress"><div class="meter"><i style="width:'+readCount(u.id)*25+'%"></i></div><span>'+readCount(u.id)+' / 4 lessons</span></div><p class="board-caption">'+safe(r.why)+'</p><button class="primary" data-resume-lesson="'+safe(r.key)+'">'+label+'</button>'+(hasHistory?'<button class="text-action" data-micro="'+safe(r.key)+'">Try a quick check instead</button>':'<button class="text-action" data-page="placement-intro">Take skill assessment</button>')+'</section>';
}
function placementIntro(){
 app.innerHTML='<button class="back" data-page="learn">‹ Learn</button>'+header('Find your starting point','A quick check for people who already play a little guitar.','Skill assessment')+'<div class="card"><h2>16 multiple-choice questions</h2><p>Two from each theory unit. Choose “Not sure yet” instead of guessing. No time limit or guitar needed.</p><p class="board-caption">This is a starting-point recommendation, not an official skill level. It will not change your practice accuracy, streak, reviews or lesson completion.</p><div class="stack"><button class="primary" data-placement-start>Start skill assessment</button><button class="secondary" data-page="learn">Skip for now</button></div></div>';
}
function renderPlacement(){
 const p=placementSession;if(!p||p.complete){placementIntro();return}const q=p.questions[p.index];
 // Deliberately withhold hints, correctness, formula charts and explanations until results.
 app.innerHTML='<div class="quiz-top"><button class="back" data-page="learn" aria-label="Leave skill assessment">✕</button><div class="meter"><i style="width:'+p.index/p.questions.length*100+'%"></i></div><span class="count">'+(p.index+1)+' / '+p.questions.length+'</span></div><div class="kicker">Skill assessment · '+safe(UNITS.find(u=>u.id===q.unit).title)+'</div><h1 class="question">'+safe(q.prompt)+'</h1><div class="choices '+(q.options.some(v=>v.length>18)?'one':'')+'">'+q.options.map(v=>'<button class="choice '+(p.choice===v?'trainer-selected':'')+'" data-placement-choice="'+safe(v)+'" aria-pressed="'+(p.choice===v)+'">'+safe(v)+'</button>').join('')+'</div><button class="secondary placement-unknown '+(p.choice===PLACEMENT_UNKNOWN?'trainer-selected':'')+'" aria-pressed="'+(p.choice===PLACEMENT_UNKNOWN)+'" data-placement-choice="'+PLACEMENT_UNKNOWN+'">'+PLACEMENT_UNKNOWN+'</button><button class="primary" data-placement-next '+(p.choice===null?'disabled':'')+'>'+(p.index===p.questions.length-1?'See my results':'Next question')+'</button>';
}
function renderPlacementResults(){
 if(!P.placement){placementIntro();return}
 const total=PLACEMENT_KEYS.length,score=Object.values(P.placement.answers).filter(Boolean).length,r=recommendedSkill();
 const review=placementSession?.complete&&placementSession.log.every(e=>P.placement.answers[e.q.skill]===e.ok)?placementSession.log:[];
 app.innerHTML='<button class="back" data-page="learn">‹ Learn</button>'+header('Your starting point','Use this snapshot to choose what to learn next. Two questions per unit are not enough to prove mastery.','Assessment results')+'<div class="hero learning-focus"><h2>'+score+' / '+total+' correct</h2><p>Recommended: '+safe(skillTitle(r.key))+'</p><button class="primary" data-resume-lesson="'+safe(r.key)+'">Start recommended lesson</button></div><div class="card"><h2>By topic</h2>'+UNITS.map(u=>{const st=placementUnit(u.id);return '<div class="placement-topic"><div><h3>'+safe(u.title)+'</h3><span class="board-caption">'+st.num+' / 2 · '+(st.num===2?'Good start':st.num===1?'Worth reviewing':'Start here')+'</span></div><button class="secondary" data-unit="'+u.id+'">Review</button></div>'}).join('')+'</div>'+(review.length?'<details class="card detail-panel"><summary>Review all answers</summary>'+review.map((e,i)=>reviewItem(e,i)).join('')+'</details>':'')+'<div class="stack"><button class="secondary" data-page="placement-intro">Retake skill assessment</button><button class="secondary" data-page="learn">All lessons</button></div>';
}
const OPEN_REFRESHER=[
 ['C',0,'Major',[-1,3,2,0,1,0]],['G',7,'Major',[3,2,0,0,0,3]],['D',2,'Major',[-1,-1,0,2,3,2]],['A',9,'Major',[-1,0,2,2,2,0]],['E',4,'Major',[0,2,2,1,0,0]],['Am',9,'Minor',[-1,0,2,2,1,0]],['Em',4,'Minor',[0,2,2,0,0,0]],['Dm',2,'Minor',[-1,-1,0,2,3,1]]
];
let refresherIndex=0,refresherOpen=false;
function refresherMarkup(){
 const [name,root,type,frets]=OPEN_REFRESHER[refresherIndex];
 return '<details class="card detail-panel" data-refresher '+(refresherOpen?'open':'')+'><summary>Open chord refresher</summary><p class="board-caption">Already know these? Skip ahead. Select a familiar chord and notice which notes are its root, third and fifth.</p><div class="refresher-choices" role="group" aria-label="Open chord">'+OPEN_REFRESHER.map(([n],i)=>'<button class="secondary '+(i===refresherIndex?'trainer-selected':'')+'" aria-pressed="'+(i===refresherIndex)+'" data-refresher-index="'+i+'">'+n+'</button>').join('')+'</div><h3>'+name+' · '+form(CHORDS[type])+'</h3>'+shapeView({root,type,frets},undefined,true,false,'intervals')+legend()+'<p class="board-caption">'+CHORDS[type].map(d=>spellChordTone(root,type,d)).join(' · ')+' · × = mute, ○ = open</p></details>';
}
