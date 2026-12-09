'use strict';
(() => {
const fleet = [
{id:'A01',hours:210,pressure:3.1,temp:2.6,event:4,follow:7},
{id:'A02',hours:195,pressure:2.2,temp:3.8,event:6,follow:7},
{id:'A03',hours:490,pressure:0.6,temp:0.1,event:null,follow:7},
{id:'A04',hours:460,pressure:0.2,temp:0.7,event:null,follow:7},
{id:'A05',hours:120,pressure:0.8,temp:0.6,event:null,follow:7},
{id:'A06',hours:330,pressure:0.5,temp:0.2,event:null,follow:3},
{id:'A07',hours:280,pressure:1.1,temp:0.3,event:2,follow:7},
{id:'A08',hours:250,pressure:0.7,temp:0.4,event:null,follow:7}
];
const $ = id => document.getElementById(id);
const timely = v => v.event !== null && v.event >= 1 && v.event <= 7 && v.event <= v.follow;
const unknown = v => v.follow < 7 && (v.event === null || v.event > v.follow);
const score = (v,rule) => rule === 'baseline' ? v.hours : v.pressure + 0.5 * v.temp;
function evaluate(rule,budget) {
const ranked = [...fleet].sort((a,b)=>score(b,rule)-score(a,rule)||a.id.localeCompare(b.id));
const selected = ranked.slice(0,budget);
const caught = selected.filter(timely);
return {ranked, selected, caught:caught.length, missed:3-caught.length,
unknown:selected.filter(unknown).length, unmatched:selected.filter(v=>!timely(v)&&!unknown(v)).length,
lead:caught.map(v=>v.event)};
}
function chart(b,c,budget) {
return '<svg id="comparison-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 240" role="img" aria-labelledby="chart-title chart-description"><title id="chart-title">Timely events caught at equal capacity</title><desc id="chart-description">At capacity '+budget+', baseline catches '+b.caught+' of 3 events; candidate catches '+c.caught+' of 3. All data fictional.</desc><rect width="760" height="240" fill="#fff9ed"/><g font-family="system-ui,sans-serif" fill="#3b2823"><text x="20" y="30" font-size="20">Timely events caught · fictional single cutoff</text><text x="20" y="85">Service-hours rule</text><text x="20" y="155">Signal score</text><path d="M190 45v145h480" stroke="#9f8176" fill="none"/><rect x="190" y="60" width="'+(b.caught*140)+'" height="38" fill="#79584a"/><rect x="190" y="130" width="'+(c.caught*140)+'" height="38" fill="#9d3f29"/><text x="'+(200+b.caught*140)+'" y="85">'+b.caught+' / 3</text><text x="'+(200+c.caught*140)+'" y="155">'+c.caught+' / 3</text><text x="20" y="225">Same '+budget+'-inspection capacity. Caught events are not prevented incidents.</text></g></svg>';
}
function renderReplay() {
const budget=Number($('budget').value), b=evaluate('baseline',budget), c=evaluate('candidate',budget);
$('comparison').innerHTML=chart(b,c,budget);
$('replay-summary').textContent='Capacity '+budget+': baseline '+b.caught+'/3 timely events; candidate '+c.caught+'/3. '+(budget===2?'Default brief policy.':'Exploration only: the completed brief fixes capacity at two.');
$('results').innerHTML=[['Service-hours rule',b],['Signal score',c]].map(([label,r])=>'<tr><th scope="row">'+label+'</th><td>'+r.selected.map(v=>v.id).join(', ')+'</td><td>'+r.caught+'/3</td><td>'+r.missed+'</td><td>'+r.unmatched+'</td><td>'+r.unknown+'</td><td>'+(r.lead.length?r.lead.join(', '):'None')+'</td></tr>').join('');
$('fleet-rows').innerHTML=c.ranked.map(v=>'<tr><th scope="row">'+v.id+'</th><td>'+v.hours+'</td><td>'+v.pressure+'</td><td>'+v.temp+'</td><td>'+score(v,'candidate').toFixed(2)+'</td><td>'+(v.event===null?'None observed':v.event+' days')+'</td><td>'+v.follow+' days</td></tr>').join('');
}
function economy() {
const controls=['cost','work','loss','prevented'].map($);
const values=controls.map(n=>n.valueAsNumber);
if(!controls.every(n=>n.validity.valid)||!values.every(Number.isFinite)) {
$('economics-result').textContent='Enter valid non-negative costs, positive avoidable loss, and a whole incident count.'; return null;
}
const [system,work,loss,prevented]=values, total=system+work;
const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
$('economics-result').textContent=Math.ceil(total/loss)+' avoided incidents to break even. Assumed net value: '+money(prevented*loss-total)+'.';
$('sensitivity').innerHTML=[0,3,6].map(n=>'<tr><th scope="row">'+n+'</th><td>'+money(n*loss-total)+'</td></tr>').join('');
return {basis:'six months; assumptions, not replay estimates',system,work,loss,prevented,breakEven:Math.ceil(total/loss),net:prevented*loss-total};
}
const sampleLog=[
{asset:'A01',cutoff:'Fictional day 0, 18:00',rule:'candidate',rank:1,delivered:'18:05',reviewed:'18:25',status:'Could inspect before dispatch'},
{asset:'A02',cutoff:'Fictional day 0, 18:00',rule:'candidate',rank:2,delivered:'18:05',reviewed:'18:40',status:'No slot before dispatch'}
];
function renderLog() {
const options=['Not reviewed','Could inspect before dispatch','No slot before dispatch','Mandatory work takes priority'];
$('log-rows').innerHTML=sampleLog.map((r,i)=>'<tr><th scope="row">'+r.asset+'</th><td>'+r.delivered+'</td><td>'+r.reviewed+'</td><td><label class="sr-only" for="log-'+i+'">Hypothetical feasibility for '+r.asset+'</label><select id="log-'+i+'">'+options.map(x=>'<option'+(r.status===x?' selected':'')+'>'+x+'</option>').join('')+'</select></td></tr>').join('');
sampleLog.forEach((r,i)=>$('log-'+i).addEventListener('change',e=>{r.status=e.target.value;}));
}
function download(blob,name) {
const url=URL.createObjectURL(blob), a=document.createElement('a');
a.href=url; a.download=name; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
}
$('budget').addEventListener('change',renderReplay);
['cost','work','loss','prevented'].forEach(id=>$(id).addEventListener('input',economy));
$('export-log').addEventListener('click',()=>{
const assumptions=economy();
if(!assumptions) { $('export-status').textContent='Fix the economics inputs before exporting.'; return; }
const budget=Number($('budget').value), metrics=rule=>{const {ranked,selected,...r}=evaluate(rule,budget); return {...r,inspectionList:selected.map(v=>v.id)};};
download(new Blob([JSON.stringify({fictional:true,version:'northbank-v1',stage:'teaching-only',capacity:budget,
replay:{baseline:metrics('baseline'),candidate:metrics('candidate')},assumptions,
sampleSilentLog:{capacity:2,independentOfReplayExplorer:true,records:sampleLog},
limitations:['No prevented incidents measured','No operational work orders','Page-memory annotations only']},null,2)],{type:'application/json'}),'northbank-fictional-session.json');
$('export-status').textContent='Fictional session downloaded. Reloading resets these annotations.';
});
$('export-chart').addEventListener('click',()=>download(new Blob([$ ('comparison-svg').outerHTML],{type:'image/svg+xml'}),'northbank-fictional-comparison.svg'));
$('reset').addEventListener('click',()=>{ $('budget').value='2'; ['6000','1500','2500','3'].forEach((v,i)=>$(['cost','work','loss','prevented'][i]).value=v); sampleLog[0].status='Could inspect before dispatch'; sampleLog[1].status='No slot before dispatch'; renderReplay();economy();renderLog();$('export-status').textContent='Fictional defaults restored.';});

const scenes=[
{title:'Start with a decision',lines:['Which two buses should the planner inspect?','Northbank Transit is entirely fictional.'],kind:'decision'},
{title:'A warning creates a window',lines:['Alert → inspection → possible disruption','Useful warning: 1–7 days, with a feasible shop slot.'],kind:'timeline'},
{title:'Compare at the same capacity',lines:['Baseline: 0 of 3 timely events. Candidate: 2 of 3.','Eight invented buses. One cutoff. No model validation.'],kind:'chart'},
{title:'Timely does not mean prevented',lines:['The replay measures a chance to act.','A silent pilot measures feasibility; a controlled trial tests impact.'],kind:'stages'},
{title:'Test the economics',lines:['Six-month added cost: $7,500. Avoidable loss: $2,500.','Three actually avoided incidents break even; prevention is unmeasured.'],kind:'economics'},
{title:'Make the evidence reusable',lines:['Export the chart, assumptions and fictional action log.','Predictive Analytics Playbook · John Miller · Jay Plus One'],kind:'finish'}
];
let sceneIndex=0, timer=null, frameTimer=null, recorder=null, recording=false;
const canvas=$('explainer'), ctx=canvas.getContext('2d');
function wrap(text,x,y,maxWidth,lineHeight,font) {
ctx.font=font;let line='';let row=y;
for(const word of text.split(' ')){const next=line?line+' '+word:word;if(ctx.measureText(next).width>maxWidth&&line){ctx.fillText(line,x,row);row+=lineHeight;line=word;}else line=next;}
if(line)ctx.fillText(line,x,row);return row+lineHeight;
}
function draw() {
const s=scenes[sceneIndex]; ctx.fillStyle='#3b2823';ctx.fillRect(0,0,1280,720);
ctx.fillStyle='#ffac8e';ctx.font='bold 22px sans-serif';ctx.fillText('JAY PLUS ONE  /  FICTIONAL FIELD LAB',70,65);
ctx.fillStyle='#fff9ed';wrap(s.title,70,155,1140,64,'bold 52px sans-serif');
if(s.kind==='timeline'){
ctx.strokeStyle='#ffac8e';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(160,350);ctx.lineTo(1110,350);ctx.stroke();
['Alert','Inspect','Possible failure'].forEach((label,i)=>{const x=160+i*475;ctx.fillStyle='#ffac8e';ctx.beginPath();ctx.arc(x,350,13,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fff9ed';ctx.font='26px sans-serif';ctx.textAlign='center';ctx.fillText(label,x,410);ctx.textAlign='left';});
} else if(s.kind==='chart'){
ctx.fillStyle='#fff9ed';ctx.font='28px sans-serif';ctx.fillText('Baseline  0/3',100,290);ctx.fillText('Candidate  2/3',100,390);
ctx.fillStyle='#ffac8e';ctx.fillRect(390,345,560,60);ctx.strokeStyle='#fff9ed';ctx.lineWidth=2;ctx.strokeRect(390,245,840,60);
} else if(s.kind==='economics'){
ctx.fillStyle='#ffac8e';ctx.font='bold 100px sans-serif';ctx.fillText('3',80,370);
ctx.fillStyle='#fff9ed';ctx.font='34px sans-serif';ctx.fillText('avoided incidents to break even',180,355);
} else {
const labels=s.kind==='decision'?['Choose target','Reserve capacity','Name the actor']:s.kind==='stages'?['Replay: timely?','Silent: feasible?','Trial: causal?']:['Brief + demo','Chart + log','Video + script'];
labels.forEach((label,i)=>{ctx.fillStyle='#694a3d';ctx.fillRect(70+i*390,270,360,120);ctx.fillStyle='#fff9ed';ctx.font='26px sans-serif';ctx.fillText(label,90+i*390,340);});
}
ctx.fillStyle='#fff9ed';let y=510;for(const line of s.lines)y=wrap(line,70,y,1130,38,'28px sans-serif')+8;
ctx.fillStyle='#ffac8e';ctx.fillRect(70,665,(sceneIndex+1)*190,6);
$('scene-caption').textContent=(sceneIndex+1)+'/6 — '+s.title+'. '+s.lines.join(' ');
}
function stopPlayback(){if(timer){clearInterval(timer);timer=null;} $('play').textContent='Play 36-second walkthrough';}
function controls(disabled){['play','previous','next'].forEach(id=>$(id).disabled=disabled);}
$('previous').addEventListener('click',()=>{stopPlayback();sceneIndex=(sceneIndex+5)%6;draw();});
$('next').addEventListener('click',()=>{stopPlayback();sceneIndex=(sceneIndex+1)%6;draw();});
$('play').addEventListener('click',()=>{if(timer){stopPlayback();return;}sceneIndex=0;draw();$('play').textContent='Pause walkthrough';timer=setInterval(()=>{if(sceneIndex===5){stopPlayback();return;}sceneIndex++;draw();},6000);});
$('record').addEventListener('click',()=>{
if(recording)return;
if(!canvas.captureStream || typeof MediaRecorder==='undefined') {$('video-status').textContent='Video recording is unavailable in this browser. Use the walkthrough and linked production script.';return;}
stopPlayback();
const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(type=>MediaRecorder.isTypeSupported(type));
if(!mime){$('video-status').textContent='WebM recording is unavailable here. Use the production script or another browser.';return;}
let stream; const chunks=[];
function cleanup(){clearInterval(timer);clearInterval(frameTimer);timer=null;frameTimer=null;if(stream)stream.getTracks().forEach(t=>t.stop());recording=false;controls(false);$('record').disabled=false;}
try{
stream=canvas.captureStream(30); recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:2500000});
recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
recorder.onstop=()=>{cleanup();const blob=new Blob(chunks,{type:mime});if(blob.size){download(blob,'predictive-analytics-fictional-walkthrough.webm');$('video-status').textContent='Captioned video downloaded (36 seconds, no audio). See the script for narration.';}else{$('video-status').textContent='No video was produced. Use the walkthrough or production script.';}};
recorder.onerror=()=>{cleanup();$('video-status').textContent='Recording failed. Use the walkthrough or production script.';};
recording=true;controls(true);$('record').disabled=true;sceneIndex=0;draw();recorder.start();frameTimer=setInterval(()=>ctx.drawImage(canvas,0,0),100);$('video-status').textContent='Recording scene 1 of 6. Keep this tab visible for 36 seconds.';
timer=setInterval(()=>{if(sceneIndex===5){clearInterval(timer);timer=null;recorder.stop();return;}sceneIndex++;draw();$('video-status').textContent='Recording scene '+(sceneIndex+1)+' of 6. Keep this tab visible.';},6000);
}catch(e){cleanup();$('video-status').textContent='Recording could not start. Use the walkthrough or production script.';}
});
renderReplay();economy();renderLog();draw();
})();
