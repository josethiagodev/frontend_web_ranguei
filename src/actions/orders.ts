"use server";

import { apiClient } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createOrderAction(formData: FormData) {
  try {
    const token = await getToken();
    if (!token) return { success: false, error: "Falha ao criar o pedido!" }

    // Para FormData, precisamos fazer a requisição diretamente
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/order`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: formData
    })

    if (!response.ok) {
      const error = await response.json();
      return { success: false, error: error.error || "Falha ao criar o pedido!" }
    }

    await response.json();

    revalidatePath("/dashboard/orders")

    return { 
      success: true, error: "" 
    }
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Erro ao criar o pedido!" }
  }
}

export async function deleteOrderAction(productId: string) {
  try {
    if (!productId) return { success: false, error: "Falha ao excluir o pedido!" }

    const token = await getToken();
    if (!token) return { success: false, error: "Falha ao excluir o pedido!" }

    await apiClient(`/orders?product_id=${productId}`, {
      method: "DELETE",
      token: token
    })

    revalidatePath("/dashboard/orders")

    return { 
      success: true, error: "" 
    }
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Erro ao excluir o pedido!" }
  }
}

export async function editOrderAction(productId: string) {
  try {
    if (!productId) return { success: false, error: "Falha ao excluir o pedido!" }

    const token = await getToken();
    if (!token) return { success: false, error: "Falha ao excluir o pedido!" }

    await apiClient(`/orders?product_id=${productId}`, {
      method: "PATCH",
      token: token
    })

    revalidatePath("/dashboard/orders")

    return { 
      success: true, error: "" 
    }
  } catch (error) {
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Erro ao excluir o pedido!" }
  }
}

export async function finishOrderAction(orderId: string) {
  try {
    if (!orderId) return { success: false, error: "Falha ao finalizar o pedido!" }

    const token = await getToken();
    if (!token) return { success: false, error: "Falha ao finalizar o pedido!" }

    const data = { order_id: orderId }

    await apiClient("/order/finish", {
      method: "PUT",
      body: JSON.stringify(data),
      token: token
    })

    revalidatePath("/dashboard/orders")

    return { 
      success: true, error: "" 
    }
  } catch(error) {
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Erro ao finalizar o pedido!" }
  }
}