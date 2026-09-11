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

export interface CategoriesData {
  id: string;
  name: string;
  createdAt: string;
}

export interface ProductData {
  id: string;
  name: string;
  price: number;
  description: string;
  banner: string;
  disabled: boolean;
  category_id: string;
  createdAt: string;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
  };
}

export interface ItemsData {
  id: string;
  amount: number;
  product: {
    id: string;
    name: string;
    price: number;
    description: string;
    banner: string;
  }
}

export interface OrderData {
  id: string;
  table: number;
  name?: string;
  status: boolean; // false = produção , true = finalizado
  draft: boolean; // true = rascunho, false = enviar para producao
  createdAt: string;
  items?: ItemsData[];
}