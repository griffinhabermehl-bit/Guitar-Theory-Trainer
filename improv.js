'use strict';
// Applied improvisation: one fixed region, changing harmonic targets.
const IMPROV_MODES={targets:'Chord-tone targeting',arpeggios:'Arpeggios',voice:'Voice leading',progressions:'Play the changes'};
const IMPROV_PROGRESSIONS={
 blues:{title:'12-bar blues',scale:'Minor pentatonic',steps:[[0,'Dominant 7','I7'],[0,'Dominant 7','I7'],[0,'Dominant 7','I7'],[0,'Dominant 7','I7'],[5,'Dominant 7','IV7'],[5,'Dominant 7','IV7'],[0,'Dominant 7','I7'],[0,'Dominant 7','I7'],[7,'Dominant 7','V7'],[5,'Dominant 7','IV7'],[0,'Dominant 7','I7'],[7,'Dominant 7','V7']]},
 major:{title:'I – IV – V – I',scale:'Major',steps:[[0,'Major','I'],[5,'Major','IV'],[7,'Major','V'],[0,'Major','I']]},
 pop:{title:'I – V – vi – IV',scale:'Major',steps:[[0,'Major','I'],[7,'Major','V'],[9,'Minor','vi'],[5,'Major','IV']]},
 jazz:{title:'ii – V – I',scale:'Major',steps:[[2,'Minor 7','ii7'],[7,'Dominant 7','V7'],[0,'Major 7','Imaj7']]}
};
const improv={mode:'targets',root:9,progression:'blues',position:0,bar:0,display:'degrees',step:0,voiceIndex:0};
function improvSpell(rootName,root,letterOffset,delta){
 const l=(LETTERS.indexOf(rootName[0])+letterOffset)%7;let a=mod(root+delta-LETTER_PC[l]);if(a>6)a-=12;return a in SPELL_ACC?LETTERS[l]+SPELL_ACC[a]:N[mod(root+delta)];
}
function improvChord(root,step){
 const [offset,type,roman]=step,r=mod(root+offset),name=spellScaleTone(root,'Major',offset);
 return {r,type,roman,name:name+({'Major':'','Minor':'m','Dominant 7':'7','Major 7':'maj7','Minor 7':'m7'}[type]),tones:CHORDS[type].map((d,i)=>({d,pc:mod(r+d),name:improvSpell(name,r,CHORD_LETTERS[type][i],d),degree:DEG[d]}))};
}
function improvContext(state=improv){
 const p=IMPROV_PROGRESSIONS[state.progression],chords=p.steps.map(s=>improvChord(state.root,s)),chord=chords[state.bar],next=chords[(state.bar+1)%chords.length],box=scalePositionBox(state.root,p.scale,state.position);
 const lo=Math.min(...box.map(n=>n.f)),hi=Math.max(...box.map(n=>n.f));
 return {p,chords,chord,next,lo,hi,root:state.root,bar:state.bar,position:state.position};
}
function improvPoints(ctx,chord=ctx.chord){
 const points=[];
 for(let s=0;s<6;s++)for(let f=ctx.lo;f<=ctx.hi;f++){
  const pc=noteAt(s,f),tone=chord.tones.find(t=>t.pc===pc),d=mod(pc-ctx.root),inScale=SCALES[ctx.p.scale].includes(d);
  if(tone||inScale)points.push({s,f,pc,tone,inScale,name:tone?.name||spellScaleTone(ctx.root,ctx.p.scale,d),pitch:[40,45,50,55,59,64][s]+f});
 }
 return points;
}
function improvArpeggio(ctx){return improvPoints(ctx).filter(p=>p.tone).sort((a,b)=>a.pitch-b.pitch||a.s-b.s).filter((p,i,all)=>!i||p.pitch!==all[i-1].pitch)}
function improvVoices(ctx){
 const next=improvPoints(ctx,ctx.next).filter(p=>p.tone),sources=improvPoints(ctx).filter(p=>p.tone);
 return sources.flatMap(from=>{
  const options=next.filter(t=>t.s===from.s).sort((a,b)=>Math.abs(a.f-from.f)-Math.abs(b.f-from.f)||a.f-b.f);
  return options.length?[{from,to:options[0],ties:options.filter(t=>Math.abs(t.f-from.f)===Math.abs(options[0].f-from.f))}]:[];
 }).sort((a,b)=>Number(a.from.tone.d===0||a.from.tone.d===7)-Number(b.from.tone.d===0||b.from.tone.d===7)||Math.abs(a.to.f-a.from.f)-Math.abs(b.to.f-b.from.f));
}
function improvReset(){improv.step=0;improv.voiceIndex=0}
function improvMoveBar(delta){
 const ctx=improvContext(),old=improvVoices(ctx)[improv.voiceIndex];
 improv.bar=modBar(improv.bar+delta,ctx.chords.length);improvReset();
 if(delta===1&&improv.mode==='voice'&&old){const i=improvVoices(improvContext()).findIndex(v=>v.from.s===old.to.s&&v.from.f===old.to.f);if(i>=0)improv.voiceIndex=i}
}
function modBar(n,len){return (n%len+len)%len}
function improvClass(t){return t.d===0?'root':t.d===3||t.d===4?'third':t.d===7?'fifth':'improv-seventh'}
function improvBoard(ctx,mode){
 let points=improvPoints(ctx),active=mode==='arpeggios'?improvArpeggio(ctx)[improv.step]:null;
 if(mode==='arpeggios')points=points.filter(p=>p.tone);
 let dots=points.map(p=>[p.s,p.f,improv.display==='notes'?p.name:p.tone?.degree||('·'),(p.tone?improvClass(p.tone):'improv-scale')+(p.tone&&!p.inScale?' improv-outside':''),!!active&&p.s===active.s&&p.f===active.f]);
 if(mode==='voice'){
  const v=improvVoices(ctx)[improv.voiceIndex];if(v){
   dots=dots.map(d=>[...d.slice(0,3),'improv-scale',false]);
   const add=(p,label,cls)=>{dots=dots.filter(d=>d[0]!==p.s||d[1]!==p.f);dots.push([p.s,p.f,label,cls,true])};
   if(v.from.f===v.to.f)add(v.from,v.from.name,'improv-common');
   else{add(v.from,v.from.name,'improv-source');add(v.to,v.to.name,'improv-destination')}
  }
 }
 return studyNeck(dots,ctx.lo,ctx.hi);
}
function improvSelect(field,label,options,value){return '<label class="habit-input">'+label+'<select data-improv-setting="'+field+'">'+options.map(([v,n])=>'<option value="'+safe(String(v))+'" '+(String(v)===String(value)?'selected':'')+'>'+safe(n)+'</option>').join('')+'</select></label>'}
function improvButton(action,label,disabled=false){return '<button class="secondary" data-improv-action="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>'}
function renderImprovisation(){
 const ctx=improvContext(),{chord,next,p}=ctx,mode=improv.mode;
 const copy={
 targets:'A scale gives you a pool of notes. The chord underneath decides which notes feel settled. Start by landing on the root, third or fifth when a chord changes; the third tells you whether it is major or minor.',
 arpeggios:'An arpeggio is a chord played one note at a time. Trace the highlighted notes from low to high, then choose only a few for a phrase. Repeated chord tones in different octaves are still the same intervals.',
 voice:'Voice leading means connecting chord tones with the smallest useful movement. Follow one melodic voice on the same string: a common tone can stay put, or move to the nearest note. Try the thirds and sevenths of seventh chords.',
 progressions:'Keep the same scale region as the chords change. Play a short phrase using the scale, then land on a highlighted chord tone at the next chord. The fretboard stays still; the harmony changes.'
 };
 let detail='';
 if(mode==='arpeggios'){const arp=improvArpeggio(ctx),a=arp[improv.step];detail='<div class="improv-instruction"><strong>'+safe(a.name)+' · '+a.tone.degree+'</strong><span>'+stringTitle(a.s)+' string · fret '+a.f+' · note '+(improv.step+1)+' / '+arp.length+'</span></div><div class="improv-controls">'+improvButton('arp-prev','‹ Previous note',improv.step===0)+improvButton('arp-next','Next note ›',improv.step===arp.length-1)+'</div>'}
 if(mode==='voice'){const vs=improvVoices(ctx),v=vs[improv.voiceIndex];if(v){let delta=v.to.f-v.from.f;detail='<div class="improv-instruction"><strong>'+safe(v.from.name)+' → '+safe(v.to.name)+'</strong><span>'+v.from.tone.degree+' of '+safe(chord.name)+' → '+v.to.tone.degree+' of '+safe(next.name)+' · '+stringTitle(v.from.s)+' string · '+(delta===0?'common tone, stay on fret '+v.from.f:'fret '+v.from.f+' → '+v.to.f+' ('+Math.abs(delta)+' '+(Math.abs(delta)===1?'fret':'frets')+' '+(delta>0?'up':'down')+')')+'</span></div><div class="improv-controls">'+improvButton('voice-next','Try another voice')+improvButton('follow','Follow to '+safe(next.name)+' ›')+'</div>'}}
 if(mode==='targets'||mode==='progressions')detail='<p class="board-caption">'+(mode==='progressions'?'Try 2–4 scale notes, then land on a chord tone as you advance. Repeat with the third as your target.':'Try playing only the colored 1, 3 and 5. Now change chords and find the new 3 without moving out of this region.')+'</p>';
 const legend=mode==='voice'?'<span><i class="improv-source"></i>From</span><span><i class="improv-destination"></i>To</span><span><i class="improv-common"></i>Common tone</span>':'<span><i class="root"></i>Root (1)</span><span><i class="third"></i>Third</span><span><i class="fifth"></i>Fifth</span><span><i class="improv-seventh"></i>Seventh</span>'+(mode==='arpeggios'?'':'<span><i class="improv-scale"></i>Other scale note</span><span><i class="improv-outside"></i>Outside scale</span>');
 app.innerHTML='<button class="back" data-page="learn">‹ Learn</button><h1>Applied improvisation</h1><p class="intro">Go beyond scale boxes. Learn which notes to play over each chord.</p><div class="improv-tabs" role="group" aria-label="Improvisation lesson">'+Object.entries(IMPROV_MODES).map(([id,title])=>'<button class="secondary '+(mode===id?'habit-selected':'')+'" data-improv-mode="'+id+'" aria-pressed="'+(mode===id)+'">'+title+'</button>').join('')+'</div><section class="card improv-card"><h2>'+IMPROV_MODES[mode]+'</h2><p>'+copy[mode]+'</p><div class="improv-settings">'+improvSelect('root','Key',N.map((n,i)=>[i,n]),improv.root)+improvSelect('progression','Progression',Object.entries(IMPROV_PROGRESSIONS).map(([id,p])=>[id,p.title]),improv.progression)+improvSelect('position','Neck position',range(5).map(i=>[i,'Position '+(i+1)]),improv.position)+improvSelect('display','Show',[['degrees','Chord intervals'],['notes','Note names']],improv.display)+'</div><div class="improv-bars" aria-label="Progression bars">'+ctx.chords.map((c,i)=>'<button class="secondary '+(i===ctx.bar?'habit-selected':'')+'" data-improv-bar="'+i+'" aria-pressed="'+(i===ctx.bar)+'"><small>'+c.roman+'</small><strong>'+safe(c.name)+'</strong></button>').join('')+'</div><div class="improv-current"><div><small>NOW · '+(ctx.bar+1)+' / '+ctx.chords.length+'</small><h2>'+safe(chord.name)+'</h2></div><div><small>NEXT</small><strong>'+safe(next.name)+'</strong></div></div><div class="improv-tones">'+chord.tones.map(t=>'<span><i class="'+improvClass(t)+'"></i><b>'+t.degree+'</b> '+safe(t.name)+'</span>').join('')+'</div><p class="board-caption">'+safe(N[ctx.root])+' '+p.scale.toLowerCase()+' · frets '+ctx.lo+'–'+ctx.hi+' · intervals are relative to the current chord</p>'+improvBoard(ctx,mode)+'<div class="improv-legend">'+legend+'</div>'+detail+(mode==='voice'?improvTriadMarkup(ctx):'')+(mode!=='voice'&&improvPoints(ctx).some(x=>x.tone&&!x.inScale)?'<p class="board-caption">Dashed targets are chord tones outside the base scale. They add the sound of the changing chord.</p>':'')+'<div class="improv-controls">'+improvButton('prev','‹ Previous chord')+'<button class="primary" data-improv-action="next">Next chord ›</button></div></section><button class="primary" data-start="improv" data-id="'+mode+'">Practice · 5 questions</button><p class="board-caption">All four lessons are open. Play on your guitar at your own pace; no microphone needed.</p>';
}
function improvClick(b){
 const {improvMode,improvBar,improvAction}=b.dataset;
 if(improvMode in IMPROV_MODES){improv.mode=improvMode;improvReset();if(improvMode==='voice'){const ctx=improvContext();for(let i=0;i<ctx.chords.length&&improvContext().chord.name===improvContext().next.name;i++)improvMoveBar(1)}}
 else if(improvBar!==undefined){improv.bar=Number(improvBar);improvReset()}
 else if(improvAction){const ctx=improvContext();switch(improvAction){
 case 'next':case 'follow':improvMoveBar(1);break;case 'prev':improvMoveBar(-1);break;
 case 'arp-prev':improv.step=Math.max(0,improv.step-1);break;
 case 'arp-next':improv.step=Math.min(improvArpeggio(ctx).length-1,improv.step+1);break;
 case 'voice-next':improv.voiceIndex=(improv.voiceIndex+1)%Math.max(1,improvVoices(ctx).length);break;
 default:return false;
 }}else return false;render();return true;
}
function improvChange(el){
 const k=el.dataset?.improvSetting;if(!k)return false;
 if(k==='root'||k==='position'||k==='triadSet')improv[k]=Number(el.value);else improv[k]=el.value;
 if(k==='progression')improv.bar=0;if(k!=='display')improvReset();render();return true;
}
function improvQuestion(mode,state=improv){
 const p=IMPROV_PROGRESSIONS[state.progression],bar=rand(range(p.steps.length)),ctx=improvContext({...state,bar}),c=ctx.chord,n=ctx.next;
 if(mode==='voice'){
  const v=rand(improvVoices(ctx).filter(v=>v.ties.length===1));
  if(v)return mc('harmony:3','On the '+stringTitle(v.from.s)+' string, you play '+v.from.name+' at fret '+v.from.f+' over '+c.name+'. Which fret is the closest '+n.name+' chord tone within frets '+ctx.lo+'–'+ctx.hi+'?',v.to.f,range(ctx.hi-ctx.lo+1).map(i=>ctx.lo+i),'Fret '+v.to.f+' is '+v.to.name+' ('+v.to.tone.degree+' of '+n.name+'). '+(v.to.f===v.from.f?'It is a common tone.':'Move '+Math.abs(v.to.f-v.from.f)+' fret(s) on the same string.') );
 }
 if(mode==='progressions'){
  const choices=[...new Set(ctx.chords.filter(x=>x.r!==c.r).map(x=>x.name)),...range(12).filter(i=>!ctx.chords.some(x=>x.r===i)).map(i=>N[i]+({'Major':'','Minor':'m','Dominant 7':'7','Major 7':'maj7','Minor 7':'m7'}[c.type]))];return mc('harmony:2','In '+N[ctx.root]+' '+p.title+', which chord is the '+c.roman+'?',c.name,choices,c.roman+' is built on '+c.tones[0].name+': '+c.tones.map(t=>t.name).join(' · ')+'.');
 }
 if(mode==='arpeggios'){
  if(Math.random()<.5)return mc('triads:3','Which formula builds the '+c.name+' arpeggio?',c.tones.map(t=>t.degree).join(' – '),['1 – 3 – 5','1 – ♭3 – 5','1 – 3 – 5 – ♭7','1 – 3 – 5 – 7','1 – ♭3 – 5 – ♭7'],'Play each chord tone separately: '+c.tones.map(t=>t.name).join(' · ')+'.');
  const non=rand(range(12).filter(pc=>!c.tones.some(t=>t.pc===pc)));return noteMc('triads:3','Which note is NOT in a '+c.name+' arpeggio?',N[non],non,N[non]+' is not a chord tone. '+c.name+' contains '+c.tones.map(t=>t.name).join(' · ')+'.',{options:shuffle([N[non],...shuffle(c.tones.map(t=>t.name)).slice(0,3)])});
 }
 const tone=rand(c.tones);
 return noteMc('harmony:3','The backing chord is '+c.name+'. Which note is its '+tone.degree+' chord tone?',tone.name,tone.pc,c.name+' contains '+c.tones.map(t=>t.degree+' = '+t.name).join(', ')+'. Aim for '+tone.name+' as the chord changes.');
}
function startImprovisation(mode){
 if(!(mode in IMPROV_MODES))mode=improv.mode;
 improv.mode=mode;const queue=[],seen=new Set();
 for(let i=0;i<100&&queue.length<5;i++){const q=improvQuestion(mode);if(!seen.has(q.id)){queue.push(q);seen.add(q.id)}}
 // Very small progressions have fewer distinct chord names; allow repetition rather than dropping questions.
 while(queue.length<5)queue.push(improvQuestion(mode));
 beginSavedQueue('improv',queue,mode);
}

// A complete three-note voice-leading demonstration. Seventh chords are reduced
// to their root, third and fifth; the seventh is deliberately omitted.
function improvTriadCandidates(chord,set){
 const tones=chord.tones.slice(0,3),out=[];
 for(let a=0;a<=24;a++)for(let b=Math.max(0,a-4);b<=Math.min(24,a+4);b++)for(let c=Math.max(0,a-4,b-4);c<=Math.min(24,a+4,b+4);c++){
  const frets=[a,b,c],pcs=frets.map((f,i)=>noteAt(set+i,f));
  if(new Set(pcs).size===3&&pcs.every(pc=>tones.some(t=>t.pc===pc)))out.push(frets);
 }
 return out;
}
function improvTriadPair(ctx,set=improv.triadSet??3){
 const sources=improvTriadCandidates(ctx.chord,set),targets=improvTriadCandidates(ctx.next,set),
 outside=fs=>fs.reduce((sum,f)=>sum+Math.max(0,ctx.lo-f,f-ctx.hi),0),
 center=fs=>fs.reduce((sum,f)=>sum+Math.abs(f-(ctx.lo+ctx.hi)/2),0);
 const from=sources.slice().sort((a,b)=>outside(a)-outside(b)||center(a)-center(b))[0];
 const movement=fs=>fs.reduce((sum,f,i)=>sum+Math.abs(f-from[i]),0);
 const to=targets.slice().sort((a,b)=>movement(a)-movement(b)||outside(a)-outside(b)||center(a)-center(b))[0];
 return {from,to,set,movement:movement(to)};
}
function improvTriadMarkup(ctx){
 const pair=improvTriadPair(ctx),set=pair.set,shape=(c,fs)=>({root:c.r,type:CHORDS[c.type].includes(3)?'Minor':'Major',frets:range(6).map(s=>s>=set&&s<set+3?fs[s-set]:-1)});
 return '<details class="card detail-panel improv-triad" data-improv-triad '+(improv.triadOpen?'open':'')+'><summary>Connect all three chord tones</summary><p>Play these three-string voicings instead of moving the whole chord shape. Seventh chords are reduced to their root, third and fifth here.</p>'+improvSelect('triadSet','String set',range(4).map(i=>[i,S.slice(i,i+3).join(' · ')]),set)+'<div class="formula-compare"><section><h2>'+safe(ctx.chord.name)+'</h2>'+shapeView(shape(ctx.chord,pair.from),undefined,true,false,'notes')+'</section><section><h2>'+safe(ctx.next.name)+'</h2>'+shapeView(shape(ctx.next,pair.to),undefined,true,false,'notes')+'</section></div><div class="formula-explain"><strong>'+pair.movement+' total frets of movement</strong>'+pair.from.map((f,i)=>{const t=pair.to[i],a=ctx.chord.tones.find(x=>x.pc===noteAt(set+i,f)),b=ctx.next.tones.find(x=>x.pc===noteAt(set+i,t));return '<p>'+safe(stringTitle(set+i))+' · '+safe(a.name)+' → '+safe(b.name)+' · '+(f===t?'stay at fret '+f:'fret '+f+' → '+t)+'</p>'}).join('')+'</div><p class="board-caption">This chooses a compact next triad with the least total fret movement on these three strings. It may extend beyond the selected scale region.</p></details>';
}
