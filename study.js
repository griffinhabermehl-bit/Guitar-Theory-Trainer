// Local-first interactive teaching, learning evidence, and daily quests.
const MICRO_IDEAS={
 notes:['Open strings are E A D G B E, from thickest to thinnest. Fret 12 repeats the open note an octave higher.','Every fret is a half step. B–C and E–F are one fret apart; the other neighboring natural notes are two.','Use open strings and fret markers as landmarks. Count semitones from the nearest note you know.','An octave has the same note name, 12 semitones higher. Across two strings, the octave shape shifts when it crosses G–B.'],
 intervals:['An interval measures distance from a root. Count the fret spaces, not the starting fret.','A scale degree is not a fret number. The major third (3) is four semitones above the root; the minor third (♭3) is three.','Adjacent open strings are five semitones apart, except G–B, which is four. Add or subtract the fret offset.','A chord contains intervals measured from its root. Change its third to change the quality.'],
 chords:['A major triad is 1–3–5: root, major third, perfect fifth.','A minor triad lowers the major third one semitone: 1–♭3–5.','Suspended chords replace the third: sus2 = 1–2–5, sus4 = 1–4–5.','Add9 keeps 1–3–5 and adds 9. A seventh chord adds a seventh instead; a dominant seventh has ♭7.'],
 barre:['An E-shape major barre chord gets its root from the low E string. Move the whole shape together.','An A-shape major barre gets its root from the A string. The barre moves the open strings too.','Lower the third to change a major barre chord into minor. Root and fifth stay the same.','The same chord name can be played with more than one shape. Compare the root frets to choose a nearby voicing.'],
 caged:['C, A, G, E and D are five movable major-chord shapes. Every shape contains the same 1–3–5 relative to its root.','Find the root inside a shape. The lowest sounding note is not always the only root.','The five shapes connect at shared notes. Recognize each shape by its relative fret pattern, not its absolute fret number.','Find the chord tones before changing a voicing. You can change the interval without moving the entire chord.'],
 triads:['A triad contains three different chord tones: 1–3–5 or 1–♭3–5. Repeated tones do not create a new chord.','Inversions depend on the lowest sounding chord tone: root, third, or fifth.','The same triad can be voiced on different adjacent string sets. Its pitch classes stay the same.','When changing chords, look for common tones and nearby notes. Smaller movements can create smoother connections.'],
 scales:['The major scale uses 1–2–3–4–5–6–7, with semitone offsets 0, 2, 4, 5, 7, 9, 11.','Natural minor is 1–2–♭3–4–5–♭6–♭7. Compare it with major on the same root.','Minor pentatonic is 1–♭3–4–5–♭7; major pentatonic is 1–2–3–5–6. Every box contains the same five notes.','Dorian is minor with a natural 6; Mixolydian is major with a flat 7. Compare their unique degrees.'],
 harmony:['Build a triad on each major-scale degree: I, ii, iii, IV, V, vi, vii°. The lowercase numerals are minor chords, except vii° is diminished.','Roman numerals describe a chord’s position within a key. I, IV and V are major; vi is minor in a major key.','When a progression changes chord, target notes of the current chord. This connects melody to harmony.','A basic 12-bar blues uses dominant seventh chords on I, IV and V. Find the roots from degrees 1, 4 and 5.']
};
function microIdea(key){let [u,i]=key.split(':');return MICRO_IDEAS[u][Number(i)]}
function microCheck(key){let [u,i]=key.split(':'),c=u==='intervals'?INTERVAL_CHECKS[Number(i)]:LESSONS[u][Number(i)].check;return mc(key,c.q,c.a,c.opts,c.why)}
function lessonAction(key){return '<div class="card mini-entry"><div><h2>Quick knowledge check</h2><p>3 short questions with worked feedback.</p></div><button class="primary" data-micro="'+safe(key)+'">Try 3 questions</button>'+((skillUnit(key)==='chords'||key==='intervals:3')?'<button class="secondary" data-page="formula">Open chord workshop</button>':'')+((skillUnit(key)==='scales'||skillUnit(key)==='harmony'||skillUnit(key)==='triads')?'<button class="secondary" data-page="improv">Apply it over chord changes</button>':'')+labLink(skillUnit(key))+'</div>'}
function makeQueue(keys,micro=false){const used=new Set();return keys.map((key,i)=>{let q;for(let j=0;j<80;j++){q=micro&&i===0?microCheck(key):lessonQuestion(key);if(!used.has(q.id))break}used.add(q.id);return q})}
function beginStudySession(kind,id){
 stopEar();stopSpeedTimer();
 let keys=kind==='micro'?[id,id,id]:kind==='checkpoint'?shuffle(range(4).flatMap(i=>Array(3).fill(id+':'+i))):null;
 if(keys&&!keys.every(k=>skillKeys().includes(k)))return;
 const queue=keys?makeQueue(keys,kind==='micro'):Array.from({length:10},()=>earQuestion());
 session={kind,id,i:0,score:0,total:queue.length,queue,seen:new Set(),answers:[],log:[],reviewFilter:'all'};
 page='quiz';nextQuestion();
}
function studySessionTitle(){if(session.kind==='micro')return 'Interactive lesson · '+skillTitle(session.id);if(session.kind==='checkpoint')return 'Checkpoint · '+UNITS.find(u=>u.id===session.id).title;if(session.kind==='ear')return 'Interval listening';return ''}
function studyQuizIntro(q){
 if(session.kind==='micro')return '<div class="card mini-teach"><span>'+['Learn','Try it','Apply it'][session.i]+'</span><h2>'+safe(skillTitle(session.id))+'</h2><p>'+safe(session.i===0?microIdea(session.id):session.i===1?'Apply the idea to a new example. Think about the root, the shape, or the interval before answering.':'Try one more example without relying on the first answer.')+'</p>'+(session.i>0?'<details><summary>Review the idea</summary><p>'+safe(microIdea(session.id))+'</p></details>':'')+'</div>';
 if(session.kind==='checkpoint')return '<p class="board-caption checkpoint-note">12 questions · No hints or answer reveal until the end.</p>';
 return '';
}
function studyFeedback(q,answered,ok){if(!answered)return session.kind==='ear'?'Play the two notes, then choose the interval.':'Choose an answer to continue.';if(session.kind==='checkpoint')return '<b>Answer recorded.</b> Explanations unlock at the end.';return '<b>'+(ok?'Correct!':session.selected==='Not sure yet'?'Let’s work it out.':'Not quite.')+'</b>'+safe(q.explain)+(!ok&&q.skill&&microIdea(q.skill)?'<div class="feedback-rule"><b>Remember</b> '+safe(microIdea(q.skill))+'</div>':'')}
function finishStudySession(){
 if(['micro','lesson'].includes(session.kind)&&session.log.length===session.total&&recordCompletedLesson(session.id))save();
 if(session.kind==='checkpoint'&&session.log.length===12){const st=studyData();let old=st.checkpoints[session.id];st.checkpoints[session.id]={date:today(),score:session.score,best:Math.max(session.score,old?.best||0)};syncRewards();save()}
 if(session.kind==='micro'&&session.log.length===3&&session.log[0].ok){let [u,i]=session.id.split(':');saveLessonAnswer(u,Number(i),session.log[0].q.correct)}
}
function studyResultMarkup(){if(session.kind==='checkpoint')return '<div class="card"><h2>'+(session.score>=10?'Checkpoint passed':'Keep practicing')+'</h2><p>10 of 12 correct is the checkpoint target. Mastery also considers your recent practice and spaced review.</p><button class="secondary" data-page="mastery">View skill mastery</button></div>';
 if(session.kind==='micro')return '<div class="card"><h2>Interactive lesson complete</h2><p>'+ (session.log[0]?.ok?'Your lesson check is complete.':'Revisit the lesson check when you’re ready.')+' Practice answers count toward your daily goal.</p>'+labLink(skillUnit(session.id))+'</div>';return ''}
function studyActions(){if(session.kind==='micro')return '<button class="primary" data-micro="'+safe(session.id)+'">Practice this concept again</button><button class="secondary" data-resume-lesson="'+safe(session.id)+'">Open detailed lesson</button><button class="secondary" data-page="learn">Back to Learn</button>';if(session.kind==='checkpoint')return '<button class="primary" data-page="mastery">View mastery</button><button class="secondary" data-checkpoint="'+safe(session.id)+'">Retake checkpoint</button><button class="secondary" data-page="learn">Back to Learn</button>';if(session.kind==='ear')return '<button class="primary" data-start="ear">Listen again</button><button class="secondary" data-page="practice">Practice menu</button>';return null}
// All additional bank formats are single-answer, original educational exercises.
const VARIETY_KEYS=['notes:1','notes:2','intervals:1','intervals:2','chords:0','chords:1','chords:2','chords:3','barre:0','barre:1','caged:1','caged:2','triads:0','triads:1','scales:0','scales:1','scales:2','scales:3','harmony:0','harmony:1','harmony:2'];
function varietyQuestion(key){
 let root=rand(range(12)),r=N[root],s=rand(range(6)),f=rand(range(13)),d=rand([2,3,4,5,7]),a,b,type,scale,wrong,good,opts2;
 switch(key){
 case 'notes:1':case 'notes:2':
  s=key==='notes:2'?rand([0,1]):s;f=rand(range(12));a=noteAt(s,f);
  return mc(key,'Which fret on the '+stringTitle(s)+' string matches '+N[a]+'?',f,range(12),'Count '+f+' semitones from open '+S[s]+' to '+N[a]+'.',{location:[s,f]});
 case 'intervals:1':case 'intervals:2':
  if(key==='intervals:1')return mc(key,'Complete this interval: root + '+d+' semitones = ?',DEG[d],DEG,INTERVAL_NAMES[d]+' is '+d+' semitones from the root.',{intervalDelta:d});
  return trainerQuestion('cross',d,key);
 case 'chords:0':case 'chords:1':case 'triads:0':
  type=key==='chords:0'?'Major':key==='chords:1'?'Minor':rand(['Major','Minor']);good=CHORDS[type].map(x=>spellChordTone(root,type,x));wrong=rand(range(12).filter(x=>!CHORDS[type].includes(x)));
  return mc(key,'Which note does NOT belong to '+r+' '+type.toLowerCase()+'?',N[mod(root+wrong)],good,'The chord contains '+good.join(' · ')+'. '+N[mod(root+wrong)]+' is not a chord tone.');
 case 'chords:2':case 'chords:3':
  type=key==='chords:2'?rand(['Sus2','Sus4']):rand(['Add9','Major 7','Dominant 7']);
  a=CHORDS[type].at(-1);if(key==='chords:2')a=CHORDS[type][1];
  good=CHORDS[type].filter(x=>x!==a).map(x=>spellChordTone(root,type,x));
  return noteMc(key,'Complete '+r+' '+type.toLowerCase()+': '+good.join(' · ')+' · ?',spellChordTone(root,type,a),mod(root+a),form(CHORDS[type])+' uses '+CHORDS[type].map(x=>spellChordTone(root,type,x)).join(' · ')+'.');
 case 'barre:0':case 'barre:1':
  s=key==='barre:0'?0:1;f=mod(root-T[s])||12;
  return mc(key,'Which root fret produces '+r+' major in the '+(s?'A':'E')+' shape?',f,range(12).map(i=>i+1),'The root is '+r+' on '+stringTitle(s)+' fret '+f+'.',{location:[s,f]});
 case 'caged:1':case 'caged:2':
  type=rand(Object.keys(SHAPES));a=shapeAt(type,root);
  if(key==='caged:1'){let j=rand(range(6).filter(i=>a.frets[i]>=0)),d=mod(noteAt(j,a.frets[j])-root);return mc(key,'Which degree is highlighted in this voicing?',DEG[d],['1','3','5'],'The highlighted '+N[noteAt(j,a.frets[j])]+' is degree '+DEG[d]+'.',{shape:a,highlight:j,sub:r+' major · '+type+' shape'})}
  return mc(key,'Match this movable chord diagram to a CAGED shape.',type,Object.keys(SHAPES),'This is the '+type+' shape shifted '+a.shift+' frets.',{shape:a,sub:r+' major'});
 case 'triads:1':
  type=rand(['Major','Minor']);a=rand(CHORDS[type]);return mc(key,'Which bass note creates the '+['root position','first inversion','second inversion'][CHORDS[type].indexOf(a)]+' of '+r+' '+type.toLowerCase()+'?',spellChordTone(root,type,a),CHORDS[type].map(x=>spellChordTone(root,type,x)),'The bass is degree '+DEG[a]+'. Inversion names follow the chord tone in the bass.');
 case 'scales:0':case 'scales:1':case 'scales:2':case 'scales:3':
  scale=key==='scales:0'?'Major':key==='scales:1'?'Natural minor':key==='scales:2'?rand(['Major pentatonic','Minor pentatonic']):rand(['Dorian','Mixolydian']);
  a=rand(SCALES[scale].slice(1));return mc(key,'Complete the '+scale.toLowerCase()+' formula: '+SCALES[scale].map(x=>x===a?'?':DEG[x]).join(' – '),DEG[a],DEG,scale+' uses '+form(SCALES[scale])+'.');
 case 'harmony:0':case 'harmony:1':
  a=rand(key==='harmony:0'?range(7):[0,3,4,5]);b=spellScaleTone(root,'Major',SCALES.Major[a])+' '+QUALITIES[a];
  return mc(key,'In '+r+' major, '+b+' is which Roman numeral?',ROMANS[a],ROMANS,'It is built on scale degree '+(a+1)+'.');
 case 'harmony:2':
  return applicationQuestion(key);
 default:return null;
 }
}
function earQuestion(){let delta=rand([2,3,4,5,7,10,11]),midi=48+rand(range(12));const q=mc('intervals:1','Listen to the two ascending notes. Which interval do you hear?',INTERVAL_NAMES[delta],[2,3,4,5,7,10,11].map(d=>INTERVAL_NAMES[d]),'The notes were '+N[mod(midi)]+' and '+N[mod(midi+delta)]+'. They are '+delta+' semitones apart ('+DEG[delta]+').',{ear:{midi,delta},intervalDelta:delta,sub:'No guitar or microphone required.'});q.id+='|ear:'+midi+':'+delta;return q}
let earContext=null,earSources=[];
function stopEar(){for(const o of earSources)try{o.stop()}catch(e){}earSources=[]}
async function playEar(){const q=session?.q;if(!q?.ear||page!=='quiz')return;stopEar();let el=document.getElementById('earStatus');try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('Audio unavailable');earContext ||= new Audio();await earContext.resume();if(page!=='quiz'||session.q!==q)return;let t=earContext.currentTime;[q.ear.midi,q.ear.midi+q.ear.delta].forEach((m,i)=>{let o=earContext.createOscillator(),g=earContext.createGain(),a=t+i*.7;o.type='sine';o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(.13,a+.03);g.gain.exponentialRampToValueAtTime(.001,a+.53);o.connect(g);g.connect(earContext.destination);o.start(a);o.stop(a+.56);earSources.push(o)});if(el)el.textContent='Playing two notes…'}catch(e){if(el)el.textContent='Audio could not play. Check your device audio settings.'}}
function earMarkup(q,answered){return q.ear?'<section class="card ear-card"><h2>Listen first</h2><button class="primary" data-ear-play>▶ Play two notes</button><p class="board-caption" id="earStatus" role="status">'+(answered?'Replay to hear the interval again.':'Tap play to listen. You can replay as often as you like.')+'</p></section>':''}
// Evidence data is separate from historic stats and assessment results.
const HEAT_TYPES=['notes','intervals','chords'];
const newStudy=()=>({version:1,heat:{notes:{},intervals:{},chords:{}},days:{},checkpoints:{}});
function studyData(){return P.study||=(newStudy())}
function validStudy(st){if(!st||st.version!==1||!st.heat||!st.days||!st.checkpoints)return false;
 if(Object.keys(st.heat).length!==3||!HEAT_TYPES.every(k=>st.heat[k]&&typeof st.heat[k]==='object'&&!Array.isArray(st.heat[k])))return false;
 for(const k of HEAT_TYPES){if(Object.keys(st.heat[k]).length>78)return false;for(const [coord,r] of Object.entries(st.heat[k]))if(!/^[0-5],([0-9]|1[0-2])$/.test(coord)||!r||!Number.isSafeInteger(r.n)||r.n<1||r.n>1000000||!Number.isSafeInteger(r.c)||r.c<0||r.c>r.n||!Array.isArray(r.recent)||r.recent.length<1||r.recent.length>10||r.recent.length>r.n||r.recent.some(x=>typeof x!=='boolean'))return false}
 if(typeof st.days!=='object'||Array.isArray(st.days)||Object.keys(st.days).length>90)return false;
 for(const [day,r] of Object.entries(st.days)){if(!validDate(day)||!r||!['review','variety'].includes(r.third)||!Number.isSafeInteger(r.intervals)||r.intervals<0||r.intervals>1000000||typeof r.reviewed!=='boolean'||!Array.isArray(r.topics)||r.topics.length>8||new Set(r.topics).size!==r.topics.length||r.topics.some(u=>!UNITS.some(x=>x.id===u)))return false}
 if(typeof st.checkpoints!=='object'||Array.isArray(st.checkpoints)||Object.keys(st.checkpoints).length>8)return false;
 for(const [u,r] of Object.entries(st.checkpoints))if(!UNITS.some(x=>x.id===u)||!r||!validDate(r.date)||!Number.isInteger(r.score)||r.score<0||r.score>12||!Number.isInteger(r.best)||r.best<r.score||r.best>12)return false;
 return true}
function heatCoordinate(q,selected){let b=q.board,coord=q.location||b?.mark||(b?.tap&&Array.isArray(selected)?selected:null)||(q.shape&&Number.isInteger(q.highlight)?[q.highlight,q.shape.frets[q.highlight]]:null);if(!coord||!Number.isInteger(coord[0])||coord[0]<0||coord[0]>5||!Number.isInteger(coord[1])||coord[1]<0||coord[1]>12)return null;let type=q.unit==='notes'?'notes':q.unit==='intervals'?'intervals':['chords','barre','caged','triads'].includes(q.unit)?'chords':null;return type?{type,key:coord.join(',')}:null}
function questDay(day=today()){return P.study?.days[day]||{third:Object.keys(P.review).length?'review':'variety',intervals:0,reviewed:false,topics:[]}}
function recordStudyAnswer(q,ok,selected,wasMissed,day=today()){
 const st=studyData(),coord=heatCoordinate(q,selected);
 if(coord){let r=st.heat[coord.type][coord.key]||{n:0,c:0,recent:[]};r.n=Math.min(1000000,r.n+1);r.c=Math.min(r.n,r.c+Number(ok));r.recent=[...r.recent,ok].slice(-10);st.heat[coord.type][coord.key]=r}
 let r=questDay(day);if(q.unit==='intervals'&&ok)r.intervals=Math.min(1000000,r.intervals+1);if(wasMissed&&ok)r.reviewed=true;if(!r.topics.includes(q.unit))r.topics.push(q.unit);st.days[day]=r;
 let days=Object.keys(st.days).sort();for(const x of days.slice(0,Math.max(0,days.length-90)))delete st.days[x];
}
let heatType='notes',heatFret=null;
function heatRecord(type,s,f){return P.study?.heat[type]?.[s+','+f]}
function heatClass(r){if(!r)return 'heat-new';if(r.recent.length<3)return 'heat-sampling';let p=r.recent.filter(Boolean).length/r.recent.length;return p>=.8?'heat-strong':p>=.5?'heat-learning':'heat-weak'}
function heatmapMarkup(){let items=[['notes','Notes'],['intervals','Intervals'],['chords','Chord tones']],selected=heatFret&&heatRecord(heatType,...heatFret),cells=Object.values(P.study?.heat[heatType]||{}).length;let h='<div class="segmented heat-tabs" role="group" aria-label="Heatmap category">'+items.map(([v,l])=>'<button class="'+(heatType===v?'selected':'')+'" data-heat-type="'+v+'" aria-pressed="'+(heatType===v)+'">'+l+'</button>').join('')+'</div><p class="board-caption">'+cells+' / 78 locations sampled · Open through fret 12. Tap a fret to inspect evidence.</p>';
 for(const [lo,hi] of [[0,6],[7,12]]){h+='<div class="heat-grid" style="--heat-cols:'+(hi-lo+1)+'"><span></span>'+range(hi-lo+1).map(i=>'<span>'+ (i+lo)+'</span>').join('');for(let s=5;s>=0;s--){h+='<span>'+S[s]+'</span>';for(let f=lo;f<=hi;f++){let r=heatRecord(heatType,s,f),pct=r?Math.round(r.recent.filter(Boolean).length/r.recent.length*100):null;h+='<button data-heat-fret="'+s+','+f+'" class="'+heatClass(r)+(heatFret?.[0]===s&&heatFret?.[1]===f?' heat-active':'')+'" aria-label="'+stringTitle(s)+' fret '+f+', '+(r?pct+'% recent accuracy, '+r.n+' answers':'not practiced')+'">'+(r? r.recent.length<3?'·':pct+'%':'–')+'</button>'}}h+='</div>'}
 return h+'<div class="heat-legend"><span class="heat-new">New</span><span class="heat-sampling">1–2 answers</span><span class="heat-weak">Below 50%</span><span class="heat-learning">50–79%</span><span class="heat-strong">80%+</span></div><p class="board-caption" role="status">'+(heatFret?stringTitle(heatFret[0])+' fret '+heatFret[1]+' · '+N[noteAt(...heatFret)]+': '+(selected?selected.c+' / '+selected.n+' lifetime correct; recent '+selected.recent.filter(Boolean).length+' / '+selected.recent.length:'No scored evidence yet.'):'Colors reflect up to 10 recent answers at each sampled location; guesses on text-only questions are not assigned to a fret.')+'</p>'}
function renderHeatmap(){app.innerHTML='<button class="back" data-page="progress">‹ Progress</button><h1>Fretboard mastery</h1><div class="card">'+heatmapMarkup()+'</div><button class="primary" data-heat-practice>Practice '+(heatType==='notes'?'fretboard notes':heatType==='intervals'?'intervals':'chord tones')+'</button>'}
function masteryEvidence(unit){let keys=skillKeys().filter(k=>skillUnit(k)===unit),practice=keys.reduce((n,k)=>{let r=skillRecord(k);return n+Math.min(r.n/5,1)*(r.recent.length?r.recent.filter(Boolean).length/r.recent.length:0)},0)/4,retained=keys.filter(k=>skillRecord(k).stage>=2).length,cp=P.study?.checkpoints[unit],pct=Math.round(practice*60+(cp?cp.score/12*20:0)+retained/4*20);return {pct,practice:Math.round(practice*100),retained,cp,strong:keys.every(k=>{let r=skillRecord(k);return r.n>=5&&r.recent.filter(Boolean).length/r.recent.length>=.8})&&!!cp&&cp.score>=10&&retained===4}}
function masteryMarkup(){return '<div class="mastery-grid">'+UNITS.map(u=>{let e=masteryEvidence(u.id);return '<section class="card mastery-unit"><div class="habit-row"><h2>'+safe(u.title)+'</h2><b class="habit-accent">'+e.pct+'%</b></div><div class="meter"><i style="width:'+e.pct+'%"></i></div><p class="board-caption">'+(e.strong?'Strong evidence':'Building evidence')+' · Practice '+e.practice+'% · Later review '+e.retained+'/4</p><p class="board-caption">Checkpoint: '+(e.cp?e.cp.score+'/12 · best '+e.cp.best+'/12':'not taken')+'</p><button class="secondary" data-checkpoint="'+u.id+'">'+(e.cp?'Retake checkpoint':'Take checkpoint')+'</button></section>'}).join('')+'</div>'}
function renderMastery(){app.innerHTML='<button class="back" data-page="progress">‹ Progress</button><h1>Skill mastery</h1><p class="intro">Evidence, not a formal certification. 60% comes from recent practice (up to five answers per concept), 20% from your latest 12-question checkpoint and 20% from concepts recalled on a later scheduled review day. A strong level needs 80% recent accuracy on each concept, 10/12 checkpoint and all four later reviews.</p>'+masteryMarkup()}
function questMarkup(){let r=questDay(),goal=dailyGoal(),items=[['Complete daily practice',Math.min(P.days[today()]||0,goal),goal,'daily'],['Get 5 interval answers correct',Math.min(r.intervals,5),5,'interval'],r.third==='review'?['Correct a previous mistake',Number(r.reviewed),1,'review']:['Practice two different topics',Math.min(r.topics.length,2),2,'variety']],done=items.filter(x=>x[1]>=x[2]).length;
 return '<section class="card daily-quests"><div class="habit-row"><h2>Daily quests</h2><span class="habit-accent">'+done+'/3</span></div>'+items.map(([title,n,m,action])=>'<div class="quest-row"><span class="quest-check '+(n>=m?'quest-done':'')+'">'+(n>=m?'✓':'·')+'</span><div><h3>'+safe(title)+'</h3><div class="meter"><i style="width:'+(n/m*100)+'%"></i></div></div><span>'+n+'/'+m+'</span>'+(n<m?'<button class="text-action quest-action" data-quest="'+action+'">Go</button>':'')+'</div>').join('')+(done===3?'<p class="quest-complete" role="status">All quests complete today!</p>':'')+'</section>'}
function studyClick(b){if(b.dataset.micro){beginStudySession('micro',b.dataset.micro);return true}if(b.dataset.checkpoint){beginStudySession('checkpoint',b.dataset.checkpoint);return true}if(b.dataset.heatType&&HEAT_TYPES.includes(b.dataset.heatType)){heatType=b.dataset.heatType;heatFret=null;render();return true}if(b.dataset.heatFret){heatFret=b.dataset.heatFret.split(',').map(Number);render();return true}if(b.hasAttribute('data-heat-practice')){if(heatType==='intervals')nav('trainer');else begin('unit',heatType==='notes'?'notes':'chords');return true}if(b.hasAttribute('data-ear-play')){playEar();return true}if(b.dataset.quest){if(b.dataset.quest==='interval')begin('unit','intervals');else if(b.dataset.quest==='review'&&Object.keys(P.review).length)begin('review');else if(b.dataset.quest==='variety')begin('unit',UNITS.find(u=>!questDay().topics.includes(u.id))?.id||'notes');else begin('daily');return true}return false}

function quizHintMarkup(q,answered){
 if(answered||q.ear||['checkpoint','speed'].includes(session.kind)||!q.skill||q.unit==='intervals')return '';
 const idea=microIdea(q.skill);return idea?'<details class="card quiz-hint"><summary>Need a hint?</summary><p>'+safe(idea)+'</p></details>':'';
}
