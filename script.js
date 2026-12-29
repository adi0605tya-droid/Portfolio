
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];let f='All';
function filter(){let n=0,q=$('#q').value.toLowerCase();all('.card').forEach(c=>{c.hidden=!((f=='All'||c.dataset.c==f)&&c.dataset.t.toLowerCase().includes(q));if(!c.hidden)n++});all('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==f));$('#count').textContent=n?n+' certificates shown':'No matches. Try another word or choose All.'}
function show(t,img,pdf){$('#dt').textContent=t;$('#di').src=img;$('#di').alt=t;$('#open').href=pdf;$('#dlg').showModal()}
all('[data-f]').forEach(b=>b.onclick=()=>{f=b.dataset.f;filter()});$('#q').oninput=filter;
all('.card').forEach(c=>c.onclick=()=>show(c.dataset.t,'assets/certificates/'+c.dataset.s+'.jpg','assets/certificates/'+c.dataset.s+'.pdf'));
$('#showr').onclick=()=>show('Résumé','assets/resume.jpg','assets/resume.pdf');$('#close').onclick=()=>$('#dlg').close();$('#dlg').onclick=e=>{if(e.target.id=='dlg')e.target.close()};
$('#theme').onclick=()=>{const r=document.documentElement,d=r.dataset.theme?r.dataset.theme=='dark':matchMedia('(prefers-color-scheme:dark)').matches;r.dataset.theme=d?'light':'dark'};
filter();