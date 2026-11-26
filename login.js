// GrantGlide ScholarQuest - Auth & Data Storage Script

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

// Toast Notification
function showToast(message, icon = '✦') {
  const toast = $('#toast');
  if (!toast) return;
  $('.toast-icon', toast).textContent = icon;
  $('p', toast).textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

// Background Tube Animation
async function initBackground() {
  const canvas = $('#canvas');
  if (!canvas) return;
  try {
    const module = await import('https://cdn.jsdelivr.net/npm/threejs-components@0.0.19/build/cursors/tubes1.min.js');
    const TubesCursor = module.default || module;
    TubesCursor(canvas, {
      tubes: {
        colors: ['#ff008a', '#8b5cf6', '#3b82f6', '#ffffff'],
        lights: { intensity: 50, colors: ['#ff008a', '#8b5cf6', '#3b82f6', '#ffffff'] }
      }
    });
  } catch (error) {
    document.body.classList.add('background-fallback');
  }
}

// User Accounts Database Helper
function getStoredAccounts() {
  const defaultAccounts = [
    {
      name: 'Ananya Sharma',
      email: 'ananya.sharma@college.edu',
      password: 'ScholarQuest2026!',
      degree: 'Engineering',
      category: 'BC',
      state: 'Telangana',
      income: 150000,
      gpa: 8.5,
      avatar: 'AS'
    }
  ];

  try {
    const stored = localStorage.getItem('grantglide_accounts');
    if (!stored) {
      localStorage.setItem('grantglide_accounts', JSON.stringify(defaultAccounts));
      return defaultAccounts;
    }
    return JSON.parse(stored);
  } catch (e) {
    return defaultAccounts;
  }
}

function saveAccount(account) {
  const accounts = getStoredAccounts();
  const existingIdx = accounts.findIndex((a) => a.email.toLowerCase() === account.email.toLowerCase());
  if (existingIdx >= 0) {
    accounts[existingIdx] = { ...accounts[existingIdx], ...account };
  } else {
    accounts.push(account);
  }
  localStorage.setItem('grantglide_accounts', JSON.stringify(accounts));
}

// Tab Switching
function setupTabs() {
  const tabButtons = $$('.auth-tab-btn');
  const forms = $$('.auth-form');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;
      tabButtons.forEach((b) => b.classList.toggle('active', b === btn));
      forms.forEach((f) => f.classList.toggle('active', f.id === `${targetTab}-form`));
    });
  });
}

// Password Visibility Toggle
function setupPasswordToggles() {
  $$('.toggle-password').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const input = $(`#${targetId}`);
      if (!input) return;

      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';

      btn.innerHTML = isPassword
        ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    });
  });
}

// Password Strength Meter
function setupPasswordStrength() {
  const input = $('#signup-password');
  const bars = $$('.strength-bar');
  const text = $('#strength-label');
  if (!input || !bars.length || !text) return;

  input.addEventListener('input', () => {
    const val = input.value;
    let score = 0;

    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
    if (/[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val)) score++;

    bars.forEach((b) => (b.style.background = 'rgba(255,255,255,0.1)'));

    if (val.length === 0) {
      text.textContent = 'Password strength';
      return;
    }

    if (score <= 1) {
      bars[0].style.background = '#f87171';
      text.textContent = 'Weak';
      text.style.color = '#f87171';
    } else if (score === 2) {
      bars[0].style.background = '#fbbf24';
      bars[1].style.background = '#fbbf24';
      text.textContent = 'Fair';
      text.style.color = '#fbbf24';
    } else if (score === 3) {
      bars[0].style.background = '#60a5fa';
      bars[1].style.background = '#60a5fa';
      bars[2].style.background = '#60a5fa';
      text.textContent = 'Good';
      text.style.color = '#60a5fa';
    } else {
      bars.forEach((b) => (b.style.background = '#67e8a5'));
      text.textContent = 'Strong';
      text.style.color = '#67e8a5';
    }
  });
}

// Quick Demo Login
function setupDemoLogin() {
  const demoBtn = $('#quick-demo-btn');
  if (!demoBtn) return;

  demoBtn.addEventListener('click', () => {
    $('#signin-email').value = 'ananya.sharma@college.edu';
    $('#signin-password').value = 'ScholarQuest2026!';
    $('#remember-me').checked = true;

    showToast('Demo credentials filled: Ananya Sharma');
    const submitBtn = $('#signin-submit');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      const user = {
        name: 'Ananya Sharma',
        email: 'ananya.sharma@college.edu',
        degree: 'Engineering',
        category: 'BC',
        state: 'Telangana',
        income: 150000,
        gpa: 8.5,
        avatar: 'AS'
      };
      
      const shouldStore = $('#store-user-data-signin')?.checked ?? true;
      if (shouldStore) {
        localStorage.setItem('grantglide_user', JSON.stringify(user));
        saveAccount(user);
      } else {
        sessionStorage.setItem('grantglide_user', JSON.stringify(user));
      }

      showToast('Welcome back, Ananya! Redirecting...', '✓');
      setTimeout(() => {
        window.location.href = './index.html';
      }, 1000);
    }, 800);
  });
}

// Sign In Form Handler
function setupSignIn() {
  const form = $('#signin-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#signin-email').value.trim();
    const password = $('#signin-password').value;
    const remember = $('#remember-me').checked;
    const shouldStore = $('#store-user-data-signin')?.checked ?? true;

    if (!email || !password) {
      showToast('Please enter both email and password.', '!');
      return;
    }

    const submitBtn = $('#signin-submit');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      // Check stored accounts database
      const accounts = getStoredAccounts();
      const existingAccount = accounts.find((a) => a.email.toLowerCase() === email.toLowerCase());

      let user;
      if (existingAccount) {
        user = existingAccount;
      } else {
        const userName = email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
        const initials = userName
          .split(' ')
          .map((p) => p[0])
          .slice(0, 2)
          .join('')
          .toUpperCase() || 'ST';

        user = {
          name: userName,
          email: email,
          password: password,
          degree: 'Engineering',
          category: 'BC',
          state: 'Telangana',
          income: 150000,
          gpa: 8.5,
          avatar: initials
        };
      }

      if (shouldStore) {
        localStorage.setItem('grantglide_user', JSON.stringify(user));
        saveAccount(user);
      } else {
        sessionStorage.setItem('grantglide_user', JSON.stringify(user));
        localStorage.removeItem('grantglide_user');
      }

      if (remember) {
        localStorage.setItem('grantglide_remember', email);
      } else {
        localStorage.removeItem('grantglide_remember');
      }

      showToast(`Welcome back, ${user.name}! Redirecting...`, '✓');
      setTimeout(() => {
        window.location.href = './index.html';
      }, 1100);
    }, 900);
  });
}

// Sign Up Form Handler
function setupSignUp() {
  const form = $('#signup-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#signup-name').value.trim();
    const email = $('#signup-email').value.trim();
    const degree = $('#signup-degree').value;
    const password = $('#signup-password').value;
    const confirm = $('#signup-confirm-password').value;
    const agree = $('#signup-terms').checked;
    const shouldStore = $('#store-user-data-signup')?.checked ?? true;

    if (!agree) {
      showToast('Please agree to terms and privacy policy.', '!');
      return;
    }

    if (password !== confirm) {
      showToast('Passwords do not match.', '!');
      return;
    }

    if (password.length < 8) {
      showToast('Password should be at least 8 characters.', '!');
      return;
    }

    const submitBtn = $('#signup-submit');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    setTimeout(() => {
      const initials = name
        .split(' ')
        .map((p) => p[0])
        .slice(0, 2)
        .join('')
        .toUpperCase() || 'ST';

      const user = {
        name: name,
        email: email,
        password: password,
        degree: degree,
        category: 'BC',
        state: 'Telangana',
        income: 150000,
        gpa: 8.5,
        avatar: initials,
        registeredAt: new Date().toISOString()
      };

      if (shouldStore) {
        localStorage.setItem('grantglide_user', JSON.stringify(user));
        saveAccount(user);
        showToast(`Account stored locally for ${name}! Redirecting...`, '✓');
      } else {
        sessionStorage.setItem('grantglide_user', JSON.stringify(user));
        showToast(`Account created for ${name} (session-only). Redirecting...`, '✓');
      }

      setTimeout(() => {
        window.location.href = './index.html';
      }, 1100);
    }, 1100);
  });
}

// Social Login Simulation
function setupSocialLogin() {
  $$('.social-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const provider = btn.dataset.provider;
      showToast(`Connecting to ${provider}...`);

      setTimeout(() => {
        const user = {
          name: provider === 'Google' ? 'Ananya Sharma' : 'Ananya (DigiLocker)',
          email: 'ananya.verified@student.ac.in',
          degree: 'Engineering',
          category: 'BC',
          state: 'Telangana',
          income: 150000,
          gpa: 8.5,
          avatar: 'AS',
          verifiedBy: provider
        };
        localStorage.setItem('grantglide_user', JSON.stringify(user));
        saveAccount(user);
        showToast(`Authenticated via ${provider}! Redirecting...`, '✓');
        setTimeout(() => {
          window.location.href = './index.html';
        }, 1000);
      }, 1100);
    });
  });
}

// Storage Management Modal & Actions
function updateStorageSummary() {
  const accounts = getStoredAccounts();
  const activeUser = localStorage.getItem('grantglide_user');
  const accountsCountEl = $('#summary-accounts-count');
  const activeSessionEl = $('#summary-active-session');
  const storageStatusBadge = $('#storage-status-badge');

  if (accountsCountEl) {
    accountsCountEl.textContent = `${accounts.length} account${accounts.length === 1 ? '' : 's'}`;
  }

  if (activeSessionEl) {
    if (activeUser) {
      try {
        const parsed = JSON.parse(activeUser);
        activeSessionEl.textContent = parsed.name || parsed.email;
      } catch (e) {
        activeSessionEl.textContent = 'Active';
      }
    } else {
      activeSessionEl.textContent = 'None';
    }
  }

  const isStorageEnabled = localStorage.getItem('grantglide_storage_disabled') !== 'true';
  const toggle = $('#enable-storage-toggle');
  if (toggle) toggle.checked = isStorageEnabled;

  if (storageStatusBadge) {
    if (isStorageEnabled) {
      storageStatusBadge.innerHTML = '<span class="live-dot"></span> Active';
      storageStatusBadge.style.color = '#67e8a5';
      storageStatusBadge.style.borderColor = 'rgba(103, 232, 165, 0.25)';
    } else {
      storageStatusBadge.innerHTML = '<span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#f87171;margin-right:4px;"></span> Disabled';
      storageStatusBadge.style.color = '#f87171';
      storageStatusBadge.style.borderColor = 'rgba(248, 113, 113, 0.25)';
    }
  }
}

function setupStorageManager() {
  const modal = $('#storage-modal');
  const openBtn = $('#open-storage-modal');
  const openLink = $('#manage-data-link-signin');
  const closeBtn = $('#storage-modal-close');
  const toggle = $('#enable-storage-toggle');
  const exportBtn = $('#export-user-data-btn');
  const importBtn = $('#import-user-data-btn');
  const importInput = $('#import-file-input');
  const clearBtn = $('#clear-user-data-btn');

  function openStorageModal() {
    updateStorageSummary();
    modal?.classList.add('open');
  }

  function closeStorageModal() {
    modal?.classList.remove('open');
  }

  openBtn?.addEventListener('click', openStorageModal);
  openLink?.addEventListener('click', openStorageModal);
  closeBtn?.addEventListener('click', closeStorageModal);

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeStorageModal();
  });

  // Enable/Disable Storage Toggle
  toggle?.addEventListener('change', () => {
    if (toggle.checked) {
      localStorage.removeItem('grantglide_storage_disabled');
      showToast('Local device storage enabled.', '✓');
    } else {
      localStorage.setItem('grantglide_storage_disabled', 'true');
      showToast('Local storage disabled (private session only).', '!');
    }
    updateStorageSummary();
  });

  // Export User Data as JSON
  exportBtn?.addEventListener('click', () => {
    const backupData = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      activeUser: JSON.parse(localStorage.getItem('grantglide_user') || 'null'),
      accounts: getStoredAccounts(),
      remembered: localStorage.getItem('grantglide_remember'),
      documents: JSON.parse(localStorage.getItem('grantglide_documents') || '{}'),
      bookmarks: JSON.parse(localStorage.getItem('grantglide_bookmarks') || '[]'),
      applications: JSON.parse(localStorage.getItem('grantglide_applications') || '[]')
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `grantglide-user-data-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToast('User data exported successfully!', '📥');
  });

  // Import User Data from JSON
  importBtn?.addEventListener('click', () => {
    importInput?.click();
  });

  importInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target.result);
        if (imported.accounts && Array.isArray(imported.accounts)) {
          localStorage.setItem('grantglide_accounts', JSON.stringify(imported.accounts));
        }
        if (imported.activeUser) {
          localStorage.setItem('grantglide_user', JSON.stringify(imported.activeUser));
        }
        if (imported.documents) {
          localStorage.setItem('grantglide_documents', JSON.stringify(imported.documents));
        }
        if (imported.bookmarks) {
          localStorage.setItem('grantglide_bookmarks', JSON.stringify(imported.bookmarks));
        }
        if (imported.applications) {
          localStorage.setItem('grantglide_applications', JSON.stringify(imported.applications));
        }

        updateStorageSummary();
        showToast('User data imported successfully!', '✓');
      } catch (err) {
        showToast('Invalid data file. Please select a valid JSON backup.', '!');
      }
    };
    reader.readAsText(file);
    importInput.value = '';
  });

  // Clear Stored Data
  clearBtn?.addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all stored user accounts, sessions, applications, and bookmarks from this device?')) {
      localStorage.removeItem('grantglide_user');
      localStorage.removeItem('grantglide_accounts');
      localStorage.removeItem('grantglide_remember');
      localStorage.removeItem('grantglide_documents');
      localStorage.removeItem('grantglide_bookmarks');
      localStorage.removeItem('grantglide_applications');
      sessionStorage.clear();

      updateStorageSummary();
      showToast('All local user data wiped clean.', '🗑');
    }
  });
}

// Forgot Password Modal
function setupForgotPasswordModal() {
  const trigger = $('#forgot-password-link');
  const modal = $('#forgot-modal');
  const closeBtn = $('#modal-close-btn');
  const form = $('#forgot-form');

  if (!trigger || !modal) return;

  trigger.addEventListener('click', () => {
    modal.classList.add('open');
    const emailField = $('#signin-email');
    if (emailField && emailField.value) {
      $('#forgot-email').value = emailField.value;
    }
  });

  closeBtn?.addEventListener('click', () => {
    modal.classList.remove('open');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#forgot-email').value.trim();
    if (!email) return;

    const btn = $('#forgot-submit');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    setTimeout(() => {
      modal.classList.remove('open');
      btn.textContent = 'Send Reset Instructions';
      btn.disabled = false;
      showToast(`Password reset link sent to ${email}`, '✓');
    }, 1200);
  });
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  setupTabs();
  setupPasswordToggles();
  setupPasswordStrength();
  setupDemoLogin();
  setupSignIn();
  setupSignUp();
  setupSocialLogin();
  setupForgotPasswordModal();
  setupStorageManager();
  initBackground();

  // Pre-fill remembered email
  const remembered = localStorage.getItem('grantglide_remember');
  if (remembered && $('#signin-email')) {
    $('#signin-email').value = remembered;
    $('#remember-me').checked = true;
  }
});
