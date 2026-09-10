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

  const query = `
    query getRepos($username: String!) {
      user(login: $username) {
        repositories(
          first: 20
          orderBy: {
            field: UPDATED_AT
            direction: DESC
          }
        ) {
          nodes {
            name
            description
            createdAt
            updatedAt
            url
            stargazerCount
            forkCount
            primaryLanguage {
              name
            }
            pullRequests {
              totalCount
            }
          }
        }
      }
    }
  `;

  try {
    const response = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'User-Agent': 'GitRefine-App'
      },
      body: JSON.stringify({
        query,
        variables: { username: username.trim() }
      })
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return res.status(response.status).json({
        error: errorData.message || `GitHub GraphQL API error: ${response.statusText}`
      });
    }

    const result = await response.json();

    if (result.errors && result.errors.length > 0) {
      const isNotFound = result.errors.some(err => err.type === 'NOT_FOUND');
      return res.status(isNotFound ? 404 : 400).json({
        error: result.errors.map(err => err.message).join(', ')
      });
    }

    const rawNodes = result.data?.user?.repositories?.nodes || [];

    const sanitizedRepositories = rawNodes.map(repo => ({
      name: repo.name,
      description: repo.description,
      createdAt: repo.createdAt,
      updatedAt: repo.updatedAt,
      url: repo.url,
      stargazerCount: repo.stargazerCount,
      forkCount: repo.forkCount,
      primaryLanguage: repo.primaryLanguage ? { name: repo.primaryLanguage.name } : null,
      pullRequests: {
        totalCount: repo.pullRequests?.totalCount || 0
      }
    }));

    return res.status(200).json({ repositories: sanitizedRepositories });
  } catch (error) {
    console.error('Error fetching repositories from GitHub:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
