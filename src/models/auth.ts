export type AuthSession = {
    token: string;
    user: {
      email: string;
      id: string;
    } | null;
}