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

/* Lightweight website chat preview. Connect a secure AI backend before enabling live AI replies. */
(function initGrowixChat(){
  if(document.getElementById('growix-chat-launch')) return;
  const isArabic=()=>document.documentElement.lang==='ar';
  const launch=document.createElement('button');launch.id='growix-chat-launch';launch.className='chat-launch';launch.type='button';launch.textContent='Chat with GROWIX';launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-controls','growix-chat-panel');
  const panel=document.createElement('section');panel.id='growix-chat-panel';panel.className='chat-panel';panel.setAttribute('aria-label','GROWIX chat assistant');
  const head=document.createElement('div');head.className='chat-head';
  const title=document.createElement('div');const strong=document.createElement('strong');strong.textContent='GROWIX Assistant';const sub=document.createElement('small');sub.textContent='Website chat preview · No messages are stored';title.append(strong,sub);
  const close=document.createElement('button');close.className='chat-close';close.type='button';close.textContent='×';close.setAttribute('aria-label','Close chat');head.append(title,close);
  const log=document.createElement('div');log.className='chat-log';log.setAttribute('aria-live','polite');
  const form=document.createElement('form');form.className='chat-form';const input=document.createElement('input');input.type='text';input.maxLength=500;input.placeholder='Ask about our services…';input.setAttribute('aria-label','Your message');input.required=true;
  const send=document.createElement('button');send.type='submit';send.textContent='Send';form.append(input,send);
  const note=document.createElement('div');note.className='chat-note';note.textContent='Preview assistant: automated topic guidance only, not a live AI service. Please do not enter sensitive or confidential information.';
  panel.append(head,log,form,note);document.body.append(launch,panel);
  function bubble(message,who){const el=document.createElement('div');el.className='chat-bubble '+(who||'');el.textContent=message;log.append(el);log.scrollTop=log.scrollHeight;}
  bubble('Hi! Welcome to GROWIX. Ask about SEO, social media, digital ads, branding, websites or AI video editing.');
  function answer(q){
    const t=q.toLowerCase();
    if(/video|reel|edit|فيديو|تحرير|ريلز/.test(t))return 'We offer AI-assisted reels, promotional videos, product videos and social ad creatives. Tell us what type of video you need. WhatsApp: +968 7531 3474.';
    if(/seo|google|search|تحسين|جوجل/.test(t))return 'Our SEO service focuses on technical website health, relevant content and local search visibility in Oman. Rankings are not guaranteed. Contact us to discuss your website.';
    if(/social|instagram|content|سوشيال|تواصل/.test(t))return 'GROWIX can help with social media planning, content creation, design and community engagement. Share your business type with our team.';
    if(/price|cost|pricing|سعر|تكلفة/.test(t))return 'Pricing depends on the service, scope and deliverables. Request a tailored quotation at sainabafaisal11@gmail.com or WhatsApp +968 7531 3474.';
    if(/contact|whatsapp|email|اتصال|واتساب|بريد/.test(t))return 'Email: sainabafaisal11@gmail.com · WhatsApp: +968 7531 3474 · Instagram: @Growixdigitalmarketing.';
    if(/brand|website|design|هوية|موقع|تصميم/.test(t))return 'We provide branding, visual design and responsive website experiences. Tell us about your goals and we can discuss the right scope.';
    return 'Thanks for your message. This is a website chat preview, not a live AI model yet. Contact our team at sainabafaisal11@gmail.com or WhatsApp +968 7531 3474 for a personal reply.';
  }
  function toggle(open){panel.classList.toggle('open',open);launch.setAttribute('aria-expanded',String(open));if(open)input.focus();}
  launch.addEventListener('click',()=>toggle(!panel.classList.contains('open')));close.addEventListener('click',()=>toggle(false));
  form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;bubble(q,'user');input.value='';window.setTimeout(()=>bubble(answer(q),'bot'),180);});
  const languageButton=document.getElementById('lang');
  if(languageButton)languageButton.addEventListener('click',()=>{const ar=isArabic();launch.textContent=ar?'مساعد GROWIX':'Chat with GROWIX';input.placeholder=ar?'اكتب سؤالك…':'Ask about our services…';send.textContent=ar?'إرسال':'Send';});
  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||document.body.classList.contains('reduce'))return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.setProperty('--pointer-x',(x*100)+'%');card.style.setProperty('--pointer-y',(y*100)+'%');card.style.transform='perspective(900px) rotateX('+((.5-y)*4)+'deg) rotateY('+((x-.5)*5)+'deg) translateY(-5px)';});
    card.addEventListener('pointerleave',()=>{card.style.transform='';});
  });
})();
