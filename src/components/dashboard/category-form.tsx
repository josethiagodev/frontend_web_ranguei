"use client"

import React from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Plus } from 'lucide-react'

import { createCategoryAction } from '@/actions/categories'


export function CategoryForm() {
    const [open, setOpen] = useState(false)
    const router = useRouter()

    async function handleCreateCategory(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const result = await createCategoryAction(formData)

        if (result.success) {
            setOpen(true)
            router.refresh()
            return
        } else {
            console.log(result.error)
        }
    }

    return (
        <Sheet
            open={open}
            onOpenChange={setOpen}
        >
            <SheetTrigger
                className="m-0 px-4 py-2.5"
                render={
                    <Button
                        variant="outline"
                        className="w-auto h-auto flex flex-row m-0 p-0 normal-case text-sm text-white hover:text-white active:text-white focus:text-white tracking-tight font-semibold border-0 rounded-3xl transition duration-300 ease-linear opacity-100 hover:opacity-75 active:opacity-100 focus:opacity-100 bg-linear-to-r from-brand-100 to-brand-200 hover:from-brand-200 hover:to-brand-100 focus:from-brand-200 focus:to-brand-100 active:from-brand-200 active:to-brand-100"
                    >
                        <Plus className="size-5 stroke-3" /> Nova categoria
                    </Button>
                }
            />

            <SheetContent className="w-full h-auto flex flex-col gap-10 m-0 px-8 py-5 bg-black border-none focus:ring-0 focus-visible:ring-0">
                <SheetHeader className="w-full m-0 p-0 border-b border-indigo-100/40">
                    <SheetTitle className="pb-6 text-white">Criar categoria.</SheetTitle>
                </SheetHeader>

                <form
                    onSubmit={handleCreateCategory}
                    className="w-full flex flex-col gap-4 space-y-4"
                >
                    <div className="grid grid-col gap-3">
                        <Label htmlFor="name" className="text-sm text-white capitalize">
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
                            variant="gradient"
                            className="w-full h-auto rounded-3xl text-base color-white m-0 px-0 py-2.5 normal-case"
                        >
                            Salvar categoria
                        </Button>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    )
}