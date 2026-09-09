"use client"

import React from 'react'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash, ImageMinus } from 'lucide-react'

import { createProductAction } from "@/actions/products"
import { CategoriesData } from "@/lib/types"

interface ProductFormProps {
    categories: CategoriesData[]
}

export function ProductForm({ categories }: ProductFormProps) {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [priceValue, setPriceValue] = useState("")
    const [imagePreview, setImagePreview] = useState<string | null>(null)
    const [imageFile, setImageFile] = useState<File | null>(null)

    function convertBRLToCents(value: string): number {
        const cleanValue = value.replace(/[R$\s]/g, "").replace(/\./g, "").replace(",", ".")
        const reais = parseFloat(cleanValue) || 0
        return Math.round(reais * 100)
    }

    async function handleCreateProduct(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsLoading(true)

        if(!imageFile) {
            setIsLoading(false)
            return
        }

        const formData = new FormData()
        const formElement = event.currentTarget
        const name = (formElement.elements.namedItem("name") as HTMLInputElement)?.value
        const description = (formElement.elements.namedItem("description") as HTMLInputElement)?.value
        const priceInCents = convertBRLToCents(priceValue)

        formData.append("name", name)
        formData.append("description", description)
        formData.append("price", priceInCents.toString())
        formData.append("category_id", selectedCategory)
        formData.append("file", imageFile)
        
        const result = await createProductAction(formData)

        setIsLoading(false)

        if(result.success) {
            setOpen(false)
            setSelectedCategory("")
            router.refresh()
            return
        } else {
            console.log(result.error)
            alert(result.error)
        }
    }

    function formatToBRL(value: string) {
        // Remover tudo que não é número
        const numbers = value.replace(/\D/g, "")

        if(!numbers) return ""

        // Converter para número e dividir por 100 para ter os centavos
        const amount = parseInt(numbers) / 100

        return amount.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        })
    }

    function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
        const valueFormated = formatToBRL(e.target.value)
        setPriceValue(valueFormated)
    }

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        const fileImg = e.target.files?.[0]

        if(fileImg) {
            if(fileImg.size > 5 * 1024 * 1024) return

            setImageFile(fileImg)

            // Preview da URL (Imagem)
            const readerFile = new FileReader()
            readerFile.onloadend = () => {
                setImagePreview(readerFile.result as string)
            }

            readerFile.readAsDataURL(fileImg)
        }
    }

    function handleClearImage() {
        setImageFile(null)
        setImagePreview(null)
    }

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="w-auto h-auto m-0 px-4 py-2.5" render={
                <Button 
                    variant="outline" 
                    className="w-auto h-auto flex flex-row m-0 p-0 text-sm text-white hover:text-white active:text-white focus:text-white tracking-tight font-semibold border-0 rounded-3xl transition duration-300 ease-linear opacity-100 hover:opacity-75 active:opacity-100 focus:opacity-100 bg-linear-to-r from-brand-100 to-brand-200 hover:from-brand-200 hover:to-brand-100 focus:from-brand-200 focus:to-brand-100 active:from-brand-200 active:to-brand-100"
                >
                    <Plus className="size-5 stroke-3" /> Novo produto
                </Button>
            } />
            
            <SheetContent className="w-full h-auto flex flex-col gap-10 m-0 px-8 py-5 bg-app-background border-none focus:ring-0 focus-visible:ring-0">
                <SheetHeader className="w-full m-0 p-0 border-b border-indigo-100/40">
                    <SheetTitle className="pb-6 text-white">Criar produto</SheetTitle>
                </SheetHeader>
                {/* FORM PRODUCT */}
                <form 
                    onSubmit={handleCreateProduct}
                    className="w-full flex flex-col gap-4"
                >
                    <div className="grid grid-row gap-2">
                        <Label htmlFor="name" className="text-sm text-white capitalize">
                            Nome do produto
                        </Label>
                        <Input 
                            id="name"
                            name="name"
                            type="text"
                            placeholder="Digite o nome do produto..."
                            required
                            minLength={3}
                            className="size-12 w-full px-4 border rounded-sm border-white/60 hover:border-indigo-400 active:border-indigo-400 focus:border-indigo-400 hover:border-b focus:border-b active:border-b focus-visible:border-b-indigo-400 bg-app-background text-white placeholder-indigo-600 placeholder-opacity-50 text-lg"
                        />
                    </div>
                    <div className="grid grid-col gap-2">
                        <div className="w-1/2 grid grid-row gap-2">
                            <Label htmlFor="price" className="text-sm text-white capitalize">
                                Preço (R$)
                            </Label>
                            <Input 
                                id="price"
                                name="price" 
                                placeholder="Digite o preço..."
                                required
                                minLength={1}
                                className="size-12 w-full px-4 border rounded-sm border-white/60 hover:border-indigo-400 active:border-indigo-400 focus:border-indigo-400 hover:border-b focus:border-b active:border-b focus-visible:border-b-indigo-400 bg-app-background text-white placeholder-indigo-600 placeholder-opacity-50 text-lg"
                                value={priceValue} 
                                onChange={handlePriceChange}
                            />
                        </div>
                    </div>
                    <div className="grid grid-row gap-2">
                        <Label htmlFor="description" className="text-sm text-white capitalize">
                            Descrição do produto
                        </Label>
                        <Textarea 
                            id="description"
                            name="description"
                            placeholder="Digite a descrição do produto..."
                            required
                            minLength={12}
                            className="size-12 w-full h-12 px-4 border rounded-sm border-white/60 hover:border-indigo-400 active:border-indigo-400 focus:border-indigo-400 hover:border-b focus:border-b active:border-b focus-visible:border-b-indigo-400 bg-app-background text-white placeholder-indigo-600 placeholder-opacity-100 text-lg"
                        />
                    </div>
                    <div className="grid grid-col gap-2">
                        <Label htmlFor="category" className="text-sm text-white capitalize">
                            Categoria
                        </Label>
                        <Select
                            value={selectedCategory}
                            onValueChange={ (value) => setSelectedCategory(value ?? "") }
                            required
                        >
                            <SelectTrigger className="w-full h-auto border rounded-sm border-white/60 hover:border-indigo-400 active:border-indigo-400 focus:border-indigo-400 hover:border-b focus:border-b active:border-b focus-visible:border-b-indigo-400 bg-app-background text-white placeholder-indigo-600 placeholder-opacity-100 m-0 px-4 py-0 capitalize">
                                <SelectValue placeholder="Selecionar categoria" className="text-sm text-white" />
                            </SelectTrigger>
                            <SelectContent className="w-full h-12 bg-app-card border border-app-border m-0 p-0">
                                {categories.map((category) => (
                                    <SelectItem
                                        key={category.id}
                                        value={category.id}
                                        className="w-full h-12 text-white hover:bg-transparent focus:bg-transparent active:bg-transparent cursor-pointer m-0 p-0"
                                    >
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-row gap-2.5">
                        <Label htmlFor="file" className="w-full text-sm text-white capitalize">
                            Imagem do produto
                        </Label>
                        {imagePreview ? (
                            <div className="relative w-full aspect-video overflow-hidden">
                                <Image 
                                    src={imagePreview} 
                                    alt="preview da imagem" 
                                    fill
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Opcional, mas melhora a performance
                                    className="object-cover relative z-10" 
                                />
                                <Button
                                    type="button"
                                    variant="destructive"
                                    onClick={handleClearImage} 
                                    className="flex flex-row gap-1.5 absolute z-20 top-3 right-3 text-white font-semibold bg-red-500 hover:bg-red-600 active:bg-red-600 focus:bg-red-600 rounded-md border-0 m-0 px-4 py-1 capitalize transition-all"
                                >
                                    <Trash className="size-4" /> Excluir
                                </Button>
                            </div>
                        ) : (
                            <div className="w-full h-auto flex flex-col gap-2 justify-center items-center border border-dashed border-indigo-400 hover:border-indigo-500 active:border-indigo-500 focus:border-indigo-500 bg-transparent hover:bg-white/10 rounded-lg m-0 px-4 py-5 transition-all cursor-pointer">
                                <ImageMinus className="relative size-5 mx-auto m-0 p-0 text-gray-300" />
                                <Label htmlFor="file" className="relative text-center font-semibold text-sm text-gray-300 m-0 p-0 first-letter:uppercase lowercase cursor-pointer">
                                    Clique p/ selecionar imagem
                                </Label>
                                <Input
                                    id="file"
                                    name="file"
                                    type="file"
                                    accept="image/jpeg, image/jpg, image/png"
                                    onChange={handleImageChange}
                                    required
                                    className="hidden cursor-pointer"
                                />
                            </div>
                        )}
                    </div>
                    <SheetFooter className="w-full flex flex-col gap-3 p-0 m-0">
                        <Button
                            type="submit"
                            disabled={isLoading || !selectedCategory}
                            className="w-full rounded-3xl text-base bg-indigo-500 hover:bg-indigo-600 active:bg-indigo-600 color-white m-0 px-0 py-5.5 capitalize"
                        >
                            {isLoading ? "Cadastrando..." : "Cadastrar produto"}
                        </Button>
                    </SheetFooter>
                </form>
            </SheetContent>
        </Sheet>
    )
}