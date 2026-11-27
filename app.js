const ICONS = {
  github:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
  facebook:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>',
  instagram:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>',
  tiktok:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>',
  linkedin:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
  mail:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>',
  globe:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
  pin:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
  phone:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>',
  arrowUpRight:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"></path></svg>',
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderProfile() {
  const d = PROFILE_DATA;
  document.title = `${d.name} | ${d.role}`;
  document.getElementById('nav-handle').textContent = d.handle;
  document.getElementById('nav-resume-btn').href = d.resumeUrl || '#';
  document.getElementById('status-text').textContent = d.status;
  document.getElementById('hero-name').textContent = d.name;
  document.getElementById('hero-role').textContent = d.role;
  document.getElementById('hero-bio').textContent = d.bio;
  document.getElementById('footer-name').textContent = d.name;
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  const avatarEl = document.getElementById('hero-avatar');
  if (avatarEl && d.avatar) avatarEl.src = d.avatar;

  document.getElementById('hero-meta').innerHTML = `
    <span class="hero-meta-item">${ICONS.pin} ${escapeHtml(d.location)}</span>
    <span class="hero-meta-item">${ICONS.phone} ${escapeHtml(d.phone)}</span>
    <span class="hero-meta-item">${ICONS.mail} ${escapeHtml(d.email)}</span>
  `;

  const socialsHtml = d.socials
    .map(
      (s) =>
        `<a class="social-link" href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(s.name)}" title="${escapeHtml(s.name)}">${ICONS[s.icon] || ICONS.globe}</a>`
    )
    .join('');
  document.getElementById('hero-socials').innerHTML = socialsHtml;
  document.getElementById('contact-socials').innerHTML = socialsHtml;

  // Terminal initial content
  document.getElementById('term-whoami').textContent = `${d.name} — ${d.role}`;
  document.getElementById('term-json').textContent = JSON.stringify(
    {
      ngay_sinh: d.dob,
      noi_o: 'Thủ Đức, TP.HCM',
      chuyen_mon: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Redis'],
      chung_chi: ['Làm việc nhóm', 'Tiếng Anh B1'],
    },
    null,
    2
  );

  // About + Stats + Interests
  document.getElementById('about-paragraphs').innerHTML = d.aboutParagraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  document.getElementById('about-stats').innerHTML = d.stats
    .map(
      (st) => `
      <div class="card stat-card">
        <div class="stat-value mono">${escapeHtml(st.value)}</div>
        <div class="stat-label">${escapeHtml(st.label)}</div>
      </div>`
    )
    .join('');

  document.getElementById('interests-list').innerHTML = d.interests
    .map((item) => `<span class="interest-pill">${escapeHtml(item)}</span>`)
    .join('');

  // Stack
  document.getElementById('stack-grid').innerHTML = d.techStack
    .map(
      (group) => `
      <div class="card stack-card">
        <h3 class="stack-category mono">${escapeHtml(group.category)}</h3>
        <div class="badges">
          ${group.items.map((item) => `<span class="badge">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  // Projects + Filters
  const types = ['Tất cả', ...new Set(d.projects.map((p) => p.type))];
  const filtersEl = document.getElementById('project-filters');
  filtersEl.innerHTML = types
    .map(
      (t, idx) =>
        `<button class="filter-btn ${idx === 0 ? 'active' : ''}" data-filter="${escapeHtml(t)}">${escapeHtml(t)}</button>`
    )
    .join('');

  filtersEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filtersEl.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });

  renderProjects('Tất cả');

  // Education, Certificates & Awards
  document.getElementById('experience-timeline').innerHTML = d.experience
    .map(
      (exp) => `
      <div class="card cred-card">
        <span class="cred-period mono">${escapeHtml(exp.period)}</span>
        <h3 class="cred-role">${escapeHtml(exp.role)}</h3>
        <div class="cred-company">${escapeHtml(exp.company)}</div>
        <ul class="cred-points">
          ${exp.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
        </ul>
      </div>`
    )
    .join('');

  const emailLink = document.getElementById('contact-email-link');
  emailLink.href = `mailto:${d.email}`;
  document.getElementById('copy-email-btn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(d.email);
      showToast(`Đã sao chép: ${d.email}`);
    } catch {
      showToast(d.email);
    }
  });
}

function renderProjects(filter) {
  const list =
    filter === 'Tất cả'
      ? PROFILE_DATA.projects
      : PROFILE_DATA.projects.filter((p) => p.type === filter);

  document.getElementById('projects-grid').innerHTML = list
    .map(
      (p) => {
        const detailUrl = `project.html?id=${encodeURIComponent(p.slug)}`;
        const visibleTags = p.tech.slice(0, 4);
        const extraCount = p.tech.length - visibleTags.length;
        return `
      <article class="card project-card project-card-compact">
        ${
          p.image
            ? `<a href="${detailUrl}" class="project-media" aria-label="Xem chi tiết ${escapeHtml(p.title)}">
                <img class="project-thumb" src="${escapeHtml(p.image)}" alt="Minh họa ${escapeHtml(p.title)}" loading="lazy" />
                <span class="project-badge-overlay mono">${escapeHtml(p.type)}</span>
              </a>`
            : ''
        }
        <div class="project-body">
          <div>
            ${p.period ? `<div class="project-period mono">${escapeHtml(p.period)}</div>` : ''}
            <h3 class="project-title">
              <a href="${detailUrl}" class="project-title-link">${escapeHtml(p.title)}</a>
            </h3>
          </div>
          <div class="project-footer">
            <div class="project-tags">
              ${visibleTags.map((t) => `<span class="project-tag mono">${escapeHtml(t)}</span>`).join('')}
              ${extraCount > 0 ? `<span class="project-tag mono">+${extraCount}</span>` : ''}
            </div>
            <div class="project-actions">
              <a class="btn btn-primary btn-sm" href="${detailUrl}">Xem chi tiết ${ICONS.arrowUpRight}</a>
              ${
                p.github
                  ? `<a class="icon-btn" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repo" title="Mã nguồn GitHub">${ICONS.github}</a>`
                  : ''
              }
            </div>
          </div>
        </div>
      </article>`;
      }
    )
    .join('');
}

function setupTheme() {
  const root = document.documentElement;
  const saved = localStorage.getItem('profile-theme');
  root.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('profile-theme', next);
  });
}

function setupMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const nav = document.getElementById('nav-links');
  btn.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );
}

function setupTerminal() {
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const d = PROFILE_DATA;

  const commands = {
    help: () => 'Các lệnh hỗ trợ: about, skills, projects, interests, certs, contact, theme, clear',
    about: () => `${d.name} (${d.location}) — ${d.bio}`,
    skills: () => d.techStack.map((g) => `${g.category}: ${g.items.join(', ')}`).join('\n'),
    projects: () => d.projects.map((p, i) => `${i + 1}. ${p.title} [${p.type}]`).join('\n'),
    interests: () => `Sở thích: ${d.interests.join(', ')}`,
    certs: () => 'Chứng chỉ: Kỹ năng làm việc nhóm, Tiếng Anh B1',
    contact: () =>
      `Email: ${d.email}\nSĐT: ${d.phone}\n${d.socials.map((s) => `${s.name}: ${s.url}`).join('\n')}`,
    theme: () => {
      document.getElementById('theme-toggle').click();
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'Trắng & Xanh lá' : 'Tối';
      return `Đã chuyển sang giao diện: ${current}.`;
    },
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    input.value = '';

    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }

    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = `<span class="term-prompt">$</span> ${escapeHtml(raw)}`;
    output.appendChild(line);

    const resp = document.createElement('div');
    resp.className = 'term-resp';
    resp.textContent = commands[cmd]
      ? commands[cmd]()
      : `Không tìm thấy lệnh: ${raw}. Gõ 'help' để xem danh sách lệnh.`;
    output.appendChild(resp);

    output.scrollTop = output.scrollHeight;
  });
}

function setupScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  els.forEach((el) => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  renderProfile();
  setupTheme();
  setupMobileMenu();
  setupTerminal();
  setupScrollReveal();
});
