'use strict';

function showVersion() {
  const fun = location.hash === '#joke';
  document.documentElement.classList.toggle('fun', fun);
  document.documentElement.classList.toggle('business', !fun && location.hash !== '#stik');
  document.querySelector('meta[name=theme-color]').content = fun ? '#fff8ea' : '#fafaf8';
  document.title = fun ? 'ŽanGPT — Žan Šoštar' : 'Žan Šoštar — Nepremičnine in marketing';
}

showVersion();
document.addEventListener('DOMContentLoaded', () => {
  const gift = document.querySelector('#present');
  document.querySelector('.stamp').addEventListener('click', () => gift.showModal());
  gift.addEventListener('click', event => {
    if (event.target !== gift) return;
    const box = gift.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) gift.close();
  });
  window.addEventListener('hashchange', () => {
    gift.close();
    showVersion();
  });
});
