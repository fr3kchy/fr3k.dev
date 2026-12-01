(() => {
  const search=document.querySelector('#register-search');
  if(!search)return;
  const cards=[...document.querySelectorAll('[data-flagship-card]')];
  const groups=[...document.querySelectorAll('[data-register-layer]')];
  const count=document.querySelector('#register-count');
  const empty=document.querySelector('#register-empty');
  const update=()=>{
    const q=search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let visible=0;
    for(const card of cards){
      const haystack=card.textContent.toLowerCase();
      card.hidden=!q.every(word=>haystack.includes(word));
      if(!card.hidden)visible++;
    }
    for(const group of groups)group.hidden=!group.querySelector('[data-flagship-card]:not([hidden])');
    count.textContent=visible+' of '+cards.length+' systems';
    empty.hidden=visible!==0;
  };
  search.addEventListener('input',update);
  update();
})();
