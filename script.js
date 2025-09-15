// populate year
document.getElementById('year').textContent = new Date().getFullYear();

// mobile menu toggle + animation
const menuBtn = document.querySelector('.menu-btn');
const mobilePanel = document.getElementById('mobilePanel');

function toggleMenu(){
  const open = menuBtn.classList.toggle('open');
  if(open){
    mobilePanel.classList.add('open');
    mobilePanel.setAttribute('aria-hidden','false');
    menuBtn.setAttribute('aria-label','Close menu');
  } else {
    mobilePanel.classList.remove('open');
    mobilePanel.setAttribute('aria-hidden','true');
    menuBtn.setAttribute('aria-label','Open menu');
  }
}
menuBtn.addEventListener('click', toggleMenu);

// close mobile panel when clicking a link
Array.from(mobilePanel.querySelectorAll('a')).forEach(a=>a.addEventListener('click',()=>{
  menuBtn.classList.remove('open');
  mobilePanel.classList.remove('open');
  mobilePanel.setAttribute('aria-hidden','true');
}));

// close mobile panel on escape
window.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape'){
    menuBtn.classList.remove('open');
    mobilePanel.classList.remove('open');
  }
});

// smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// reset if resizing to wide screen
window.addEventListener('resize', ()=>{
  if(window.innerWidth > 720){
    menuBtn.classList.remove('open');
    mobilePanel.classList.remove('open');
  }
});
