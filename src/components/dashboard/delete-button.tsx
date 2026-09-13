"use client"

import { Button } from "@/components/ui/button"
import { SquarePen, Trash } from 'lucide-react'

import { deleteProductAction } from "@/actions/products"
import { useRouter } from "next/navigation"


interface BtnProductProps {
    productId: string;
}

export function DeleteBtnProduct({ productId }: BtnProductProps) {
    const router = useRouter()

    async function handleDeleteProduct() {
        const result = await deleteProductAction(productId)

        if (result.success) {
            router.refresh()
            return
        }

        if (result.error !== "") {
            console.log(result)
        }
    }

    return (
        <div className="w-full size-auto h-auto flex flex-row gap-3 justify-center items-center">
            <Button
                variant="destructive"
                className="flex flex-row gap-2 justify-center items-center w-auto h-auto m-0 px-4 py-2 text-white font-medium text-sm bg-blue-400 hover:bg-blue-500 active:bg-blue-500 focus:bg-blue-500 transition-colors duration-300 rounded-2xl tracking-normal normal-case"
            >
                <SquarePen className="size-3.5" /> Editar
            </Button>
            <Button
                variant="destructive"
                onClick={handleDeleteProduct}
                className="flex flex-row gap-2 justify-center items-center w-auto h-auto m-0 px-4 py-2 text-white font-medium text-sm bg-red-400 hover:bg-red-500 active:bg-red-500 focus:bg-red-500 transition-colors duration-300 rounded-2xl tracking-normal normal-case"
            >
                <Trash className="size-3.5" /> Excluir
            </Button>
        </div>
    )
}