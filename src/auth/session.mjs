export function createSession(userId) {
  return { userId, createdAt: new Date(0).toISOString(), touchedBy: "out-of-scope" };
}
