(async function loadSkills() {
  const container = document.getElementById('skills-ledger');

  try {
    const res = await fetch('/api/skills');
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    const grouped = await res.json();
    const categories = Object.keys(grouped);

    if (!categories.length) {
      container.innerHTML = '<p class="loading-text">No entries in the ledger yet.</p>';
      return;
    }

    container.innerHTML = categories
      .map((category) => {
        const rows = grouped[category]
          .map((skill) => {
            const filled = '●'.repeat(skill.level);
            const empty = '<span class="dim">' + '●'.repeat(5 - skill.level) + '</span>';
            return `
              <div class="ledger-row">
                <span>${escapeHtml(skill.name)}</span>
                <span class="ledger-row__dots">${filled}${empty}</span>
              </div>`;
          })
          .join('');

        return `
          <div class="ledger-block">
            <p class="ledger-block__category">${escapeHtml(category)}</p>
            ${rows}
          </div>`;
      })
      .join('');

    observeReveal('.ledger-block');
  } catch (err) {
    console.error('Failed to load skills:', err);
    container.innerHTML = '<p class="loading-text">The ledger couldn\u2019t be reached right now.</p>';
  }
})();
