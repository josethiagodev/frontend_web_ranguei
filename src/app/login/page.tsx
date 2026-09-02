import { LoginForm } from '@/components/forms/login-form'
import { getUserLogged } from '@/lib/auth';

import { redirect } from 'next/navigation';

export default async function Login() {
  const user = await getUserLogged()

  if(user) {
    redirect("/dashboard")
  }

  return (
    <div className="max-w-screen min-h-screen flex items-center justify-center bg-app-background">
      <div className="w-full">
        <LoginForm />
      </div>
    </div>
  );
}
