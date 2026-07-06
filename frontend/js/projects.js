(async function loadProjects() {
  const container = document.getElementById('projects-grid');

  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    const projects = await res.json();

    if (!projects.length) {
      container.innerHTML = '<p class="loading-text">No records filed yet — check back soon.</p>';
      return;
    }

    container.innerHTML = projects.map(renderCard).join('');
    observeReveal('.project-card');
  } catch (err) {
    console.error('Failed to load projects:', err);
    container.innerHTML = '<p class="loading-text">The drawer wouldn\u2019t open — try refreshing.</p>';
  }
})();

function renderCard(project) {
  const isProgress = project.status === 'in-progress';
  const statusLabel = isProgress
    ? 'In Progress'
    : (project.year_completed ? `Filed ${project.year_completed}` : 'Complete');
  const statusClass = isProgress ? 'project-card__status project-card__status--progress' : 'project-card__status';

  const tags = (project.tech_stack || [])
    .map((tech) => `<li>${escapeHtml(tech)}</li>`)
    .join('');

  const links = [
    project.github_url ? `<a href="${escapeHtml(project.github_url)}" target="_blank" rel="noopener noreferrer">Source</a>` : '',
    project.live_url ? `<a href="${escapeHtml(project.live_url)}" target="_blank" rel="noopener noreferrer">Live</a>` : '',
  ].filter(Boolean).join('');

  return `
    <article class="project-card">
      <span class="project-card__tab">No. ${escapeHtml(project.catalog_no)}</span>
      <span class="${statusClass}">${escapeHtml(statusLabel)}</span>
      <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
      ${project.subtitle ? `<p class="project-card__subtitle">${escapeHtml(project.subtitle)}</p>` : ''}
      <p class="project-card__description">${escapeHtml(project.description)}</p>
      ${tags ? `<ul class="tech-tags">${tags}</ul>` : ''}
      ${links ? `<div class="project-card__links">${links}</div>` : ''}
    </article>`;
}
