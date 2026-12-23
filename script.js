const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav-menu');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')}
menu.addEventListener('click',()=>setMenu(menu.getAttribute('aria-expanded')!=='true'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
const filters=[...document.querySelectorAll('[data-filter]')];
const cards=[...document.querySelectorAll('.project')];
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));cards.forEach(c=>c.hidden=button.dataset.filter!=='all'&&c.dataset.category!==button.dataset.filter)}));
const dialog=document.getElementById('lightbox'),img=document.getElementById('lightbox-img'),caption=document.getElementById('lightbox-title');
let opener=null;
document.querySelectorAll('.project-image').forEach(button=>button.addEventListener('click',()=>{opener=button;img.src=button.dataset.src;img.alt=button.querySelector('img').alt;caption.textContent=button.dataset.title;dialog.showModal()}));
dialog.querySelector('.close-modal').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{if(opener)opener.focus()});
document.getElementById('year').textContent=new Date().getFullYear();

// All content stays visible without JavaScript. Motion respects device preferences.
const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');
if (motionPreference.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('motion-enter');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:0, rootMargin:'0px 0px 30px 0px' });
  [
    '.about-layout > *', '.experience .section-heading', '.experience-item',
    '.international-intro', '.event-card', '.hospitality-card',
    '.work-intro', '.brand-feature', '.gallery-header', '.gallery .project',
    '.expertise .section-heading', '.skills-grid article', '.contact-layout > *'
  ].forEach(selector => document.querySelectorAll(selector).forEach((el,i) => {
    el.style.setProperty('--entry-delay', Math.min(i%4,3)*75+'ms');
    if(el.getBoundingClientRect().top > window.innerHeight+30) observer.observe(el);
  }));
  filters.forEach(button => button.addEventListener('click', () => {
    let position=0;
    cards.forEach(card => {
      observer.unobserve(card);
      card.classList.remove('motion-enter','filter-enter');
      if(card.hidden || !motionPreference.matches) return;
      card.style.setProperty('--filter-delay',Math.min(position++,3)*55+'ms');
      void card.offsetWidth;
      card.classList.add('filter-enter');
    });
  }));
}

// Page progress and section-aware navigation.
const progress = document.querySelector('.scroll-progress');
let ticking = false;
function updateProgress(){
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = 'scaleX('+(distance > 0 ? Math.min(1, Math.max(0,window.scrollY/distance)) : 0)+')';
  ticking=false;
}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateProgress);ticking=true}},{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();
if('IntersectionObserver' in window){
  const links=[...nav.querySelectorAll('a[href^="#"]')];
  const sectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        links.forEach(link=>{
          if(link.hash==='#'+entry.target.id) link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  },{rootMargin:'-20% 0px -65% 0px',threshold:0});
  links.forEach(link=>{const section=document.querySelector(link.hash);if(section)sectionObserver.observe(section)});
}
