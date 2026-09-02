import { RegisterForm } from "@/components/forms/register-form";
import { getUserLogged } from "@/lib/auth";

import { redirect } from "next/navigation";

export default async function Register() {
  const user = await getUserLogged()
  
  if(user) {
    redirect("/dashboard")
  }
  
  return (
    <div className="max-w-screen min-h-screen flex items-center justify-center bg-app-background">
      <div className="w-full">
        <RegisterForm />
      </div>
    </div>
  );
}
