"use server"

import { apiClient } from "@/lib/api";
import { dataAccountAction, UserData, AuthResponse } from "@/lib/types"
import { setToken, removeToken } from "@/lib/auth"

import { redirect } from "next/navigation";

export async function registerAction(
  prevState: dataAccountAction | null,
  formData: FormData
) {
  try {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const data = {
      name: name,
      email: email,
      password: password
    }

    await apiClient<UserData>("/users", {
      method: "POST",
      body: JSON.stringify(data)
    })

    return { 
      success: true, error: "", redirectTo: "/login"
    }

  } catch(error) {
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { 
      success: false, error: "Erro ao criar sua conta!" 
    }
  }
}


export async function loginAction(
  prevState: dataAccountAction | null,
  formData: FormData
) {
  try {
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const data = { email: email, password: password }

    const response = await apiClient<AuthResponse>("/session", {
      method: "POST",
      body: JSON.stringify(data),
    })

    await setToken(response.token)

    return { 
      success: true, error: "", redirectTo: "/dashboard" 
    }
  } catch(error) {
    if(error instanceof Error && error.message) {
      return { success: false, error: "E-mail e/ou senha incorretos!" }
    }
    return { 
      success: false, error: "Erro ao realizar login!"
    }
  }
}

export async function logoutAction() {
  await removeToken()
  redirect("/login")
}