// main.js — keep this file in js/main.js
document.addEventListener('DOMContentLoaded', function() {
  // Year stamps
  const years = ['year','year2','year3','year4','year5'];
  years.forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.textContent = new Date().getFullYear();
  });

  // Nav toggle for mobile
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('main-nav');
  if(navToggle) {
    navToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // Set active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path) a.classList.add('active');
  });

  // Typed effect
  const typedEl = document.getElementById('typed');
  if(typedEl){
    const words = ['MCA Student','Software Developer','Data Analyst'];
    let i=0,j=0,back=false;
    function tick(){
      const current = words[i];
      if(!back) {
        typedEl.textContent = current.slice(0, ++j);
        if(j === current.length){ back = true; setTimeout(tick,900); return;}
      } else {
        typedEl.textContent = current.slice(0, --j);
        if(j===0){ back=false; i=(i+1)%words.length; }
      }
      setTimeout(tick, back?60:80);
    }
    tick();
  }

  // Skill bars animate when in view
  const skillBars = document.querySelectorAll('.skill-bar');
  const obs = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        const pct = el.dataset.skill || 70;
        el.querySelector('.skill-fill').style.width = pct + '%';
        obs.unobserve(el);
      }
    });
  }, {threshold:0.35});
  skillBars.forEach(b => obs.observe(b));

  // Project filters
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card=>{
        if(filter === 'all') card.style.display = '';
        else card.style.display = (card.dataset.category === filter) ? '' : 'none';
      });
    });
  });

  // Modal for projects
  const modal = document.getElementById('modal');
  const modalContent = document.getElementById('modal-content');
  document.querySelectorAll('.open-modal').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const title = btn.dataset.title || 'Project';
      // create simple content — expand as needed
      modalContent.innerHTML = `
        <h2>${title}</h2>
        <p>Detailed description, technologies used, your role, and learnings. Expand this with code links or GitHub repos.</p>
        <p><strong>Technologies:</strong> Python, SQL, scikit-learn, pandas</p>
        <a class="btn" href="resume.html">View Resume</a>
      `;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden','false');
    });
  });
  const modalClose = document.getElementById('modal-close');
  if(modalClose) modalClose.addEventListener('click', ()=>{ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); });

  // Close modal on background click
  if(modal) modal.addEventListener('click', (e)=>{ if(e.target === modal){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); } });

  // Contact form simple behavior
  const contactForm = document.getElementById('contact-form');
  if(contactForm){
    const msg = document.getElementById('form-msg');
    contactForm.addEventListener('submit', (e)=>{
      e.preventDefault();
      msg.textContent = 'Thanks! Message saved locally (demo). Replace with your form endpoint or email send integration.';
      contactForm.reset();
    });
    // send button for non-submit demo
    const sendBtn = document.getElementById('send-btn');
    if(sendBtn) sendBtn.addEventListener('click', ()=>{
      // perform same action
      msg.textContent = 'Thanks! Message saved locally (demo). Replace with your form endpoint or email send integration.';
      setTimeout(()=>msg.textContent = '', 4000);
    });
  }
});
