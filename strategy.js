'use strict';
// Strategy contracts use the same linear model as the original balancing board.
const strategyLevels=[
 {name:'The Merchant Exchange',skill:'Fair trade',scenario:'Two merchants offer different bundles of identical siege engines and gold. Set a fair price for each engine so neither merchant loses value.',labels:['Merchant of the West','Merchant of the East'],unit:'siege engine',fixed:[3,4,1,14],make:()=>{let x=rand(3,9),c=rand(1,2),a=c+rand(1,3),b=rand(1,6);return [a,b,c,b+(a-c)*x]}},
 {name:'The Mountain Toll',skill:'Supply budget',scenario:'The mountain guild demands a fixed toll plus a fee for every wagon. Allocate the exact fee so the caravan spends its entire budget without overspending.',labels:['Guild invoice','Caravan treasury'],unit:'wagon fee',fixed:[4,3,0,27],make:()=>{let x=rand(3,9),a=rand(2,5),b=rand(2,7);return [a,b,0,a*x+b]}},
 {name:'The Broken Supply Line',skill:'Debt and reserves',scenario:'The northern convoy lost gold and must repay a debt. Set the value of each surviving supply cart so its net reserves match the southern convoy.',labels:['Northern convoy','Southern convoy'],unit:'supply cart',fixed:[4,-5,2,9],make:()=>{let x=rand(4,9),c=rand(1,2),a=c+rand(2,3),b=-rand(2,7);return [a,b,c,b+(a-c)*x]}},
 {name:'The Rival Quartermasters',skill:'Reversed comparison',scenario:'The eastern commander has more identical squads but less loose gold. Negotiate an equal supply allowance per squad so both commanders receive the same total support.',labels:['Western army','Eastern army'],unit:'squad allowance',fixed:[2,21,5,3],make:()=>{let x=rand(3,9),a=rand(1,3),c=a+rand(1,3),d=rand(0,4);return [a,d+(c-a)*x,c,d]}},
 {name:'The Relief Expedition',skill:'Equal shares',scenario:'A relief shipment must be divided among identical outposts. Allocate the same amount to every outpost until all the available gold is committed.',labels:['Outpost allocation','Relief treasury'],unit:'outpost allowance',fixed:[5,0,0,40],make:()=>{let x=rand(3,9),a=rand(2,6);return [a,0,0,a*x]}},
 {name:'The Winter Treaty',skill:'Mixed strategic reasoning',scenario:'Two kingdoms negotiate a winter defense treaty. Each has equipment and either gold reserves or debt. Choose a common equipment value that makes the net offers equal.',labels:['Highland kingdom','Valley kingdom'],unit:'equipment unit',fixed:[2,-2,5,-20],make:()=>{let x=rand(3,9),a=rand(1,5),c=rand(1,5);if(a===c)c=c===5?4:c+1;let b=rand(-6,6);return [a,b,c,b+(a-c)*x]}}
].map(l=>({...l,strategy:true,brief:l.scenario}));
let strategic=null;
function strategyReset(){
 const l=levels[idx];strategic=l.strategy?{price:1,attempts:[],hints:0,verified:false,board:false}:null;
 $('strategy').hidden=!strategic;$('algebra').hidden=!!strategic;$('defense').hidden=!!strategic;
 if(!strategic)return;
 $('strTitle').textContent=l.name;$('strBrief').textContent=l.scenario;$('strUnit').textContent=l.unit;
 $('strFeedback').textContent='Set a common allocation, then send a proposal. Compare the two results and revise your plan.';
 $('strFeedback').className='feedback';$('strReveal').hidden=true;$('strHint').disabled=false;$('strCheck').disabled=false;
 $('strDeploy').disabled=false;$('strPractice').disabled=false;$('strHistory').replaceChildren();$('strTotals').hidden=true;
 strategyRender();
}
function strategyRender(){
 if(!strategic)return;const l=levels[idx],s=strategic;
 $('strPrice').textContent=s.price+' gold';$('strMinus').disabled=s.verified||s.price<=1;$('strPlus').disabled=s.verified||s.price>=15;
 $('strPool').replaceChildren(...Array.from({length:s.price},()=>strToken('coin','1')));
 $('strOffers').replaceChildren(...[0,1].map(side=>{
  const a=original[side*2],b=original[side*2+1],card=document.createElement('article');card.className='strOffer '+(side?'strEast':'');
  let h=document.createElement('h3');h.textContent=l.labels[side];card.append(h);
  let units=document.createElement('div');units.className='strUnits';
  for(let i=0;i<a;i++){let u=document.createElement('div');u.className='strUnit';let tower=strToken('towerTile','?');tower.setAttribute('aria-hidden','true');let coins=document.createElement('div');coins.className='strMiniCoins';for(let k=0;k<s.price;k++)coins.append(strToken('coin',''));let t=document.createElement('small');t.textContent=s.price+' gold';u.append(tower,coins,t);units.append(u)}
  if(!a){let p=document.createElement('p');p.textContent='Fixed treasury — no variable charges';units.append(p)}card.append(units);
  let label=document.createElement('p');label.className='strReserveLabel';label.textContent=b<0?`Debt to repay: ${-b} gold`:b>0?`Fixed gold: ${b}`:'No additional gold';card.append(label);
  let reserve=document.createElement('div');reserve.className='strReserve';for(let i=0;i<Math.min(Math.abs(b),24);i++)reserve.append(strToken('coin'+(b<0?' negative':''),b<0?'−1':'1'));if(Math.abs(b)>24){let t=document.createElement('span');t.textContent=`+ ${Math.abs(b)-24} more ${b<0?'debt':'gold'}`;reserve.append(t)}card.append(reserve);return card;
 }));
}
function strToken(cls,t){let el=document.createElement('span');el.className=cls;el.textContent=t;el.setAttribute('aria-hidden','true');return el}
function strategyPrice(delta){if(!strategic||strategic.verified)return;strategic.price=Math.max(1,Math.min(15,strategic.price+delta));strategyRender();if(strategic.attempts.length){$('strFeedback').textContent='Allocation adjusted. Send the new proposal to compare both totals.';$('strFeedback').className='feedback';$('strTotals').hidden=true}}
function strategyTotals(p){return [original[0]*p+original[1],original[2]*p+original[3]]}
function strategyCheck(){
 if(!strategic||strategic.verified)return;let s=strategic,p=s.price,[a,b]=strategyTotals(p);let d=a-b;
 s.attempts.push({price:p,left:a,right:b});
 $('strTotals').hidden=false;$('strLeftTotal').textContent=a+' gold';$('strRightTotal').textContent=b+' gold';$('strGap').textContent=d===0?'Balanced!':`${Math.abs(d)} gold difference`;
 let li=document.createElement('li');li.textContent=`${p} gold each → ${a} versus ${b} (${d===0?'equal':Math.abs(d)+' apart'})`;$('strHistory').prepend(li);while($('strHistory').children.length>8)$('strHistory').lastChild.remove();
 if(d!==0){$('strFeedback').textContent=`${levels[idx].labels[d>0?0:1]} has ${Math.abs(d)} gold more. Adjust the common allocation and test again.`;$('strFeedback').className='feedback';return}
 s.verified=true;$('strCheck').disabled=true;$('strHint').disabled=true;strategyRender();$('strFeedback').textContent=`Agreement reached. Each ${levels[idx].unit} is worth ${p} gold. You solved the strategic problem.`;$('strFeedback').className='feedback good';
 $('strEquation').textContent=eq(original);$('strSolution').textContent=`x = ${p}  •  Both sides total ${a} gold`;
 $('strConnection').textContent=`The unknown x represents the common ${levels[idx].unit} value. Each group of identical units contributes its quantity multiplied by x; fixed gold is added and debt is subtracted. Your fair allocation makes the two expressions equal.`;
 $('strReveal').hidden=false;
}
function strategyHint(){if(!strategic||strategic.verified)return;strategic.hints++;let s=strategic,delta=original[0]-original[2],last=s.attempts.at(-1);let side=delta>0?0:1;
 let hint=`Every extra gold per ${levels[idx].unit} increases ${levels[idx].labels[side]}'s total by ${Math.abs(delta)} gold more than the other side.`;
 if(last){let diff=last.left-last.right;hint+=` Your last proposal was ${last.price} gold. Try ${diff*delta>0?'decreasing':'increasing'} it.`}else hint+=' Send a proposal to see which side is ahead.';
 $('strFeedback').textContent=hint;$('strFeedback').className='feedback';}
function strategyBoard(){if(!strategic?.verified||solved)return;strategic.board=true;$('algebra').hidden=false;$('strPractice').disabled=true;$('strDeploy').disabled=true;mode=1;render();message('You found the value through strategy. Now isolate one tower using the same moves, then confirm your answer.','good');$('algebra').scrollIntoView({behavior:'smooth',block:'start'})}
function strategyDeploy(){if(!strategic?.verified||solved||strategic.board)return;completeContract('strategy');$('strDeploy').disabled=true;$('strPractice').disabled=true}
function strategyMetrics(){return strategic?{strategyAttempts:strategic.attempts.length,strategyHints:strategic.hints,strategyBoard:strategic.board?'Yes':'No'}:{}}
function setupStrategy(){
 $('strMinus').onclick=()=>strategyPrice(-1);$('strPlus').onclick=()=>strategyPrice(1);$('strCheck').onclick=strategyCheck;$('strHint').onclick=strategyHint;$('strPractice').onclick=strategyBoard;$('strDeploy').onclick=strategyDeploy;
}
