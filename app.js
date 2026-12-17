const authView=document.getElementById('authView');
const appView=document.getElementById('appView');
const loginTab=document.getElementById('loginTab');
const signupTab=document.getElementById('signupTab');
const nameInput=document.getElementById('fullName');
const nameLabel=document.getElementById('nameLabel');
const authForm=document.getElementById('authForm');
const authMessage=document.getElementById('authMessage');
let mode='login';
let currentUser=null;

function setMode(next){
  mode=next;
  loginTab.classList.toggle('active',mode==='login');
  signupTab.classList.toggle('active',mode==='signup');
  nameInput.classList.toggle('hidden',mode!=='signup');
  nameLabel.classList.toggle('hidden',mode!=='signup');
  nameInput.required=mode==='signup';
  document.getElementById('submitAuth').textContent=mode==='login'?'Login':'Create account';
  document.getElementById('password').autocomplete=mode==='login'?'current-password':'new-password';
  authMessage.textContent='';
}
loginTab.addEventListener('click',()=>setMode('login'));
signupTab.addEventListener('click',()=>setMode('signup'));

authForm.addEventListener('submit',e=>{
  e.preventDefault();
  const email=document.getElementById('email').value.trim();
  const password=document.getElementById('password').value;
  const name=nameInput.value.trim();
  if(password.length<6){authMessage.textContent='Password must be at least 6 characters.';return;}
  if(mode==='signup'&&!name){authMessage.textContent='Please enter your name.';return;}
  // Preview only: never save or transmit passwords. This does not create a real account.
  currentUser={name:mode==='signup'?name:(email.split('@')[0]||'Player'),email};
  sessionStorage.setItem('vassuPreviewUser',JSON.stringify(currentUser));
  showApp();
});

function showApp(){
  if(!currentUser)return;
  authView.classList.add('hidden');appView.classList.remove('hidden');
  document.getElementById('profileName').textContent=currentUser.name;
  document.getElementById('avatar').textContent=currentUser.name.charAt(0).toUpperCase();
  renderPage('Overview');
}
function logout(){
  sessionStorage.removeItem('vassuPreviewUser');currentUser=null;
  appView.classList.add('hidden');authView.classList.remove('hidden');
  authForm.reset();setMode('login');
}
document.getElementById('logoutBtn').addEventListener('click',logout);
document.getElementById('menuBtn').addEventListener('click',()=>document.querySelector('.sidebar').classList.toggle('open'));

const descriptions={
  'My Servers':'Your server list will appear here after a real hosting node is connected.',
  'Files':'File manager preview. Server files are not available until a server backend is connected.',
  'Console':'Console preview. Live server commands are not connected.',
  'Software':'Choose server software and game modes here in a future update.',
  'Backups':'Backup management will be available after server storage is connected.',
  'Plugins':'Plugin marketplace preview. Plugin installation is not connected.',
  'Players':'Player management tools will appear when a server is linked.',
  'Sub Users':'Sub-user permissions will be available after backend accounts are connected.',
  'Settings':'Account and panel settings preview.'
};
function renderPage(page){
  document.getElementById('pageTitle').textContent=page;
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
  const content=document.getElementById('pageContent');
  if(page==='Overview'){
    content.innerHTML=`<div class="welcome-card"><div><p class="eyebrow">VASSU HOSTING</p><h1>Manage your Minecraft world.</h1><p class="muted">Your hosting control panel starts here.</p></div><div class="cube">◆</div></div><div class="stats"><article class="stat-card"><span>MY SERVERS</span><strong>0</strong><small>No servers created</small></article><article class="stat-card"><span>RAM ALLOCATION</span><strong>0 GB</strong><small>Demo panel</small></article><article class="stat-card"><span>ACCOUNT STATUS</span><strong class="online-text">Active</strong><small>Preview account</small></article></div><div class="section-head"><div><h3>My Servers</h3><p class="muted">Your Minecraft servers will appear here.</p></div><button class="primary" data-action="create">+ Create server</button></div><div class="empty-state"><div class="empty-icon">▣</div><h3>No servers yet</h3><p class="muted">Server provisioning is not connected in this preview.</p><button class="outline" data-action="create">Create your first server</button></div><div class="notice">Demo panel only · No Minecraft server is running or being created yet.</div>`;
  }else{
    content.innerHTML=`<div class="page-panel"><p class="eyebrow">VASSU HOSTING / ${page.toUpperCase()}</p><h3>${page}</h3><p>${descriptions[page]||'This section is part of the panel preview.'}</p><div class="notice">This feature needs a secure backend and a connected Minecraft server node.</div></div>`;
  }
  content.querySelectorAll('[data-action="create"]').forEach(b=>b.addEventListener('click',()=>alert('Server creation is not connected yet. This is the front-end preview.')));
  document.querySelector('.sidebar').classList.remove('open');
}
document.getElementById('sideNav').addEventListener('click',e=>{
  const button=e.target.closest('[data-page]');
  if(button)renderPage(button.dataset.page);
});
setMode('login');