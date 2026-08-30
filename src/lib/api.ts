const API_URL = process.env.NEXT_PUBLIC_API_URL as string;

export function getApiUrl() {
    return API_URL;
}

interface FetchOptions extends RequestInit {
    token?: string,
    cache?: "force-cache" | "no-store",
    next?: {
        revalidate?: false | 0 | number;
        tags: string[];
    }
}

// Function API Client
export async function apiClient<T>(
    endpoint: string, 
    options: FetchOptions = {}
): Promise<T> {
    'use cache'

    const { token, ...fetchOptions } = options;
    const headers: Record<string, string> = {
        ...(fetchOptions.headers as Record<string, string>)
    };

    if(token) {
        headers["Authorization"] = `Bearer ${token}`;
    }

    if(!(fetchOptions.body instanceof FormData)){
        headers["Content-Type"] = "application/json"
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...fetchOptions, 
        headers
    })

    if(!response.ok) {
        const error = await response.json().catch( () => ({
            message: "Erro HTTP: " + response.status
        }))
        throw new Error(error.message || "Erro de requisição HTTP!")
    }

    return response.json()

}
