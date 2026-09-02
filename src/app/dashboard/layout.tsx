import { requiredAdmin } from '@/lib/auth';

import { Sidebar } from '@/components/dashboard/sidebar';
import { SidebarMobile } from '@/components/dashboard/sidebar-mobile';

export default async function DashboardLayout({ 
    children 
}: { 
    children: React.ReactNode 
}) {
    const user = await requiredAdmin();

    console.log("Usuário Logado", user);

    return (
        <div className="flex h-screen overflow-hidden">

            {/* SIDEBAR (Desktop) */}
            <Sidebar userName={user.name} />

            {/* CONTENT */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* SIDEBAR (Mobile) */}
                <SidebarMobile />

                <main className="flex-1 overflow-y-auto">
                    <article className="container max-w-full px-5 py-6">
                        {children}
                    </article>
                </main>
            </div>

        </div>
    )
}