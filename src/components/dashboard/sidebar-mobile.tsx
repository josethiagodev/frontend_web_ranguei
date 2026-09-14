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
        <div className="w-full h-auto lg:hidden">
            <header className="sticky top-0 z-50 border-b border-white/40 bg-app-card">
                <div className="flex h-auto items-center justify-between m-0 px-6 py-4.5">

                    <Sheet 
                        open={menuOpen} 
                        onOpenChange={setMenuOpen}
                    >
                        <SheetTrigger render={
                            <Button 
                                variant="ghost" 
                                size={"icon"} 
                                className="cursor-pointer w-11 h-10 bg-linear-to-r from-brand-200 to-brand-300 hover:from-brand-200 hover:to-brand-300 focus:from-brand-200 focus:to-brand-300 focus-visible:from-brand-200 focus-visible:to-brand-300 active:from-brand-200 active:to-brand-300 active:scale-[0.99] transition-all duration-300 ease-in-out shadow-sm opacity-100 hover:opacity-70 rounded-sm"
                            >
                                <Menu className="size-6.5 text-white m-auto" />
                            </Button>
                        }> 
                        </SheetTrigger>

                        <SheetContent side="left" className="h-full p-0 bg-black border-white/10 rounded-tr-lg rounded-br-lg">
                            <SheetHeader className="w-full h-auto p-0 m-6">
                                <SheetTitle className="text-white font-extrabold text-2xl font-sans normal-case">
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
                                                    "bg-linear-to-r from-brand-200 to-brand-300 hover:from-brand-300 hover:to-brand-200 focus:from-brand-300 focus:to-brand-200 focus-visible:from-brand-300 focus-visible:to-brand-200 active:from-brand-300 active:to-brand-200 active:scale-[0.99] hover:opacity-90 transition-all duration-300 ease-in-out shadow-sm" 
                                                    : 
                                                    "bg-linear-to-r from-brand-200/0 to-brand-300/0 hover:from-brand-200 hover:to-brand-300 focus:from-brand-200 focus:to-brand-300 focus-visible:from-brand-200 focus-visible:to-brand-300 active:from-brand-200 active:to-brand-300 active:scale-[0.99] transition-all duration-300 ease-in-out shadow-sm opacity-60 hover:opacity-80"
                                                )}
                                            >
                                                <Icon className="w-5 h-5" />
                                                {link.title}
                                            </Link>
                                        )
                                    })}
                                </nav>
                            </SheetDescription>

                            <SheetFooter className="absolute bottom-0 w-full border-t border-white/30 px-6 py-4">
                                <div className="flex flex-col w-full h-auto">
                                    <form action="logoutAction" method="POST" className="w-full h-auto">
                                        <Button 
                                            type="submit" 
                                            variant="ghost" 
                                            className="cursor-pointer w-full h-auto justify-start text-left gap-4 mb-3.5 px-4 py-2 rounded-md transition-colors duration-300 text-sm font-medium text-white hover:text-white active:text-white focus:text-white hover:bg-white/20 active:bg-white/20 focus:bg-white/20"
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