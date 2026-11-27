const GITHUB_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

function renderProjectDetail() {
  const d = PROFILE_DATA;
  document.getElementById('nav-handle').textContent = d.handle;
  document.getElementById('footer-name').textContent = d.name;
  document.getElementById('footer-year').textContent = new Date().getFullYear();

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('id');
  const idx = d.projects.findIndex((p) => p.slug === slug);
  const project = idx >= 0 ? d.projects[idx] : d.projects[0];
  const currentIdx = idx >= 0 ? idx : 0;

  if (!project) return;

  document.title = `${project.title} | ${d.name}`;

  const prevProject = currentIdx > 0 ? d.projects[currentIdx - 1] : null;
  const nextProject = currentIdx < d.projects.length - 1 ? d.projects[currentIdx + 1] : null;

  document.getElementById('project-detail').innerHTML = `
    <div class="detail-breadcrumb mono">
      <a href="index.html#projects">Dự án</a> <span>/</span> <span>${escapeHtml(project.title)}</span>
    </div>

    <div class="detail-header">
      <div class="detail-meta-badges">
        <span class="detail-type mono">${escapeHtml(project.type)}</span>
        ${project.period ? `<span class="detail-period mono">${escapeHtml(project.period)}</span>` : ''}
      </div>
      <h1 class="detail-title">${escapeHtml(project.title)}</h1>
      <div class="detail-cta">
        ${
          project.github
            ? `<a class="btn btn-primary" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer">${GITHUB_ICON} Xem mã nguồn GitHub</a>`
            : ''
        }
        <a class="btn btn-outline" href="index.html#projects">← Tất cả dự án</a>
      </div>
    </div>

    ${
      project.image
        ? `<div class="card detail-cover-wrap">
            <img class="detail-cover" src="${escapeHtml(project.image)}" alt="Minh họa ${escapeHtml(project.title)}" />
          </div>`
        : ''
    }

    <div class="detail-grid">
      <div class="card detail-section">
        <h2 class="detail-section-title">Mô tả tổng quan</h2>
        <p class="detail-desc">${escapeHtml(project.description)}</p>

        ${
          project.highlights?.length
            ? `<h3 class="detail-sub-title">Điểm nổi bật &amp; Đóng góp</h3>
               <ul class="detail-points">
                 ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
               </ul>`
            : ''
        }
      </div>

      <aside class="card detail-sidebar">
        <h2 class="detail-section-title">Công nghệ sử dụng</h2>
        <div class="badges">
          ${project.tech.map((t) => `<span class="badge">${escapeHtml(t)}</span>`).join('')}
        </div>

        <div class="detail-info-box">
          <div class="detail-info-label mono">Tác giả / Nhóm</div>
          <div class="detail-info-val">${escapeHtml(project.period || d.name)}</div>
        </div>

        ${
          project.github
            ? `<div class="detail-info-box">
                <div class="detail-info-label mono">Repository</div>
                <a class="detail-repo-link mono" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.github)}</a>
              </div>`
            : ''
        }
      </aside>
    </div>

    <div class="detail-pager">
      ${
        prevProject
          ? `<a class="card pager-card" href="project.html?id=${encodeURIComponent(prevProject.slug)}">
              <span class="pager-dir mono">← Dự án trước</span>
              <span class="pager-title">${escapeHtml(prevProject.title)}</span>
            </a>`
          : '<div></div>'
      }
      ${
        nextProject
          ? `<a class="card pager-card pager-next" href="project.html?id=${encodeURIComponent(nextProject.slug)}">
              <span class="pager-dir mono">Dự án tiếp theo →</span>
              <span class="pager-title">${escapeHtml(nextProject.title)}</span>
            </a>`
          : '<div></div>'
      }
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  setupTheme();
  renderProjectDetail();
});
