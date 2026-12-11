const fs=require('fs'),vm=require('vm');
let src=fs.readFileSync(require('path').join(__dirname,'Operation-Restart-Draft-06.html'),'utf8').match(/<script>([\s\S]*?)<\/script>/)[1].split("$('save').onclick")[0];
let c=vm.createContext({Math,JSON,console,document:{getElementById:()=>null}});vm.runInContext(src+'\nrender=()=>{};',c);
vm.runInContext(`
let counts={}, layouts=new Set(),wins=0,losses=0;
for(let i=0;i<210;i++){
 S=makeGame(i%2===0);quiz=null;selectedPage=null;let n=S.ids.length;counts[n]=(counts[n]||0)+1;
 if(new Set(Object.values(S.loc).map(q=>q.id)).size!==3+n+S.total||Object.keys(S.zones).length!==S.total||S.total<12||S.total>18)throw Error('layout');
 layouts.add(Object.values(S.loc).map(x=>x.id).join(','));
 go('trader');start();go('science');science1();go('lab');survey();go('science');science2();
 for(let id of shuffle(S.ids)){go('npc:'+id);accept(id);let keys=Object.keys(S.zones).filter(k=>S.zones[k].profile===id);let decoy=keys.find(k=>!S.zones[k].good);go(decoy);while(known().includes(decoy))action(decoy);let seen=S.branches[id].seen.length;action(decoy);if(S.branches[id].seen.length!==seen)throw Error('repeat');for(let k of keys.filter(k=>S.zones[k].good)){go(k);while(known().includes(k))action(k)};go('npc:'+id);finishSpec(id);go('science');submitReports();}
 if(S.stage!=='repair')throw Error('missing report');
 let fail=i%3===0?[]:i%3===1?[S.ids[0]]:S.ids.slice(0,2);
 go('lab');for(let id of S.ids){beginQuiz(id);while(quiz){let q=quiz.questions[quiz.index];answer(q.choices.findIndex(x=>fail.includes(id)?x!==q.correct:x===q.correct))}}
 if(fail.length){if(S.stage!=='penalty')throw Error('penalty');let pass=S.ids.filter(x=>!fail.includes(x));go('npc:'+S.penalty.lead);consult();go('penalty');while(S.penalty.status==='search')penaltyAction();go('npc:'+S.penalty.lead);finishPenalty();
 S=JSON.parse(JSON.stringify(S));quiz=null;go('lab');for(let id of fail){beginQuiz(id);while(quiz){let q=quiz.questions[quiz.index];answer(q.choices.findIndex(x=>i%3===2?x!==q.correct:x===q.correct))}}if(pass.some(id=>S.sections[id].state!=='pass'||S.sections[id].attempts!==1))throw Error('partial progress');
 }
 if(!['report','failure'].includes(S.stage))throw Error('final stage');go('trader');finish();if(S.ending==='win')wins++;else losses++;let len=S.logs.length;finish();if(S.logs.length!==len)throw Error('double reward');
 if(S.logs.some(e=>e.links.some(id=>id>=e.id||!S.logs.find(x=>x.id===id))))throw Error('bad links');
}
console.log({runs:210,counts,layouts:layouts.size,wins,losses});
`,c)
