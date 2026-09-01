import { cookies } from 'next/headers'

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