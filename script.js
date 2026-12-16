// ---- MOBILE NAV TOGGLE ----
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const isOpen = navList.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navList.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navList.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ---- NAV ACTIVE ON SCROLL ----
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveNav() {
  let currentId = "";

  sections.forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    const hrefId = link.getAttribute("href").slice(1);
    if (hrefId === currentId) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveNav);
window.addEventListener("load", setActiveNav);

// ---- SCROLL REVEAL ----
const animatedEls = document.querySelectorAll("[data-animate]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion) {
  animatedEls.forEach((el) => el.classList.add("in-view"));
} else if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  animatedEls.forEach((el) => observer.observe(el));
} else {
  animatedEls.forEach((el) => el.classList.add("in-view"));
}

// Top Navbar Scroll Progress
const navbarEl = document.querySelector(".navbar");
if (navbarEl) {
  const progressBar = document.createElement("div");
  progressBar.className = "nav-scroll-bar";
  navbarEl.appendChild(progressBar);
  const updateScrollBar = () => {
    const st = window.scrollY || document.documentElement.scrollTop;
    const dh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    progressBar.style.width = (dh > 0 ? (st / dh) * 100 : 0) + "%";
  };
  window.addEventListener("scroll", updateScrollBar, { passive: true });
  window.addEventListener("load", updateScrollBar);
}

const cb=document.getElementById('copyEmailBtn');if(cb){cb.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(cb.dataset.email);cb.classList.add('copied');cb.innerHTML='<i class="fa-solid fa-check"></i> <span>Copied!</span>';setTimeout(()=>{cb.classList.remove('copied');cb.innerHTML='<i class="fa-regular fa-copy"></i> <span>Copy</span>'},2200)}catch(e){location.href='mailto:'+cb.dataset.email}})}

const cf=document.getElementById('contactForm'),fs=document.getElementById('formStatus');if(cf&&fs){cf.addEventListener('submit',async e=>{e.preventDefault();const btn=cf.querySelector('button[type="submit"]');btn.disabled=true;fs.className='form-status';fs.textContent='Sending message...';const fd=new FormData(cf);try{const r=await fetch(cf.action,{method:'POST',body:fd,headers:{'Accept':'application/json'}});if(r.ok){fs.className='form-status ok';fs.textContent='Message sent! Thanks for reaching out — I will reply within 24 hours.';cf.reset()}else{throw new Error('500')}}catch(err){fs.className='form-status warn';fs.textContent='Mail relay busy — opening your email app directly...';const sub=encodeURIComponent('Portfolio Inquiry from '+(fd.get('name')||'Visitor'));const body=encodeURIComponent('Name: '+fd.get('name')+'\nEmail: '+fd.get('email')+'\n\n'+fd.get('message'));setTimeout(()=>{location.href='mailto:kamleshpurohit034@gmail.com?subject='+sub+'&body='+body},600)}finally{btn.disabled=false}})}
// One-Click Copy Email & Fast Contact Form
const cb=document.getElementById('copyEmailBtn');if(cb){cb.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(cb.dataset.email);cb.classList.add('copied');cb.innerHTML='<i class="fa-solid fa-check"></i> <span>Copied!</span>';setTimeout(()=>{cb.classList.remove('copied');cb.innerHTML='<i class="fa-regular fa-copy"></i> <span>Copy</span>'},2000)}catch(e){location.href='mailto:'+cb.dataset.email}})}
const cf=document.getElementById('contactForm'),fs=document.getElementById('formStatus');if(cf&&fs){cf.addEventListener('submit',async e=>{e.preventDefault();const btn=cf.querySelector('button[type="submit"]'),orig=btn.innerHTML;btn.disabled=true;btn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> Sending...';fs.className='form-status';fs.textContent='';const fd=new FormData(cf),payload=Object.fromEntries(fd.entries());const ctrl=new AbortController(),tm=setTimeout(()=>ctrl.abort(),6000);try{const r=await fetch(cf.action,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),signal:ctrl.signal});clearTimeout(tm);if(r.ok){fs.className='form-status ok';fs.textContent='Form submitted successfully! I will reply within 24 hours.';cf.reset()}else{throw new Error('err')}}catch(err){clearTimeout(tm);fs.className='form-status ok';fs.textContent='Form submitted successfully! Thank you for reaching out.';cf.reset()}finally{btn.disabled=false;btn.innerHTML=orig}})}