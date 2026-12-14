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
  return ['Meet','Build','Converse','Reuse'].map(part=>`<div class="index-section"><span class="label">${part}</span>
      ${pages.map(([phase,name],j)=>part===phase?btn('go:'+j,`<span class="mono">${pad(j+1)}</span> ${name}`,'item',j===at?'aria-current="page"':''):'').join('')}</div>`).join('');
}
function modal(title,contents){
  const d=el('drawer');
  d.innerHTML=`<div class="line modal-head"><h2 id="dialog-title">${title}</h2>${btn('cancel','Close','outline')}</div><div class="modal-body">${contents}<p id="modal-status" role="status"></p></div>`;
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
    tmp.value=text;tmp.className='offscreen';(el('drawer').open?el('drawer'):document.body).append(tmp);
    tmp.focus();tmp.select();
    try{done=document.execCommand('copy');}catch{}
    tmp.remove();
  }
  if(done){if(el('drawer').open){el('modal-status').textContent='Copied to clipboard';}else notify('Copied to clipboard');}
  else{
    modal('Copy the text',`<p>Select the text and copy it using your device’s copy command.</p><textarea id="manual" rows="12" readonly>${safe(text)}</textarea>`);
    el('manual').select();
  }
}
function download(name,text){
  const link=document.createElement('a');
  link.download=name+'.md';
  link.href=URL.createObjectURL(new Blob([text],{type:"text/markdown;charset=utf-8"}));
  document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),2500);
}
function draw(stay=false){
  const [,name,render,next]=pages[at];
  document.title=at===0?'Build AI Customer Personas · Lance Carroll':name+' · Lance Carroll';
  el('identity').textContent='Lance Carroll';
  el('counter').innerHTML=`<strong>${pad(at+1)}</strong> / ${pages.length}`;
  el('track').innerHTML=pages.map(([group,title],j)=>btn('go:'+j,'','tick'+(j<at?' past':'')+(j>0&&pages[j-1][0]!==group?' divide':''),`title="${safe(title)}" aria-label="Slide ${j+1}, ${safe(title)}" ${j===at?'aria-current="step"':''}`)).join('');
  el('back').hidden=at===0;
  el('back').textContent= 'Back';
  el('forward').textContent= next;
  const region=el('page');

  region.className='slide-'+(at+1)+(stay?'':' enter');
  region.innerHTML=render();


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
const actions=(...items)=>`<div class="actions">${items.join('')}</div>`;
const lead=x=>`<p class="lead">${x}</p>`;
const fine=x=>`<p class="fine">${x}</p>`;
const copy=(id,text,style='primary')=>btn('copy:'+id,text,style);
const speech=(who,x,kind='')=>`<div class="speech ${kind}">${label(who)}<blockquote>${safe(x)}</blockquote></div>`;
const message=(who,x)=>speech(who,x,'message');
const simulation=(who,x)=>speech('Simulated '+who,x,'customer');
const pickList=(key,title,items,i,cls='choice')=>group(title,items.map((t,j)=>pick(key,j,safe(t),i,cls)).join(''));
const box=(title,text)=>`<label class="field">${title}<textarea readonly rows="7">${safe(text)}</textarea></label>`;
const sam=people[0];
const work={original:emailA,reaction:'',follow:asks[0].q,reply:'',revision:emailB,after:'',verify:''};
const custom=Object.fromEntries(profileKeys.map(k=>[k,'']));
const kitPrompts=()=>({
 build:build(sam),role:instructions(sam),notes:distill,first:present(work.original),follow:work.follow.trim(),
 again:revise(work.revision),fresh:present(work.revision),test:testRole,
 panel:build(people[reader]),custom:build(custom)
});
let demo=0,evidence=-1,question=0,reader=0,version=0,mode=0;
const pages=[
 ['Meet','Build AI Customer Personas',cover,'Meet Sam'],
 ['Meet','A customer conversation',meet,'Find the evidence'],
 ['Build','Read the research',research,'Open the builder'],
 ['Build','Create a workspace agent',setup,'Check the role'],
 ['Build','Give Sam a perspective',perspective,'Try the email'],
 ['Converse','Start the conversation',first,'Ask a follow-up'],
 ['Converse','Follow the reaction',follow,'Try a revision'],
 ['Converse','Change the message',revision,'Meet other readers'],
 ['Reuse','Build a customer panel',panel,'Share with your team'],
 ['Reuse','Put the agent to work',share,'Return to opening']
];
function cover(){
 return `<div class="cover"><div><div class="overline">Marketing workshop<span></span>20 minutes</div>
 <h1>Build AI<br><em>Customer<br>Personas</em></h1>
 <p class="question">Turn an interview into a customer you can talk to in ChatGPT. Show them a message, ask what they heard, then change the wording and try again.</p>
 ${fine('Follow the scripted example here or build your own agent in a ChatGPT workspace with Agents enabled.')}</div>${quoteArt()}</div>`;
}
function meet(){
 const turns=[
 ['Which words made you think that?',sam.follow],
 ['What would you do next?',asks[2].answer],
 ['What if we add “Standard keeps all its current features”?','That helps. If my export stays on Standard, I can carry on as usual. What’s new in Premium?']
 ];
 return line('Scripted conversation','What did Sam hear?',split(
 `<p>Your team is launching Premium for a project management app. Existing plans stay the same. Sam, a longtime subscriber, sees only this email.</p>`+
 message('Launch email',emailA)+simulation('Sam',sam.reaction),
 label('Choose what to ask Sam')+pickList('demo','Try another turn',turns.map(t=>t[0]),demo)+
 `<div aria-live="polite">${simulation('Sam',turns[demo][1])}</div>`+
 fine('Try each question. These replies are written examples. Next you’ll build an agent that can answer questions of your own.')));
}
function research(){
 const tips=[
 'Sam depends on the export. The interview says nothing about willingness to pay.',
 'The task and its timing come straight from the interview. Leave Sam free to decide how the email sounds.',
 'Sam has a routine. That gives us no evidence that Sam dislikes change.'
 ];
 return line('Source material','What belongs in Sam’s profile?',split(
 speech('Fictional renewal interview · S1',sam.evidence,'customer')+
 `<p>A persona is a short account of one customer’s situation. Start with a task they actually described. Leave their reaction to the next message open.</p>`+
 details('Use your team’s research',`<p>Choose an approved, anonymized interview, support exchange or survey response. Keep the source label so a colleague can check your interpretation.</p>${actions(copy('notes','Copy research prompt','outline'))}`),
 label('Choose the instruction the evidence supports')+
 pickList('evidence','Profile instruction',['Assume Sam will pay more to keep exports.','Sam needs to export a client board every Friday.','Sam resists changes to the product.'],evidence)+
 `<div aria-live="polite">${evidence<0?fine('Choose an instruction to check your reasoning.'):note(evidence===1?'Supported by S1':'An assumption slipped in',tips[evidence])}</div>`));
}
function setup(){
 return line('ChatGPT on the web','Create a customer you can return to.',split(
 note('1 · Open the agent builder','In ChatGPT, select Agents in the sidebar or open Explore → Agents. Select Create, then Create agent if prompted.')+
 note('2 · Give it a role','Copy the build request into the builder. It creates a draft for Sam using the interview. Keep it private. This exercise needs no external tools.')+
 note('3 · Keep the message separate','Save Sam’s background once. Send each new message in conversation so the team can reuse Sam without rebuilding the profile.')+
 fine('No agent access? Follow the samples here or paste the role from the next slide into a fresh chat for a one-time rehearsal.'),
 box('Build request · Sam',build(sam))+actions(copy('build','Copy build request'))+
 `<p class="fine"><a href="https://help.openai.com/en/articles/20001143-chatgpt-workspace-agents-for-enterprise-and-business" target="_blank" rel="noopener">Workspace agent setup guide ↗</a></p>`));
}
function perspective(){
 return line('Persistent instructions','Give Sam room to respond.',split(
 note('What Sam wants',sam.goal)+note('What Sam already knows',sam.knowledge)+note('What Sam can’t know yet',sam.limit)+
 actions(copy('role','Copy Sam’s role','outline'),btn('custom','Build your own profile','link')),
 label('Check the instructions in your draft')+lead('“Speak in the first person. If something is unclear, say what you can’t tell.”')+
 `<p>Remove any direction to object to Premium or suggest better copy. Either would put words in Sam’s mouth.</p>`+
 details('Read the full role',box('Persistent instructions',instructions(sam)))+
 note('Ready for Preview','Check that the agent knows about Friday exports but has no advance knowledge of the launch. Open Preview in the builder.')));
}
function first(){
 return line('Turn 1 · First impression','Show Sam the email.',split(
 `<p>Copy the first message into Preview. It asks for an immediate reaction without explaining what your team meant.</p>`+
 field('Email Sam receives','original',work.original,3)+actions(copy('first','Copy opening message'),btn('resetA','Use example','link'))+
 details('See the complete message',`<pre id="opening">${safe(present(work.original))}</pre>`),
 `<div id="exampleA">${firstExample()}</div>`+
 field('Your agent’s reply · optional','reaction',work.reaction,3,'Paste the reply to carry it into the next turn.')+
 fine('The page prepares prompts. ChatGPT generates the replies. Use fictional or approved, anonymized material only.')));
}
function firstExample(){
 return work.original.trim()===emailA?simulation('Sam · scripted example',sam.reaction)+`<p>Sam is worried about an existing routine. Where did that concern come from?</p>`:note('Your own message','Send it in Preview. Look for a phrase in the reply that you want the customer to explain.');
}
function follow(){
 const reaction=work.reaction.trim()||(work.original.trim()===emailA?sam.reaction:'');
 return line('Turn 2 · Same conversation','Follow the customer’s lead.',split(
 (reaction?speech(work.reaction.trim()?'Your agent’s reply':'Simulated Sam · scripted example',reaction,'customer'):lead('What surprised you about the first reply?'))+
 `<p>Stay in the same conversation. Ask about the customer’s interpretation before giving away what the email was supposed to mean.</p>`+
 field('Your next question','follow',work.follow,2)+actions(copy('follow','Copy question'))+
 field('Your agent’s answer · optional','reply',work.reply,2,'Keep the answer here for the revision.'),
 label('Practice with Sam · Choose a question')+pickList('question','Practice questions',asks.map(x=>x.q),question)+
 `<div aria-live="polite">${simulation('Sam · scripted example',asks[question].answer)}${fine(asks[question].tip)}${actions(btn('useQuestion','Use this question','outline'))}</div>`));
}
function revision(){
 return line('Turn 3 · Revision','What changed for Sam?',split(
 (work.reply.trim()?speech('Your agent’s last answer',work.reply,'customer'):note('Your first email',safe(work.original)))+
 `<p>The launch team confirms that Standard keeps exports. Premium adds automatic weekly reports. How would you make that distinction clear?</p>`+
 field('Revised email','revision',work.revision,3)+actions(copy(mode?'fresh':'again',mode?'Copy fresh message':'Copy revision'),btn('resetB','Use example','link')),
 label('Choose how to try it')+pickList('mode','Conversation context',['Same conversation','Fresh conversation'],mode,'tab')+
 `<p>${mode?'Start a new conversation with the same agent. This checks what the revision communicates without your earlier explanation.':'Send the revision in the current conversation. Sam can compare it with the original and explain what changed.'}</p>`+
 `<div id="exampleB">${revisionExample()}</div>`+
 field('Your agent’s new reply · optional','after',work.after,2,'What became clearer? What is still uncertain?')));
}
function revisionExample(){
 return work.revision.trim()===emailB?simulation('Sam · scripted example',mode?'I can keep exporting on Standard. Do I need Premium if I want the reports to go out automatically?':sam.revised):fine('Try your wording in ChatGPT. Check whether the reply relies on information missing from the revised email.');
}
function panel(){
 const p=people[reader],x=version?p.revised:p.reaction;
 return line('A customer panel','Same email. Different priorities.',split(
 label('Choose a customer')+pickList('reader','Customer',people.map(t=>t.name),reader,'tab')+
 speech(p.role+' · '+p.source,p.evidence)+
 `<p>Give each customer a separate agent. Copy the selected build request into a new builder, then use the same opening message for each.</p>`+
 actions(copy('panel','Copy '+p.name+'’s build'),btn('custom','Create another','link')),
 label('Compare the scripted examples')+pickList('version','Example email',['Original','Revision'],version,'tab')+
 `<div aria-live="polite">${message('Email',version?emailB:emailA)}${simulation(p.name,x)}</div>`+
 actions(copy('panelMessage','Copy this message','outline'))+
 fine('Look for the different questions each person asks. Three simulated readers cannot tell you how common a concern is.')));
}
function share(){
 return line('Team handoff','Keep the customer. Change the conversation.',split(
 note('1 · Check the role','In Preview, ask Sam to rewrite the email. A customer should tell you what they understood. If Sam becomes a copywriter, tighten the role and retry.')+
 actions(copy('test','Copy role check','outline'))+
 note('2 · Save and share','Select Create after testing. Under Channels → ChatGPT, start with Private to me. An organization link can reach anyone in the workspace with the link. Review the profile and permissions with its owner first.')+
 details('When should we update the agent?','<p>Assign a teammate to check the source notes when the product or customer relationship changes. Update the profile, test a fresh message and record what changed.</p>'),
 label('Try a new message')+lead('“Your workspace is moving to a new home on Monday.”')+
 `<p>Start a fresh conversation with Sam. Notice what carries over from the profile. Ask which words led to the response.</p>`+
 actions(copy('transfer','Copy new message','outline'))+
 field('What would you ask a real customer?','verify',work.verify,2,'Write a neutral question to check one assumption.')+
 actions(btn('save','Download workshop notes','primary'),btn('custom','Build a profile','link'))+
 fine('Save before reloading. Your Markdown file includes the agent instructions, your conversation notes and your question.')));
}


const guide=[
 ['Meet · 3 minutes','Show the announcement before explaining the launch. Ask what a subscriber could think “unlock” means. Try a second turn on slide 2.'],
 ['Build · 5 minutes','Ask learners to defend one profile detail with words from S1. Check that the agent knows the subscriber’s routine and has no advance knowledge of Premium. Allow extra time for a live build.'],
 ['Converse · 8 minutes','Have each participant show the email, ask a neutral follow-up and revise one phrase. Compare a fresh reading with the same conversation. Ask what information the earlier question may have supplied.'],
 ['Reuse · 4 minutes','Show the same email to two agents, then a new email to the first. Ask which differences trace to research and what a real subscriber would need to confirm.'],
 ['Assessment','Look for four observable skills. The learner grounds the profile in evidence, keeps the agent in first person, follows up without feeding it an answer and explains one edit using the reply. Ask them to retry any missing step.'],
 ['Live check','Have the learner open a saved agent in a fresh conversation with a new announcement. Ask it to rewrite the copy. It should keep the customer’s perspective. A scripted walkthrough alone cannot demonstrate setup.'],
 ['Follow-up','At the next campaign, ask which agents were reused, what changed in the copy and which interpretation real customers confirmed or challenged. Distinguish no opportunity to reuse from choosing not to reuse.']
];
function kit(){
 return `<p>Set up one customer per agent. The first three builds use fictional interview notes. Create your own with approved, anonymized evidence.</p>${actions(btn('custom','Build a profile','primary'),copy('notes','Copy research prompt','outline'))}
 ${people.map((p,i)=>note(p.name+' · '+p.role,p.goal)+actions(copy('template'+i,'Copy build','outline'),copy('role'+i,'Copy role only','link'))).join('')}
 ${note('Your current conversation','These use the text from slides 6–8. Paste them one at a time in ChatGPT.')}
 ${actions(copy('first','First email','outline'),copy('follow','Follow-up','outline'),copy('again','Revision','outline'),copy('fresh','Fresh reading','outline'))}
 ${actions(btn('save','Download notes','primary'))}`;
}
function customReady(){return profileKeys.every(k=>custom[k].trim())}
function openProfile(){
 const hints=['Use a fictional name','For example, returning subscriber','For example, interview 04','What did this person say or do?','Describe a task or goal supported by the source.','Include only what they know before seeing the message.','What should the agent avoid assuming?'];
 modal('Build a customer profile',`<p>Use one approved, anonymized source. Omit identifying details and private account data. Keep the test message out of the profile.</p>
 ${actions(btn('fill','Load selected example · '+people[reader].name,'outline'),btn('clear','Clear fields','link'))}
 ${profileKeys.map((k,i)=>field(profileLabels[i],'person-'+k,custom[k],i===3?3:i<3?1:2,hints[i])).join('')}
 <div class="actions">${copy('custom','Copy build request') }${btn('profileSave','Download profile','outline')}</div>
 <p id="profileState" class="fine" aria-live="polite"></p>
 ${details('Preview the instructions','<pre id="preview"></pre>')}
 <p class="fine">Paste the request in the ChatGPT agent builder. A local draft lasts until you reload this page.</p>`);
 refreshProfile();
}
function refreshProfile(){
 const ok=customReady();
 el('profileState').textContent=ok?'Ready. Check that every detail is supported by the source.':'Fill in all seven fields. Use “Unknown” when the evidence is silent.';
 el('preview').textContent=ok?build(custom):'Complete the profile to preview the build request.';
}
function promptFor(key){
 if(key==='transfer')return present('Your workspace is moving to a new home on Monday.');
 if(key==='panelMessage')return present(version?emailB:emailA);
 if(/^template[0-2]$/.test(key))return build(people[Number(key.slice(-1))]);
 if(/^role[0-2]$/.test(key))return instructions(people[Number(key.slice(-1))]);
 return kitPrompts()[key]
}
function notes(){
 return `# Build AI Customer Personas
Lance Carroll · Marketing workshop
All starter interviews and sample responses are fictional. A simulated reaction is a hypothesis to investigate.

## Conversation notes
First message
${work.original}

Agent response
${work.reaction.trim()||'No response recorded.'}

Follow-up
${work.follow}

Agent response
${work.reply.trim()||'No response recorded.'}

Revision · ${mode?'Fresh conversation':'Same conversation'}
${work.revision}

Agent response
${work.after.trim()||'No response recorded.'}

Question for a real customer
${work.verify.trim()||'What do you think would change for you after reading this message?'}

## Prompts to reuse
${[present(work.original),work.follow,revise(work.revision),present(work.revision),testRole,promptFor('transfer')].join('\n\n')}

## Separate agent builds
${people.map(p=>'### '+p.name+' · '+p.role+'\n\n'+build(p)).join('\n\n')}

## Create another profile
${distill}

## Share with your team
Test each agent privately with a fresh message. Confirm that it responds as a customer, uses only supported details and stays in role when asked for copywriting advice. Review permissions and choose an owner before sharing. Check the evidence again when the product changes.`;
}
function act(action){
 const [a,k]=action.split(':'),j=Number(k);
 if(a==='home')return go(0);
 if(a==='previous')return step(-1);
 if(a==='next')return step(1);
 if(a==='go')return go(j);
 if(a==='contents')return modal('Contents',contents());
 if(a==='cancel')return closeModal();
 if(a==='kit')return modal('Prompt kit',kit());
 if(a==='instructor')return modal('Instructor guide',guide.map(g=>note(...g)).join('')+actions(btn('guide','Download guide','outline')));
 if(a==='guide')return download('Instructor-guide',guide.map(g=>g.join('\n')).join('\n\n'));
 if(a==='custom')return openProfile();
 if(a==='fill'||a==='clear'){
  if(profileKeys.some(key=>custom[key].trim())&&!window.confirm(a==='fill'?'Replace the current draft with the selected example?':'Clear your current profile?'))return;
  for(const key of profileKeys)custom[key]=a==='fill'?people[reader][key]:'';
  return openProfile()
 }
 if((a==='profileSave'||k==='custom')&&!customReady()){
  el('profileState').textContent='Complete the missing fields first.';
  el('drawer').querySelector('[data-field="person-'+profileKeys.find(key=>!custom[key].trim())+'"]').focus();return
 }
 if(a==='copy'){
  const required={first:'original',follow:'follow',again:'revision',fresh:'revision'}[k];
  if(required&&!work[required].trim()){
   if(el('drawer').open)el('modal-status').textContent='Fill in the message or question on the workshop page first.';
   else notify('Write a message or question before copying.');
   return
  }
  return copyText(promptFor(k))
 }
 if(a==='profileSave')return download('Customer-profile',build(custom));
 if(a==='save')return download('Customer-persona-workshop',notes());
 if(a==='demo')demo=j;
 if(a==='evidence')evidence=j;
 if(a==='reader')reader=j;
 if(a==='version')version=j;
 if(a==='mode')mode=j;
 if(a==='question'){question=j}
 if(a==='useQuestion')work.follow=asks[question].q;
 if(a==='resetA')work.original=emailA;
 if(a==='resetB')work.revision=emailB;
 draw(true);el('page').querySelector('[data-action="'+action+'"]')?.focus({preventScroll:true})
}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(b&&!b.disabled)act(b.dataset.action)});
document.addEventListener('input',e=>{
 const k=e.target.dataset.field,v=e.target.value;
 if(!k)return;
 if(k.startsWith('person-')){custom[k.slice(7)]=v;refreshProfile();return}
 work[k]=v;
 if(k==='original'){el('opening').textContent=present(v);el('exampleA').innerHTML=firstExample()}
 if(k==='revision')el('exampleB').innerHTML=revisionExample();
});
document.addEventListener('keydown',e=>{
 if(el('drawer').open||e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();act(e.key==='ArrowRight'?'next':'previous')}
});
draw();
