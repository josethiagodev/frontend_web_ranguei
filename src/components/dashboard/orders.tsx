"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import { OrderData } from "@/lib/types"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RefreshCcw } from "lucide-react"

interface OrdersProps {
    token: string;
}

export function Orders({ token }: OrdersProps) {
    const [loading, setLoading] = useState(true)
    const [orders, setOrders] = useState<OrderData[]>([])

    const fetchOrders = async () => {
        try {
            const response = await apiClient<OrderData[]>("/orders?draft=false", {
                method: "GET",
                cache: "no-store",
                token: token
            })

            setOrders(response)
            setLoading(false)
        } catch (error) {
            setLoading(false)
        }
    }

    useEffect(() => {
        async function loadOrders() {
            await fetchOrders()
        }

        loadOrders()
    }, [])

    return (
        <section className="w-full h-screen min-h-0 flex flex-1 flex-col gap-8 m-0 p-0">
            {/* TITLE */}
            <div className="flex sm:flex-row md:flex-row lg:flex-row gap-0 items-center sm:items-center justify-between">
                <div className="w-full flex flex-col gap-3 text-white">
                    <h1 className="flex-auto font-bold text-2xl sm:text-3xl">Pedidos</h1>
                    <p className="flex-auto font-normal text-sm sm:text-base">Adicione e gerencie os pedidos da cozinha.</p>
                </div>
                {/* BUTTON NEW ORDER */}
                <div className="w-full h-auto sm:w-auto md:w-auto lg:w-auto flex justify-end">
                    <Button
                        className="bg-blue-950 hover:bg-blue-800 text-white flex items-center gap-2 w-full sm:w-auto md:w-auto lg:w-auto">
                        <RefreshCcw className="size-5" />
                    </Button>
                </div>
            </div>

            {/* CONTENT Orders */}
            <div className="w-full h-screen overflow-y-auto grid grid-cols-1 md:grid-cols-3 gap-4 p-0 m-0">

            </div>
        </section>
    )
}