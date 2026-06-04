
// CURSOR
const cur=document.getElementById('cur'),cur2=document.getElementById('cur2');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY});
(function loop(){cur.style.left=mx+'px';cur.style.top=my+'px';rx+=(mx-rx)*.1;ry+=(my-ry)*.1;cur2.style.left=rx+'px';cur2.style.top=ry+'px';requestAnimationFrame(loop)})();

// HAM
const ham=document.getElementById('ham'),nm=document.getElementById('nmenu');
ham.addEventListener('click',()=>nm.classList.toggle('open'));
nm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nm.classList.remove('open')));

// SCROLL REVEAL
const ro=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.reveal').forEach(el=>ro.observe(el));

// SKILL BARS
const so=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.skbar').forEach(b=>b.style.width=b.dataset.w+'%');so.unobserve(e.target)}})},{threshold:.3});
document.querySelectorAll('.skc').forEach(c=>so.observe(c));

// COUNTERS
function cnt(el,n){let s=0;const run=ts=>{if(!s)s=ts;const p=Math.min((ts-s)/2000,1);el.textContent=Math.floor(p*n)+(p>=1?'+':'');if(p<1)requestAnimationFrame(run)};requestAnimationFrame(run)}
const co=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('[data-count]').forEach(el=>cnt(el,+el.dataset.count));co.disconnect()}})},{threshold:.5});
const hs=document.querySelector('.hstats');if(hs)co.observe(hs);


// PROJECTS
const projs=[
   
  {url:'https://maxinescoffee.com/',name:"Maxine's Coffee", image:'./image/img1.png',desc:'Premium coffee brand with custom hero, product layout, and lifestyle storytelling sections.',tags:['Shopify','Liquid','Custom Sections'],icon:'☕'},
  {url:'https://piusnooze.com/',name:'Pius Nooze',image:'./image/img5.png',desc:'Sleep & comfort brand. Custom product highlights, comfort-focused sections, and smooth UX.',tags:['Shopify','Theme Dev','JS'],icon:'🛌'},
  {url:'https://healthetc.life/',name:'Health Etc.', image:'./image/healthgummy.png',desc:'Wellness e-commerce with brand-forward custom layout sections and clean minimal design.',tags:['Shopify','Liquid','CSS'],icon:'🌿'},
  // {url:'https://www.jiyuskin.com/',name:'Jiyu Skin', image:'./image/supafulez.webp',desc:'Skincare D2C brand with beauty-focused custom sections, clean UI, and mobile-first layout.',tags:['Shopify','Beauty','Custom UI'],icon:'✨'},
  {
  url:'https://supafuelz.com/',
  name:'SupaFuelz',
  image:'./image/supa.png',
  desc:'Nutrition and growth-focused ecommerce store with custom subscription flows, PDP experiences, dynamic variant logic, and conversion-focused design.',
  tags:['Shopify','Subscriptions','Custom PDP'],
},
  {url:'https://preethiwear.in/',name:'Preethi Wear', image:'./image/preeti.png',desc:'Indian fashion brand — ethnic wear layout, size guide sections, and lookbook-style pages.',tags:['Shopify','Fashion','Liquid'],icon:'👗'},
  {url:'https://www.fastich.in/',name:'Fastich', image:'./image/img3.png',desc:'High-converting store with custom CTAs, product sections, and performance-optimized build.',tags:['Shopify','CRO','Sections'],icon:'⚡'},
  {url:'https://www.akaaro.com/',name:'Akaaro', image:'./image/img1.png',desc:'Premium design brand with editorial-style layout, custom collection pages, and refined UI.',tags:['Shopify','Editorial','Theme'],icon:'🎨'},
];

const grid=document.getElementById('pjgrid');
projs.forEach((p,i)=>{
  const ispriv=p.url.includes('shopifypreview');
  const card=document.createElement('div');
  card.className='pjcard reveal'+(i%3===1?' d1':i%3===2?' d2':'');
  card.innerHTML=`
    <div class="pjthumb">
      
        <div class="pjiw">
  <img src="${p.image}" alt="${p.name}" class="pjimg">
</div>
      <div class="pjov"></div>
      <div class="pjovh"></div>
      <div class="plive">LIVE</div>
    </div>
    <div class="pjbody">
      <div class="pjnm">${p.name}</div>
      <div class="pjurl">${p.url.replace('https://','').replace(/\/$/,'')}</div>
      <div class="pjde">${p.desc}</div>
      <div class="pjtags">${p.tags.map(t=>`<span class="ptag">${t}</span>`).join('')}</div>
      ${!ispriv?`<a href="${p.url}" target="_blank" class="pcta">Visit Live Site →</a>`:`<span style="color:var(--muted);font-size:.8rem;margin-top:.75rem;display:inline-block">🔒 Private Preview</span>`}
    </div>`;
  grid.appendChild(card);
  ro.observe(card);
});

// FIGMA DESIGNS
const designs = [
  {
    url: 'https://www.figma.com/design/DPfGL3uUK6ctXIpp5kr910/Homer-Hub?node-id=0-1&t=BPKrS1jACsxd5fdy-1',
    name: 'Homer Hub',
    desc: 'A clean, modern home-services platform concept. Practiced layout composition, card hierarchies, and service-based UX flows.',
    tags: ['UI Design', 'Web App', 'Practice'],
    icon: '🏠',
    bg: 'dgbg2',
    type: 'practice',
    gradient: 'linear-gradient(135deg,rgba(43,134,197,.15),rgba(0,245,212,.1))'
  },
  {
    url: 'https://www.figma.com/design/M50TupS1zC9QHdjprEHqgF/Imperium-Drive?t=BPKrS1jACsxd5fdy-1',
    name: 'Imperium Drive',
    desc: 'A luxury automotive rental experience. Studied bold typography, dark premium aesthetics, and high-impact hero sections.',
    tags: ['Automotive', 'Luxury UI', 'Practice'],
    icon: '🚗',
    bg: 'dgbg1',
    type: 'practice',
    gradient: 'linear-gradient(135deg,rgba(120,75,160,.15),rgba(43,134,197,.1))'
  },
  {
    url: 'https://www.figma.com/design/kRQTTnC53KrsxQvQO5T5W1/AureliusYatch?t=BPKrS1jACsxd5fdy-1',
    name: 'Aurelius Yacht',
    desc: 'My original design — a ultra-premium yacht charter brand. Crafted from scratch with editorial layout, deep navy palette, and luxury storytelling.',
    tags: ['Original Design', 'Luxury', 'Brand Identity'],
    icon: '⛵',
    bg: 'dgbg3',
    type: 'original',
    gradient: 'linear-gradient(135deg,rgba(255,60,172,.15),rgba(120,75,160,.1))'
  },
  {
    url: 'https://www.figma.com/design/aQs4ky6Yww6X5fXebHoMYd/Adventure?t=BPKrS1jACsxd5fdy-1',
    name: 'Adventure',
    desc: 'My original design — a bold outdoor & travel experience platform. Energetic visuals, immersive hero sections, and adventure-driven UI language.',
    tags: ['Original Design', 'Travel', 'Landing Page'],
    icon: '🏔️',
    bg: 'dgbg4',
    type: 'original',
    gradient: 'linear-gradient(135deg,rgba(0,245,212,.12),rgba(255,190,11,.08))'
  },
];

const dggrid = document.getElementById('dggrid');
designs.forEach((d, i) => {
  const card = document.createElement('div');
  card.className = `dgcard${d.type==='original'?' mine':''} reveal${i%2===1?' d1':''}`;
  card.innerHTML = `
    <div class="dgthumb">
      <div class="dgbg ${d.bg}">
        <div class="dgmesh" style="background:${d.gradient}"></div>
        <span style="position:relative;z-index:1;font-size:3.5rem;filter:drop-shadow(0 0 24px rgba(255,255,255,.2))">${d.icon}</span>
      </div>
      <div class="dgov"></div>
      <div class="dgovh" style="background:${d.gradient}"></div>
      <div class="dgbadge ${d.type==='original'?'original':'practice'}">${d.type==='original'?'✦ Original Design':'Practice'}</div>
      <div class="dgfig">
        <svg class="figma-icon" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE"/>
          <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0Z" fill="#0ACF83"/>
          <path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19Z" fill="#FF7262"/>
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/>
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/>
        </svg>
      </div>
    </div>
    <div class="dgbody">
      <div class="dgnm">${d.name}</div>
      <div class="dgde">${d.desc}</div>
      <div class="dgtags">${d.tags.map(t=>`<span class="dgtag">${t}</span>`).join('')}</div>
      <a href="${d.url}" target="_blank" class="dgcta view">
        <svg width="14" height="14" viewBox="0 0 38 57" fill="none"><path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE"/><path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0Z" fill="#0ACF83"/><path d="M19 0v19h9.5a9.5 9.5 0 0 0 0-19H19Z" fill="#FF7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/></svg>
        View in Figma <span class="dgcta-arr">→</span>
      </a>
    </div>`;
  dggrid.appendChild(card);
  ro.observe(card);
});

// FORM
document.getElementById('fsub').addEventListener('click', function () {

  const btn = this;

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const project = document.getElementById('project').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !project || !message) {
    alert('Please fill all fields.');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';

  emailjs.send(
    'YOUR_SERVICE_ID',
    'YOUR_TEMPLATE_ID',
    {
      from_name: name,
      from_email: email,
      project_type: project,
      message: message
    }
  )
  .then(function () {

    btn.textContent = "Sent! I'll reply soon 🎉";
    btn.style.background =
      "linear-gradient(135deg,#00c896,#00a07a)";
    btn.style.boxShadow =
      "0 0 30px rgba(0,200,150,.4)";

    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('project').value = '';
    document.getElementById('message').value = '';

  })
  .catch(function (error) {

    console.error(error);

    btn.disabled = false;
    btn.textContent = 'Send Message ✦';

    alert('Failed to send message. Please try again.');

  });

});
// NAV SCROLL
window.addEventListener('scroll',()=>{
  document.getElementById('nglass').style.background=window.scrollY>60?'rgba(5,3,15,.95)':'rgba(5,3,15,.6)';
});
