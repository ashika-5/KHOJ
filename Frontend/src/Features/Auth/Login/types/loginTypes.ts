export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginUser {
  id: string | number;
  first_name: string;
  last_name: string;
  email: string;
  role: "admin" | "business" | "user";
}

export interface LoginResponse {
  message: string;
  user: LoginUser;
  tokens?: {
    access: string;
    refresh: string;
  };
}