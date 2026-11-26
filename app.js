const scholarships = [
  {
    id: 'pragati',
    short: 'P',
    logo: 'marigold',
    title: 'Pragati Scholarship for Girls',
    body: 'AICTE · Government of India',
    portal: 'https://www.aicte-india.org/schemes/students-development-schemes',
    amount: '₹50,000',
    period: '/ year',
    deadline: '2026-11-27T23:59:00+05:30',
    category: ['government', 'women', 'merit'],
    tags: ['Women in STEM', 'Engineering'],
    match: 96,
    why: 'Your course, gender, income, and 8.5 GPA line up with this scheme’s strongest fit signals.',
    award: 'Up to ₹50,000 / year',
    bodyName: 'All India Council for Technical Education',
    renewal: 'Renewable each year while you remain enrolled and maintain the academic threshold.',
    rules: ['Female student', 'Technical degree', 'Income ≤ ₹8L'],
    docs: [
      { name: 'Income Certificate', type: 'Verified', complete: true },
      { name: 'Caste Certificate', type: 'Uploaded', complete: true },
      { name: 'Marksheets', type: 'Uploaded', complete: true },
      { name: 'Bonafide Letter', type: 'Add document', complete: false },
      { name: 'Bank details', type: 'Add document', complete: false }
    ]
  },
  {
    id: 'epass',
    short: 'T',
    logo: 'sage',
    title: 'Telangana ePASS Post-Matric',
    body: 'Telangana Government · State support',
    portal: 'https://telanganaepass.cgg.gov.in/',
    amount: '₹35,000',
    period: ' tuition aid',
    deadline: '2026-12-04T23:59:00+05:30',
    category: ['government', 'need'],
    tags: ['Telangana', 'BC students'],
    match: 92,
    why: 'Your domicile, BC category, and family income make you a strong state-support match.',
    award: 'Tuition + maintenance aid',
    bodyName: 'Telangana ePASS Welfare Department',
    renewal: 'Renewal is tied to continued enrolment and an updated income certificate.',
    rules: ['Telangana domicile', 'BC / SC / ST', 'Income ≤ ₹2.5L'],
    docs: [
      { name: 'Income Certificate', type: 'Verified', complete: true },
      { name: 'Caste Certificate', type: 'Uploaded', complete: true },
      { name: 'Marksheets', type: 'Uploaded', complete: false },
      { name: 'Bonafide Letter', type: 'Add document', complete: false }
    ]
  },
  {
    id: 'nsp',
    short: 'N',
    logo: 'coral',
    title: 'NSP Post-Matric Scholarship',
    body: 'Ministry of Social Justice · Government',
    portal: 'https://scholarships.gov.in/',
    amount: '₹20,000',
    period: ' support',
    deadline: '2026-12-12T23:59:00+05:30',
    category: ['government', 'need'],
    tags: ['BC students', 'Post-matric'],
    match: 88,
    why: 'Your category and income are comfortably inside the post-matric support thresholds.',
    award: 'Up to ₹20,000 support',
    bodyName: 'National Scholarship Portal',
    renewal: 'Renew annually through the National Scholarship Portal with a current marksheet.',
    rules: ['BC category', 'Income ≤ ₹2.5L', 'Post-matric study'],
    docs: [
      { name: 'Income Certificate', type: 'Verified', complete: true },
      { name: 'Caste Certificate', type: 'Uploaded', complete: true },
      { name: 'Marksheets', type: 'Uploaded', complete: false },
      { name: 'Bonafide Letter', type: 'Add document', complete: false }
    ]
  },
  {
    id: 'reliance',
    short: 'R',
    logo: 'lavender',
    title: 'Reliance Foundation Scholarship',
    body: 'Reliance Foundation · Private',
    portal: 'https://www.reliancefoundation.org/education',
    amount: '₹2,00,000',
    period: ' total',
    deadline: '2026-12-27T23:59:00+05:30',
    category: ['merit', 'need'],
    tags: ['Merit-based', 'All India'],
    match: 84,
    why: 'Your academic score clears the merit bar, while your income keeps this opportunity meaningful.',
    award: 'Up to ₹2,00,000 total',
    bodyName: 'Reliance Foundation',
    renewal: 'Award continues across the degree subject to academic progress and conduct.',
    rules: ['GPA ≥ 7.5', 'Income ≤ ₹15L', 'Undergraduate'],
    docs: [
      { name: 'Income Certificate', type: 'Verified', complete: true },
      { name: 'Marksheets', type: 'Uploaded', complete: true },
      { name: 'Bonafide Letter', type: 'Add document', complete: false }
    ]
  },
  {
    id: 'sitaram',
    short: 'S',
    logo: 'white',
    title: 'Sitaram Jindal Foundation',
    body: 'SJF · Merit + need-based',
    portal: 'https://www.sitaramjindalfoundation.org/',
    amount: '₹36,000',
    period: ' / year',
    deadline: '2027-01-14T23:59:00+05:30',
    category: ['merit', 'need'],
    tags: ['Merit-based', 'Need-based'],
    match: 81,
    why: 'Your GPA and income fit the foundation’s student support criteria.',
    award: 'Up to ₹36,000 / year',
    bodyName: 'Sitaram Jindal Foundation',
    renewal: 'Renewable with proof of continued study and academic performance.',
    rules: ['GPA ≥ 7.5', 'Income ≤ ₹4.5L', 'Full-time student'],
    docs: [
      { name: 'Income Certificate', type: 'Verified', complete: true },
      { name: 'Marksheets', type: 'Uploaded', complete: true },
      { name: 'Bonafide Letter', type: 'Add document', complete: false }
    ]
  },
  {
    id: 'mi',
    short: 'M',
    logo: 'sage',
    title: 'Mi Scholarship for Women',
    body: 'Mi India · Women in STEM',
    portal: 'https://www.mi.com/in/service/support/scholarship.html',
    amount: '₹50,000',
    period: ' award',
    deadline: '2027-02-05T23:59:00+05:30',
    category: ['women', 'merit'],
    tags: ['Women in STEM', 'Private'],
    match: 79,
    why: 'Your engineering degree and academic record unlock this women-focused technology award.',
    award: '₹50,000 award',
    bodyName: 'Mi India',
    renewal: 'One-time award with a mentorship opportunity for selected students.',
    rules: ['Female student', 'STEM degree', 'GPA ≥ 7.0'],
    docs: [
      { name: 'Marksheets', type: 'Uploaded', complete: true },
      { name: 'Bonafide Letter', type: 'Add document', complete: false },
      { name: 'Identity proof', type: 'Add document', complete: false }
    ]
  }
];

function getInitialBookmarks() {
  try {
    const saved = localStorage.getItem('grantglide_bookmarks');
    return saved ? new Set(JSON.parse(saved)) : new Set(['pragati', 'reliance']);
  } catch (e) {
    return new Set(['pragati', 'reliance']);
  }
}

function getInitialDocuments() {
  try {
    const saved = localStorage.getItem('grantglide_documents');
    return saved ? JSON.parse(saved) : {};
  } catch (e) {
    return {};
  }
}

const defaultApplications = [
  {
    id: 'nsp',
    schemeId: 'nsp',
    title: 'NSP Post-Matric Scholarship',
    body: 'Government · BC students',
    logo: 'coral',
    short: 'N',
    amount: '₹20,000',
    status: 'applied',
    appliedAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    refNumber: 'NSP-2026-BC-1092',
    applicantName: 'Ananya Sharma',
    applicantEmail: 'ananya.sharma@college.edu'
  },
  {
    id: 'epass',
    schemeId: 'epass',
    title: 'Telangana ePASS',
    body: 'State support · Domicile fit',
    logo: 'sage',
    short: 'T',
    amount: '₹35,000',
    status: 'review',
    appliedAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    refNumber: 'EPASS-TS-77812',
    applicantName: 'Ananya Sharma',
    applicantEmail: 'ananya.sharma@college.edu'
  }
];

function getInitialApplications() {
  try {
    const saved = localStorage.getItem('grantglide_applications');
    return saved ? JSON.parse(saved) : defaultApplications;
  } catch (e) {
    return defaultApplications;
  }
}

function getInitialCustomDocs() {
  try {
    const saved = localStorage.getItem('grantglide_custom_docs');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    return [];
  }
}

function persistUserData() {
  try {
    localStorage.setItem('grantglide_bookmarks', JSON.stringify([...state.bookmarks]));
    localStorage.setItem('grantglide_documents', JSON.stringify(state.documents));
    localStorage.setItem('grantglide_applications', JSON.stringify(state.applications));
    localStorage.setItem('grantglide_custom_docs', JSON.stringify(state.customDocs));
  } catch (e) {}
}

const state = {
  selected: 'pragati',
  activeFilter: 'all',
  documents: getInitialDocuments(),
  bookmarks: getInitialBookmarks(),
  applications: getInitialApplications(),
  customDocs: getInitialCustomDocs()
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function getScholarship(id = state.selected) {
  return scholarships.find((scheme) => scheme.id === id) || scholarships[0];
}

function getProfile() {
  return {
    category: $('#category')?.value || 'BC',
    gender: $('#gender')?.value || 'female',
    income: Number($('#income')?.value || 150000),
    gpa: Number($('#gpa')?.value || 8.5),
    state: $('#state')?.value || 'Telangana',
    degree: $('#degree')?.value || 'Engineering'
  };
}

function calculateMatch(scheme) {
  const profile = getProfile();
  let score = scheme.match;
  if (scheme.id === 'pragati') {
    if (profile.gender !== 'female') score -= 17;
    if (profile.degree !== 'Engineering') score -= 12;
    if (profile.income > 800000) score -= 10;
    if (profile.gpa < 6.5) score -= 8;
  }
  if (scheme.id === 'epass') {
    if (profile.state !== 'Telangana') score -= 15;
    if (profile.category !== 'BC') score -= 15;
    if (profile.income > 250000) score -= 10;
  }
  if (scheme.id === 'nsp') {
    if (!['BC', 'SC', 'ST'].includes(profile.category)) score -= 15;
    if (profile.income > 250000) score -= 12;
  }
  if (scheme.id === 'reliance') {
    if (profile.gpa < 7.5) score -= 15;
    if (profile.income > 1500000) score -= 8;
    if (profile.degree !== 'Engineering') score -= 3;
  }
  if (scheme.id === 'sitaram') {
    if (profile.gpa < 7.5) score -= 12;
    if (profile.income > 450000) score -= 9;
  }
  if (scheme.id === 'mi') {
    if (profile.gender !== 'female') score -= 17;
    if (profile.degree !== 'Engineering') score -= 12;
    if (profile.gpa < 7) score -= 8;
  }
  return Math.max(0, Math.min(99, score));
}

function countdown(deadline) {
  const distance = new Date(deadline).getTime() - Date.now();
  if (distance <= 0) return 'CLOSED';
  const days = Math.floor(distance / 86400000);
  const hours = Math.floor((distance % 86400000) / 3600000);
  if (days > 0) return `${days} day${days === 1 ? '' : 's'} left`;
  return `${hours} hours left`;
}

function countdownShort(deadline) {
  const distance = new Date(deadline).getTime() - Date.now();
  if (distance <= 0) return 'CLOSED';
  const days = Math.max(0, Math.floor(distance / 86400000));
  return days > 0 ? `${String(days).padStart(2, '0')} DAYS` : 'TODAY';
}

function formatMoney(value) {
  return `₹${Number(value || 0).toLocaleString('en-IN')}`;
}

function showToast(message) {
  const toast = $('#toast');
  $('p', toast).textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove('show'), 2700);
}

function switchTab(tabName) {
  $$('[data-panel]').forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === tabName));
  $$('[data-tab]').forEach((control) => control.classList.toggle('active', control.dataset.tab === tabName));
  const menu = $('.mobile-menu');
  const toggle = $('.menu-toggle');
  if (menu) menu.classList.remove('open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
}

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

function renderScholarships() {
  const grid = $('#scholarship-grid');
  grid.innerHTML = scholarships.map((scheme, index) => {
    const isHidden = state.activeFilter !== 'all' && !scheme.category.includes(state.activeFilter);
    const isSelected = state.selected === scheme.id;
    const countdownText = countdownShort(scheme.deadline);
    const match = calculateMatch(scheme);
    const isBookmarked = state.bookmarks.has(scheme.id);
    const isApplied = state.applications.some((a) => a.schemeId === scheme.id || a.id === scheme.id);

    return `
      <article class="scholarship-card reveal ${isHidden ? 'hidden' : ''}" data-scheme="${scheme.id}" style="--card-index:${index}">
        <div class="scholarship-top">
          <span class="scheme-logo ${scheme.logo}">${scheme.short}</span>
          <div class="card-actions">
            ${isApplied ? '<span class="applied-tag">APPLIED ✓</span>' : `<span class="countdown-badge ${countdownText === 'CLOSED' ? 'safe' : ''}">${countdownText}</span>`}
            <button class="save-scheme ${isBookmarked ? 'saved' : ''}" type="button" data-bookmark="${scheme.id}" aria-label="${isBookmarked ? 'Remove bookmark' : 'Bookmark'} ${scheme.title}" aria-pressed="${isBookmarked}">
              ${isBookmarked ? '★' : '☆'}
            </button>
          </div>
        </div>
        <h3>${scheme.title}</h3>
        <p>${scheme.body}</p>
        <div class="card-tags">${scheme.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        <div class="scholarship-bottom"><span class="award-amount">${scheme.amount}<small>${scheme.period}</small></span><span class="match-stamp">${match}%<small>match</small></span></div>
        ${isSelected ? '<span class="selected-card-line"></span>' : ''}
      </article>`;
  }).join('');

  $$('.scholarship-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.selected = card.dataset.scheme;
      renderScholarships();
      renderDetail();
      switchTab('documents');
    });
  });
  $$('.save-scheme').forEach((button) => button.addEventListener('click', (event) => {
    event.stopPropagation();
    const id = button.dataset.bookmark;
    if (state.bookmarks.has(id)) state.bookmarks.delete(id);
    else state.bookmarks.add(id);
    persistUserData();
    renderScholarships();
    renderTracker();
    $('#bookmark-count').textContent = String(state.bookmarks.size).padStart(2, '0');
    showToast(state.bookmarks.has(id) ? 'Saved to your Bookmarked lane & stored.' : 'Removed from your Bookmarked lane.');
  }));
  observeReveals();
  const visibleMatches = scholarships.filter((scheme) => calculateMatch(scheme) >= 70 && (state.activeFilter === 'all' || scheme.category.includes(state.activeFilter)));
  $('#match-count').textContent = String(visibleMatches.length).padStart(2, '0');
}

function renderDetail() {
  const scheme = getScholarship();
  const detail = $('#scheme-detail');
  const app = state.applications.find((a) => a.schemeId === scheme.id || a.id === scheme.id);

  let actionBanner = '';
  if (app) {
    const statusLabel = app.status === 'review' ? 'Under Review' : app.status === 'awarded' ? 'Awarded 🎉' : 'Applied';
    actionBanner = `
      <div class="detail-action-banner applied">
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <span class="applied-tag">✓ STORED & APPLIED</span>
            <span class="lane-ref-tag">Ref: ${app.refNumber}</span>
          </div>
          <strong>Application on File (${statusLabel})</strong>
          <p>Submitted for ${app.applicantName} on ${new Date(app.appliedAt).toLocaleDateString()} · Stored on device</p>
        </div>
        <button class="glass-button" id="detail-view-tracker" type="button">View in Tracker ↗</button>
      </div>
    `;
  } else {
    actionBanner = `
      <div class="detail-action-banner">
        <div>
          <strong>Ready to apply for this scholarship?</strong>
          <p>Your profile matches this scheme. Application records will be stored locally.</p>
        </div>
        <button class="gradient-button" id="detail-apply-btn" type="button" data-scheme="${scheme.id}">Apply for Scholarship <span>↗</span></button>
      </div>
    `;
  }

  detail.innerHTML = `
    <div class="detail-top"><div class="detail-brand"><span class="detail-logo">${scheme.short}</span><div><span>${scheme.body}</span><strong>Official scheme profile</strong></div></div><a class="detail-open-link" href="${scheme.portal}" target="_blank" rel="noreferrer">Official portal ↗</a></div>
    <h3>${scheme.title}</h3>
    <p class="detail-subtitle">${scheme.why}</p>
    <div class="detail-highlights"><div class="detail-highlight"><span>Award amount</span><strong>${scheme.award}</strong></div><div class="detail-highlight"><span>Closes in</span><strong>${countdown(scheme.deadline)}</strong></div><div class="detail-highlight"><span>Administered by</span><strong>${scheme.bodyName}</strong></div></div>
    <div class="detail-body-grid"><div class="detail-body"><h4>Why you matched</h4><div class="rule-list">${scheme.rules.map((rule) => `<span>✓ ${rule}</span>`).join('')}</div></div><div class="detail-body"><h4>Renewal conditions</h4><p>${scheme.renewal}</p></div></div>
    ${actionBanner}`;

  $('#detail-apply-btn')?.addEventListener('click', () => openApplyModal(scheme.id));
  $('#detail-view-tracker')?.addEventListener('click', () => switchTab('tracker'));

  renderDocuments(scheme);
}

function documentKey(scheme, doc) {
  return `${scheme.id}:${doc.name}`;
}

function renderDocuments(scheme) {
  const schemeDocs = [
    ...scheme.docs,
    ...state.customDocs.map((name) => ({ name, type: 'Custom Upload', complete: false, custom: true }))
  ];

  const docs = schemeDocs.map((doc) => {
    const key = documentKey(scheme, doc);
    const docState = state.documents[key];
    const isComplete = typeof docState === 'object' ? docState.complete : (docState ?? doc.complete);
    const meta = typeof docState === 'object' ? docState : null;
    return { ...doc, complete: Boolean(isComplete), key, meta };
  });

  const completeCount = docs.filter((doc) => doc.complete).length;
  const total = docs.length;
  $('#readiness-count').textContent = `${completeCount}/${total}`;
  $('#readiness-meter-fill').style.width = `${total > 0 ? (completeCount / total) * 100 : 0}%`;
  $('#readiness-copy').textContent = completeCount === total
    ? 'All required documents for this scheme are submitted and verified.'
    : `${completeCount} of ${total} documents submitted. ${total - completeCount} pending submission.`;

  $('#document-list').innerHTML = docs.map((doc) => {
    const fileName = doc.meta?.fileName || (doc.complete ? `${doc.name.toLowerCase().replace(/\s+/g, '_')}.pdf` : '');
    return `
      <div class="document-row" data-key="${doc.key}">
        <div class="doc-left">
          <button class="document-toggle ${doc.complete ? 'complete' : ''}" type="button" data-document="${doc.key}" aria-label="Toggle ${doc.name}">
            ${doc.complete ? '✓' : ''}
          </button>
          <div class="doc-meta">
            <p>${doc.name}</p>
            <small>
              ${doc.complete
                ? `<span class="doc-tag-pill verified">✓ SUBMITTED</span> <span class="doc-file-tag">${fileName}</span>`
                : `<span class="doc-tag-pill pending">PENDING</span> <span>Not submitted</span>`}
            </small>
          </div>
        </div>
        <div class="doc-actions">
          ${doc.complete
            ? `<button class="doc-action-btn submit-btn-style open-doc-upload-btn" type="button" data-key="${doc.key}" data-name="${doc.name}" title="Update / replace document">Update</button>
               <button class="doc-action-btn remove-btn-style remove-doc-btn" type="button" data-key="${doc.key}" data-name="${doc.name}" data-custom="${doc.custom || false}" title="Remove document">✕ Remove</button>`
            : `<button class="doc-action-btn submit-btn-style open-doc-upload-btn" type="button" data-key="${doc.key}" data-name="${doc.name}">📤 Submit</button>`}
        </div>
      </div>
    `;
  }).join('');

  $$('.document-toggle').forEach((button) => button.addEventListener('click', () => {
    const key = button.dataset.document;
    const current = state.documents[key];
    const isComp = typeof current === 'object' ? current.complete : Boolean(current);
    if (isComp) {
      state.documents[key] = { complete: false };
    } else {
      state.documents[key] = { complete: true, fileName: 'verified_document.pdf', submittedAt: new Date().toISOString() };
    }
    persistUserData();
    renderDocuments(getScholarship());
  }));

  $$('.open-doc-upload-btn').forEach((btn) => btn.addEventListener('click', () => {
    openDocModal(btn.dataset.key, btn.dataset.name);
  }));

  $$('.remove-doc-btn').forEach((btn) => btn.addEventListener('click', () => {
    const key = btn.dataset.key;
    const name = btn.dataset.name;
    const isCustom = btn.dataset.custom === 'true';

    if (confirm(`Remove "${name}" document from your stored files?`)) {
      state.documents[key] = { complete: false };
      if (isCustom) {
        state.customDocs = state.customDocs.filter((n) => n !== name);
      }
      persistUserData();
      renderDocuments(getScholarship());
      showToast(`Document "${name}" removed.`, '🗑');
    }
  }));
}

function updateCountdowns() {
  $$('.countdown-badge').forEach((badge, index) => {
    badge.textContent = countdownShort(scholarships[index].deadline);
  });
  if ($('#scheme-detail')) renderDetail();
}

function updateCalculator() {
  const tuition = Number($('#tuition').value || 0);
  const contribution = Number($('#contribution').value || 0);
  const gap = Math.max(tuition - contribution, 0);
  $('#gap-result').textContent = formatMoney(gap);
}

function refreshProfile() {
  const income = Number($('#income').value || 0);
  const gpa = Number($('#gpa').value || 0);
  const isHighFit = income <= 250000 && gpa >= 8;
  renderScholarships();
  renderDetail();
  const count = scholarships.filter((scheme) => calculateMatch(scheme) >= 70).length;
  $('#match-count').textContent = String(count).padStart(2, '0');
  showToast(isHighFit ? 'Profile refreshed — six strong fits found.' : `${count} strong fits found — your shortlist is updated.`);
}

function observeReveals() {
  const items = $$('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  if (!window.revealObserver) {
    window.revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px' });
  }
  items.forEach((item) => window.revealObserver.observe(item));
}

function bindEvents() {
  $('#profile-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const profile = getProfile();
    const storedUser = localStorage.getItem('grantglide_user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        const updated = { ...user, ...profile };
        localStorage.setItem('grantglide_user', JSON.stringify(updated));
        
        const accounts = JSON.parse(localStorage.getItem('grantglide_accounts') || '[]');
        const idx = accounts.findIndex((a) => a.email?.toLowerCase() === updated.email?.toLowerCase());
        if (idx >= 0) {
          accounts[idx] = { ...accounts[idx], ...profile };
          localStorage.setItem('grantglide_accounts', JSON.stringify(accounts));
        }
      } catch (e) {}
    }
    persistUserData();
    refreshProfile();
    showToast('Profile data saved to this device ✓');
    switchTab('matches');
  });

  $('#export-data-btn')?.addEventListener('click', () => {
    const backupData = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      activeUser: JSON.parse(localStorage.getItem('grantglide_user') || 'null'),
      profile: getProfile(),
      documents: state.documents,
      bookmarks: [...state.bookmarks],
      applications: state.applications
    };
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const a = document.createElement('a');
    a.href = dataStr;
    a.download = `grantglide-user-data-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('User data exported successfully!', '📥');
  });

  $$('[data-tab]').forEach((control) => control.addEventListener('click', () => switchTab(control.dataset.tab)));
  $('.menu-toggle').addEventListener('click', () => {
    const menu = $('.mobile-menu');
    const toggle = $('.menu-toggle');
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  $$('.filter-pill').forEach((button) => button.addEventListener('click', () => {
    state.activeFilter = button.dataset.filter;
    $$('.filter-pill').forEach((pill) => pill.classList.toggle('active', pill === button));
    renderScholarships();
  }));

  $('#tuition').addEventListener('input', updateCalculator);
  $('#contribution').addEventListener('input', updateCalculator);
  $('#send-alert').addEventListener('click', () => showToast('Test nudge sent — check your imaginary WhatsApp.'));

  $$('[data-toast]').forEach((button) => button.addEventListener('click', () => showToast(button.dataset.toast)));
  $$('.language-option').forEach((button) => button.addEventListener('click', () => {
    $$('.language-option').forEach((option) => option.classList.toggle('active', option === button));
  }));
}

function openApplyModal(schemeId) {
  const scheme = scholarships.find((s) => s.id === schemeId) || getScholarship();
  const modal = $('#apply-modal');
  if (!modal) return;

  $('#apply-scheme-id').value = scheme.id;
  $('#modal-scheme-title').textContent = scheme.title;
  $('#modal-scheme-amount').textContent = `${scheme.amount} ${scheme.period || ''}`;
  $('#modal-scheme-body').textContent = scheme.body;

  const storedUser = localStorage.getItem('grantglide_user');
  let user = { name: 'Ananya Sharma', email: 'ananya.sharma@college.edu', degree: 'Engineering', category: 'BC', state: 'Telangana' };
  if (storedUser) {
    try { user = { ...user, ...JSON.parse(storedUser) }; } catch (e) {}
  }
  const currentProfile = getProfile();

  $('#apply-student-name').value = user.name || 'Ananya Sharma';
  $('#apply-student-email').value = user.email || 'ananya.sharma@college.edu';
  $('#apply-degree').value = currentProfile.degree || user.degree || 'Engineering';
  $('#apply-state').value = currentProfile.state || user.state || 'Telangana';
  $('#apply-category').value = currentProfile.category || user.category || 'BC';
  $('#apply-roll-no').value = `2201-${(user.degree || 'ENG').substring(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

  modal.classList.add('open');
}

function setupApplyModal() {
  const modal = $('#apply-modal');
  const closeBtn = $('#apply-modal-close');
  const form = $('#scholarship-apply-form');

  closeBtn?.addEventListener('click', () => modal?.classList.remove('open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const schemeId = $('#apply-scheme-id').value;
    const scheme = scholarships.find((s) => s.id === schemeId) || getScholarship();
    const applicantName = $('#apply-student-name').value.trim();
    const applicantEmail = $('#apply-student-email').value.trim();
    const rollNo = $('#apply-roll-no').value.trim();
    const degree = $('#apply-degree').value.trim();
    const stateVal = $('#apply-state').value.trim();
    const category = $('#apply-category').value.trim();

    const refNumber = `GG-${scheme.id.substring(0, 4).toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newApplication = {
      id: scheme.id,
      schemeId: scheme.id,
      title: scheme.title,
      body: scheme.body,
      logo: scheme.logo,
      short: scheme.short,
      amount: scheme.amount,
      status: 'applied',
      appliedAt: new Date().toISOString(),
      refNumber: refNumber,
      applicantName: applicantName,
      applicantEmail: applicantEmail,
      rollNo: rollNo,
      degree: degree,
      state: stateVal,
      category: category
    };

    const existingIdx = state.applications.findIndex((a) => a.schemeId === scheme.id || a.id === scheme.id);
    if (existingIdx >= 0) {
      state.applications[existingIdx] = newApplication;
    } else {
      state.applications.unshift(newApplication);
    }

    persistUserData();
    modal.classList.remove('open');
    renderScholarships();
    renderDetail();
    renderTracker();
    switchTab('tracker');
    showToast(`Application stored! Ref ${refNumber} added to Tracker ✓`, '✓');
  });
}

function renderTracker() {
  const container = $('#kanban-board');
  if (!container) return;

  const appliedIds = new Set(state.applications.map((a) => a.schemeId || a.id));
  const bookmarkedSchemes = scholarships.filter((s) => state.bookmarks.has(s.id) && !appliedIds.has(s.id));
  const appliedApps = state.applications.filter((a) => a.status === 'applied');
  const reviewApps = state.applications.filter((a) => a.status === 'review');
  const awardedApps = state.applications.filter((a) => a.status === 'awarded');

  const bookmarkCountEl = $('#bookmark-count');
  if (bookmarkCountEl) bookmarkCountEl.textContent = String(bookmarkedSchemes.length).padStart(2, '0');
  
  const trackerTotalStrong = $('.tracker-total strong');
  if (trackerTotalStrong) {
    trackerTotalStrong.textContent = String(bookmarkedSchemes.length + state.applications.length).padStart(2, '0');
  }

  container.innerHTML = `
    <!-- Lane 1: Bookmarked -->
    <div class="lane">
      <div class="lane-head">
        <span>01</span>
        <h3>Bookmarked</h3>
        <b>${String(bookmarkedSchemes.length).padStart(2, '0')}</b>
      </div>
      ${bookmarkedSchemes.length === 0 ? '<div class="lane-empty">Bookmark schemes in Matches<br /><span>to plan your next move</span></div>' : ''}
      ${bookmarkedSchemes.map((s) => `
        <div class="lane-card">
          <div class="lane-card-top">
            <span class="lane-logo ${s.logo}-logo">${s.short}</span>
            <span class="mini-pill">${countdownShort(s.deadline)}</span>
          </div>
          <h4>${s.title}</h4>
          <p>${s.body}</p>
          <button class="lane-action open-apply-from-lane" type="button" data-scheme="${s.id}">
            Apply now <span>→</span>
          </button>
        </div>
      `).join('')}
    </div>

    <!-- Lane 2: Applied -->
    <div class="lane">
      <div class="lane-head">
        <span>02</span>
        <h3>Applied</h3>
        <b>${String(appliedApps.length).padStart(2, '0')}</b>
      </div>
      ${appliedApps.length === 0 ? '<div class="lane-empty">Submit an application<br /><span>to store and track progress</span></div>' : ''}
      ${appliedApps.map((app) => `
        <div class="lane-card">
          <div class="lane-card-top">
            <span class="lane-logo ${app.logo || 'coral'}-logo">${app.short || 'S'}</span>
            <span class="mini-pill green-pill">STORED</span>
          </div>
          <h4>${app.title}</h4>
          <p>${app.body || 'Government / Merit'}</p>
          <div class="lane-ref-tag">Ref: ${app.refNumber}</div>
          <div class="lane-progress"><span></span></div>
          <small>Applied on ${new Date(app.appliedAt).toLocaleDateString()} · Stored</small>
          <button class="lane-action advance-app-btn" type="button" data-id="${app.schemeId || app.id}" data-to="review">
            Move to Under Review <span>→</span>
          </button>
        </div>
      `).join('')}
    </div>

    <!-- Lane 3: Under review -->
    <div class="lane">
      <div class="lane-head">
        <span>03</span>
        <h3>Under review</h3>
        <b>${String(reviewApps.length).padStart(2, '0')}</b>
      </div>
      ${reviewApps.length === 0 ? '<div class="lane-empty">Applications in scrutiny<br /><span>will appear here</span></div>' : ''}
      ${reviewApps.map((app) => `
        <div class="lane-card">
          <div class="lane-card-top">
            <span class="lane-logo ${app.logo || 'ink'}-logo">${app.short || 'T'}</span>
            <span class="mini-pill">IN REVIEW</span>
          </div>
          <h4>${app.title}</h4>
          <p>${app.body || 'Official verification'}</p>
          <div class="lane-ref-tag">Ref: ${app.refNumber}</div>
          <div class="review-pulse"><i></i><span>Verification active</span></div>
          <button class="lane-action advance-app-btn" type="button" data-id="${app.schemeId || app.id}" data-to="awarded">
            Mark as Awarded <span>✦</span>
          </button>
        </div>
      `).join('')}
    </div>

    <!-- Lane 4: Awarded -->
    <div class="lane">
      <div class="lane-head">
        <span>04</span>
        <h3>Awarded</h3>
        <b>${String(awardedApps.length).padStart(2, '0')}</b>
      </div>
      ${awardedApps.length === 0 ? `
        <div class="lane-empty award-empty">
          <span class="empty-star">✦</span>
          <strong>Your next win<br />can land here.</strong>
          <span style="font-size: 9px; color: var(--quiet); margin-top: 4px;">Advance applications here</span>
        </div>
      ` : ''}
      ${awardedApps.map((app) => `
        <div class="lane-card" style="border-color: rgba(103, 232, 165, 0.4); background: rgba(103, 232, 165, 0.08);">
          <div class="lane-card-top">
            <span class="lane-logo sage-logo">✓</span>
            <span class="mini-pill green-pill">AWARDED</span>
          </div>
          <h4>${app.title}</h4>
          <p>${app.amount || 'Scholarship Grant'}</p>
          <div class="lane-ref-tag">Ref: ${app.refNumber}</div>
          <small style="color: #67e8a5;">🎉 Scholarship Aid Awarded</small>
        </div>
      `).join('')}
    </div>
  `;

  $$('.open-apply-from-lane', container).forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openApplyModal(btn.dataset.scheme);
    });
  });

  $$('.advance-app-btn', container).forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const toStatus = btn.dataset.to;
      const app = state.applications.find((a) => a.schemeId === id || a.id === id);
      if (app) {
        app.status = toStatus;
        persistUserData();
        renderTracker();
        renderDetail();
        renderScholarships();
        showToast(`${app.title} moved to ${toStatus === 'review' ? 'Under Review' : 'Awarded'}!`, '✓');
      }
    });
  });
}

function setupAuthStatus() {
  const authBtn = $('#nav-auth-btn');
  const mobileAuthBtn = $('#mobile-auth-btn');
  const storedUser = localStorage.getItem('grantglide_user');

  if (storedUser) {
    try {
      const user = JSON.parse(storedUser);

      // Pre-fill profile inputs from stored user data
      if (user.category && $('#category')) $('#category').value = user.category;
      if (user.gender && $('#gender')) $('#gender').value = user.gender;
      if (user.income && $('#income')) $('#income').value = user.income;
      if (user.gpa && $('#gpa')) $('#gpa').value = user.gpa;
      if (user.state && $('#state')) $('#state').value = user.state;
      if (user.degree && $('#degree')) $('#degree').value = user.degree;

      if (authBtn) {
        authBtn.outerHTML = `
          <div class="nav-user-pill" id="nav-user-pill">
            <span class="nav-user-avatar">${user.avatar || 'ST'}</span>
            <span>${user.name.split(' ')[0]}</span>
            <button class="nav-logout-btn" id="nav-logout" type="button" title="Sign out" aria-label="Sign out">✕</button>
          </div>
        `;
        $('#nav-logout')?.addEventListener('click', (e) => {
          e.stopPropagation();
          localStorage.removeItem('grantglide_user');
          showToast('Signed out of ScholarQuest.');
          setTimeout(() => location.reload(), 600);
        });
      }
      if (mobileAuthBtn) {
        mobileAuthBtn.textContent = `Signed in as ${user.name} (Tap to switch)`;
      }
    } catch (e) {
      console.error(e);
    }
  }
}

let selectedDocFile = null;

function openDocModal(key = '', name = '') {
  const modal = $('#doc-modal');
  if (!modal) return;

  $('#doc-key-input').value = key;
  $('#doc-name-input').value = name;
  $('#doc-scheme-id').value = state.selected;
  $('#dropzone-text').textContent = 'Click to browse or drop file here';
  $('#doc-file-input').value = '';
  selectedDocFile = null;

  modal.classList.add('open');
}

function setupDocModal() {
  const modal = $('#doc-modal');
  const closeBtn = $('#doc-modal-close');
  const form = $('#doc-submit-form');
  const dropzone = $('#doc-dropzone');
  const fileInput = $('#doc-file-input');
  const addDocBtn = $('#add-new-doc-btn');

  addDocBtn?.addEventListener('click', () => {
    openDocModal('', '');
  });

  closeBtn?.addEventListener('click', () => modal?.classList.remove('open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  dropzone?.addEventListener('click', () => fileInput?.click());

  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) {
      selectedDocFile = file;
      $('#dropzone-text').textContent = `Selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      if (!$('#doc-name-input').value) {
        $('#doc-name-input').value = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
      }
    }
  });

  dropzone?.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });
  dropzone?.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone?.addEventListener('drop', (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const file = e.dataTransfer.files?.[0];
    if (file) {
      selectedDocFile = file;
      $('#dropzone-text').textContent = `Selected: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`;
      if (!$('#doc-name-input').value) {
        $('#doc-name-input').value = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]/g, ' ');
      }
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const docName = $('#doc-name-input').value.trim();
    let docKey = $('#doc-key-input').value;

    if (!docKey) {
      docKey = `${state.selected}:${docName}`;
      if (!state.customDocs.includes(docName)) {
        state.customDocs.push(docName);
      }
    }

    const fileName = selectedDocFile ? selectedDocFile.name : `${docName.toLowerCase().replace(/\s+/g, '_')}_verified.pdf`;
    const certNo = $('#doc-cert-no').value.trim();
    const validity = $('#doc-validity').value.trim();

    state.documents[docKey] = {
      complete: true,
      name: docName,
      fileName: fileName,
      certNo: certNo || null,
      validity: validity || null,
      submittedAt: new Date().toISOString()
    };

    persistUserData();
    modal.classList.remove('open');
    renderDocuments(getScholarship());
    showToast(`Document "${docName}" submitted and stored locally ✓`, '✓');
  });
}

function init() {
  renderScholarships();
  renderDetail();
  renderTracker();
  setupApplyModal();
  setupDocModal();
  updateCalculator();
  bindEvents();
  setupAuthStatus();
  observeReveals();
  updateCountdowns();
  switchTab('dashboard');
  initBackground();
  setInterval(updateCountdowns, 60000);
}

document.addEventListener('DOMContentLoaded', init);
