'use strict';
// Paste the NEW Seven Tiny Toes Apps Script deployment URL here (NOT the Giggleberry URL).
const INTEREST_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxPRtB-85RuwyOr61FvFxuXv0PcqeiC2Q_mhl4b9bs36471ilmBoNvlHyY0Kp7Jcp5szA/exec';

const form = document.querySelector('#interest-form');
const message = document.querySelector('#form-message');
const submit = document.querySelector('#submit-button');
const ready = /^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(INTEREST_ENDPOINT);

document.querySelector('#year').textContent = new Date().getFullYear();
const menu = document.querySelector('#menu-button');
const navigation = document.querySelector('#nav-links');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navigation.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));

// Allow date of birth up to five years in the future, for expectant families.
function isoLocalDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
const dob = form.elements.namedItem('dob');
const fiveYearsAhead = new Date();
fiveYearsAhead.setFullYear(fiveYearsAhead.getFullYear() + 5);
dob.max = isoLocalDate(fiveYearsAhead);

if (!ready) {
  submit.disabled = true;
  message.textContent = 'The interest form will open after we connect it to our Google Sheet. Meanwhile, please contact seventinytoes@gmail.com.';
  message.classList.add('bad');
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  message.textContent = '';
  message.className = 'form-message';
  if (!ready || !form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form).entries());
  if (data.website) return; // invisible spam trap
  if (data.dob > dob.max) {
    message.textContent = 'Date of birth must be within five years from today.';
    message.classList.add('bad');
    return;
  }
  submit.disabled = true;
  submit.textContent = 'Sending…';
  try {
    // Apps Script web apps do not offer a CORS-readable JSON response.
    // Fetch no-cors only confirms network delivery was attempted, not sheet insertion.
    await fetch(INTEREST_ENDPOINT, {
      method: 'POST',
      mode: 'no-cors',
      redirect: 'follow',
      headers: {'Content-Type': 'text/plain;charset=utf-8'},
      body: JSON.stringify(data)
    });
    form.reset();
    message.textContent = 'Your interest form was sent for processing. If you do not hear from us, please contact seventinytoes@gmail.com to confirm we received it.';
    message.classList.add('good');
  } catch (err) {
    message.textContent = 'Unable to send your form. Please email seventinytoes@gmail.com directly.';
    message.classList.add('bad');
  } finally {
    submit.disabled = false;
    submit.textContent = 'Send interest form ↗';
  }
});

// Carousel: one stacked frame, crossfade, arrows and dots; pause on interaction.
(() => {
  const carousel = document.querySelector('#hero-carousel');
  if (!carousel) return;
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const dots = Array.from(carousel.querySelectorAll('.dot'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, timer;
  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach((el,i) => {
      el.classList.toggle('active',i===current);
      el.setAttribute('aria-hidden',String(i!==current));
    });
    dots.forEach((el,i) => {
      el.classList.toggle('active',i===current);
      if(i===current) el.setAttribute('aria-current','true');
      else el.removeAttribute('aria-current');
    });
  }
  function stop(){clearInterval(timer);timer=undefined;}
  function start(){stop();if(!reduced.matches&&!document.hidden)timer=setInterval(()=>show(current+1),6000);}
  carousel.querySelector('#slide-prev').addEventListener('click',()=>{show(current-1);start();});
  carousel.querySelector('#slide-next').addEventListener('click',()=>{show(current+1);start();});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start();}));
  carousel.addEventListener('mouseenter',stop);
  carousel.addEventListener('mouseleave',start);
  carousel.addEventListener('focusin',stop);
  carousel.addEventListener('focusout',e=>{if(!carousel.contains(e.relatedTarget))start();});
  document.addEventListener('visibilitychange',start);
  if(reduced.addEventListener)reduced.addEventListener('change',start);
  show(0);start();
})();
