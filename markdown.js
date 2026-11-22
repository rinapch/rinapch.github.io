const profile = document.querySelector('#markdown-profile');
const lines = document.querySelector('#editor-lines');
fetch('index.md')
  .then(response => {
    if (!response.ok) throw new Error('Could not load Markdown');
    return response.text();
  })
  .then(text => {
    profile.textContent = text;
    lines.textContent = Array.from({ length: text.replace(/\n$/, '').split('\n').length }, (_, i) => i + 1).join('\n');
  })
  .catch(() => { profile.textContent = 'Unable to load the Markdown here. Use the raw .md link above.'; });
