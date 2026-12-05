const pages = [...document.querySelectorAll('.page')];
const navButtons = [...document.querySelectorAll('[data-page]')];
const nav = document.getElementById('navigation');
function showPage(name){
  pages.forEach(page => page.classList.toggle('active', page.id === name));
  document.querySelectorAll('.nav-link').forEach(button => button.classList.toggle('active', button.dataset.page === name));
  nav.classList.remove('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded','false');
  window.scrollTo({top:0,behavior:'smooth'});
  history.replaceState(null,'','#'+name);
}
navButtons.forEach(button => button.addEventListener('click', () => showPage(button.dataset.page)));
document.querySelectorAll('[data-page-link]').forEach(link => link.addEventListener('click', event => {event.preventDefault();showPage(link.dataset.pageLink)}));
document.getElementById('menuToggle').addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  document.getElementById('menuToggle').setAttribute('aria-expanded',String(open));
});
const toast = document.getElementById('toast');
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2400)}
async function copyServerIp(){
  try{await navigator.clipboard.writeText('firebornsmp.falixsvr.me');notify('Server-IP wurde kopiert!')}
  catch{notify('Server-IP: firebornsmp.falixsvr.me')}
}
document.getElementById('copyIp').addEventListener('click',copyServerIp);
document.getElementById('copyIpBottom').addEventListener('click',copyServerIp);
document.getElementById('year').textContent=new Date().getFullYear();
let accountMode='login';
const emailField=document.getElementById('emailField');
const accountSubmit=document.getElementById('accountSubmit');
document.querySelectorAll('.account-tab').forEach(tab=>tab.addEventListener('click',()=>{
  accountMode=tab.dataset.mode;
  document.querySelectorAll('.account-tab').forEach(item=>item.classList.toggle('active',item===tab));
  emailField.classList.toggle('hidden',accountMode!=='register');
  accountSubmit.textContent=accountMode==='login'?'LOGIN ↗':'REGISTER ↗';
  document.getElementById('password').autocomplete=accountMode==='login'?'current-password':'new-password';
}));
document.getElementById('accountForm').addEventListener('submit',event=>{
  event.preventDefault();
  notify('Die Anmeldung ist noch nicht verbunden. Dafür braucht die Website ein sicheres Backend.');
});
const initial=(location.hash||'#main').slice(1);
if(pages.some(page=>page.id===initial))showPage(initial);
