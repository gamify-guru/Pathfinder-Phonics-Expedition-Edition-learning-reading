/* Reading Trail: local, optional scaffold between word games and the original mini-text. */
(function(g){
 'use strict';
 function normalize(raw){return String(raw??'').toLowerCase().trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ')}
 function grade(q,answer){const n=normalize(answer);return n.length>0&&(q.type==='short'?q.answers.some(a=>normalize(a)===n):normalize(q.answer)===n)}
 function splitWord(raw,targets){
  const found=targets.find(t=>t.w.toLowerCase()===raw.toLowerCase());
  if(!found)return [{text:raw,highlight:false}];
  const lower=raw.toLowerCase(),parts=[];let cursor=0;
  found.segments.forEach(segment=>{const ix=lower.indexOf(segment.toLowerCase(),cursor);if(ix<0)return;if(ix>cursor)parts.push({text:raw.slice(cursor,ix),highlight:false});parts.push({text:raw.slice(ix,ix+segment.length),highlight:true,rule:found.rule});cursor=ix+segment.length;});
  if(cursor<raw.length)parts.push({text:raw.slice(cursor),highlight:false});
  return parts;
 }
 if(typeof module!=='undefined'){module.exports={normalize,grade,splitWord};return}
 const slug=g.PF_LESSON?.key?.match(/pathfinder-phonics-(.+)-v1$/)?.[1]||document.body.dataset.pfPage;
 const trails=g.PFReadingTrail?.[slug];if(!trails)return;
 const e=(tag,cls,text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 let dock,panel,btn,active=0,highlight=false,answerState={},checked=false,feedback=[],hint=false;
 function readAll(){return PFCourse.readCourse().readingTrail?.[slug]||{}}
 function getSaved(id){return readAll()[id]||{}}
 function save(id,patch){const course=PFCourse.readCourse(),ep={...(course.readingTrail[slug]||{})};ep[id]={...(ep[id]||{}),...patch,updatedAt:Date.now()};PFCourse.writeCourse({readingTrail:{...course.readingTrail,[slug]:ep}});try{g.dispatchEvent(new CustomEvent('pf:reading-update',{detail:{slug}}))}catch{}}
 function loadText(index){active=index;const st=getSaved(trails[active].id);answerState={...(st.answers||{})};checked=!!st.checked&&Object.keys(answerState).length===trails[active].qs.length;feedback=checked?trails[active].qs.map((q,i)=>grade(q,answerState[i])):[];highlight=false;hint=false;g.PFTts?.stop?.();render()}
 function persistDraft(){save(trails[active].id,{answers:{...answerState},checked:false})}
 function clearFeedback(){if(checked){checked=false;feedback=[];panel.querySelectorAll('.rt-feedback').forEach(x=>x.remove());const box=panel.querySelector('.rt-score');if(box)box.remove()}}
 function announce(){let n=e('div','rt-score',feedback.every(Boolean)?'Отлично! Все ответы верны.':'Проверь ответы и попробуй ещё раз.');n.setAttribute('role','status');return n}
 function wordMarkup(sentence){
  const frag=document.createDocumentFragment();for(const piece of sentence.split(/([A-Za-z]+)/)){if(!piece)continue;if(!highlight||!/[A-Za-z]/.test(piece)){frag.append(document.createTextNode(piece));continue}
    const parts=splitWord(piece,trails[active].targets);for(const p of parts){if(p.highlight){const m=e('mark','rt-mark',p.text);m.title=p.rule;frag.append(m)}else frag.append(document.createTextNode(p.text));}
  }return frag
 }
 function play(txt){if(!g.PFTts||typeof PFTts.speak!=='function'){alert('Озвучка недоступна на этом устройстве. Прочитай текст вслух.');return}PFTts.speak(txt)}
 function button(text,cls,fn){const b=e('button',cls||'pf-btn pf-btn-ghost',text);b.type='button';b.onclick=fn;return b}
 function render(){
  const t=trails[active];panel.replaceChildren();
  const head=e('div','rt-head');const headCopy=e('div');headCopy.append(e('div','rt-kicker','PATHFINDER / READING TRAIL'),e('h2','', 'Тропа чтения'),e('p','pf-muted','Сначала прочитай сам. Затем включи озвучку или подсветку, если нужна помощь. Оригинальный мини-текст остаётся итоговым.'));const art=e('img');art.src=g.PF_EPISODE?.cover||'../images/hero-ref.jpg';art.alt='';head.append(headCopy,art);panel.append(head);
  const tabs=e('div','rt-tabs');trails.forEach((v,i)=>{const saved=getSaved(v.id);const b=button('', 'rt-tab'+(active===i?' active':''),()=>loadText(i));b.setAttribute('aria-pressed',String(active===i));let top=e('span','rt-level',i===0?'1 · FIRST STEPS':'2 · READING MISSION');let title=e('strong','',v.title),score=e('small','',saved.best===3?'✓ 3/3 · пройден':saved.checked?'Лучший результат '+(saved.best||0)+'/3': 'Не пройден');b.append(top,title,score);tabs.append(b)});panel.append(tabs);
  const lesson=e('div','rt-book');let titleRow=e('div','rt-title');let title=e('div');title.append(e('div','rt-kicker',active===0?'НАЧИНАЕМ ЧИТАТЬ':'МИССИЯ СЛЕДОПЫТА'),e('h3','',t.title),e('p','rt-rule',t.focus));titleRow.append(title,e('span','rt-chip',t.sentences.length+' предложений'));lesson.append(titleRow);
  const tools=e('div','rt-tools');let hl=button(highlight?'Скрыть подсветку':'Подсветить сочетания','pf-btn pf-btn-ghost'+(highlight?' rt-on':''),()=>{highlight=!highlight;render()});hl.setAttribute('aria-pressed',String(highlight));tools.append(hl,button('🔊 Слушать весь текст','pf-btn pf-btn-primary',()=>play(t.sentences.join(' '))),button('Стоп','pf-btn pf-btn-ghost',()=>g.PFTts?.stop?.()),button(hint?'Скрыть слова-помощники':'Слова-помощники','pf-btn pf-btn-ghost',()=>{hint=!hint;render()}));lesson.append(tools);
  if(hint){let helper=e('div','rt-sight');helper.append(e('strong','','Слова-помощники: '),document.createTextNode(t.sight.join(' · ')),button('🔊','pf-btn pf-btn-ghost',()=>play(t.sight.join('. '))));lesson.append(helper)}
  if(highlight)lesson.append(e('p','rt-legend','Цветом отмечены изучаемые сочетания. Magic E: выделены гласная и конечная e. Наведи курсор или прочитай слово вместе с учителем.'));
  const lines=e('div','rt-lines');t.sentences.forEach((s,i)=>{let line=e('div','rt-line');line.append(e('span','rt-no',String(i+1)));let words=e('p');words.lang='en';words.append(wordMarkup(s));line.append(words);let b=button('🔊','rt-audio',()=>play(s));b.setAttribute('aria-label','Прослушать предложение '+(i+1));line.append(b);lines.append(line)});lesson.append(lines);panel.append(lesson);
  const quiz=e('div','rt-quiz');quiz.append(e('h3','','Check your reading'),e('p','pf-muted','Ответь на три вопроса. Можно вернуться к тексту и найти нужное предложение.'));
  t.qs.forEach((q,i)=>{let card=e('div','rt-question');let label=e('p','',String(i+1)+'. '+q.q);label.lang='en';card.append(label);
    if(q.type==='short'){const input=e('input','pf-input');input.type='text';input.lang='en';input.placeholder='Type a short answer…';input.value=answerState[i]||'';input.setAttribute('aria-label',q.q);input.autocomplete='off';input.oninput=()=>{answerState[i]=input.value;clearFeedback();persistDraft()};card.append(input)}
    else{let opts=e('div','rt-options');q.opts.forEach(opt=>{let b=button(opt,'rt-option'+(answerState[i]===opt?' selected':'')+(checked&&answerState[i]===opt?(feedback[i]?' rt-correct':' rt-wrong'):''),()=>{answerState[i]=opt;clearFeedback();persistDraft();render()});b.lang='en';b.setAttribute('aria-pressed',String(answerState[i]===opt));opts.append(b)});card.append(opts)}
    if(checked){let f=e('div','rt-feedback '+(feedback[i]?'ok':'bad'),(feedback[i]?'✓ Верно. ':'Попробуй ещё раз. ')+q.why);f.lang='en';card.append(f)}
    quiz.append(card)
  });
  const actions=e('div','rt-tools');actions.append(button('Проверить ответы','pf-btn pf-btn-primary',()=>{
   if(!t.qs.every((q,i)=>normalize(answerState[i]))){const f=e('p','rt-score','Сначала ответь на все три вопроса.');f.setAttribute('role','status');quiz.querySelector('.rt-score')?.remove();quiz.append(f);return}
   feedback=t.qs.map((q,i)=>grade(q,answerState[i]));checked=true;const score=feedback.filter(Boolean).length,previous=getSaved(t.id);
   save(t.id,{answers:{...answerState},checked:true,best:Math.max(Number(previous.best)||0,score),score});render()
  }),button('Начать этот текст заново','pf-btn pf-btn-ghost',()=>{answerState={};checked=false;feedback=[];save(t.id,{answers:{},checked:false});render()}));
  if(active===0)actions.append(button('К Reading Mission','pf-btn pf-btn-ghost',()=>loadText(1)));else actions.append(button('К итоговому мини-тексту','pf-btn pf-btn-ghost',()=>{hide();const b=Array.from(dock.querySelectorAll('button')).find(b=>b.textContent.includes('Мини-текст'));b?.click()}));quiz.append(actions);
  if(checked){const score=feedback.filter(Boolean).length;let status=e('div','rt-score '+(score===3?'rt-success':''),score+' / 3 · '+(score===3?'Все ответы верны!':'Прочитай отмеченные фрагменты и попробуй ещё раз.'));status.setAttribute('role','status');quiz.append(status)}
  panel.append(quiz);panel.append(e('div','rt-credit','Reading Trail · @gamify_guru · @o_olay_lay_lay'));
 }
 function hide(){if(!panel)return;panel.classList.remove('pf-open');btn.classList.remove('pf-on');btn.setAttribute('aria-expanded','false');g.PFTts?.stop?.()}
 function open(){if(panel.classList.contains('pf-open')){hide();return}
  const close=Array.from(dock.querySelectorAll('button')).find(b=>b.textContent.includes('Закрыть'));close?.click();panel.classList.add('pf-open');btn.classList.add('pf-on');btn.setAttribute('aria-expanded','true');loadText(active);requestAnimationFrame(()=>panel.scrollIntoView({behavior:'smooth',block:'start'}));
 }
 function mount(){
  dock=document.getElementById('pf-extra-dock');if(!dock)return false;if(document.getElementById('pf-reading-panel'))return true;
  btn=button('📚 Reading Trail','pf-reading-button',open);btn.setAttribute('aria-controls','pf-reading-panel');btn.setAttribute('aria-expanded','false');const close=Array.from(dock.querySelectorAll('button')).find(b=>b.textContent.includes('Закрыть'));dock.insertBefore(btn,close||null);
  panel=e('section','pf-extra-panel rt-panel');panel.id='pf-reading-panel';panel.setAttribute('aria-label','Reading Trail');const last=document.getElementById('pf-mt-panel')||dock;last.insertAdjacentElement('afterend',panel);
  dock.addEventListener('click',ev=>{const other=ev.target.closest('button');if(other&&other!==btn)hide()});
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape')hide()});
  const qs=new URLSearchParams(location.search);if(qs.get('tab')==='reading')open();
  return true;
 }
 function boot(){if(mount())return;let retries=0;const timer=setInterval(()=>{if(mount()||++retries>30)clearInterval(timer)},100)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})(typeof window==='undefined'?globalThis:window);
