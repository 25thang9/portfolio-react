const API = 'https://api.github.com';

export async function getRepos(username) {
  const res = await fetch(
    `${API}/users/${username}/repos?sort=updated`,
  );

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  return res.json();
}