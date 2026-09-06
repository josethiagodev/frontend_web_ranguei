"use client"

import React from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Plus } from 'lucide-react';

import { createCategoryAction } from '@/actions/categories'


export function CategoryForm() {
    const [open, setOpen] = useState(false)
    const router = useRouter()

    async function handleCreateCategory(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const result = await createCategoryAction(formData)

        if(result.success) {
            setOpen(true)
            router.refresh()
            return
        } else {
            console.log(result.error)
        }
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="m-0 px-4 py-2.5" render={
                <Button variant="outline" className="flex flex-row flex-1 w-auto h-auto m-0 px-0 py-0 text-sm text-white hover:text-white active:text-white focus:text-white tracking-tight font-semibold border-0 rounded-3xl bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-600 transition-all">
                    <Plus className="size-5 stroke-3" /> Add categoria
                </Button>
            } />
            
            <SheetContent className="w-full flex flex-col gap-10 m-0 px-8 py-5 bg-app-background border-none focus:ring-0 focus-visible:ring-0">
                <SheetHeader className="m-0 p-0 border-b border-indigo-100/40">
                    <SheetTitle className="pb-6 text-white">Criar nova categoria.</SheetTitle>
                </SheetHeader>

                <form 
                    onSubmit={handleCreateCategory}
                    className="w-full flex flex-col gap-4 space-y-4"
                >
                    <div className="grid grid-col gap-3">
                        <Label 
                            className="text-sm text-white capitalize" 
                            htmlFor="name"
                        >
                            Nome da categoria
                        </Label>
                        <Input 
                            className="size-12 w-full px-4 border rounded-sm border-white/50 hover:border-indigo-400 active:border-indigo-400 focus:border-indigo-400 hover:border-b focus:border-b active:border-b focus-visible:border-b-indigo-400 bg-app-background text-white placeholder-indigo-600 placeholder-opacity-50 text-lg"
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Digite o nome da categoria..."
                            required
                            minLength={3}
                        />
                    </div>

                    <SheetFooter className="w-full flex flex-col gap-3 p-0 m-0">
                        <Button 
                            type="submit" 
                            className="w-full rounded-3xl text-base bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-600 color-white m-0 px-0 py-5.5 capitalize"
                        >
                            Salvar categoria
                        </Button>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    )
}