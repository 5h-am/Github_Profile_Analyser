export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { username } = req.query;

  if (!username || typeof username !== 'string') {
    return res.status(400).json({ error: 'Username query parameter is required' });
  }

  const token = process.env.GITHUB_ACCESS_TOKEN;
  if (!token) {
    return res.status(500).json({ error: 'GITHUB_ACCESS_TOKEN is not configured on the server' });
  }

  try {
    const headers = {
      'Accept': 'application/vnd.github+json',
      'User-Agent': 'GitRefine-App',
      'Authorization': `Bearer ${token}`
    };

    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username.trim())}`, {
      headers
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return res.status(response.status).json({
        error: errorData.message || `GitHub API error: ${response.statusText}`
      });
    }

    const data = await response.json();

    const sanitizedUser = {
      login: data.login,
      avatar_url: data.avatar_url,
      html_url: data.html_url,
      name: data.name,
      company: data.company,
      location: data.location,
      email: data.email,
      hireable: data.hireable,
      bio: data.bio,
      public_repos: data.public_repos,
      created_at: data.created_at,
      followers: data.followers,
      following: data.following
    };

    return res.status(200).json(sanitizedUser);
  } catch (error) {
    console.error('Error fetching user from GitHub:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
