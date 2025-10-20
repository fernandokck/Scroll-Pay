export type User = { id: string; email: string } | null;

export async function loginWithEmail(email: string): Promise<User> {
  if (!email.includes("@")) return null;
  return { id: "user123", email };
}
