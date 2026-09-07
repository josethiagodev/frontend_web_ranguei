import { apiClient } from "@/lib/api"
import { getToken } from "@/lib/auth"
import { ProductData, CategoriesData } from "@/lib/types"
import { ProductForm } from "@/components/dashboard/product-form"

import { Card, CardContent, CardTitle } from "@/components/ui/card"
import Image from 'next/image'

export default async function Products() {
    const token = await getToken()

    // Buscar categorias p/ formulário
    const categories = await apiClient<CategoriesData[]>("/categoryall", {
        token: token!
    })

    // Buscar produtos p/ formulário
    const products = await apiClient<ProductData[]>("/products", {
        token: token!
    })

    // Formatar o preço
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(price / 100);
    };

    return (
        <section className="h-screen min-h-0 flex flex-1 flex-col gap-10 m-0 px-4 py-4">
            {/* TITLE */}
            <div className="flex sm:flex-row md:flex-row lg:flex-row gap-0 items-center sm:items-center justify-between">
                <div className="w-full flex flex-col gap-3 text-white">
                    <h1 className="flex-auto font-bold text-2xl sm:text-3xl">Produtos</h1>
                    <p className="flex-auto font-normal text-sm sm:text-base">Gerencia todos os seus produtos.</p>
                </div>
                <ProductForm categories={categories} />
            </div>
            
            {/* CONTENT Categories */}
            {products.length !== 0 && (
                <div className="w-full h-auto overflow-y-auto grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-4 gap-4 p-0 m-0">
                    {products.map(product => (
                        <Card 
                            key={product.id}
                            className="w-full size-full flex flex-col gap-5 bg-app-card border border-app-border/65 hover:shadow-md transition-shadow p-6 m-0 rounded-xl"
                        >
                            <div className="relative w-full h-40 m-0 p-0">
                                <Image
                                    src={product.banner}
                                    alt={product.name}
                                    fill
                                    className="object-cover m-0 p-0 border-0 rounded-xl"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            </div>
                            <div className="w-full flex flex-col gap-3">
                                <CardTitle className="flex flex-row justify-normal items-center p-0 m-0">
                                    <span className="w-full h-auto flex text-left text-white text-base md:text-lg">
                                        {product.name}
                                    </span>
                                </CardTitle>
                                <CardContent className="w-full flex flex-col gap-6 m-0 p-0">
                                    <p className="flex text-gray-500 text-sm m-0 p-0">
                                        {product.description}
                                    </p>
                                    <div className="w-full h-auto flex flex-row items-center justify-between border-t border-white/25 m-0 p-0 pt-6">
                                        <span className="text-green-600 font-bold text-xl">
                                            {formatPrice(product.price)}
                                        </span>
                                        {product.category && (
                                            <span className="text-xs text-indigo-400 rounded-xl border border-indigo-400 px-2.5 py-1">
                                                {product.category.name}
                                            </span>
                                        )}
                                    </div>
                                </CardContent>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </section>
    )
}