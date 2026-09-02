import { requiredAdmin } from "@/lib/auth";

export default async function DashboardLayout({ 
    children 
}: { 
    children: React.ReactNode 
}) {
    const user = await requiredAdmin();

    console.log("Usuário Logado", user);

    return (
        <div>{children}</div>
    )
}