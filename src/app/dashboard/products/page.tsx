import { apiClient } from "@/lib/api"
import { getToken } from "@/lib/auth"
import { ProductData, CategoriesData } from "@/lib/types"
import { ProductForm } from "@/components/dashboard/product-form"
import { DeleteBtnProduct } from "@/components/dashboard/delete-button"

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
        <section className="w-full h-screen min-h-0 flex flex-col gap-8 m-0 p-0">

            {/* TITLE */}
            <div className="w-full flex sm:flex-row md:flex-row lg:flex-row gap-0 items-center sm:items-center justify-between">
                <div className="w-full flex flex-col gap-3 text-white">
                    <h1 className="flex-auto font-bold text-2xl sm:text-3xl">Produtos</h1>
                    <p className="flex-auto font-normal text-sm sm:text-base">Gerencia todos os seus produtos.</p>
                </div>
                <ProductForm categories={categories} />
            </div>
            
            {/* CONTENT Products */}
            {products.length === 0 ? (
                <div className="w-full h-dvh flex flex-1 justify-center items-center p-0 m-0 rounded-2xl">
                    <p className="w-full h-auto flex items-center justify-center text-center text-gray-400 text-base font-medium">
                        Você ainda não cadastrou nenhum produto!
                    </p>
                </div>
            ) : (
                <div className="w-full h-dvh flex flex-1 m-0 px-0 py-0 text-center rounded-2xl">
                    <div className="w-full h-dvh grid gap-4 items-start grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 p-0 m-0">
                        {products.map(product => (
                            <Card 
                                key={product.id}
                                className="flex flex-row items-center gap-4 bg-app-card border border-app-border hover:shadow-md transition-shadow p-6 m-0 rounded-xl"
                            >
                                <div className="flex relative w-28 h-12 m-0 p-0">
                                    <Image
                                        src={product.banner}
                                        alt={product.name}
                                        fill
                                        className="flex w-full h-full object-cover m-0 p-0 rounded-full"
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                </div>
                                <div className="w-full flex flex-col gap-1">
                                    <CardTitle className="flex flex-row justify-normal items-center p-0 m-0">
                                        <span className="w-full h-auto flex text-left text-white text-base md:text-lg">
                                            {product.name}
                                        </span>
                                    </CardTitle>
                                    <CardContent className="w-full flex flex-col gap-0 m-0 p-0">
                                        {/* <p className="w-full flex text-left text-gray-500 text-sm m-0 p-0">
                                            {product.description}
                                        </p> */}
                                        <div className="w-full h-auto flex flex-row items-center justify-start gap-4 m-0 p-0">
                                            <span className="flex text-green-600 font-bold text-xl">
                                                {formatPrice(product.price)}
                                            </span>
                                            {product.category && (
                                                <span className="flex m-0 px-1.5 py-0.5 text-xs text-amber-500 border-amber-500 rounded-xl border">
                                                    {product.category.name}
                                                </span>
                                            )}
                                        </div>
                                    </CardContent>
                                </div>
                                <DeleteBtnProduct productId={product.id} />
                            </Card>
                        ))}
                    </div>
                </div>
            )}
                
        </section>
    )
}