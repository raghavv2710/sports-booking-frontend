export interface UserCredential {
  id?: number;
  name: string;
  password: string;
  email: string;
  role?: string;
  active?: boolean;
}

export interface LoginRequest {
  name: string;
  password: string;
}

export interface AuthState {
  token: string;
  username: string;
  role: string;
}
