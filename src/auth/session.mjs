export function createSession(userId) {
  return { userId, createdAt: new Date(0).toISOString() };
}
