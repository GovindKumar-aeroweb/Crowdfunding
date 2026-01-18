
const slides = document.querySelectorAll('.slide');
const overlay = document.getElementById('overlay');
const campForm = document.getElementById('campaignForm');
const successMsg = document.getElementById('formSuccess');


const data = [
  { badge: 'Health & Medical', title: 'When people come together, miracles happen', desc: 'India\'s most trusted crowdfunding platform for medical emergencies, education, startups & social causes', theme: 'health' },
  { badge: 'Startup Funding', title: 'Fuel ideas that change India', desc: 'Support innovative startups across India', theme: 'startup' },
  { badge: 'Orphan Care', title: 'Every child deserves love and opportunity', desc: 'Support orphanages across India', theme: 'orphan' },
  { badge: 'Education', title: 'Education creates opportunity', desc: 'Help students achieve their dreams', theme: 'education' }
];

let curr = 0;


function init() {
  slides[0].classList.add('active');
  startSlideRotation();
  setupEvents();
}

function setupEvents() {
  if (campForm) campForm.addEventListener('submit', submitCamp);
  document.addEventListener('keydown', escKey);
}


function startSlideRotation() {
  setInterval(() => {
    slides[curr].classList.remove('active');
    curr = (curr + 1) % slides.length;
    slides[curr].classList.add('active');


    if (overlay) overlay.className = 'overlay ' + data[curr].theme;
    const badge = document.getElementById('badge');
    const title = document.getElementById('title');
    const desc = document.getElementById('desc');
    if (badge) badge.innerText = data[curr].badge;
    if (title) title.innerText = data[curr].title;
    if (desc) desc.innerText = data[curr].desc;
  }, 4000);
}


function submitCamp(e) {
  e.preventDefault();
  successMsg.classList.add('active');
  campForm.reset();
  setTimeout(() => successMsg.classList.remove('active'), 5000);
  console.log('Campaign submitted successfully!');
}


function openDonate() {
  const modal = document.getElementById('donateModal');
  modal.classList.add('active');
  const amt = document.getElementById('amount');
  amt.focus();
  document.querySelectorAll('.quick-amount').forEach(el => el.classList.remove('active'));
}

function closeDonate() {
  const modal = document.getElementById('donateModal');
  modal.classList.remove('active');
  document.getElementById('success').classList.remove('active');
  document.querySelector('.form').style.display = 'block';
  document.getElementById('amount').value = '';
}

function setAmount(amount, event) {
  const amt = document.getElementById('amount');
  if (amount === 'other') {
    amt.value = '';
    amt.focus();
    document.querySelectorAll('.quick-amount').forEach(el => el.classList.remove('active'));
    if (event) event.target.classList.add('active');
    return;
  }
  amt.value = amount;
  document.querySelectorAll('.quick-amount').forEach(el => {
    el.classList.remove('active');
    if (el.textContent.includes(amount)) el.classList.add('active');
  });
}

function payNow() {
  const amt = document.getElementById('amount');
  if (!amt.value || amt.value <= 0) {
    alert('Enter a valid amount');
    amt.focus();
    return;
  }
  document.querySelector('.form').style.display = 'none';
  document.getElementById('success').classList.add('active');
  console.log(`Paying ₹${amt.value}`);
  setTimeout(() => closeDonate(), 3000);
}

function escKey(e) {
  if (e.key === 'Escape' && document.getElementById('donateModal').classList.contains('active')) {
    closeDonate();
  }
}


document.addEventListener('DOMContentLoaded', init);

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    header.classList.add('scrolled'); 
  } else {
    header.classList.remove('scrolled'); 
  }
});
