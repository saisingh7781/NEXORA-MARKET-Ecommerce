// Homepage only. Reuses products, card() and click handling from app.js.
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const byIds=ids=>ids.map(product);
const dayNumber=()=>{const d=new Date();return Math.floor((d-d.getTimezoneOffset()*60000)/86400000)};
let spotDay;
function renderHome(){
  $('trending').innerHTML=byIds([31,37,43,55,61,85]).map(card).join('');
  $('best').innerHTML=[...products].sort((a,b)=>b.popularity-a.popularity).slice(0,3).map(card).join('');
  spotDay=dayNumber();
  $('spot').innerHTML=card(products[spotDay%products.length]);
}
document.addEventListener('nexora:render',renderHome);
renderHome();

const collectionGroups=[
  ['Audio & Entertainment','♫','SOUND SYSTEMS','#a78bfa'],
  ['Gaming Accessories','◈','PLAY MODE','#fb7185'],
  ['Smart Home','⌂','CONNECTED LIVING','#38bdf8'],
  ['Mobile Accessories','▯','ON THE MOVE','#f472b6'],
  ['Power & Charging','ϟ','STAY CHARGED','#fbbf24'],
  ['Computer & Productivity','▦','WORKSPACE TECH','#60a5fa'],
  ['Wearables','◉','PERSONAL TECH','#34d399'],
  ['Storage & Connectivity','▤','DATA + NETWORK','#22d3ee'],
  ['Travel & Lifestyle Gadgets','◇','TRAVEL LIGHT','#fb923c'],
  ['Creator & Streaming Equipment','◍','CREATOR STUDIO','#c084fc']
];
$('collections').innerHTML=collectionGroups.map(([category,icon,kicker,accent],index)=>{
  const count=products.filter(p=>p.category===category).length;
  const categoryAttribute=category.replace('&','&amp;');
  return `<button class="collection-card" style="--tile-accent:${accent}" data-cat="${categoryAttribute}"><span class="collection-kicker">NX / ${String(index+1).padStart(2,'0')}</span><span class="collection-orbit" aria-hidden="true"><span>${icon}</span></span><span class="collection-copy"><small>${kicker}</small><strong>${category}</strong></span><span class="collection-meta">${count} products <span aria-hidden="true">↗</span></span></button>`;
}).join('');
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-cat]');if(!b)return;
  $('category').value=b.dataset.cat;$('search').value='';wishOnly=false;renderProducts();
  $('catalog').scrollIntoView();
});

// Counts down to local midnight, when the spotlight really does change.
function tick(){
  const now=new Date(),end=new Date(now);end.setHours(24,0,0,0);
  const s=Math.floor((end-now)/1000);
  $('countdown').textContent=`${Math.floor(s/3600)}h ${Math.floor(s/60)%60}m ${s%60}s`;
  if(dayNumber()!==spotDay)renderHome();
}
tick();setInterval(tick,1000);

$('newsForm').addEventListener('submit',e=>{e.preventDefault();e.target.reset();$('newsMsg').textContent='Demo subscription complete. No email was sent or saved.'});

if(!calm&&'IntersectionObserver'in window){
  const io=new IntersectionObserver(list=>list.forEach(x=>{if(x.isIntersecting){x.target.classList.remove('wait');io.unobserve(x.target)}}));
  document.querySelectorAll('.reveal').forEach(el=>{el.classList.add('wait');io.observe(el)});
}
