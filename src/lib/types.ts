export interface accountActionState {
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