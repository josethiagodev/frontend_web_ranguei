"use server"

export type accountActionState = {
  success: boolean;
  error: string;
}

export async function registerAccountAction(
  prevState: accountActionState | null,
  formData: FormData
) {
  console.log("CLICOU!")
  
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  console.log(name)
  console.log(email)
  console.log(password)

  return { success: true, error: "" }
}