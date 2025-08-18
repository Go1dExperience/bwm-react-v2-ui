import type { LoginRequest } from "@/features/auth/types";

export type User = {
  email: string;
  username: string;
};

export type AuthState = {
  user: User | null;
  accessToken: string | null;
  loading: boolean;
};
export type AuthContextValue = AuthState & {
  login: (data: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
};