'use strict';
const el = id=>document.getElementById(id);
const safe = v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const pad = n=>String(n).padStart(2,'0');
const btn=(a,txt,cls='',extra='')=>`<button type="button" class="${cls}" data-action="${a}" ${extra}>${txt}</button>`;
const pick=(name,j,text,active,cls='')=>btn(name+':'+j,text,cls,`aria-pressed="${active===j}"`);
function line(label,title,body,sub=''){
  return `<div class="intro"><div class="overline">${pages[at][0]}<span></span>${label}</div><h1>${title}</h1>${sub?`<p class="subtitle">${sub}</p>`:''}</div>${body}`;
}
const answerBox=(label,text)=>`<div class="note"><span class="label">${label}</span><p>${text}</p></div>`;
const group=(label,buttons)=>`<div class="buttons" role="group" aria-label="${label}">${buttons}</div>`;
const field=(label,key,v,rows=2,placeholder='')=>`<label class="field">${label}<textarea data-field="${key}" rows="${rows}" placeholder="${safe(placeholder)}">${safe(v)}</textarea></label>`;
const options=(list,v)=>list.map((txt,j)=>`<option value="${j}" ${j===v?'selected':''}>${safe(txt)}</option>`).join('');
const select=(label,key,list,v)=>`<select aria-label="${label}" data-select="${key}">${options(list,v)}</select>`;
const details=(label,inside)=>`<details><summary>${label}</summary>${inside}</details>`;
function quoteArt(){
  // The repeated contours echo the opening and closing quotation marks.
  const repeat=Array.from({length:13},(_,j)=>`<use href="#pair" transform="translate(${j*3.6} ${j*3.6})"/>`).join('');
  return `<svg class="art" aria-hidden="true" focusable="false" viewBox="0 0 450 430"><defs>
    <path id="comma" d="M121 0C49 23 0 84 0 150C0 194 25 222 64 222C101 222 129 195 129 160C129 124 101 101 69 101C64 101 58 102 52 104C61 70 86 42 130 19Z"/>
    <g id="pair"><use href="#comma"/><use href="#comma" x="143"/></g></defs>
    <g stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" fill="var(--paper)">
    <g transform="translate(6 5) scale(.76)" color="var(--red)">${repeat}<use href="#pair" x="46.8" y="46.8" fill="currentColor"/></g>
    <g transform="translate(444 425) rotate(180) scale(.76)" color="var(--ink)">${repeat}<use href="#pair" x="46.8" y="46.8" fill="currentColor"/></g>
    </g></svg>`;
}
function contents(){
  return ['Setup','Rehearsal','Review','Practice'].map(part=>`<div class="index-section"><span class="label">${part}</span>
      ${pages.map(([phase,name],j)=>part===phase?btn('go:'+j,`<span class="mono">${pad(j+1)}</span> ${name}`,'item',j===at?'aria-current="page"':''):'').join('')}</div>`).join('');
}
function modal(title,contents){
  const d=el('drawer');
  d.innerHTML=`<div class="line modal-head"><h2 id="dialog-title">${title}</h2>${btn('cancel','Close','outline')}</div><div class="modal-body">${contents}</div>`;
  if(!d.open){lastModalTrigger=document.activeElement;d.showModal();}
  d.scrollTop=0;
}
function closeModal(){
  if(el('drawer').open){el('drawer').close();lastModalTrigger?.focus({preventScroll:true});}
}
function notify(message){
  el('toast').textContent=message;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>el('toast').textContent='',2600);
}
async function copyText(text){
  let done=false;
  try{await navigator.clipboard.writeText(text);done=true;}catch{
    const tmp=document.createElement('textarea');
    tmp.value=text;tmp.className='offscreen';document.body.append(tmp);
    tmp.focus();tmp.select();
    try{done=document.execCommand('copy');}catch{}
    tmp.remove();
  }
  if(done)notify('Copied to clipboard');
  else{
    modal('Copy the text',`<p>Select the text and copy it using your device’s copy command.</p><textarea id="manual" rows="12" readonly>${safe(text)}</textarea>`);
    el('manual').select();
  }
}
function download(name,text){
  const link=document.createElement('a');
  link.download=name+(name.endsWith(".csv")?"":".md");
  link.href=URL.createObjectURL(new Blob([text],{type:name.endsWith(".csv")?"text/csv;charset=utf-8":"text/markdown;charset=utf-8"}));
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),2500);
}
function draw(stay=false){
  const [,name,render,next]=pages[at];
  document.title=at===0?'Test Marketing Messages with AI Agents · Lance Carroll':name+' · Lance Carroll';
  el('identity').textContent='Lance Carroll';
  el('counter').innerHTML=`<strong>${pad(at+1)}</strong> / ${pages.length}`;
  el('track').innerHTML=pages.map(([group,title],j)=>btn('go:'+j,'','tick'+(j<at?' past':'')+(j>0&&pages[j-1][0]!==group?' divide':''),`title="${safe(title)}" aria-label="Slide ${j+1}, ${safe(title)}" ${j===at?'aria-current="step"':''}`)).join('');
  el('back').hidden=at===0;
  el('back').textContent= 'Back';
  el('forward').textContent= next;
  const region=el('page');

  region.className='slide-'+(at+1)+(stay?'':' enter');
  region.innerHTML=render();if(at===8&&issue<2)el("forward").textContent="Next issue";


  if(!stay){window.scrollTo(0,0);region.focus({preventScroll:true});}
}
function go(index){
  if(index<0||index>=pages.length)return;
  closeModal();at=index;
  draw();
}
function step(delta){
  
  go((at===pages.length-1&&delta===1)?0:at+delta);
}

let at=0,toastTimer,lastModalTrigger;

const split=(a,b)=>`<div class="two"><section class="steps">${a}</section><section class="with-rule">${b}</section></div>`;
const note=answerBox;
const label=x=>`<span class="label">${x}</span>`;
const actions=(...x)=>`<div class="actions">${x.join('')}</div>`;
const file=k=>btn(k,k+'.csv','outline');
const copy=(key,x)=>btn(key,x,'primary');
const code=k=>`<textarea class="code" rows="7" readonly aria-label="Instructions for the agent">${safe(prompts[k])}</textarea>`;
const pair=()=>past.map((x,i)=>note('Subject '+letter(i),'“'+x+'”')).join('');
const lead=x=>`<p class="lead">${x}</p>`;
const fine=x=>`<p class="fine">${x}</p>`;
const choose=(key,list,v)=>group('Choose one answer',list.map((x,i)=>pick(key,i,x,v,'choice')).join(''));
const guesses=['A · Name the topic','B · Invite curiosity','Insufficient evidence'];
let guess=-1,reason='',locked=false,issue=0,first=[],marks=[],picked=[],plan='',evidence='';
const corrected=()=>faults.every((x,i)=>marks[i]===x.key);
const score=()=>faults.filter((x,i)=>first[i]===x.key).length;
const pages=[
['Setup','The challenge',()=>`<div class="cover"><div><div class="overline">Marketing workshop<span></span>20 minutes</div><h1>Test Marketing<br>Messages with<br><em>AI Agents</em></h1><p class="question">Ten subject lines. Two test slots. Which messages will get readers to click through to your report?</p></div>${quoteArt()}</div>`,'Start workshop'],
['Setup','The assignment',()=>line('Your assignment','Build a shortlist you can defend.',split(
 lead('You lead a newsletter for fundraisers. Each year you email subscribers a free report on why donors give again.')+`<p>Your team wants people to click the report link. A subject line can earn attention and still attract few clicks.</p>`+note('Your measure','Unique recipients who click the report link ÷ delivered emails.'),
 note('1 · Build once','Set up a reusable agent that turns subscriber comments into reader profiles and tests each draft against them.')+note('2 · Check its judgment','Replay last year’s campaign with results hidden. Audit a flawed recommendation.')+note('3 · Apply it','Select two new subject lines for a live test and save your brief.')+fine('All campaign data is fictional. Follow the prepared examples here or build along in ChatGPT with workspace agent access.'))),'Build the agent'],
['Setup','Build the agent',()=>line('ChatGPT on the web','Create a Marketing Message Evaluator.',split(
 note('1 · Open the builder','Open Agents in the ChatGPT sidebar or via Explore → Agents. Select Create, then Create agent if prompted. Paste the build instructions and review the configuration.')+note('2 · Set the boundaries','Enable file reading and data analysis for CSV output. Keep access private while testing. Leave sending, web search and scheduling off.')+note('3 · Keep the rules reusable','Save the review method in the agent. Supply the specific campaign and its goal each time you run it. Leave the builder open for Preview.'),
 label('Build instructions')+code('build')+actions(copy('build','Copy build instructions'))+fine('Workspace settings determine available tools. If Agents is unavailable, use the sample outputs in the next steps.'))),'Preview a campaign'],
['Rehearsal','Run a preview',()=>line('Last year’s campaign','Test the agent before you trust it.',split(
 note('1 · Supply only the inputs','Download both files. Add them in the builder for this preview. One contains four subscriber comments collected before the send. The other contains the original two subject lines.')+actions(file('research'),file('archive'))+note('2 · Run the rehearsal','Select Preview and send the request opposite. Keep the resulting file and prediction. The outcome stays outside the agent.')+details('Try a missing metric',`<p>In a separate preview, send this test. The agent should ask for a metric before choosing. If it guesses, strengthen the stop rule and retest.</p>${actions(copy('check','Copy test request'))}`),
 label('Preview request')+code('preview')+actions(copy('preview','Copy preview request'))+fine('The workshop runs locally in your browser. The agent runs in your ChatGPT workspace.'))),'Inspect profiles'],
['Rehearsal','Check profiles',()=>line('Prepared example','Which words support each profile?',split(
 label('research.csv · Fictional subscriber comments')+notes.map((x,i)=>note('R'+(i+1),'“'+x+'”')).join(''),
 lead('A profile describes a reading priority. Trace it back to the original words before you use it.')+note('Topic first · R1 and R2','A clear topic helps a busy reader decide what to save for a meeting. Saving an email doesn’t guarantee a click.')+note('Familiar sender · R3 and R4','These readers make time for updates from trusted senders. We don’t know whether they recognize this newsletter.'))),'Read the output'],
['Rehearsal','Compare reactions',()=>line('Prepared example','A simulated reaction is a hypothesis.',split(
 pair()+`<p>Check the agent’s spreadsheet for one row per reader and subject. With two profiles and two lines, expect four rows.</p>`+actions(file('sample')),
 label('Two simulated reactions to B')+`<blockquote class="pull">“What is this about? I might skip it between calls.”</blockquote><p>Topic first · R1 mentions time pressure. Skipping is an inference.</p><blockquote class="pull">“A quick update? What did I miss?”</blockquote><p>Familiar sender · R3 suggests curiosity. It tells us little about clicking a link.</p>`+note('Sample prediction','A might earn more report clicks because it tells readers what they’ll get. Confidence is low.'))),'Record prediction'],
['Rehearsal','Record prediction',predict,'Reveal results'],
['Rehearsal','Compare results',results,'Inspect the report'],
['Review','Correct the report',audit,'Review corrections'],
['Review','Retest and share',reuse,'Try a new campaign'],
['Practice','Select two drafts',practice,'Prepare test brief'],
['Practice','Save your brief',finish,'Return to opening']
];
function predict(){
 return line('Before the reveal','Which line will earn more report clicks?',split(
 pair()+fine('The list was split randomly. The sender, email body and send time were identical. Outcomes are fictional.'),
 locked?note('Recorded prediction',guesses[guess])+note('Reason',safe(reason))+fine('Your original entry stays fixed for this session. Reload to start over.'):
 label('Record your agent’s prediction or the sample’s')+choose('guess',guesses,guess)+field('What evidence or uncertainty explains it?','reason',reason,2,'Cite a comment or name missing evidence.')+fine('Reveal results locks this entry.')))
}
function results(){
 if(!locked)return line('Rehearsal','Record a prediction first.',copy('go:6','Record prediction'));
 return line('Fictional results · Last year','B earned more opens. A earned more clicks.',split(
 `<table><caption>Rates use all delivered emails as the denominator.</caption><thead><tr><th>Measure</th><th>A</th><th>B</th></tr></thead><tbody><tr><th>Delivered</th><td>5,000</td><td>5,000</td></tr><tr><th>Unique opens</th><td>1,400 · 28%</td><td>1,750 · 35%</td></tr><tr><th>Report clicks</th><td>210 · 4.2%</td><td>145 · 2.9%</td></tr></tbody></table>`+actions(file('outcomes')),
 note('Recorded · '+guesses[guess],safe(reason))+`<p>${['The direction matched. One hit cannot establish whether the reasoning was sound.','The forecast missed. What evidence linked curiosity about the email to interest in the report?','You withheld judgment. Keep that separate from a correct or incorrect forecast.'][guess]}</p>`+note('What to carry forward','A earned 65 more clicks, a 1.3 percentage point lead. This exercise teaches the comparison method. It cannot validate a model.')+details('Calibrate with your own campaigns','<p>Repeat on several unseen past campaigns. Use only pre-send evidence. Log forecasts, misses and abstentions alongside your team’s usual picks. Compare both methods on the same metric before changing your process.</p>')))
}

function audit(){
 const f=faults[issue],done=marks[issue]===f.key;
 return line('Flawed sample · '+(issue+1)+' of 3','Would you approve this report?',split(
 label('Draft recommendation · Prepared for review')+`<blockquote class="pull">${f.claim}</blockquote>`+details('Review subscriber evidence',notes.map((x,i)=>note('R'+(i+1),x)).join(''))+details('Review the campaign goal and results','<p>Goal · unique report clicks per delivered email. A earned 4.2% and B earned 2.9%. Open rates were 28% and 35% respectively.</p>'),
 label('Choose the edit you would make')+(done?note('Correction accepted',f.why)+note('Revised text',f.fix)+actions(copy('next',issue<2?'Next issue':'Review corrections')):choose('mark',f.options,marks[issue])+(marks[issue]===undefined?fine('Check the evidence before you decide.'):note('Try again',['Which comment explicitly mentions price?','Do both labels rely on the same evidence?','Which action did the campaign aim to increase?'][issue])))))
}
function reuse(){
 return line('Team setup','Make the correction stick.',split(
 note('1 · Rerun the review','In Preview, give the agent the flawed report and ask it to audit the reasoning. Confirm it removes the paywall claim, merges duplicate profiles and compares clicks.')+actions(copy('bad','Copy flawed report'),btn('audit','Copy audit request','outline'))+note('2 · Check a second case','Run the missing-metric test in a separate preview. If the agent still chooses a winner, revise its instructions and retry.')+actions(btn('check','Copy missing-metric test','outline')),
 note('3 · Prepare for reuse','Remove rehearsal files. Use approved, anonymized sources for each new run. Test again after changing the inputs. Select Create when the agent passes.')+note('4 · Set team access','Under Channels → ChatGPT, start with Private to me. An organization link allows anyone in the workspace with the link to use the agent. Check source permissions and assign an owner before sharing.')+details('Your corrected brief',faults.map(x=>note(x.title,x.fix)).join(''))+fine('Only the campaign owner approves a send. The agent produces a shortlist.')))
}
const angles=['why donors return','a quick team update','a visual summary','a change in donor behavior','a report release','donors’ own answers','a meeting takeaway','a report preview','why donors return','an update on repeat giving'];
const similar={
 AI:'Both lines promise to explain why donors return. Try A with C to compare an explanation with a visual summary.',
 EH:'Both lines announce a report without a specific finding. Try E with G to compare an announcement with a practical use.',
 BJ:'Both lines frame the email as an update. Try B with F to compare a general update with a question about donor responses.'
};
function feedback(){
 if(picked.length!==2)return note('Your decision','Choose two lines that test different ideas. Select again to remove a choice. You can also practice here without running an agent.');
 const key=picked.map(letter).sort().join('');
 if(similar[key])return note('Similar ideas · '+key.split('').join(' and '),similar[key]+' Keep this pair if you want to test wording alone.');
 const [a,b]=picked;
 return note('Compare the appeal',letter(a)+' emphasizes '+angles[a]+'. '+letter(b)+' emphasizes '+angles[b]+'. Which difference might change who clicks? Consider what else varies between the lines.');
}
function practice(){
 return line('This year’s campaign','Pick two messages to test.',split(
 lead('The new donor report includes a survey, three findings and three charts. The goal is still report clicks.')+`<p>Give your evaluator drafts.csv and research.csv. Last year’s comments may be dated. Ask what might have changed.</p>`+actions(file('drafts'),file('research'))+actions(copy('batch','Copy new assignment'))+'<div role="status">'+feedback()+'</div>',
 label(picked.length+' of 2 selected')+`<div class="shortlist">${nextLines.map((x,i)=>pick('pick',i,letter(i)+'　'+x,picked.includes(i)?i:-1,'choice')).join('')}</div>`))
}
function finish(){
 return line('Your test brief','What would this test tell you?',split(
 picked.map((j,i)=>note('Test '+letter(i)+' · Draft '+letter(j),nextLines[j])).join('')+(similar[picked.map(letter).sort().join('')]?fine('These lines have similar appeals. Explain which wording difference you want to isolate or go back to change your pair.'):'')+note('Test design','Randomly split the audience. Hold sender, time and body constant. Compare unique report clicks per delivery. Use opens to investigate the result.')+fine('Report audit · '+score()+' of 3 correct on the first attempt. All three issues corrected.'),
 field('Which difference do you expect to affect clicks, and why?','plan',plan,3)+field('Cite a research row. What assumption still needs checking?','evidence',evidence,3,'R1, R2, R3 or R4')+actions(copy('save','Download test brief'))+fine('Save before reloading. The file includes your decisions, corrections and reusable instructions.')))
}
const guide=[
 ['Setup · 4 minutes','Define the metric before showing the drafts. Use the sample path for a 20-minute lesson. Allow extra time for live builds. Confirm agent creation permissions and file tools in advance.'],
 ['Rehearsal · 6 minutes','Have each learner record the agent’s prediction and evidence before revealing results. The fictional rates teach a method. Score their interpretation separately from the forecast.'],
 ['Review · 5 minutes','Collect first-attempt corrections out of three. Require all three fixes before reuse. If learners miss the metric, have them calculate both click rates from counts.'],
 ['Practice · 5 minutes','Review the saved brief. Award one point each for contrasting drafts, a cited comment, a falsifiable hypothesis and a limitation. Target 4/4. Ask learners to revise missing items.'],
 ['Verify the live build','Ask for a demonstration using new files. Check one row per profile and message, valid citations, a pause on missing metrics and appropriate access. A sample-only completion does not verify agent setup.'],
 ['Two weeks later','Ask how many participants reused the agent on a new campaign. Divide confirmed repeat users by participants with access and report nonresponses separately. Ask what they changed or rejected and why.'],
 ['Improve the lesson','Use approved aggregate usage data when available. Compare first-attempt errors and repeat use by cohort. Revise the most-missed example, then retest. Keep learner records outside this page.']
];
const bad=()=>faults.map(x=>x.claim).join('\n')+'\nFictional outcomes\n'+files.outcomes;
const brief=()=>`# Marketing Message Evaluator · Practice brief
Fictional rehearsal. Forecast: ${guesses[guess]} — ${reason}
Click rates: A 4.2%, B 2.9%. First-pass audit: ${score()}/3

${faults.map((f,i)=>f.title+' — first choice: '+f.options[first[i]]+'\nCorrection: '+f.fix).join('\n\n')}

## New test
${picked.map((j,i)=>letter(i)+' — '+nextLines[j]).join('\n')}
Hypothesis: ${plan}
Evidence and uncertainty: ${evidence}

Randomize recipients. Keep sender, time and body constant. Compare unique report clicks per delivery. Treat opens as secondary. The campaign owner approves the send.

## Agent setup
${prompts.build}

## Preflight
${prompts.check}

## Review
${prompts.audit}

## New campaign request
${prompts.batch}`;
function kit(){
 return note('1 · Configure', 'Paste into the workspace agent builder.')+actions(copy('build','Copy build instructions'))+note('2 · Rehearse','Use these two inputs in Preview.')+actions(file('research'),file('archive'),copy('preview','Copy request'))+actions(file('sample'),...(locked?[file('outcomes')]:[]))+note('3 · Review','Check the recommendation after the reveal.')+actions(...(locked?[btn('bad','Copy flawed report','outline')]:[]),copy('audit','Copy audit request'),btn('check','Missing-metric test','outline'))+note('4 · Reuse','Use research.csv and drafts.csv together.')+actions(file('drafts'),copy('batch','Copy assignment'))
}
function advance(){
 if(at===6&&!locked){
 if(guess<0||!reason.trim())return notify('Select a prediction and record the reason.');
 locked=true;
 }
 if(at===8&&issue<2){
 if(marks[issue]!==faults[issue].key)return notify('Correct this issue before continuing.');
 issue++;draw();return
 }
 if(at===8&&!corrected())return notify("Correct the final issue first.");
 if(at===10&&picked.length!==2)return notify('Select two subject lines first.');
 go((at+1)%pages.length);
}
function jump(j){
 if(j>=7&&!locked){go(6);notify('Record a forecast before reviewing results.');return}
 if(j>=9&&!corrected()){go(8);notify('Correct all three report issues first.');return}
 if(j===11&&picked.length!==2){go(10);notify('Select two messages first.');return}
 go(j)
}
function act(code){
 const [a,n]=code.split(':'),j=Number(n);
 if(a==='home')go(0);
 if(a==="previous"){if(at===11){go(10);return}if(at===8&&issue>0){issue--;draw()}else go(at-1)}
 if(a==='next')advance();
 if(a==='go')jump(j);
 if(a==='contents')modal('Contents',contents());
 if(a==='cancel')closeModal();
 if(a==='instructor')modal('Instructor guide',guide.map(x=>note(...x)).join('')+actions(btn('notes','Download guide','outline')));
 if(a==='notes')download('Instructor-guide',guide.map(x=>x.join('\n')).join('\n\n'));
 if(a==='kit')modal('Prompt kit',kit());
 if(files[a]&&(a!=='outcomes'||locked))download(a+'.csv',files[a]);
 if(prompts[a])copyText(prompts[a]);
 if(a==='bad'&&locked)copyText(bad());
 if(['guess','mark','pick'].includes(a)){
 if(a==='guess'&&!locked)guess=j;
 if(a==='mark'){first[issue]??=j;marks[issue]=j}
 if(a==='pick'){
 if(picked.includes(j))picked=picked.filter(x=>x!==j);
 else if(picked.length<2)picked.push(j);
 else return notify('Deselect one message first.')
 }
 draw(true);el('page').querySelector('[data-action="'+code+'"]')?.focus({preventScroll:true})
 }
 if(a==='save'){
 if(!plan.trim()||!/\bR[1-4]\b/i.test(evidence))return notify('Include a hypothesis and cite R1, R2, R3 or R4.');
 download('Subject-line-test',brief())
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b&&!b.disabled)act(b.dataset.action)});
document.addEventListener('input',e=>{const k=e.target.dataset.field,v=e.target.value;if(k==='reason'&&!locked)reason=v;if(k==='plan')plan=v;if(k==='evidence')evidence=v});
document.addEventListener('keydown',e=>{
 if(el('drawer').open||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();act(e.key==='ArrowRight'?'next':'previous')}
});
draw();
