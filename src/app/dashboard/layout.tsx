import { requiredAdmin } from '@/lib/auth';

import { Sidebar } from '@/components/dashboard/sidebar';

export default async function DashboardLayout({ 
    children 
}: { 
    children: React.ReactNode 
}) {
    const user = await requiredAdmin();

    console.log("Usuário Logado", user);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar Desktop */}
            <Sidebar userName={user.name} />

            {/* Content */}
            {children}
        </div>
    )
}