'use strict';
const progress = document.querySelector('#progress');
function updateProgress(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if(progress) progress.style.width = (max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0) + '%';
}
window.addEventListener('scroll', updateProgress, {passive: true});
window.addEventListener('resize', updateProgress);
updateProgress();

const links = [...document.querySelectorAll('.toc a')];
if('IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries => {
    for(const entry of entries){
      if(entry.isIntersecting){
        links.forEach(link => {
          if(link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    }
  }, {rootMargin: '-20% 0px -55% 0px'});
  document.querySelectorAll('.chapter').forEach(section => observer.observe(section));
}

const mapBtn = document.querySelector('#open-map-modal');
const mapModal = document.querySelector('#map-modal');
const mapImg = document.querySelector('#map-modal-img');
const zoomLabel = document.querySelector('#map-zoom-label');
const zoomInBtn = document.querySelector('#map-zoom-in');
const zoomOutBtn = document.querySelector('#map-zoom-out');
const zoomResetBtn = document.querySelector('#map-zoom-reset');
const closeBtn = document.querySelector('#map-modal-close');

let zoomPct = 100;
function applyZoom(val){
  zoomPct = Math.min(450, Math.max(100, val));
  if(mapImg) mapImg.style.width = zoomPct + '%';
  if(zoomLabel) zoomLabel.textContent = zoomPct + '%';
}

if(mapBtn && mapModal && typeof mapModal.showModal === 'function'){
  mapBtn.addEventListener('click', () => {
    applyZoom(100);
    mapModal.showModal();
  });
  if(zoomInBtn) zoomInBtn.addEventListener('click', () => applyZoom(zoomPct + 50));
  if(zoomOutBtn) zoomOutBtn.addEventListener('click', () => applyZoom(zoomPct - 50));
  if(zoomResetBtn) zoomResetBtn.addEventListener('click', () => applyZoom(100));
  if(closeBtn) closeBtn.addEventListener('click', () => mapModal.close());
  mapModal.addEventListener('click', e => {
    if(e.target === mapModal) mapModal.close();
  });
}
