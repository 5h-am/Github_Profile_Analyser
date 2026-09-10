const basicInfoLoader = async ({ params }) => {
  const userName = params['userName'];
  const response = await fetch(`/api/user?username=${encodeURIComponent(userName)}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Response(
      JSON.stringify({ message: errorData.error || 'Failed to load user profile' }),
      { status: response.status, headers: { 'Content-Type': 'application/json' } }
    );
  }
  return response;
};

const repoInfoLoader = async ({ params }) => {
  const userName = params['userName'];
  const response = await fetch(`/api/repos?username=${encodeURIComponent(userName)}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Response(
      JSON.stringify({ message: errorData.error || 'Failed to load repositories' }),
      { status: response.status, headers: { 'Content-Type': 'application/json' } }
    );
  }
  return response;
};

const analysisInfoLoader = async ({ params }) => {
  const userName = params['userName'];
  const response = await fetch(`/api/analytics?username=${encodeURIComponent(userName)}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Response(
      JSON.stringify({ message: errorData.error || 'Failed to load analytics' }),
      { status: response.status, headers: { 'Content-Type': 'application/json' } }
    );
  }
  return response;
};

export { basicInfoLoader, repoInfoLoader, analysisInfoLoader };