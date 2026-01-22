export type UserProfile = {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
};

export type AuthCredentials = {
  email: string;
  password: string;
};
