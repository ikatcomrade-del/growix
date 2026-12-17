const $ = s => document.querySelector(s);
const year = $('#year'); if(year) year.textContent = new Date().getFullYear();
const observer = new IntersectionObserver(entries => entries.forEach(e => {
  if(e.isIntersecting){e.target.classList.add('show');observer.unobserve(e.target)}
}), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const theme = $('#theme');
if(theme) theme.addEventListener('click',()=>{document.body.classList.toggle('light');theme.textContent=document.body.classList.contains('light')?'☾':'☼'});
const motion = $('#motion');
if(motion) motion.addEventListener('click',()=>{document.body.classList.toggle('reduce');motion.textContent=document.body.classList.contains('reduce')?'▶':'✦'});
const menu = $('#menu'), mobile = $('#mobile');
if(menu && mobile) menu.addEventListener('click',()=>mobile.classList.toggle('open'));
const lang = $('#lang');
let arabic = localStorage.getItem('growix-language') === 'ar';
function setLanguage(ar){
  arabic=ar; document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
  document.body.classList.toggle('arabic',ar);
  document.querySelectorAll('[data-en]').forEach(el=>{el.innerHTML=ar?(el.dataset.ar||el.dataset.en):el.dataset.en});
  if(lang) lang.textContent=ar?'English':'العربية';
  localStorage.setItem('growix-language',ar?'ar':'en');
}
if(lang) lang.addEventListener('click',()=>setLanguage(!arabic));
setLanguage(arabic);
