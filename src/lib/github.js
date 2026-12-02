
const API = 'https://api.github.com';

export async function getRepos(username) {
  const allRepos = [];
  let page = 1;

  while (true) {
    const res = await fetch(
      `${API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&page=${page}`
    );

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const repos = await res.json();

    allRepos.push(...repos);

    if (repos.length < 100) {
      break;
    }

    page++;
  }

  return allRepos;
}
