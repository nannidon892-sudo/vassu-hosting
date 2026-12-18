
const SUPABASE_URL = 'https://bhestmlbjewoykbekiyo.supabase.co/rest/v1/';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_rC_YqsouJ2mrDoZQA68wEQ_hCfHwkZL';

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

const authView = document.getElementById('authView');
const appView = document.getElementById('appView');
const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const nameInput = document.getElementById('fullName');
const nameLabel = document.getElementById('nameLabel');
const authForm = document.getElementById('authForm');
const authMessage = document.getElementById('authMessage');

let mode = 'login';
let currentUser = null;

function setMode(next) {
  mode = next;
  loginTab.classList.toggle('active', mode === 'login');
  signupTab.classList.toggle('active', mode === 'signup');
  nameInput.classList.toggle('hidden', mode !== 'signup');
  nameLabel.classList.toggle('hidden', mode !== 'signup');
  nameInput.required = mode === 'signup';
  document.getElementById('submitAuth').textContent =
    mode === 'login' ? 'Login' : 'Create account';
  document.getElementById('password').autocomplete =
    mode === 'login' ? 'current-password' : 'new-password';
  authMessage.textContent = '';
}

loginTab.addEventListener('click', () => setMode('login'));
signupTab.addEventListener('click', () => setMode('signup'));

authForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const name = nameInput.value.trim();

  if (password.length < 6) {
    authMessage.textContent = 'Password must be at least 6 characters.';
    return;
  }

  const submit = document.getElementById('submitAuth');
  submit.disabled = true;
  authMessage.textContent = 'Please wait...';

  try {
    if (mode === 'signup') {
      if (!name) throw new Error('Please enter your name.');

      const { data, error } = await db.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: name }
        }
      });

      if (error) throw error;

      if (!data.session) {
        authMessage.textContent =
          'Account created! Check your email to confirm your account, then login.';
        return;
      }

      currentUser = data.user;
    } else {
      const { data, error } = await db.auth.signInWithPassword({
        email,
        password
      });

      if (error) throw error;
      currentUser = data.user;
    }

    showApp();
  } catch (error) {
    authMessage.textContent = error.message;
  } finally {
    submit.disabled = false;
  }
});

function showApp() {
  if (!currentUser) return;

  const name =
    currentUser.user_metadata?.full_name ||
    currentUser.email.split('@')[0];

  authView.classList.add('hidden');
  appView.classList.remove('hidden');
  document.getElementById('profileName').textContent = name;
  document.getElementById('avatar').textContent =
    name.charAt(0).toUpperCase();

  renderPage('Overview');
}

async function logout() {
  await db.auth.signOut();
  currentUser = null;
  appView.classList.add('hidden');
  authView.classList.remove('hidden');
  authForm.reset();
  setMode('login');
}

document.getElementById('logoutBtn')
  .addEventListener('click', logout);

document.getElementById('menuBtn').addEventListener('click', () => {
  document.querySelector('.sidebar').classList.toggle('open');
});

const descriptions = {
  'My Servers': 'Your server list will appear here after a hosting node is connected.',
  'Files': 'File manager needs a connected server node.',
  'Console': 'Live console needs a connected server node.',
  'Software': 'Paper, Purpur and Vanilla options will be available here.',
  'Backups': 'Backup management needs server storage.',
  'Plugins': 'Plugin management needs a connected server.',
  'Players': 'Player management needs a connected server.',
  'Sub Users': 'Sub-user permissions need a secure backend.',
  'Settings': 'Account and panel settings.'
};

function renderPage(page) {
  document.getElementById('pageTitle').textContent = page;

  document.querySelectorAll('.nav-item').forEach(button => {
    button.classList.toggle('active', button.dataset.page === page);
  });

  const content = document.getElementById('pageContent');

  if (page === 'Overview') {
    content.innerHTML = `
      <div class="welcome-card">
        <div>
          <p class="eyebrow">VASSU HOSTING</p>
          <h1>Manage your Minecraft world.</h1>
          <p class="muted">Your hosting control panel starts here.</p>
        </div>
        <div class="cube">◆</div>
      </div>
      <div class="stats">
        <article class="stat-card">
          <span>MY SERVERS</span><strong>0</strong>
          <small>No servers created</small>
        </article>
        <article class="stat-card">
          <span>RAM ALLOCATION</span><strong>0 GB</strong>
          <small>Waiting for hosting node</small>
        </article>
        <article class="stat-card">
          <span>ACCOUNT STATUS</span><strong class="online-text">Active</strong>
          <small>Supabase account</small>
        </article>
      </div>
      <div class="section-head">
        <div>
          <h3>My Servers</h3>
          <p class="muted">Your Minecraft servers will appear here.</p>
        </div>
        <button class="primary" data-action="create">+ Create server</button>
      </div>
      <div class="empty-state">
        <div class="empty-icon">▣</div>
        <h3>No servers yet</h3>
        <p class="muted">A Minecraft hosting node is not connected yet.</p>
      </div>
      <div class="notice">
        Account system connected · Server creation is not connected yet.
      </div>
    `;
  } else {
    content.innerHTML = `
      <div class="page-panel">
        <p class="eyebrow">VASSU HOSTING / ${page.toUpperCase()}</p>
        <h3>${page}</h3>
        <p>${descriptions[page] || 'Panel section'}</p>
        <div class="notice">A secure hosting backend and server node are required.</div>
      </div>
    `;
  }

  content.querySelectorAll('[data-action="create"]').forEach(button => {
    button.addEventListener('click', () => {
      alert('Server creation will be available after the hosting node is connected.');
    });
  });

  document.querySelector('.sidebar').classList.remove('open');
}

document.getElementById('sideNav').addEventListener('click', e => {
  const button = e.target.closest('[data-page]');
  if (button) renderPage(button.dataset.page);
});

async function checkSession() {
  const { data, error } = await db.auth.getSession();

  if (error) {
    authMessage.textContent = error.message;
    return;
  }

  if (data.session) {
    currentUser = data.session.user;
    showApp();
  } else {
    setMode('login');
  }
}

setMode('login');
checkSession();
