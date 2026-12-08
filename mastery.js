'use strict';
// Phase 6: practice evidence is kept in the existing local field report.
const masterySkills=[
 {name:'One-step addition',missions:[0]}, {name:'Equal groups / division',missions:[1]},
 {name:'Two-step equations',missions:[2]}, {name:'Variables on both sides',missions:[3,5]},
 {name:'Negative constants',missions:[4]}, {name:'Distributive property',missions:[7]},
 {name:'Distribution on both sides and debt',missions:[8,9]}, {name:'Mixed review',missions:[6,3,4,5,8,9]}
];
const masteryStages=['Resource practice','Resources + equation','Equation only'];
let mastery=null, masteryPending=null;
function masteryStats(k){
 let rows=history.filter(r=>r.masterySkill===masterySkills[k].name&&Number.isInteger(r.masteryStageAfter));
 let last=rows.at(-1);return {stage:Math.max(0,Math.min(3,last?.masteryStageAfter??0)),streak:last?.masteryStreak??0,assisted:last?.masteryAssistedRun??0,rows};
}
function masteryRecommend(){let k=masterySkills.findIndex((_,i)=>masteryStats(i).stage<3);return k<0?masterySkills.length-1:k;}
function masteryRefresh(){
 let host=$('masterySkills');host.replaceChildren();
 masterySkills.forEach((s,k)=>{let p=masteryStats(k),item=document.createElement('div');item.className='masterySkill';let label=document.createElement('strong');label.textContent=s.name;let info=document.createElement('span');info.textContent=p.stage===3?'Independent evidence earned':`${masteryStages[p.stage]} · ${p.streak}/2 fresh contracts`;let bar=document.createElement('div');bar.className='masteryBar';for(let i=0;i<3;i++){let segment=document.createElement('span');segment.className=i<p.stage?'earned':i===p.stage?'current':'';bar.append(segment)}item.append(label,info,bar);host.append(item)});
 let k=masteryRecommend();$('masteryRecommend').textContent=masterySkills.every((_,i)=>masteryStats(i).stage===3)?'All skill tracks have independent practice evidence. Continue mixed review.':`Recommended: ${masterySkills[k].name}`;
 $('masterySession').hidden=!mastery;$('masterySupport').disabled=!mastery||mastery.completed||mode===0;$('masteryNext').hidden=!mastery?.completed;$('masteryStop').hidden=!mastery;
 if(mastery){$('masterySessionTitle').textContent=`${masterySkills[mastery.k].name} / ${masteryStages[mastery.stage]}`;$('masterySessionNote').textContent=mastery.completed?mastery.result:mastery.help?'Support used. Finish the contract to practice; it will not count as unassisted evidence.':'Solve by balancing both sides and confirm x. Two fresh, unassisted contracts at each stage unlock the next stage.';}
}
function masteryStart(k){
 const p=masteryStats(k),stage=Math.min(2,p.stage),list=masterySkills[k].missions;
 let recent=new Set(history.filter(r=>r.masterySkill===masterySkills[k].name).slice(-80).map(r=>r.masteryKey));
 let chosen,contract,key;
 for(let j=0;j<100;j++){chosen=list[rand(0,list.length-1)];contract=makeContract(levels[chosen],true);key=masteryKey(contract);if(!recent.has(key))break;}
 masteryPending={k,stage,chosen,contract,key,help:false,completed:false,answerChecks:0};load(chosen,true);$('algebra').scrollIntoView({block:'start',behavior:'smooth'});
}
function masteryKey(c){return JSON.stringify([c.values,c.packs]);}
function masteryContract(i){return masteryPending?.chosen===i?masteryPending.contract:null;}
function masteryOnLoad(){mastery=masteryPending;masteryPending=null;if(mastery){mode=mastery.stage;render();message('Training contract: '+masteryStages[mode]+'. You can request support at any time.');}masteryRefresh();}
function masteryHelp(){if(mastery&&!mastery.completed){mastery.help=true;masteryRefresh();}}
function masteryView(next){if(mastery&&next<mastery.stage)masteryHelp();else masteryRefresh();}
function masteryAnswerCheck(){if(mastery&&!mastery.completed){mastery.answerChecks++;if(!isolated(v))masteryHelp();}}
function masteryRecord(r){
 if(!mastery||mastery.completed)return;let m=mastery,p=masteryStats(m.k),stage=m.stage;
 let repeat=p.rows.some(row=>row.masteryKey===m.key&&row.masteryStage===stage&&row.masteryEvidence==='Unassisted');
 let clean=!m.help&&hints===0&&errors===0&&m.answerChecks===1&&mode>=stage;
 let evidence=clean?(repeat?'Repeated contract':'Unassisted'):'Supported';
 let next=p.stage,streak=p.streak,assisted=p.assisted;
 if(next<3){if(evidence==='Unassisted'){streak++;assisted=0;if(streak>=2){next++;streak=0;}}else if(evidence==='Supported'){streak=0;assisted++;if(assisted>=2){next=Math.max(0,next-1);assisted=0;}}}
 Object.assign(r,{masterySkill:masterySkills[m.k].name,masteryStage:stage,masteryKey:m.key,masteryEvidence:evidence,masteryStageAfter:next,masteryStreak:streak,masteryAssistedRun:assisted,masteryAnswerChecks:m.answerChecks});
 m.completed=true;m.result=evidence==='Unassisted'?(next===3?'Independent practice evidence earned!':next>stage?'New training stage unlocked: '+masteryStages[next]:'Fresh unassisted contract recorded.') : evidence==='Repeated contract'?'Solved again. Repeats do not count as new evidence.':'Practice completed with support. You can keep practicing at your recommended stage.';
}
function masteryReport(){let host=$('masteryReport');host.replaceChildren();let h=document.createElement('h3');h.textContent='Mastery training evidence';host.append(h);let p=document.createElement('p');p.textContent='Independent evidence means two distinct equation-only contracts solved through equal operations without hints, easier views, or failed checks. This is not a validated mastery assessment.';host.append(p);let t=document.createElement('table'),head=document.createElement('tr');for(let s of ['Skill','Recommended stage','Unassisted symbolic','Supported','Completed']){let th=document.createElement('th');th.textContent=s;head.append(th)}t.append(head);masterySkills.forEach((s,k)=>{let st=masteryStats(k),tr=document.createElement('tr');let count=new Set(st.rows.filter(r=>r.masteryStage===2&&r.masteryEvidence==='Unassisted').map(r=>r.masteryKey)).size;for(let x of [s.name,st.stage===3?'Independent evidence earned':masteryStages[st.stage],count,st.rows.filter(r=>r.masteryEvidence==='Supported').length,st.rows.length]){let td=document.createElement('td');td.textContent=x;tr.append(td)}t.append(tr)});host.append(t);}
function setupMastery(){
 masterySkills.forEach((s,k)=>{let o=document.createElement('option');o.value=k;o.textContent=s.name;$('masteryFocus').append(o)});
 $('masteryStart').onclick=()=>masteryStart($('masteryFocus').value==='auto'?masteryRecommend():Number($('masteryFocus').value));
 $('masteryNext').onclick=()=>{let k=$('masteryFocus').value==='auto'?masteryRecommend():Number($('masteryFocus').value);masteryStart(k)};
 $('masteryStop').onclick=()=>{mastery=null;masteryRefresh();};
 $('masterySupport').onclick=()=>{if(!mastery||mastery.completed)return;masteryHelp();clearDrag();selection=null;abandonWorkshop();mode=Math.max(0,mode-1);render();masteryRefresh();};
 masteryRefresh();
}
