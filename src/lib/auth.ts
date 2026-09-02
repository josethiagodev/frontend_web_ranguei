import { apiClient } from '@/lib/api'
import { UserData } from '@/lib/types'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const COOKIE_NAME = "auth_token_cookie"

export async function getToken(): Promise<string | undefined> {
    const cookieStorage = await cookies()
    return cookieStorage.get(COOKIE_NAME)?.value
}

export async function setToken(token: string) {
    const cookieStorage = await cookies()
    cookieStorage.set({
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        maxAge: 60 * 60 * 24 * 30, // 30 dias
        path: "/",
        sameSite: true,
        secure: process.env.NODE_ENV === "production",
    })
}

export async function removeToken() {
    const cookieStorage = await cookies()
    cookieStorage.delete(COOKIE_NAME)
}

// Buscando/verificando usuário logado
export async function getUserLogged(): Promise<UserData | null> {
    try {
        const token = await getToken();

        if (!token) { return null }

        const user = await apiClient<UserData>("/me", {
            token: token,
        });

        return user
    } catch (err) {
        return null
    }
}

export async function requiredAdmin(): Promise<UserData> {
    const user = await getUserLogged();

    if(!user) {
        redirect("/login")
    }

    if(user?.role !== "ADMIN") {
        redirect("/access_denied")
    }

    return user
}