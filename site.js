/* Local, private filtering: no analytics, cookies or network calls. */
(()=>{
  const list=document.getElementById('publication-list');
  const search=document.getElementById('publication-search');
  const sort=document.getElementById('publication-sort');
  const summary=document.getElementById('results-count');
  const empty=document.getElementById('empty-results');
  const filters=[...document.querySelectorAll('[data-filter]')];
  const items=list?[...list.querySelectorAll('.pub-card')]:[];
  let selected='tous';
  const normalise=s=>(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  function update(){
    if(!list)return;
    const q=normalise(search?.value.trim()||'');
    const visible=items.filter(x=>(selected==='tous'||x.dataset.domain===selected)&&normalise(x.dataset.title).includes(q));
    const mode=sort?.value||'recent';
    visible.sort((a,b)=>mode==='alpha'?normalise(a.dataset.alpha).localeCompare(normalise(b.dataset.alpha),'fr'):
      mode==='ancien'?a.dataset.date.localeCompare(b.dataset.date):b.dataset.date.localeCompare(a.dataset.date));
    items.forEach(el=>el.hidden=!visible.includes(el));
    visible.forEach(el=>list.appendChild(el));
    if(summary)summary.textContent=`${visible.length} publication${visible.length>1?'s':''} affichée${visible.length>1?'s':''}`;
    if(empty)empty.hidden=visible.length>0;
  }
  filters.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;filters.forEach(f=>{
    const active=f===b;f.classList.toggle('active',active);f.setAttribute('aria-pressed',String(active));
  });update()}));
  search?.addEventListener('input',update);
  sort?.addEventListener('change',update);
  document.querySelectorAll('[data-choose]').forEach(b=>b.addEventListener('click',()=>{
    const btn=filters.find(x=>x.dataset.filter===b.dataset.choose);
    if(btn)btn.click();
    document.getElementById('publications')?.scrollIntoView({behavior:'smooth'});
  }));
  document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{
    const txt=b.getAttribute('data-copy');
    try { await navigator.clipboard.writeText(txt); const old=b.textContent;b.textContent='Copié ✓';setTimeout(()=>{b.textContent=old},1800); }
    catch(_){const el=document.createElement('textarea');el.value=txt;el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();try{document.execCommand('copy');b.textContent='Copié ✓'}catch(e){b.textContent='Sélectionnez la citation pour la copier'}el.remove();}
  }));
  if(list)update();
})();
