// TECH SCROLL
const techs=[
  {n:'Python', svg:`<svg width="22" height="22" viewBox="0 0 256 255" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="a" x1="12.959%" x2="79.639%" y1="12.039%" y2="78.201%"><stop offset="0%" stop-color="#387EB8"/><stop offset="100%" stop-color="#366994"/></linearGradient><linearGradient id="b" x1="19.128%" x2="90.742%" y1="20.579%" y2="88.429%"><stop offset="0%" stop-color="#FFE052"/><stop offset="100%" stop-color="#FFC331"/></linearGradient></defs><path fill="url(#a)" d="M126.916.072c-64.832 0-60.784 28.115-60.784 28.115l.072 29.128h61.868v8.745H41.631S.145 61.355.145 126.77c0 65.417 36.21 63.097 36.21 63.097h21.61v-30.356s-1.165-36.21 35.632-36.21h61.362s34.475.557 34.475-33.319V33.97S194.67.072 126.916.072zM92.802 19.66a11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13 11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.13z"/><path fill="url(#b)" d="M128.757 254.126c64.832 0 60.784-28.115 60.784-28.115l-.072-29.127H127.6v-8.745h86.441s41.486 4.705 41.486-60.712c0-65.416-36.21-63.096-36.21-63.096h-21.61v30.355s1.165 36.21-35.632 36.21H100.074s-34.475-.557-34.475 33.32v56.013s-5.235 33.897 63.158 33.897zm34.114-19.586a11.12 11.12 0 0 1-11.13-11.13 11.12 11.12 0 0 1 11.13-11.131 11.12 11.12 0 0 1 11.13 11.13 11.12 11.12 0 0 1-11.13 11.13z"/></svg>`},
  {n:'SQL', svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="12" cy="5" rx="9" ry="3.5" fill="#336791"/><path d="M3 5v4.5C3 11.43 7.03 13 12 13s9-1.57 9-3.5V5" fill="#4479A1"/><ellipse cx="12" cy="9.5" rx="9" ry="3.5" fill="#4479A1"/><path d="M3 9.5V14C3 15.93 7.03 17.5 12 17.5S21 15.93 21 14V9.5" fill="#336791"/><ellipse cx="12" cy="14" rx="9" ry="3.5" fill="#336791"/><path d="M3 14v4.5C3 20.43 7.03 22 12 22s9-1.57 9-3.5V14" fill="#4479A1"/><ellipse cx="12" cy="18.5" rx="9" ry="3.5" fill="#4479A1"/></svg>`},
  {n:'Pandas', svg:`<svg width="22" height="22" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="4.5" y="1.5" width="3.5" height="8" rx="1.75" fill="#E70488"/><rect x="16" y="1.5" width="3.5" height="8" rx="1.75" fill="#150458"/><rect x="4.5" y="14.5" width="3.5" height="8" rx="1.75" fill="#150458"/><rect x="16" y="14.5" width="3.5" height="8" rx="1.75" fill="#E70488"/><rect x="8" y="9.5" width="8" height="5" rx="1" fill="#E70488" opacity="0.75"/></svg>`},
  {n:'NumPy', svg:`<svg width="22" height="22" viewBox="0 0 124 124" xmlns="http://www.w3.org/2000/svg"><path d="M55.468 2.013L1.502 33.161v62.266l53.966 31.148 53.966-31.148V33.161z" fill="#4DABCF"/><path d="M55.468 2.013v62.266L1.502 33.161z" fill="#4D77CF"/><path d="M55.468 64.279L1.502 95.427l53.966 31.148z" fill="#3D5FA0"/><path d="M55.468 2.013l53.966 31.148-53.966 31.118z" fill="#4D77CF"/><path d="M55.468 64.279l53.966 31.148-53.966 31.148z" fill="#3D5FA0"/><path d="M1.502 33.161l53.966 31.118-53.966 31.148z" fill="#6AABCF"/><path d="M55.468 64.279l53.966-31.118-53.966-31.148z" fill="#4D6BAD"/></svg>`},
  {n:'AWS', svg:`<svg width="22" height="22" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path fill="#FF9900" d="M22.9 38.2c0 1 .1 1.8.3 2.3.2.5.5 1.1.9 1.7.1.2.2.4.2.6 0 .3-.2.6-.5.8l-1.7 1.1c-.2.1-.5.2-.7.2-.3 0-.5-.1-.8-.3-.4-.4-.7-.8-1-1.3-.3-.5-.6-1-.9-1.6-2.1 2.5-4.8 3.8-8 3.8-2.3 0-4.1-.6-5.4-1.9-1.3-1.3-2-3-2-5.2 0-2.3.8-4.2 2.4-5.6 1.6-1.4 3.8-2.1 6.6-2.1.9 0 1.8.1 2.8.2 1 .1 2 .3 3.1.6v-2c0-2-.4-3.5-1.2-4.3-.8-.8-2.3-1.2-4.3-1.2-.9 0-1.9.1-2.9.3-1 .2-2 .6-3 1-.4.2-.7.3-.9.4-.2 0-.4.1-.5.1-.4 0-.6-.3-.6-.8v-1.2c0-.4.1-.7.2-.8.1-.2.4-.4.8-.5 1-.4 2.1-.8 3.5-1.1 1.4-.3 2.8-.5 4.3-.5 3.2 0 5.5.7 7 2.2 1.5 1.5 2.2 3.7 2.2 6.7v8.8zm-11 4.1c.9 0 1.8-.2 2.8-.5 1-.3 1.8-.9 2.5-1.7.4-.5.7-1 .9-1.6.2-.6.3-1.3.3-2.1V35c-.8-.2-1.7-.3-2.6-.4-.9-.1-1.8-.2-2.6-.2-1.8 0-3.1.3-4 1s-1.3 1.7-1.3 3c0 1.2.3 2.1 1 2.8.6.6 1.6.9 2.9.9h.1zm21.6 2.9c-.4 0-.7-.1-.9-.2-.2-.1-.4-.5-.5-1l-5.8-19c-.1-.5-.2-.8-.2-1 0-.4.2-.6.6-.6h2.5c.4 0 .7.1.9.2.2.1.4.5.5 1l4.1 16.3 3.8-16.3c.1-.5.3-.8.5-1 .2-.1.5-.2.9-.2h2c.4 0 .7.1.9.2.2.1.4.5.5 1l3.9 16.5 4.2-16.5c.1-.5.3-.8.5-1 .2-.1.5-.2.9-.2h2.4c.4 0 .6.2.6.6 0 .1 0 .3-.1.5 0 .2-.1.4-.2.7l-5.9 19c-.1.5-.3.8-.5 1-.2.2-.5.2-.9.2h-2.1c-.4 0-.7-.1-.9-.2-.2-.2-.4-.5-.5-1l-3.8-15.8-3.8 15.8c-.1.5-.3.8-.5 1-.2.2-.5.2-.9.2H33.5zm31.8.8c-1.4 0-2.7-.2-4-.5-1.3-.3-2.3-.7-3-1.1-.4-.2-.7-.5-.8-.7-.1-.2-.1-.4-.1-.6v-1.3c0-.5.2-.8.5-.8.1 0 .3 0 .4.1.1 0 .3.1.5.2.7.3 1.4.6 2.3.8.9.2 1.7.3 2.6.3 1.4 0 2.5-.2 3.2-.7.7-.4 1.1-1.1 1.1-1.9 0-.6-.2-1-.5-1.4-.4-.4-1.1-.7-2.2-1l-3.1-.9c-1.5-.5-2.6-1.2-3.3-2.2-.7-.9-1.1-2-1.1-3.1 0-.9.2-1.7.6-2.4.4-.7.9-1.3 1.6-1.8.7-.5 1.4-.9 2.3-1.1.9-.3 1.8-.4 2.8-.4.5 0 1 0 1.5.1.5.1 1 .2 1.5.3.5.1 1 .3 1.4.4.4.2.8.3 1.1.5.4.2.7.4.8.7.2.2.2.5.2.9v1.2c0 .5-.2.8-.5.8-.2 0-.5-.1-.9-.3-1.3-.6-2.8-.9-4.4-.9-1.3 0-2.3.2-3 .6-.7.4-1 1-.7 1.8.2.6.7 1.1 1.6 1.5l3.1.9c1.5.5 2.6 1.2 3.2 2.1.6.8 1 1.8 1 3 0 .9-.2 1.7-.6 2.5-.4.7-1 1.4-1.7 1.9-.7.5-1.6 1-2.6 1.2-1 .4-2.1.5-3.3.5zM62.1 53.4c-8.6 5.3-21.1 8.1-31.8 8.1-15 0-28.6-5.6-38.8-14.8-.8-.7-.1-1.7.9-1.1 11 6.5 24.7 10.4 38.8 10.4 9.5 0 20-2 29.6-6.1 1.5-.6 2.7 1 1.3 2zm3.5-4c-1.1-1.4-7.2-.7-9.9-.3-.8.1-.9-.6-.2-.1 4.8-3.4 12.8-2.4 13.7-1.3.9 1.1-.3 9.2-4.8 13-.7.6-1.4.3-1.1-.4 1-2.6 3.3-8.4 2.3-10.9z"/></svg>`},
  {n:'Snowflake', svg:`<svg width="22" height="22" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 2v44M24 2l-5 5m5-5l5 5M24 46l-5-5m5 5l5-5M2 24h44M2 24l5-5m-5 5l5 5M46 24l-5-5m5 5l-5 5M7.76 7.76l32.48 32.48M7.76 7.76l-1.17 7.05M7.76 7.76l7.05-1.17M40.24 40.24l1.17-7.05m-1.17 7.05l-7.05 1.17M40.24 7.76l-7.05-1.17m7.05 1.17l1.17 7.05M7.76 40.24l7.05 1.17m-7.05-1.17l-1.17-7.05" stroke="#29B5E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
  {n:'Airflow', svg:`<svg width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="22" fill="#017CEE"/><path d="M14 24h20M24 14v20M17 17l14 14M31 17L17 31" stroke="white" stroke-width="2.5" stroke-linecap="round"/><circle cx="24" cy="24" r="4" fill="white"/></svg>`},
  {n:'PostgreSQL', svg:`<svg width="22" height="22" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#336791" d="M63.6 40.1c-.9-1.1-2.2-1.6-3.7-1.8-1-.1-2 0-3.3.3-.4-.8-.7-1.9-.7-3.2 0-3.1.7-5.7 1.8-7.4 1.1-1.7 2.4-2.6 4.1-2.6.7 0 1.2.1 1.7.3V23c-.4-.1-.9-.2-1.5-.2-2.7 0-4.8 1.3-6.4 3.8-1.6 2.5-2.4 5.9-2.4 10.2 0 2.7.5 5 1.5 6.8.5.9 1.1 1.6 1.8 2.1.6.5 1.4.8 2.2.8 1.5 0 2.8-.7 3.7-1.9 1-1.3 1.5-3.1 1.5-5.1 0-1-.3-2.1-.3-2.1h.1c.3.6.5 1.5.5 2.7.1 1.7-.3 3.5-1.2 4.6-.9 1.2-2 1.8-3.5 1.8"/><ellipse fill="#336791" cx="32" cy="13" rx="19" ry="11"/><path fill="#336791" d="M13 13v16c0 6.1 8.5 11 19 11s19-4.9 19-11V13"/><path fill="#fff" d="M13 13c0 6.1 8.5 11 19 11s19-4.9 19-11-8.5-11-19-11-19 4.9-19 11z" opacity=".15"/><path fill="#336791" d="M32 24C21.5 24 13 19.1 13 13v4c0 6.1 8.5 11 19 11s19-4.9 19-11v-4c0 6.1-8.5 11-19 11z"/></svg>`},
  {n:'dbt', svg:`<svg width="22" height="22" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"><rect width="256" height="256" rx="40" fill="#FF694A"/><path d="M192 128l-64-64v40H72a8 8 0 0 0 0 16h56v40l64-32zm-96 40v-16H72a8 8 0 0 1 0-16h24V120l-64 24 64 24z" fill="white"/></svg>`},
  {n:'Git', svg:`<svg width="22" height="22" viewBox="0 0 97 97" xmlns="http://www.w3.org/2000/svg"><path fill="#F05133" d="M92.71 44.408L52.591 4.291c-2.31-2.311-6.057-2.311-8.369 0l-8.33 8.332L46.459 23.19c2.456-.83 5.272-.273 7.229 1.685 1.969 1.97 2.521 4.81 1.67 7.275l10.186 10.185c2.465-.85 5.307-.3 7.275 1.671 2.75 2.75 2.75 7.206 0 9.958-2.752 2.751-7.208 2.751-9.961 0-2.068-2.07-2.58-5.11-1.531-7.658l-9.5-9.499v24.997c.67.332 1.303.774 1.861 1.332 2.75 2.75 2.75 7.206 0 9.959-2.75 2.749-7.209 2.749-9.957 0-2.75-2.754-2.75-7.21 0-9.959.68-.679 1.467-1.193 2.307-1.537V36.643c-.84-.344-1.625-.853-2.307-1.537-2.083-2.082-2.584-5.14-1.516-7.698L22.026 17.133l-17.334 17.34c-2.313 2.31-2.313 6.058 0 8.369l40.117 40.118c2.31 2.311 6.056 2.311 8.37 0L92.71 52.779c2.311-2.312 2.311-6.06 0-8.371z"/></svg>`},
  {n:'Docker', svg:`<svg width="22" height="22" viewBox="0 0 300 216" xmlns="http://www.w3.org/2000/svg"><path fill="#019BC6" d="M293.8 100c-5.3-3.7-17.4-5-26.7-3.3-1.2-9-6.3-16.9-15.8-24l-5.4-3.5-3.8 5.4c-4.6 7.2-6.9 17.2-6.2 26.6.5 3.7 1.6 9.7 5.3 15.3-3.7 2.2-11 4.9-20.6 4.8H6.8l-.4 2.7c-1.5 10.1-1.5 41.8 19.3 66.2 15.8 18.5 39.4 27.9 70.1 27.9 66.7 0 116-30.8 139.1-86.7 9 .2 28.5.1 38.5-19.1.3-.4 1.1-2.2 3.5-7.4l1.3-2.8-4.4-2.1z"/><path fill="#019BC6" d="M145.7 95.5h-26.3v26.1h26.3zm-30.6 0H88.8v26.1h26.3zm-30.6 0H58.2v26.1h26.3zM84.5 64.9H58.2V91h26.3zm30.6 0H88.8V91h26.3zm30.6 0h-26.3V91h26.3zm30.6 0h-26.3V91h26.3zm30.5 30.6h-26.3v26.1h26.3z"/></svg>`},
  {n:'Lambda', svg:`<svg width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="8" fill="#FF9900"/><path d="M13 38l8-28 6 14 4-6 4 14" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`},
  {n:'Athena', svg:`<svg width="22" height="22" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="8" fill="#8C4FFF"/><ellipse cx="24" cy="18" rx="12" ry="6" fill="none" stroke="white" stroke-width="2.5"/><path d="M12 18v12c0 3.3 5.4 6 12 6s12-2.7 12-6V18" fill="none" stroke="white" stroke-width="2.5"/><path d="M12 24c0 3.3 5.4 6 12 6s12-2.7 12-6" fill="none" stroke="white" stroke-width="2" stroke-dasharray="3 2" opacity="0.6"/></svg>`},
];
const track=document.getElementById('techTrack');
[...techs,...techs].forEach(t=>{
  const el=document.createElement('div');
  el.className='tech-pill';
  el.innerHTML=t.svg+`<span>${t.n}</span>`;
  track.appendChild(el);
});

// THEME TOGGLE
function toggleTheme(){
  const isLight = document.body.classList.toggle('light-mode');
  document.getElementById('themeIcon').textContent = isLight ? '🌙' : '☀️';
  document.getElementById('themeLabel').textContent = isLight ? 'DARK' : 'LIGHT';
  localStorage.setItem('naveed_theme', isLight ? 'light' : 'dark');
}
(function(){
  if(localStorage.getItem('naveed_theme')==='light'){
    document.body.classList.add('light-mode');
    document.getElementById('themeIcon').textContent='🌙';
    document.getElementById('themeLabel').textContent='DARK';
  }
})();

// SKILL BARS
const skillObs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.querySelectorAll('.skill-fill').forEach(b=>{
        setTimeout(()=>{b.style.width=b.dataset.pct+'%';},100);
      });
      skillObs.unobserve(e.target);
    }
  });
},{threshold:0.2});
skillObs.observe(document.getElementById('skillsGrid'));

// FADE UP
const fadeObs=new IntersectionObserver(entries=>{
  entries.forEach((e,i)=>{
    if(e.isIntersecting) setTimeout(()=>e.target.classList.add('vis'),i*60);
  });
},{threshold:0.08});
document.querySelectorAll('.fade-up').forEach(el=>fadeObs.observe(el));

// NAVBAR
window.addEventListener('scroll',()=>{
  document.getElementById('navbar').style.background=
    window.scrollY>50?'rgba(10,14,23,0.98)':'rgba(10,14,23,0.88)';
});

// HAMBURGER
function closeMenu(){document.getElementById('navLinks').classList.remove('open');document.querySelector('.hamburger').classList.remove('open');}
document.querySelector('.hamburger').addEventListener('click',function(){
  this.classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
});

// EMAILJS
emailjs.init('li5yZrpmDO4Qkdzf9');

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('.form-submit');
  const inputs = this.querySelectorAll('.form-input, .form-textarea');
  
  // Get values
  const firstName = inputs[0].value.trim();
  const lastName  = inputs[1].value.trim();
  const email     = inputs[2].value.trim();
  const subject   = inputs[3].value.trim();
  const message   = inputs[4].value.trim();

  if(!firstName || !email || !message){
    btn.textContent = '⚠ Please fill required fields';
    btn.style.background = '#f59e0b';
    setTimeout(()=>{
      btn.innerHTML = 'Send Message <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
      btn.style.background = 'var(--cyan)';
    }, 2500);
    return;
  }

  btn.textContent = 'Sending...';
  btn.style.background = 'var(--blue)';
  btn.disabled = true;

  const templateParams = {
    from_name:  firstName + ' ' + lastName,
    from_email: email,
    subject:    subject,
    message:    message,
  };

  emailjs.send('service_707t02v', 'template_n5uvb69', templateParams)
    .then(() => {
      btn.textContent = '✓ Message Sent!';
      btn.style.background = 'var(--green)';
      btn.style.color = 'var(--bg)';
      btn.disabled = false;
      this.reset();
      setTimeout(()=>{
        btn.innerHTML = 'Send Message <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
        btn.style.background = 'var(--cyan)';
      }, 3000);
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      btn.textContent = '✗ Failed. Try again.';
      btn.style.background = '#ef4444';
      btn.disabled = false;
      setTimeout(()=>{
        btn.innerHTML = 'Send Message <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
        btn.style.background = 'var(--cyan)';
      }, 3000);
    });
});
