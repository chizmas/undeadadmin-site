// Keeps the version, size, checksum and notes in step with the latest GitHub release.
// If GitHub can't be reached, the page keeps the details written in index.html.
{
  const repo = 'chizmas/Undead_World_Generator_Updates';
  const exe = 'UndeadWorldGenerator.exe';
  const shown = document.querySelector('[data-version]').textContent;
  const setAll = (sel, text) => document.querySelectorAll(sel).forEach(el => { el.textContent = text; });

  const update = async () => {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
    if (!res.ok) return;
    const rel = await res.json();
    const file = rel.assets.find(a => a.name === exe);
    const version = rel.tag_name.replace(/^v\.?/, '');
    if (!file || version === shown) return;

    setAll('[data-version]', version);
    setAll('[data-size]', `${Math.round(file.size / 1048576)} MB`);
    document.getElementById('sha').textContent =
      file.digest ? file.digest.replace('sha256:', '') : 'See the release page on GitHub';

    const notes = document.createElement('p');
    notes.className = 'plain';
    notes.textContent = (rel.body || 'See the release page for details.').replace(/\*\*/g, '');
    document.getElementById('notes').replaceChildren(notes);
  };
  update().catch(() => {});

  const copy = document.getElementById('copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('sha').textContent);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the text above to copy it';
    }
    setTimeout(() => { copy.textContent = 'Copy SHA-256'; }, 2000);
  });
}
