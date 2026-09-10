function processContributionsByDay(calendar) {
  const weeks = calendar?.weeks || [];
  return weeks.reduce((acc, cur) => {
    const currentDates = cur?.contributionDays || [];
    return [...acc, ...currentDates];
  }, []);
}

function processContributionByWeeks(calendar) {
  const weeks = calendar?.weeks || [];
  return weeks.map((week, index) => {
    const weekContributions = (week?.contributionDays || []).reduce((acc, cur) => {
      return acc + (cur?.contributionCount || 0);
    }, 0);
    return { week: `week${index + 1}`, weekCount: weekContributions };
  });
}

function processContributionsByRepo(commitContributions) {
  const contributionsByRepositories = commitContributions || [];
  return contributionsByRepositories.map(i => {
    const repoName = i?.repository?.name || 'Unknown';
    const totalCommitCount = i?.contributions?.totalCount || 0;
    return { repo: repoName, totalCommit: totalCommitCount };
  });
}

function processLanguageInfo(repositoriesNodes) {
  const nodes = repositoriesNodes || [];
  const totalLanguageData = nodes.reduce((acc, cur) => {
    const languageEdges = cur?.languages?.edges || [];
    const languagesPerRepo = languageEdges.map(i => ({
      language: i?.node?.name,
      size: i?.size || 0
    }));
    return [...acc, ...languagesPerRepo];
  }, []);

  const languages = totalLanguageData.map(i => i.language).filter(Boolean);
  const allLanguages = [...new Set(languages)];

  const cleanedLanguageData = [];
  for (let i = 0; i < allLanguages.length; i++) {
    let size = 0;
    for (let j = 0; j < totalLanguageData.length; j++) {
      if (totalLanguageData[j].language === allLanguages[i]) {
        size += totalLanguageData[j].size;
      }
    }
    cleanedLanguageData.push({ language: allLanguages[i], size });
  }

  return cleanedLanguageData;
}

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
    query getAnalytics($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
          commitContributionsByRepository {
            repository {
              name
            }
            contributions {
              totalCount
            }
          }
        }
        repositories(
          first: 100
          ownerAffiliations: OWNER
          isFork: false
        ) {
          nodes {
            name
            languages(first: 10) {
              edges {
                size
                node {
                  name
                }
              }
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

    const userData = result.data?.user;
    if (!userData) {
      return res.status(404).json({ error: 'User data not found' });
    }

    const calendar = userData.contributionsCollection?.contributionCalendar;
    const commitContributions = userData.contributionsCollection?.commitContributionsByRepository;
    const repoNodes = userData.repositories?.nodes;

    const contributionDateData = processContributionsByDay(calendar);
    const contributionWeeksData = processContributionByWeeks(calendar);
    const contributionsRepoData = processContributionsByRepo(commitContributions);
    const languageData = processLanguageInfo(repoNodes);

    const analysisData = {
      contributionByDate: contributionDateData,
      contributionByWeeks: contributionWeeksData,
      contributionsByRepo: contributionsRepoData,
      languageInfo: languageData
    };

    return res.status(200).json(analysisData);
  } catch (error) {
    console.error('Error fetching analytics from GitHub:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
