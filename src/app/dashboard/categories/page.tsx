import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { apiClient } from "@/lib/api"
import { getToken } from "@/lib/auth"
import { CategoriesData } from "@/lib/types"
import { CategoryForm } from "@/components/dashboard/category-form"

import { Tags } from "lucide-react"

export default async function Categories() {
    const token = await getToken()
    
    const categories = await apiClient<CategoriesData[]>("/categoryall", {
        token: token!
    })

    return (
        <section className="h-auto min-h-0 flex flex-1 flex-col gap-8 m-0 px-4 py-4">
            {/* TITLE */}
            <div className="flex sm:flex-row md:flex-row lg:flex-row gap-0 items-center sm:items-center justify-between">
                <div className="w-full flex flex-col gap-3 text-white">
                    <h1 className="flex-auto font-bold text-2xl sm:text-3xl">Categorias</h1>
                    <p className="flex-auto font-normal text-sm sm:text-base">Adicione e organize suas categorias.</p>
                </div>
                <CategoryForm />
            </div>

            {/* CONTENT Categories */}
            {categories.length !== 0 && (
                <div className="w-full h-screen overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-4 p-0 m-0">
                    {categories.map(category => (
                        <Card 
                            key={category.id}
                            className="w-full h-min flex-col gap-2 bg-app-card border border-app-border/65 hover:shadow-md transition-shadow px-5 py-4.5 m-0 space-x-0 text-white rounded-xl"
                        >
                            <CardHeader className="flex flex-row justify-normal items-center p-0 m-0">
                                <CardTitle className="flex flex-row gap-2 items-center justify-center text-base md:text-lg">
                                    <Tags className="size-5.5" /> 
                                    <span className="w-full h-auto text-white/90">{category.name}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-0 m-0">
                                <span className="w-full h-auto text-base text-white/35">{category.id}</span>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </section>
    )
}