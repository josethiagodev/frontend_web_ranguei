import { useState, useEffect } from "react"
import { apiClient } from "@/lib/api"
import { OrderData } from "@/lib/types"
import { formatPriceTotal } from "@/lib/format"
import { finishOrderAction } from "@/actions/orders"
import { useRouter } from "next/navigation"

import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Button } from "@/components/ui/button"
import { X, HandPlatter } from 'lucide-react'

interface OrderDetailsProps {
    orderId: string | null;
    onClose: () => Promise<void>;
    token: string;
}

export function OrderDetails({ orderId, onClose, token }: OrderDetailsProps) {
    const [order, setOrder] = useState<OrderData | null>(null)
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const fetchOrder = async () => {
        if(!orderId) {
            setOrder(null)
            return
        }

        try {
            setLoading(true)

            const response = await apiClient<OrderData>(`/order/details?order_id=${orderId}`, {
                method: "GET",
                token: token
            })

            // Retorna detalhes da order (pedido)
            setOrder(response)

            setLoading(false)
        } catch (error) {
            setLoading(false)
        }
    }

    useEffect(() => {
        async function loadOrders() {
            await fetchOrder()
        }

        loadOrders()
    }, [orderId])

    // Calcula o total do pedido
    const calculateOrderTotal = () => {
        if(!order?.items) return 0
        return order.items.reduce((total, item) => {
            return total + item.product.price * item.amount
        }, 0)
    };

    const handleFinishOrder = async () => {
        if(!orderId) return

        const result = await finishOrderAction(orderId)

        if(!result.success) {
            return result.error
        }

        if(result.success) {
            router.refresh()
            onClose()
        }
    }

    return (
        <Drawer
            open={orderId !== null}
            onOpenChange={() => onClose()}
            swipeDirection="right"
        >
            <DrawerContent className="grid grid-row w-96 h-dvh m-0 p-0 data-[swipe-direction=right]:max-h-screen data-[swipe-direction=right]:max-w-xl bg-black border-0 border-l border-l-white/15 focus:ring-0 focus-visible:ring-0 shadow-2xs shadow-accent-foreground">
                {/* BUTTON CLOSE > Drawer */}
                <DrawerTrigger
                    className="absolute top-6 right-6 w-8 h-8 m-0 p-0 border-0 rounded-full transition duration-300 ease-linear bg-white/20 hover:bg-white/30 cursor-pointer"
                    render={
                        <Button className="w-auto h-auto m-0 p-0 border-none">
                            <X className="size-5 stroke-3 text-white" />
                        </Button>
                    }
                />

                {/* TITLE > Drawer */}
                <DrawerHeader className="w-full h-auto m-0 px-10 py-6.5">
                    <DrawerTitle className="flex flex-row gap-3 justify-start items-center w-full h-auto m-0 p-0 text-left text-xl font-bold text-white tracking-normal normal-case font-sans">
                        <HandPlatter className="stroke-2 text-white m-0 p-0" /> 
                        Detalhes do pedido
                    </DrawerTitle>
                </DrawerHeader>

                {/* DETAILS > Drawer */}
                {loading ? (
                    <div className="w-full h-dvh flex flex-1 flex-col justify-center items-center m-0 p-0">
                        <p className="w-full h-auto flex items-center justify-center text-center text-gray-400 text-base font-medium">
                            Carregando os pedidos...
                        </p>
                    </div>
                ) : order ? (
                    <div className="w-full h-auto grid gap-6 m-0 px-10 py-6">
                        {/* Informações do pedido */}
                        <div className="flex flex-row gap-2">
                            <p className="flex flex-row gap-2 text-sm text-gray-400 justify-center items-center">
                                Número da mesa:
                            </p>
                            <p className="text-lg font-bold text-white">
                                {order.table}
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 h-auto m-0 p-0">
                            <div className="flex flex-col gap-2 h-auto">
                                <p className="text-sm text-gray-400">Cliente:</p>
                                <p className="text-sm font-normal text-white">
                                    {order.name || "Sem nome"}
                                </p>
                            </div>
                            <div className="flex flex-col gap-2 h-auto">
                                <p className="text-sm text-gray-400">Status:</p>
                                <span className="w-auto m-0 px-4 py-1 bg-orange-600/30 text-orange-500 rounded-sm text-xs font-medium text-center">
                                    Em produção
                                </span>
                            </div>
                        </div>

                        {/* ITENS DO PEDIDO */}
                        <div className="flex flex-col gap-3 w-full h-auto m-0 p-0">
                            <h3 className="w-full flex-1/2 text-md font-medium m-0 p-0 normal-case text-gray-400">Itens do pedido:</h3>
                            <div className="w-full bg-white/10 m-0 px-2 py-2 rounded-md">
                                {order.items && order.items.length > 0 ? (
                                    order.items.map((item) => {
                                        const subtotal = item.product.price * item.amount
                                        
                                        return (
                                            <div key={item.id} className="flex flex-row gap-4 rounded-lg m-0 px-0 py-0 normal-case text-white">
                                                <div className="flex-1 flex flex-row">
                                                    <h4 className="font-semibold text-base mb-1">
                                                        {item.product.name}
                                                    </h4>
                                                    <p className="text-sm">
                                                        {item.product.description}
                                                    </p>
                                                    <p className="text-sm">
                                                        {formatPriceTotal(item.product.price)} x {item.amount}
                                                    </p>
                                                </div>
                                                <div className="flex-1 flex flex-row text-right">
                                                    <p className="text-sm">
                                                        Quantidade: {item.amount}
                                                    </p>
                                                    <p className="font-semibold text-lg">
                                                        Subtotal: {formatPriceTotal(subtotal)}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="flex flex-col w-full h-auto text-gray-400 text-center m-0 px-0 py-4">
                                        Não existe nenhum item no pedido.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* TOTAL DO PEDIDO */}
                        <div className="flex flex-row justify-between items-end gap-3 w-full h-auto m-0 p-0">
                            <span className="text-xl font-semibold text-white">Total:</span>
                            <span className="text-2xl font-bold text-brand-primary text-green-600">
                                {formatPriceTotal(calculateOrderTotal())}
                            </span>
                        </div>
                    </div>
                ) : null}

                {/* FOOTER Drawer */}
                <DrawerFooter className="flex flex-col gap-4 w-full h-auto m-0 px-10 py-0">
                    <Button
                        type="submit"
                        variant="gradient"
                        size="sm"
                        disabled={loading}
                        className="cursor-pointer flex w-full h-auto m-0 px-0 py-3 bg-green-700 hover:bg-green-700 text-md font-semibold text-white normal-case rounded-full tracking-normal hover:opacity-85"
                        onClick={handleFinishOrder}
                    >
                        Finalizar pedido
                    </Button>
                    <DrawerClose render={
                        <Button
                            variant="outline"
                            className="cursor-pointer flex w-full h-auto m-0 px-0 py-3 text-md font-semibold text-white hover:text-black normal-case rounded-full tracking-normal border border-white/40 hover:border-white bg-transparent hover:bg-white hover:opacity-85 transition-all ease-linear duration-300"
                        />
                    }>
                        Voltar
                    </DrawerClose>
                </DrawerFooter>
            </DrawerContent>
        </Drawer >
    )
}