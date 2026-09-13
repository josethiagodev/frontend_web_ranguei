"use client"

import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import { OrderData } from "@/lib/types"
import { formatPriceTotal } from "@/lib/format"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, RefreshCcw, Plus } from "lucide-react"
import { OrderDetails } from "@/components/dashboard/orderDetails-Drawer"

interface OrdersProps {
    token: string;
}

export function Orders({ token }: OrdersProps) {
    const [loading, setLoading] = useState(true)
    const [orders, setOrders] = useState<OrderData[]>([])
    const [selectOrder, setSelectOrder] = useState<null | string>(null)

    const fetchOrders = async () => {
        try {
            const response = await apiClient<OrderData[]>("/orders?draft=false", {
                method: "GET",
                cache: "no-store",
                token: token
            })

            const pendingOrders = response.filter(
                (order) => !order.status
            )

            setOrders(pendingOrders)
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

    // Calcula o total do pedido
    const calculateOrderTotal = (order: OrderData) => {
        if (!order.items) return 0

        return order.items.reduce((total, item) => {
            return total + item.product.price * item.amount
        }, 0)
    };

    return (
        <section className="w-full h-screen min-h-0 flex flex-1 flex-col gap-8 m-0 p-0">
            {/* TITLE */}
            <div className="flex sm:flex-row md:flex-row lg:flex-row gap-0 items-center sm:items-center justify-between">
                <div className="w-full flex flex-col gap-3 text-white">
                    <h1 className="flex-auto font-bold text-2xl sm:text-3xl normal-case">Pedidos</h1>
                    <p className="flex-auto font-normal text-sm sm:text-base normal-case">Adicione e gerencie os pedidos da cozinha.</p>
                </div>
                {/* BUTTON NEW ORDER */}
                <div className="w-full h-auto sm:w-auto md:w-auto lg:w-auto flex justify-end items-center gap-4">
                    <Button
                        onClick={async () => await fetchOrders()}
                        className="cursor-pointer bg-white/20 hover:bg-white/30 text-white flex items-center gap-2 w-8 h-10 rounded-md"
                    >
                        <RefreshCcw className="size-4.5 stroke-2" />
                    </Button>
                    <Button
                        variant="gradient"
                        className="cursor-pointer w-auto h-auto flex flex-row m-0 px-4 py-2.5 normal-case text-sm tracking-tight font-semibold border-none rounded-full"
                    >
                        <Plus className="size-5 stroke-3" /> Novo pedido
                    </Button>
                </div>
            </div>

            {/* CONTENT Orders */}
            {loading ? (
                <div className="flex justify-center items-center h-full w-full text-gray-400 normal-case">
                    Carregando os pedidos...
                </div>
            ) : orders.length === 0 ? (
                <div className="flex justify-center items-center h-full w-full text-gray-400 normal-case">
                    Nenhum pedido encontrado.
                </div>
            ) : (
                <div className="w-full h-auto grid sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-4">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="w-full h-auto grid grid-cols-4 gap-0 items-center text-left rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 m-0 px-6 py-4"
                        >
                            <div className="col-span-1 text-white text-lg lg:text-xl normal-case font-bold font-sans">
                                Mesa {order.table}
                            </div>
                            <div className="col-span-1 w-full h-auto">
                                <Badge className="w-auto h-auto border-none bg-orange-600/30 text-orange-500 rounded-sm text-xs font-medium text-center m-0 px-2.5 py-1 tracking-tight normal-case">
                                    Em produção
                                </Badge>
                            </div>
                            <span className="col-span-1 w-full h-auto text-base font-bold text-white font-sans">
                                {formatPriceTotal(calculateOrderTotal(order))}
                            </span>
                            <div className="col-span-1 w-full h-auto">
                                <Button
                                    type="submit"
                                    variant="gradient"
                                    size="sm"
                                    onClick={() => setSelectOrder(order.id)}
                                    className="flex flex-row items-center justify-center h-auto rounded-2xl text-xs font-semibold transition-colors duration-300 ease-linear normal-case cursor-pointer tracking-tight m-0 px-4 py-2 font-sans"
                                >
                                    <Eye className="size-4" /> Ver detalhes
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <OrderDetails
                orderId={selectOrder}
                onClose={async () => {
                    setSelectOrder(null)
                    await fetchOrders()
                }}
                token={token}
            />
        </section>
    )
}