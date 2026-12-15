// Live GitHub star counts: <span class="stars" data-repo="owner/name">★ 18</span>
// The number in the HTML is the fallback if the GitHub API is unreachable.
document.querySelectorAll('.stars[data-repo]').forEach(async (el) => {
  try {
    const r = await fetch('https://api.github.com/repos/' + el.dataset.repo);
    if (r.ok) el.textContent = '★ ' + (await r.json()).stargazers_count;
  } catch (e) {}
});
