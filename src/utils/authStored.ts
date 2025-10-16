const STORED_KEY = {
  AUTH_TOKEN: "auth_token",
};
export const storedAuthToken = (token: string) => {
  try {
    localStorage.setItem(STORED_KEY.AUTH_TOKEN, token);
  } catch (error) {
    console.error(error);
  }
};
