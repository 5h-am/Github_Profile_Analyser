const basicInfoLoader = async ({ params }) => {
  const userName = params['userName'];
  const response = await fetch(`/api/user?username=${encodeURIComponent(userName)}`);
  if (!response.ok) {
    throw new Response('Failed to load user profile', { status: response.status });
  }
  return response;
};

const repoInfoLoader = async ({ params }) => {
  const userName = params['userName'];
  const response = await fetch(`/api/repos?username=${encodeURIComponent(userName)}`);
  if (!response.ok) {
    throw new Response('Failed to load repositories', { status: response.status });
  }
  return response;
};

const analysisInfoLoader = async ({ params }) => {
  const userName = params['userName'];
  const response = await fetch(`/api/analytics?username=${encodeURIComponent(userName)}`);
  if (!response.ok) {
    throw new Response('Failed to load analytics', { status: response.status });
  }
  return response;
};

export { basicInfoLoader, repoInfoLoader, analysisInfoLoader };