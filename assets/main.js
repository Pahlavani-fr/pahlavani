// Menu mobile
const b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b){b.addEventListener('click',()=>{const o=n.classList.toggle('ouvert');b.setAttribute('aria-expanded',o)});}
// Apparition au défilement
const els=document.querySelectorAll('.apparition');
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vu');io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>io.observe(e));}else{els.forEach(e=>e.classList.add('vu'));}
// Formulaire de contact -> messagerie
const f=document.getElementById('form-contact');
if(f){f.addEventListener('submit',ev=>{ev.preventDefault();const d=new FormData(f);
const corps=`${d.get('message')}\n\n— ${d.get('nom')}${d.get('club')?' ('+d.get('club')+')':''}`;
location.href=`mailto:contact@pahlavani.fr?subject=${encodeURIComponent('[pahlavani.fr] '+d.get('objet'))}&body=${encodeURIComponent(corps)}`;});}
