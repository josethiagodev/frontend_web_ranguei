export interface dataAccountAction {
  success: boolean;
  error: string;
  redirectTo?: string;
}

export interface UserData {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "STAFF";
    createdAt: string;
}

export interface AuthResponse {
    id: string;
    name: string;
    email: string;
    role: "ADMIN" | "STAFF";
    token: string;
}