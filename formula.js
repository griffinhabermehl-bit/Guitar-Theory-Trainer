'use strict';
// All examples are the same movable four-string A-family voicing. Every
// change is visible as a fret movement, and the musical formula stays fixed.
const FORMULA_VARIANTS={
 'Minor':{base:[-1,0,2,2,1,-1],tones:[0,3,7],removed:'3',added:'♭3',tip:'Lower the third by one fret. The root and fifth stay put.'},
 'Sus2':{base:[-1,0,2,2,0,-1],tones:[0,2,7],removed:'3',added:'2',tip:'Replace the major third with the second. No third remains.'},
 'Sus4':{base:[-1,0,2,2,3,-1],tones:[0,5,7],removed:'3',added:'4',tip:'Replace the major third with the fourth. No third remains.'},
 'Add9':{base:[-1,0,2,4,2,-1],tones:[0,4,7,14],removed:null,added:'9',tip:'Keep the third and fifth. Move a repeated root to the ninth; the ninth is the second one octave higher.'},
 'Dominant 7':{base:[-1,0,2,0,2,-1],tones:[0,4,7,10],removed:null,added:'♭7',tip:'Keep the major triad and change its repeated root to the flat seventh.'},
 'Major 7':{base:[-1,0,2,1,2,-1],tones:[0,4,7,11],removed:null,added:'7',tip:'Keep the major triad and change its repeated root to the natural seventh.'},
 'Power chord':{base:[-1,0,2,2,-1,-1],tones:[0,7],removed:'3',added:null,tip:'Mute the third. A power chord contains only root and fifth, so it is neither major nor minor.'}
};
const formulaLab={root:9,type:'Sus4',display:'intervals'};
const formulaDegree=d=>d===14?'9':DEG[d];
function formulaName(root,type){return N[root]+({'Major':'','Minor':'m','Sus2':'sus2','Sus4':'sus4','Add9':'add9','Dominant 7':'7','Major 7':'maj7','Power chord':'5'}[type])}
function formulaShape(root,type){
 const base=type==='Major'?[-1,0,2,2,2,-1]:FORMULA_VARIANTS[type].base,shift=mod(root-9);
 return {root,type:type==='Power chord'?'Major':type,frets:base.map(f=>f<0?-1:f+shift)};
}
function formulaNotes(root,type){
 const ds=type==='Major'?[0,4,7]:FORMULA_VARIANTS[type].tones;
 return ds.map(d=>({d,degree:formulaDegree(d),name:spellChordTone(root,type==='Power chord'?'Major':type,d)}));
}
function formulaToneRow(root,type,emphasis){
 return '<div class="formula-tones">'+formulaNotes(root,type).map(t=>'<div class="formula-tone '+(t.degree===emphasis?'formula-changed':'')+'"><small>'+safe(t.degree)+'</small><b>'+safe(t.name)+'</b></div>').join('')+'</div>';
}
function formulaDelta(root,type){
 const a=formulaShape(root,'Major').frets,b=formulaShape(root,type).frets;
 return a.flatMap((f,s)=>f!==b[s]?[{s,from:f,to:b[s]}]:[]);
}
function renderFormulaLab(){
 const {root,type,display}=formulaLab,v=FORMULA_VARIANTS[type],a=formulaShape(root,'Major'),b=formulaShape(root,type),diff=formulaDelta(root,type)[0];
 app.innerHTML='<button class="back" data-page="learn">‹ Learn</button><h1>Chord workshop</h1><p class="intro">See exactly what changes when you change a chord.</p><section class="card formula-lab"><div class="controls"><label>Root<select data-formula-setting="root">'+opts(N.map((label,i)=>({value:i,label})),root)+'</select></label><label>Change into<select data-formula-setting="type">'+opts(Object.keys(FORMULA_VARIANTS).map(t=>({value:t,label:t})),type)+'</select></label><label>Show<select data-formula-setting="display">'+opts([{value:'intervals',label:'Intervals'},{value:'notes',label:'Note names'}],display)+'</select></label></div><div class="formula-compare"><section><h2>'+safe(formulaName(root,'Major'))+' major</h2>'+formulaToneRow(root,'Major',v.removed)+shapeView(a,undefined,true,false,display)+'</section><section><h2>'+safe(formulaName(root,type))+'</h2>'+formulaToneRow(root,type,v.added)+shapeView(b,undefined,true,false,display)+'</section></div><div class="formula-explain"><strong>'+safe(stringTitle(diff.s))+' string · '+(diff.to<0?'mute fret '+diff.from:'fret '+diff.from+' → '+diff.to)+'</strong><p>'+safe(v.tip)+'</p><p class="board-caption">These are movable A-family examples, not the only possible fingerings. At higher frets, the open-string positions move with the shape.</p></div><button class="primary" data-start="formula">Practice · 5 questions</button></section><button class="secondary" data-resume-lesson="chords:2">Read the suspended-chord lesson</button>';
}
function formulaClick(b){return false}
function formulaChange(el){
 const k=el.dataset?.formulaSetting;if(!k)return false;
 if(k==='root'){const n=Number(el.value);if(!Number.isInteger(n)||n<0||n>11)return true;formulaLab.root=n}
 else if(k==='type'&&Object.hasOwn(FORMULA_VARIANTS,el.value))formulaLab.type=el.value;
 else if(k==='display'&&['intervals','notes'].includes(el.value))formulaLab.display=el.value;
 render();return true;
}
function workshopQuestion(root,type,kind){
 const v=FORMULA_VARIANTS[type],name=formulaName(root,type),key=type==='Minor'||type==='Power chord'?'chords:1':type==='Sus2'||type==='Sus4'?'chords:2':'chords:3';
 if(kind===0){
  const f=ds=>ds.map(formulaDegree).join(' – ');
  return mc(key,'Which intervals make up '+name+'?',f(v.tones),Object.values(FORMULA_VARIANTS).map(x=>f(x.tones)).concat('1 – 3 – 5'),name+' contains '+formulaNotes(root,type).map(t=>t.degree+' = '+t.name).join(', ')+'. '+v.tip);
 }
 if(kind===1){
  const d=v.added?v.tones.find(x=>formulaDegree(x)===v.added):4,n=spellChordTone(root,v.added?(type==='Power chord'?'Major':type):'Major',d);
  return noteMc(key,v.added?'Which note is the '+v.added+' in '+name+'?':'Which note is removed when '+N[root]+' major becomes '+name+'?',n,mod(root+d),v.tip+' '+n+' is '+(v.added||'3')+' relative to '+N[root]+'.');
 }
 if(kind===2){
  const answer=v.removed?'Remove or replace the third':'Keep the third';
  return mc(key,'When changing '+N[root]+' major to '+name+', what happens to the major third?',answer,['Remove or replace the third','Keep the third','Raise it an octave','Lower the root'],v.tip);
 }
 const diff=formulaDelta(root,type)[0],ans=diff.to<0?'Mute the string':diff.to>diff.from?'Move up '+(diff.to-diff.from)+' fret'+(diff.to-diff.from===1?'':'s'):'Move down '+(diff.from-diff.to)+' fret'+(diff.from-diff.to===1?'':'s');
 return mc(key,'In this A-family '+N[root]+' major voicing, how do you change the '+stringTitle(diff.s)+' string to make '+name+'?',ans,['Mute the string','Move up 1 fret','Move up 2 frets','Move down 1 fret','Move down 2 frets'],v.tip+' '+stringTitle(diff.s)+' string: fret '+diff.from+(diff.to<0?' becomes muted.':' → '+diff.to+'.'),{shape:formulaShape(root,'Major')});
}
function startFormulaPractice(){
 const types=Object.keys(FORMULA_VARIANTS),queue=[workshopQuestion(formulaLab.root,formulaLab.type,0),workshopQuestion(formulaLab.root,formulaLab.type,1)];
 // Apply the same concept to another key as well as contrasting transformations.
 queue.push(workshopQuestion(mod(formulaLab.root+5),formulaLab.type,3));
 const others=shuffle(types.filter(t=>t!==formulaLab.type));
 queue.push(workshopQuestion(rand(range(12)),others[0],2),workshopQuestion(rand(range(12)),others[1],0));
 beginSavedQueue('formula',queue);
}
