const pages = ['home','library','servers','account'];
const labels = {home:'Overview',library:'Game library',servers:'Servers',account:'Account'};
function showPage(name){
  if(!pages.includes(name)) name='home';
  document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+name));
  document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.page===name));
  document.getElementById('pageName').textContent=labels[name];
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
function route(){showPage(location.hash.replace('#','')||'home')}
window.addEventListener('hashchange',route); route();
document.getElementById('menuButton').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('gameSearch').addEventListener('input',e=>{
  const q=e.target.value.toLowerCase();
  document.querySelectorAll('.game-card').forEach(card=>card.hidden=!card.dataset.search.includes(q));
});
const panel=document.getElementById('guidePanel');
function openGuide(title,html){document.getElementById('guideTitle').textContent=title;document.getElementById('guideText').innerHTML=html;panel.hidden=false;panel.scrollIntoView({behavior:'smooth',block:'nearest'});}
document.getElementById('ownGuide').addEventListener('click',()=>openGuide('Own server — first setup',`
  <ol>
    <li>Use a separate Windows or Linux PC that can run the games you want to stream.</li>
    <li>Install Sunshine from its official project and follow its current setup documentation.</li>
    <li>Keep the host on your trusted home network while testing. Do not expose its admin interface directly to the public internet.</li>
    <li>Pair a Moonlight client on the same network and test video, audio, and controls.</li>
    <li>Only after local testing works, plan secure remote access. A VPN such as Tailscale or WireGuard can be considered.</li>
  </ol>
  <p><a href="https://github.com/SunshineStream/Sunshine" target="_blank" rel="noopener">Sunshine GitHub ↗</a> · <a href="https://github.com/moonlight-stream/moonlight-android" target="_blank" rel="noopener">Moonlight Android ↗</a></p>
`));
document.getElementById('cloudGuide').addEventListener('click',()=>openGuide('Cloud server — requirements',`
  <ul>
    <li>A cloud VM with a supported GPU or a provider that explicitly offers GPU passthrough/encoding.</li>
    <li>Enough CPU, RAM, disk, and network bandwidth for the chosen game.</li>
    <li>Check provider pricing, free-tier limits, region, idle shutdown, and data transfer charges before launching anything.</li>
    <li>Never assume a free general-purpose VM can run modern PC games smoothly.</li>
  </ul>
  <p><a href="https://github.com/PierreBeucher/cloudypad" target="_blank" rel="noopener">Cloudy Pad GitHub ↗</a></p>
`));
document.getElementById('closeGuide').addEventListener('click',()=>panel.hidden=true);
