(function(){
  const cmp=document.getElementById('cmp'),r=document.getElementById('cmp-r');
  r.addEventListener('input',()=>cmp.style.setProperty('--pos',r.value+'%'));

  const f=document.getElementById('anfrage'),th=document.getElementById('thanks'),wa=document.getElementById('wa');
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const req=[f.name,f.ort,f.tel];let first=null;
    req.forEach(el=>{const bad=!el.value.trim();el.classList.toggle('err',bad);if(bad&&!first)first=el;});
    if(first){first.focus();return;}
    const t='Hallo S & K Service, ich möchte eine Entrümpelung anfragen.\nLeistung: '+f.art.value+'\nName: '+f.name.value+'\nPLZ/Ort: '+f.ort.value+'\nTelefon: '+f.tel.value+'\nRückrufzeit: '+f.zeit.value;
    wa.href='https://wa.me/4915567461194?text='+encodeURIComponent(t);
    th.hidden=false;th.scrollIntoView({behavior:'smooth',block:'nearest'});
  });
})();
