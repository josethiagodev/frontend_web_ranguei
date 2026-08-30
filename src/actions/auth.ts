"use server"

import { apiClient } from "@/lib/api";
import { UserData, accountActionState } from "@/lib/types"

export async function registerAccountAction(
  prevState: accountActionState | null,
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
      success: true, 
      error: "", 
      redirectTo: "/login"
    }

  } catch(error) {
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Erro ao criar sua conta!" }
  }

}