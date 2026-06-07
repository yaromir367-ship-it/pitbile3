// Simple TV/remote keyboard navigation for focusable tiles and buttons
document.addEventListener('DOMContentLoaded',()=>{
  const focusables = Array.from(document.querySelectorAll('.tv-focusable'));
  if(!focusables.length) return;

  // ensure first element is focused
  setTimeout(()=>{ focusables[0].focus() }, 200);

  function getColumns(){
    const grid = document.querySelector('.tiles-grid');
    if(!grid) return 3;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
    return Math.max(1, cols);
  }

  document.addEventListener('keydown', (e)=>{
    const idx = focusables.indexOf(document.activeElement);
    if(idx === -1) return;
    const cols = getColumns();
    if(e.key === 'ArrowRight'){
      const next = Math.min(focusables.length-1, idx+1);
      focusables[next].focus(); e.preventDefault();
    } else if(e.key === 'ArrowLeft'){
      const prev = Math.max(0, idx-1);
      focusables[prev].focus(); e.preventDefault();
    } else if(e.key === 'ArrowDown'){
      const next = Math.min(focusables.length-1, idx+cols);
      focusables[next].focus(); e.preventDefault();
    } else if(e.key === 'ArrowUp'){
      const prev = Math.max(0, idx-cols);
      focusables[prev].focus(); e.preventDefault();
    } else if(e.key === 'Enter' || e.key === 'OK'){
      const el = document.activeElement;
      if(el && el.tagName === 'A' && el.href) window.open(el.href, '_blank');
      // for tiles, you can hook actions here (open details)
      e.preventDefault();
    }
  });
});
