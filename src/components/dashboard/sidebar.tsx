"use client";

import { cn } from '@/lib/utils';
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { ShoppingCart, Package, Tags, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface SidebarProps {
    userName: string;
}

const menuLinks = [
    { title: "Pedidos", href: "/dashboard", icon: ShoppingCart },
    { title: "Produtos", href: "/dashboard/products", icon: Package },
    { title: "Categorias", href: "/dashboard/categories", icon: Tags },
]

export function Sidebar({ userName }: SidebarProps) {
    const pathname = usePathname()

    return (
        <aside className="hidden lg:flex flex-col h-screen w-64 bg-app-sidebar p-6">
            {/* HEADER */}
            <div className="flex flex-col">
                <h2 className="text-xl font-bold mb-2.5 text-white">RANGUEI</h2>
                <p className="text-sm text-gray-400">Bem-vindo, {userName}!</p>
            </div>

            {/* MENU */}
            <nav className="flex flex-col h-full mt-10">
                {menuLinks.map( link => {
                    const Icon = link.icon
                    const isActive = pathname === link.href

                    return (
                        <Link 
                            href={link.href} 
                            key={link.title} 
                            className={cn(
                                "flex items-center gap-3 mb-3.5 px-4 py-2.5 rounded-md transition-colors duration-300 text-white text-sm font-medium", 
                                isActive ? "bg-brand-primary hover:bg-brand-primary active:bg-brand-primary focus:bg-brand-primary" : "text-white hover:text-white active:text-white focus:text-white hover:bg-brand-primary active:bg-brand-primary focus:bg-brand-primary"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            {link.title}
                        </Link>
                    )
                })}
            </nav>

            {/* FOOTER */}
            <div className="flex flex-col w-full h-auto">
                <form action="logoutAction" method="POST" className="w-full h-auto">
                    <Button 
                        type="submit" 
                        variant="ghost" 
                        className="w-full h-auto justify-start text-left gap-3 mb-3.5 px-4 py-2.5 rounded-md transition-colors duration-300 text-sm font-medium text-white hover:text-white active:text-white focus:text-white hover:bg-brand-primary active:bg-brand-primary focus:bg-brand-primary"
                    >
                        <LogOut className="w-6 h-6" /> Sair
                    </Button>
                </form>
            </div>
        </aside>
    )
}