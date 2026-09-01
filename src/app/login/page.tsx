import { LoginForm } from "@/components/forms/login-form"

export default function Login() {
  return (
    <div className="max-w-screen min-h-screen flex items-center justify-center bg-app-background">
      <div className="w-full">
        <LoginForm />
      </div>
    </div>
  );
}
