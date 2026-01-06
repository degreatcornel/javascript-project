document.addEventListener('DOMContentLoaded', function(){
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.querySelectorAll('.carousel-slide'));
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');

  if(!track || slides.length === 0) return;

  const dotsNav = document.createElement('div');
  dotsNav.className = 'carousel-dots';
  slides.forEach((_, i) => {
    const btn = document.createElement('button');
    if(i===0) btn.classList.add('active');
    btn.addEventListener('click', () => moveToSlide(i));
    dotsNav.appendChild(btn);
  });
  track.parentElement.appendChild(dotsNav);

  let currentIndex = 0;

  function updateButtons(){
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length-1;
  }

  function updateDots(){
    const dots = dotsNav.querySelectorAll('button');
    dots.forEach((d, idx) => d.classList.toggle('active', idx===currentIndex));
  }

  function moveToSlide(index){
    const slideWidth = slides[0].getBoundingClientRect().width + 24; // include gap
    track.style.transform = `translateX(-${index * slideWidth}px)`;
    currentIndex = index;
    updateButtons();
    updateDots();
  }

  prevBtn.addEventListener('click', ()=>{
    if(currentIndex>0) moveToSlide(currentIndex-1);
  });
  nextBtn.addEventListener('click', ()=>{
    if(currentIndex < slides.length-1) moveToSlide(currentIndex+1);
  });

  // make responsive: recalc on resize
  window.addEventListener('resize', ()=> moveToSlide(currentIndex));
});
