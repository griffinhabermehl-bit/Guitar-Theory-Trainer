// Quest chests and personal weekly rank ladder. All rewards are local and earned.
const DAILY_CHEST_XP=[10,15,20], MONTH_CHEST_XP=[50,75,125], MONTH_MILESTONES=[7,13,20];
const RANKS=[
 {name:'Copper',target:10,color:'#bf8254'},
 {name:'Silver',target:20,color:'#c8d1d1'},
 {name:'Gold',target:30,color:'#e9bc68'},
 {name:'Emerald',target:40,color:'#80ba9c'},
 {name:'Sapphire',target:50,color:'#85adc8'},
 {name:'Ebony',target:60,color:'#ae99c9'}
];
const newQuestProgress=()=>({version:1,days:{},monthOpened:[],rank:{week:null,level:0,last:null}});
function questProgress(){return P.questProgress||=(newQuestProgress())}
function weekStart(day=today()){const[y,m,d]=day.split('-').map(Number),dt=new Date(y,m-1,d,12);return plusDays(day,-((dt.getDay()+6)%7))}
function weekCorrect(week){return range(7).reduce((n,i)=>n+(P.rewards?.daily[plusDays(week,i)]?.c||0),0)}
function syncRank(day=today()){const r=questProgress().rank,w=weekStart(day);if(!r.week){r.week=w;return}if(w<=r.week)return;const n=weekCorrect(r.week),target=RANKS[r.level].target,advanced=n>=target&&r.level<RANKS.length-1;r.last={week:r.week,correct:n,target,advanced};if(advanced)r.level++;r.week=w}
function currentQuestItems(day=today()){
 const r=questDay(day),record=P.questProgress?.days[day],goal=record?.goal||dailyGoal(),third=record?.third||r.third;
 return [
  {title:'Reach your daily practice goal',n:Math.min(P.days[day]||0,goal),m:goal,action:'daily'},
  {title:'Get 5 interval answers correct',n:Math.min(r.intervals,5),m:5,action:'interval'},
  third==='review'?{title:'Correct a previous mistake',n:Number(r.reviewed),m:1,action:'review'}:{title:'Practice two different topics',n:Math.min(r.topics.length,2),m:2,action:'variety'}
 ];
}
function syncQuests(day=today()){
 const p=questProgress();syncRank(day);
 const evidence=P.study?.days[day];if(!evidence)return;
 let entry=p.days[day];if(!entry){if(Object.keys(p.days).length>=3660)return;entry=p.days[day]={goal:dailyGoal(),third:evidence.third,earned:[],opened:[]}}
 for(const [i,x] of currentQuestItems(day).entries())if(x.n>=x.m&&!entry.earned.includes(i))entry.earned.push(i);
}
function monthPoints(month=today().slice(0,7)){return Object.entries(P.questProgress?.days||{}).filter(([d])=>d.startsWith(month+'-')).reduce((n,[d,r])=>n+r.earned.length,0)}
function monthKey(day=today()){return day.slice(0,7)}
function monthLabel(month){let[y,m]=month.split('-').map(Number);return new Date(y,m-1,1,12).toLocaleDateString('en-US',{month:'long'})}
function monthRemaining(day=today()){let[y,m,d]=day.split('-').map(Number);return new Date(y,m,0,12).getDate()-d+1}
function countdownText(){const now=new Date(),midnight=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),mins=Math.max(1,Math.ceil((midnight-now)/60000)),h=Math.floor(mins/60),m=mins%60;return h?h+'h '+m+'m':m+'m'}
function weekDaysRemaining(day=today()){return 7-range(7).findIndex(i=>plusDays(weekStart(day),i)===day)}
function questChestId(date,i){return 'day:'+date+':'+i}
function monthChestId(month,i){return 'month:'+month+':'+i}
function questChestInfo(id){
 const [kind,key,index,extra]=String(id).split(':'),i=Number(index),p=questProgress();
 if(extra!==undefined||![0,1,2].includes(i)||String(i)!==index)return null;
 if(kind==='day'&&validDate(key)){
  const d=p.days[key];if(!d?.earned.includes(i))return null;
  return {id,kind,key,i,opened:d.opened.includes(i),xp:DAILY_CHEST_XP[i],title:['Practice case','Intervals case',d.third==='review'?'Review case':'Variety case'][i],detail:'Daily quest · '+key};
 }
 if(kind==='month'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(key)&&monthPoints(key)>=MONTH_MILESTONES[i]){
  return {id,kind,key,i,opened:p.monthOpened.includes(id),xp:MONTH_CHEST_XP[i],title:monthLabel(key)+' milestone · '+MONTH_MILESTONES[i]+' points',detail:'Monthly challenge'};
 }
 return null;
}
function pendingQuestChests(){let p=questProgress(),ids=[];for(const[d,r]of Object.entries(p.days))for(const i of r.earned)if(!r.opened.includes(i))ids.push(questChestId(d,i));let months=new Set(Object.keys(p.days).map(monthKey));for(const m of months)for(let i=0;i<3;i++){let id=monthChestId(m,i);if(monthPoints(m)>=MONTH_MILESTONES[i]&&!p.monthOpened.includes(id))ids.push(id)}return ids}
function questBonusXP(){const p=P.questProgress;if(!p)return 0;return Object.values(p.days).reduce((n,d)=>n+d.opened.reduce((sum,i)=>sum+DAILY_CHEST_XP[i],0),0)+p.monthOpened.reduce((n,id)=>n+MONTH_CHEST_XP[Number(id.split(':')[2])],0)}
function validQuestProgress(p){
 if(!p||p.version!==1||!p.days||Array.isArray(p.days)||typeof p.days!=='object'||Object.keys(p.days).length>3660||!Array.isArray(p.monthOpened)||p.monthOpened.length>3660||new Set(p.monthOpened).size!==p.monthOpened.length)return false;
 const list=a=>Array.isArray(a)&&a.length<=3&&new Set(a).size===a.length&&a.every(i=>[0,1,2].includes(i));
 for(const [day,r] of Object.entries(p.days))if(!validDate(day)||!r||!GOALS.includes(r.goal)||!['review','variety'].includes(r.third)||!list(r.earned)||!list(r.opened)||r.opened.some(i=>!r.earned.includes(i)))return false;
 for(const id of p.monthOpened){const m=/^month:(\d{4}-(?:0[1-9]|1[0-2])):([0-2])$/.exec(id);if(!m||Object.entries(p.days).filter(([d])=>d.startsWith(m[1]+'-')).reduce((n,[d,r])=>n+r.earned.length,0)<MONTH_MILESTONES[Number(m[2])])return false}
 const r=p.rank;return !!r&&Number.isInteger(r.level)&&r.level>=0&&r.level<RANKS.length&&(r.week===null||validDate(r.week)&&weekStart(r.week)===r.week)&&(r.last===null||!!r.last&&validDate(r.last.week)&&weekStart(r.last.week)===r.last.week&&r.week>r.last.week&&Number.isSafeInteger(r.last.correct)&&r.last.correct>=0&&RANKS.some(x=>x.target===r.last.target)&&typeof r.last.advanced==='boolean');
}
function chestArt(i,status='locked',big=false){
 return '<span class="quest-case tier-'+i+' '+status+(big?' case-large':'')+'" aria-hidden="true"><span class="case-handle"></span><span class="case-lid"></span><span class="case-base"></span><span class="case-trim"></span><span class="case-pick">'+(status==='opened'?'✓':['♪','♯','✦'][i])+'</span></span>';
}
function chestButton(id,i,earned,opened,label){
 const status=opened?'opened':earned?'ready':'locked';
 return '<button class="quest-chest-control" '+(earned&&!opened?'data-quest-chest="'+safe(id)+'"':'disabled')+' aria-label="'+safe(label+(opened?' collected':earned?' ready to open':' not earned'))+'">'+chestArt(i,status)+'<small>'+(opened?'Collected':earned?'Open':'+'+(id.startsWith('month')?MONTH_CHEST_XP[i]:DAILY_CHEST_XP[i])+' XP')+'</small></button>';
}
function dailyChestMarkup(full=false,day=today()){
 const items=currentQuestItems(day),r=P.questProgress?.days[day],count=r?.earned.length||0;
 return '<section class="card daily-chests"><div class="quest-heading"><div><h2>Daily quests</h2><span class="board-caption">'+count+' of 3 earned</span></div><span class="reset-clock" title="Time until quests reset">◷ '+countdownText()+'</span></div>'+items.map((x,i)=>{let earned=r?.earned.includes(i)||false,opened=r?.opened.includes(i)||false,n=earned?x.m:x.n;return '<article class="daily-chest-row"><div><h3>'+safe(x.title)+'</h3><div class="quest-progress" role="progressbar" aria-label="'+safe(x.title)+'" aria-valuemin="0" aria-valuemax="'+x.m+'" aria-valuenow="'+n+'"><i style="width:'+n/x.m*100+'%"></i><b>'+n+' / '+x.m+'</b></div>'+(!earned?'<button class="text-action quest-go" data-quest="'+x.action+'">Practice ›</button>':'<p class="quest-earned">'+(opened?'Reward collected':'Chest earned!')+'</p>')+'</div>'+chestButton(questChestId(day,i),i,earned,opened,x.title+' reward')+'</article>'}).join('')+(full?'':'<button class="secondary" data-page="quests">Monthly challenge & rewards</button>')+'</section>';
}
function monthlyQuestMarkup(day=today()){
 const month=monthKey(day),n=monthPoints(month),r=questProgress(),limit=MONTH_MILESTONES[2];
 return '<section class="card month-quest"><div class="month-header"><div><small>MONTHLY CHALLENGE</small><h2>'+monthLabel(month)+' sessions</h2><p>'+monthRemaining(day)+' day'+(monthRemaining(day)===1?'':'s')+' remaining</p></div><span class="month-note" aria-hidden="true">♬</span></div><div class="month-track"><div class="habit-row"><h3>Complete daily quests</h3><b>'+n+' points</b></div><div class="quest-progress" role="progressbar" aria-label="Monthly quest points" aria-valuemin="0" aria-valuemax="'+limit+'" aria-valuenow="'+Math.min(n,limit)+'"><i style="width:'+Math.min(100,n/limit*100)+'%"></i><b>'+Math.min(n,limit)+' / '+limit+'</b></div><div class="month-milestones">'+MONTH_MILESTONES.map((m,i)=>'<div>'+chestButton(monthChestId(month,i),i,n>=m,r.monthOpened.includes(monthChestId(month,i)),m+' point monthly reward')+'<b>'+m+' pts</b></div>').join('')+'</div><p>Each completed daily quest earns one point. Collect rewards whenever you’re ready.</p></div></section>';
}
function renderQuests(){
 syncRewards();let old=pendingQuestChests().filter(id=>!id.startsWith('day:'+today()+':')&&!id.startsWith('month:'+monthKey()+':'));
 app.innerHTML='<button class="back" data-page="learn">‹ Learn</button><h1>Quests & rewards</h1>'+monthlyQuestMarkup()+dailyChestMarkup(true)+(old.length?'<section class="card"><h2>Unopened rewards from earlier</h2>'+old.map(id=>{const x=questChestInfo(id);return '<div class="past-chest"><div><b>'+safe(x.title)+'</b><p class="board-caption">'+safe(x.detail)+'</p></div>'+chestButton(id,x.i,true,false,x.title)+'</div>'}).join('')+'</section>':'');
}
let activeQuestChest=null,questChestTaps=0,lastQuestChest=null;
function openQuestChest(id){const x=questChestInfo(id);if(!x||x.opened)return false;activeQuestChest=id;questChestTaps=0;nav('quest-chest');return true}
function tapQuestChest(){const x=questChestInfo(activeQuestChest);if(!x||x.opened)return false;questChestTaps++;if(questChestTaps===3){const p=questProgress();if(x.kind==='day')p.days[x.key].opened.push(x.i);else p.monthOpened.push(x.id);lastQuestChest=x.id;activeQuestChest=null;syncRewards();save();page='quest-reveal'}render();return true}
function renderQuestChest(){const x=questChestInfo(activeQuestChest);if(!x||x.opened){renderQuests();return}app.innerHTML='<button class="back" data-page="quests">‹ Quests</button><section class="reward-stage"><div class="kicker">'+safe(x.detail)+'</div><h1>'+safe(x.title)+'</h1><p>Tap the case three times to collect your reward.</p><button class="quest-open-art chest-tap-'+questChestTaps+'" data-quest-tap aria-label="Tap to open quest case, '+questChestTaps+' of 3 taps">'+chestArt(x.i,'ready',true)+'</button><div class="chest-dots">'+range(3).map(i=>'<i class="'+(i<questChestTaps?'lit':'')+'"></i>').join('')+'</div><button class="primary" data-quest-tap>Tap to open · '+questChestTaps+'/3</button></section>'}
function renderQuestReveal(){const x=questChestInfo(lastQuestChest);if(!x||!x.opened){renderQuests();return}app.innerHTML='<button class="back" data-page="quests">‹ Quests</button><section class="reward-stage trophy-reveal"><div class="kicker">Reward collected</div><span class="reveal-emblem">✦</span><h1>+'+x.xp+' XP</h1><p>'+safe(x.title)+' · '+rewardXP().toLocaleString()+' total XP</p><button class="primary" data-page="quests">Back to quests</button></section>'}
function rankArt(i,level){const r=RANKS[i];return '<span class="rank-award '+(i===level?'current-rank':i<level?'past-rank':'future-rank')+'" style="--rank-color:'+r.color+'" aria-hidden="true"><span class="rank-pick"><span>'+(['C','S','G','E','S','E'][i])+'</span></span><span class="rank-neck"></span><span class="rank-stand"></span></span>'}
function rankSummary(){syncRank();const r=questProgress().rank,n=weekCorrect(r.week),rank=RANKS[r.level];return '<section class="card rank-summary"><div class="rank-mini">'+rankArt(r.level,r.level)+'<div><h2>'+rank.name+' rank</h2><p>'+Math.min(n,rank.target)+' / '+rank.target+' correct this week</p></div></div><button class="secondary" data-page="ranks">Weekly rank ladder</button></section>'}
function renderRanks(){syncRewards();let r=questProgress().rank,rank=RANKS[r.level],n=weekCorrect(r.week),days=weekDaysRemaining(),last=r.last;app.innerHTML='<button class="back" data-page="progress">‹ Progress</button><h1>'+rank.name+' rank</h1><p class="rank-countdown">◷ '+days+' day'+(days===1?'':'s')+' left this week</p><div class="card rank-ladder"><div class="rank-track">'+RANKS.map((x,i)=>'<div class="rank-step '+(i===r.level?'active':'')+'">'+rankArt(i,r.level)+'<b>'+x.name+'</b><small>'+(i<r.level?'Earned':i===r.level?'Current':'Upcoming')+'</small></div>').join('')+'</div></div><div class="card rank-target"><h2>'+ (r.level===RANKS.length-1?'Top rank weekly target':'Your promotion target')+'</h2><p>Get '+rank.target+' correct answers by next Monday. '+(r.level===RANKS.length-1?'Keep your skills sharp.':'Reach the target to advance one rank when the next week begins.')+'</p><div class="quest-progress" role="progressbar" aria-label="Weekly correct answers" aria-valuemin="0" aria-valuemax="'+rank.target+'" aria-valuenow="'+Math.min(n,rank.target)+'"><i style="width:'+Math.min(100,n/rank.target*100)+'%"></i><b>'+Math.min(n,rank.target)+' / '+rank.target+'</b></div>'+(n>=rank.target?'<p class="quest-earned">✓ Weekly target reached</p>':'<button class="primary" data-start="daily">Practice for your rank</button>')+'</div>'+(last?'<div class="card"><h2>Last recorded week</h2><p>'+last.correct+' correct answers · '+(last.advanced?'Promoted!':'Rank retained')+'</p></div>':'')+'<p class="board-caption">Personal rank ladder · Only your own practice is counted. No live opponents, no lessons locked, and no demotion for missed weeks.</p><button class="secondary" data-page="trophies">View your collected trophies</button>'}
function questFeatureClick(b){if(b.dataset.questChest){openQuestChest(b.dataset.questChest);return true}if(b.hasAttribute('data-quest-tap')){tapQuestChest();return true}return false}
