/* Shared visual navigation, no private student data or third-party calls. */
(function(){
const stages=[['explorers-backpack','1','Рюкзак'],['forest-fairies','2','Феи'],['dragon-gorge','3','Драконы'],['sleeping-giants','4','Великаны'],['goblin-tricks','5','Гоблины']];
const page=document.body.dataset.pfPage||'home', isEp=stages.some(a=>a[0]===page),base=page==='home'?'./':'../';
const el=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text)a.textContent=text;return a};
const link=(text,href,cls)=>{let a=el('a',cls,text);a.href=href;return a};
function mount(){
 if(document.querySelector('.pf-exp-brand'))return;
 const brand=el('div','pf-exp-brand');
 const identity=link('',base,'pf-exp-brandmark');identity.setAttribute('aria-label','Pathfinder Phonics — карта');
 const img=el('img');img.src=base+'images/hero-ref.jpg';img.alt='';identity.append(img);
 const name=el('div');name.append(el('b','', 'PATHFINDER PHONICS'),el('span','','EXPEDITION EDITION · СЛЕДОПЫТ'));identity.append(name);brand.append(identity);
 const nav=el('nav','pf-exp-links');nav.setAttribute('aria-label','Курс');
 for(const [id,title,href] of [['home','Карта',base],['dictionary','Словарик',base+'dictionary/'],['results','Результаты',base+'results/']]){
  let a=link(title,href);if(page===id)a.setAttribute('aria-current','page');nav.append(a);
 }
 nav.append(el('span','pf-exp-credit','© @gamify_guru · @o_olay_lay_lay'));brand.append(nav);document.body.prepend(brand);
 if(page==='goblin-tricks'){const left=document.querySelector('.pf-course-nav>div:first-child');if(left){const bossLink=link('К финальному боссу',base+'final-boss/');left.append(bossLink)}}
 if(page==='home'){
  const wrap=document.querySelector('.pf-wrap');const map=document.querySelector('.pf-map-wrap');if(map){let row=el('div','pf-row');let button=el('button','pf-exp-teacher','Учитель: свободный просмотр');button.type='button';button.setAttribute('aria-pressed','false');let note=el('span','pf-exp-teach-note','Ученики открывают остановки по порядку. Учитель может отдельно выбрать любой эпизод.');button.onclick=()=>{let on=document.body.classList.toggle('pf-teacher-preview');button.setAttribute('aria-pressed',String(on));button.textContent=on?'✓ Свободный просмотр включён':'Учитель: свободный просмотр';document.querySelectorAll('.pf-card[data-route-state=locked],.pf-map-stop[data-state=locked]').forEach(x=>x.setAttribute('aria-disabled',on?'false':'true'));};
    row.append(button,note);map.insertAdjacentElement('afterend',row);
    // Teacher preview opens the boss in practice-only mode, without awarding certificates.
    let a=document.querySelector('#pf-boss-link');if(a)a.addEventListener('click',e=>{if(document.body.classList.contains('pf-teacher-preview')&&!PFCourse.bossUnlocked()){e.preventDefault();location.href='final-boss/?unlock=1'}});
    document.querySelectorAll('.pf-map-stop').forEach(a=>a.addEventListener('click',e=>{if(document.body.classList.contains('pf-teacher-preview')&&a.dataset.state==='locked'){e.preventDefault();e.stopImmediatePropagation();location.href=a.href+(a.classList.contains('boss')?'?unlock=1':'')}},true));
  }
 }
 if(page==='dictionary'||page==='results'){
   const wrap=document.querySelector('.pf-wrap');const title=wrap?.querySelector('h1'),p=wrap?.querySelector('p');if(title&&p){
    const hero=el('section','pf-exp-section-hero');const copy=el('div');copy.append(el('div','pf-bubble',''),title.cloneNode(true),p.cloneNode(true));const image=el('img');image.src=base+'images/'+(page==='dictionary'?'ep1-backpack.jpg':'journey-map.jpg');image.alt=page==='dictionary'?'Рюкзак Следопыта':'Карта путешествия';hero.append(copy,image);title.replaceWith(hero);p.remove()
   }
 }
 const ribbon=el('section','pf-exp-ribbon');ribbon.setAttribute('aria-label','Прогресс экспедиции');
 function insert(){
  if(ribbon.isConnected)return;
  if(isEp){let hero=document.querySelector('.pf-ep-hero');if(hero){hero.insertAdjacentElement('afterend',ribbon);const cap=hero.querySelector('.pf-bubble');if(cap&&!cap.querySelector('.pf-start-game')){const a=el('button','pf-btn pf-btn-primary pf-start-game','К игре');a.type='button';a.onclick=()=>document.getElementById('root')?.scrollIntoView({behavior:'smooth',block:'start'});cap.append(a)}}else return;}
  else if(page==='home'){let hero=document.querySelector('.pf-hero');if(hero)hero.insertAdjacentElement('afterend',ribbon)}
  else{let wrap=document.querySelector('.pf-wrap');if(wrap)wrap.prepend(ribbon)}
 }
 let last='';
 function refresh(){
  if(!window.PFCourse)return;
  insert();const c=PFCourse.readCourse(), eps=PFCourse.EPISODES;
  const states=eps.map(e=>PFCourse.readEp(e.key));let done=states.filter(x=>x.done||x.status==='done').length;
  const ep=eps.find(e=>e.slug===page),state=ep?PFCourse.readEp(ep.key):{}, mini=ep?c.miniText[ep.slug]||{}:{},hw=ep?c.homework[ep.slug]||{}:{};
  const rt=ep?Object.values(c.readingTrail[ep.slug]||{}).filter(x=>x.best===3).length:0;
  const signature=JSON.stringify([done,c.stars,c.backpack,c.boss?.won,states.map(x=>[x.done,x.gameDone]),mini.done,hw.done,rt]);
  if(signature===last&&ribbon.children.length)return;last=signature;
  ribbon.replaceChildren();
  const copy=el('div','pf-exp-ribbon-copy');copy.append(el('small','','Путь следопыта'),el('strong','',done+' из 5 эпизодов'));ribbon.append(copy);
  const trail=el('div','pf-exp-progress');
  stages.forEach((s,i)=>{const isDone=states[i]?.done||states[i]?.status==='done',unlocked=i===0||states[i-1]?.done||states[i-1]?.status==='done';
   let a=link(s[1],base+s[0]+'/','pf-exp-stop '+(isDone?'done':page===s[0]||page==='home'&&unlocked?'current':unlocked?'':'locked'));a.title=s[2]+(isDone?' — пройден':unlocked?' — доступен':' — закрыт');a.setAttribute('aria-label',a.title);if(page===s[0])a.setAttribute('aria-current','page');
   if(!isDone&&!unlocked&&page!==s[0])a.addEventListener('click',e=>{if(!document.body.classList.contains('pf-teacher-preview')){e.preventDefault();alert('Сначала пройди предыдущий эпизод.')}});trail.append(a);trail.append(el('span','pf-exp-dash'))});
  const bossOpen=PFCourse.bossUnlocked(),boss=link('🏰',base+'final-boss/','pf-exp-stop boss '+(c.boss?.won?'done':page==='final-boss'?'current':bossOpen?'':'locked'));boss.setAttribute('aria-label','Финальный босс');if(!bossOpen)boss.addEventListener('click',e=>{e.preventDefault();if(document.body.classList.contains('pf-teacher-preview'))location.href=base+'final-boss/?unlock=1';else alert('Собери пять наград, чтобы открыть замок.')});trail.append(boss);ribbon.append(trail);
  ribbon.append(el('span','pf-exp-count','★ '+PFCourse.totalStars()+' / 18'));
  if(isEp){const checks=el('div','pf-exp-checks');checks.append(el('span',state.gameDone||state.done?'done':'',state.gameDone||state.done?'✓ Игра':'○ Игра'),el('span',rt===2?'done':'','📚 Чтение '+rt+'/2'),el('span',mini.done?'done':'',mini.done?'✓ Мини-текст':'○ Мини-текст'),el('span',hw.done?'done':'',hw.done?'✓ Домашка':'○ Домашка'));ribbon.append(checks)}
 }
 refresh();
 // Local-only updates. No global document scanning or mutation loop.
 const interval=setInterval(refresh,1400);
 window.addEventListener('pf:reading-update',refresh);window.addEventListener('pf:game-done',refresh);window.addEventListener('pf:course-update',refresh);window.addEventListener('storage',refresh);
 window.addEventListener('pagehide',()=>clearInterval(interval),{once:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mount,90));else setTimeout(mount,90);
})();
