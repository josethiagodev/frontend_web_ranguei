"use client";

import { cn } from '@/lib/utils';
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { ShoppingCart, Package, Tags, LogOut, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  //SheetClose,
} from "@/components/ui/sheet"

const menuLinks = [
    { title: "Pedidos", href: "/dashboard", icon: ShoppingCart },
    { title: "Produtos", href: "/dashboard/products", icon: Package },
    { title: "Categorias", href: "/dashboard/categories", icon: Tags },
]

export function SidebarMobile() {
    const pathname = usePathname()
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <div className="lg:hidden text-white">
            <header className="sticky top-0 z-50 border-b border-app-border bg-app-card">
                <div className="flex h-16 items-center justify-between px-6 py-8">

                    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                        <SheetTrigger render={
                            <Button 
                                variant="ghost" size={"icon"} 
                                className="w-11 h-10 rounded-sm transition duration-200 ease-in-out bg-linear-to-l from-brand-100 to-brand-200 hover:from-brand-200 hover:to-brand-100 focus:from-brand-200 focus:to-brand-100 active:from-brand-200 active:to-brand-100"
                            >
                                <Menu className="size-6 text-white m-auto" />
                            </Button>
                        }> 
                        </SheetTrigger>

                        <SheetContent side="left" className="w-10 h-full p-0 bg-app-sidebar border-app-border rounded-tr-lg rounded-br-lg">
                            <SheetHeader className="p-0 m-8">
                                <SheetTitle className="text-white font-extrabold text-2xl">
                                    RANGUEI
                                </SheetTitle>
                            </SheetHeader>
                            
                            <SheetDescription>
                                <nav className="flex flex-col h-full px-8 mt-4 space-y-4">
                                    {menuLinks.map( link => {
                                        const Icon = link.icon
                                        const isActive = pathname === link.href

                                        return (
                                            <Link 
                                                href={link.href} 
                                                key={link.title} 
                                                className={cn(
                                                    "flex items-center gap-3 mb-3.5 px-4 py-2.5 rounded-md text-white text-sm font-medium", 
                                                    isActive ? 
                                                    "transition duration-300 ease-in-out bg-linear-to-r from-brand-100 to-brand-200 hover:from-brand-200 hover:to-brand-100 focus:from-brand-200 focus:to-brand-100 active:from-brand-200 active:to-brand-100" 
                                                    : 
                                                    "transition ease-in-out duration-300 text-white hover:text-white active:text-white focus:text-white  bg-linear-to-l hover:from-brand-200 hover:to-brand-100 focus:from-brand-200 focus:to-brand-100 active:from-brand-200 active:to-brand-100 opacity-60 hover:opacity-80"
                                                )}
                                            >
                                                <Icon className="w-5 h-5" />
                                                {link.title}
                                            </Link>
                                        )
                                    })}
                                </nav>
                            </SheetDescription>

                            <SheetFooter className="absolute bottom-0 w-full border-t border-app-border p-6">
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
                            </SheetFooter>
                        </SheetContent>
                    </Sheet>

                    <h1 className="text-white font-extrabold text-2xl">RANGUEI</h1>

                </div>
            </header>
        </div>
    )
}