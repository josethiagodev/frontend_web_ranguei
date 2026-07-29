import { RegisterForm } from "@/components/forms/register-form";

export default function Register() {
  return (
    <div className="max-w-screen min-h-screen flex items-center justify-center bg-app-background">
      <div className="w-full">
        <RegisterForm />
      </div>
    </div>
  );
}
