export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface RegisterRequest {
  email: string;
	username: string;
  password: string;
  confirmPassword: string
}

export interface RegisterResponse {
  id: string;
  email: string;
  name: string;
}