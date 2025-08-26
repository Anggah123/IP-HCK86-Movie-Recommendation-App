process.env.JWT_SECRET = 'testsecret';
process.env.GOOGLE_CLIENT_ID = 'test-google-client-id';
process.env.TMDB_API_KEY = 'tmdb-test-key';
process.env.GEMINI_API_KEY = 'gemini-test-key';
process.env.PORT = '3001';
jest.mock('google-auth-library', () => ({
  OAuth2Client: jest.fn().mockImplementation(() => ({
    verifyIdToken: jest.fn().mockResolvedValue({
      getPayload: () => ({ email: 'tester@example.com', name: 'Tester', sub: 'sub123' })
    })
  }))
}));
jest.mock('../helpers/gemini', () => ({
  generateRecommendations: jest.fn().mockResolvedValue([
    { title: 'Mock Film 1', reason: 'Reason 1', tmdbId: 111 },
    { title: 'Mock Film 2', reason: 'Reason 2', tmdbId: 222 }
  ])
}));
jest.mock('axios', () => {
  const m = jest.requireActual('axios');
  const inst = m.create();
  inst.get = jest.fn().mockResolvedValue({ data: { results: [{ id: 1, title: 'X', overview: '...', release_date: '2020-01-01'}] } });
  return Object.assign(() => inst, m, { create: () => inst });
});
