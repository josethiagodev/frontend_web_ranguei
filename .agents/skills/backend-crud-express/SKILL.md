---
name: delete-product-flow
description: Documentação técnica do fluxo completo de exclusão de produtos no frontend (Client Component, Server Action, API Client e Revalidação de Cache).
use: Use está skill sempre que precisar documentar o fluxo de exclusão de produto, ou de qualquer outra funcionalidade para exclusão similar.
---

# Fluxo Técnico: Exclusão de Produto (`handleDeleteProduct`)

Esta documentação descreve em detalhes o fluxo de ponta a ponta da funcionalidade de **exclusão de produto**, desde o disparo do evento na interface até a comunicação com a API backend e a atualização automática da tela.

---

## 1. Visão Geral da Arquitetura

O fluxo utiliza a arquitetura moderna do **Next.js (App Router)** baseada em:
1. **Client Component**: Captura o evento de clique do usuário e dispara a mutação assíncrona.
2. **Server Action**: Executa no ambiente seguro do servidor, resgata o cookie HTTP-only de autenticação e chama o cliente da API.
3. **API Client Helper**: Wrapper centralizado de `fetch` que injeta o Bearer Token e normaliza respostas de erro.
4. **Cache Revalidation & Router Refresh**: Limpeza do cache do servidor (`revalidatePath`) e sincronização reativa do client (`router.refresh()`).

### Diagrama de Sequência

```mermaid
sequenceDiagram
    autonumber
    actor User as Usuário (Admin)
    participant UI as DeleteBtnProduct (Client Component)
    participant SA as deleteProductAction (Server Action)
    participant Auth as getToken (lib/auth.ts)
    participant API as apiClient (lib/api.ts)
    participant Backend as Backend HTTP Server
    participant Cache as Next.js Cache & Router

    User->>UI: Clica no botão "Excluir"
    UI->>UI: Executa handleDeleteProduct()
    UI->>SA: Chama deleteProductAction(productId)
    SA->>SA: Valida presença do productId
    SA->>Auth: getToken() (Lê auth_token_cookie)
    Auth-->>SA: Retorna token JWT
    SA->>API: apiClient("/product?product_id=...", DELETE, token)
    API->>Backend: HTTP DELETE com Header Authorization
    Backend-->>API: Retorna 200 OK
    API-->>SA: Retorna resposta JSON
    SA->>Cache: revalidatePath("/dashboard/products")
    SA-->>UI: Retorna { success: true, error: "" }
    UI->>Cache: router.refresh()
    Cache-->>UI: Re-renderiza lista de produtos atualizada
```

---

## 2. Passo a Passo do Fluxo de Execução

### Etapa 1: Interação do Usuário na Camada de UI
* **Arquivo:** [`src/components/dashboard/delete-button.tsx`](file:///c:/FULLSTACK%20PRO/orders-delivery/frontend-nextjs/src/components/dashboard/delete-button.tsx)
* **Tipo:** Client Component (`"use client"`)

1. O componente `DeleteBtnProduct` recebe a prop `productId: string`.
2. Ao clicar no botão de exclusão:
   ```tsx
   <Button 
       variant="destructive"
       onClick={handleDeleteProduct}
       className="..."
   >
       <Trash className="size-4" /> Excluir
   </Button>
   ```
3. A função assíncrona `handleDeleteProduct()` é invocada:
   ```tsx
   async function handleDeleteProduct() {
       const result = await deleteProductAction(productId)

       if(result.success) {
           router.refresh()
           return
       }

       if(result.error !== "") {
           console.log(result)
       }
   }
   ```
4. A função aguarda o retorno da Server Action. Em caso de sucesso (`result.success === true`), executa `router.refresh()` para solicitar ao servidor os novos dados renderizados sem recarregar a página por completo.

---

### Etapa 2: Execução no Servidor (Server Action)
* **Arquivo:** [`src/actions/products.ts`](file:///c:/FULLSTACK%20PRO/orders-delivery/frontend-nextjs/src/actions/products.ts)
* **Tipo:** Server Action (`"use server"`)

A função `deleteProductAction(productId: string)` executa exclusivamente no servidor Node.js:

1. **Validação do Parâmetro:**
   ```ts
   if(!productId) return { success: false, error: "Falha ao excluir o produto!" }
   ```
2. **Obtenção Segura do Token:**
   * Invoca `getToken()` de [`src/lib/auth.ts`](file:///c:/FULLSTACK%20PRO/orders-delivery/frontend-nextjs/src/lib/auth.ts).
   * Lê o cookie `auth_token_cookie` diretamente via `cookies()` do `next/headers`.
   * Se o token não existir (sessão inválida ou expirada), a operação é abortada retornando erro.
3. **Comunicação com o Backend:**
   * Chama o cliente HTTP `apiClient`:
     ```ts
     await apiClient(`/product?product_id=${productId}`, {
       method: "DELETE",
       token: token
     })
     ```
4. **Invalidação do Cache de Servidor:**
   * Executa `revalidatePath("/dashboard/products")` para garantir que futuras requisições à rota recebam dados atualizados.
5. **Retorno Padronizado:**
   * Em caso de sucesso: `{ success: true, error: "" }`.
   * Em caso de falha (capturado no bloco `catch`): `{ success: false, error: error.message }`.

---

### Etapa 3: Camada de Comunicação HTTP
* **Arquivo:** [`src/lib/api.ts`](file:///c:/FULLSTACK%20PRO/orders-delivery/frontend-nextjs/src/lib/api.ts)

A função `apiClient` encapsula o `fetch` nativo:

1. Monta a URL completa: `${API_URL}${endpoint}` (usando `process.env.NEXT_PUBLIC_API_URL`).
2. Adiciona o cabeçalho de autenticação:
   ```ts
   if (token) {
       headers["Authorization"] = `Bearer ${token}`;
   }
   ```
3. Executa a requisição com método `DELETE`.
4. Trata status HTTP de erro (`!response.ok`):
   * Faz o parse do corpo JSON da resposta de erro da API.
   * Lança um `new Error(error.error || "Erro requisição")`.
5. Retorna o JSON decodificado caso o status seja de sucesso.

---

### Etapa 4: Camada de Backend (API Externa)
* **Documentação de Referência:** [`docs/ENDPOINTS.md`](file:///c:/FULLSTACK%20PRO/orders-delivery/frontend-nextjs/docs/ENDPOINTS.md) (#16 DELETE /product)

1. A requisição atinge a rota configurada no backend.
2. O middleware `userIsAuthenticated` e `isAdminRole` valida a assinatura do JWT e se a role do usuário autenticado é `ADMIN`.
3. O controller/service localiza o produto no banco de dados e aplica a exclusão / desativação (soft delete).
4. Retorna resposta HTTP 200 com confirmação de sucesso.

---

### Etapa 5: Ciclo de Atualização e Feedback na Interface
* **Arquivo:** [`src/app/dashboard/products/page.tsx`](file:///c:/FULLSTACK%20PRO/orders-delivery/frontend-nextjs/src/app/dashboard/products/page.tsx)

1. A Server Action conclui com `revalidatePath("/dashboard/products")`.
2. O `router.refresh()` disparado no `delete-button.tsx` aciona a re-execução do Server Component `Products()`.
3. A listagem de produtos (`apiClient<ProductData[]>("/products", ...)`) é buscada novamente com os dados atualizados.
4. O Next.js reconcilia o Server Component Payload com a árvore React no navegador.
5. O card do produto excluído desaparece imediatamente da interface visual do usuário.

---

## 3. Estruturas de Dados e Tipos Envolvidos

### Props do Componente
```ts
interface BtnProductProps {
    productId: string;
}
```

### Retorno da Server Action
```ts
type ActionResult = {
    success: boolean;
    error: string;
}
```

---

## 4. Possíveis Pontos de Atenção e Boas Práticas Futuras

1. **Feedback Visual de Loading:**
   * Atualmente, o botão não desabilita nem exibe spinner durante o tempo de resposta da exclusão (`isPending`).
   * Pode-se utilizar o hook `useTransition` para indicar estado de carregamento no botão.
2. **Confirmação de Exclusão (Modal de Confirmação):**
   * A exclusão ocorre diretamente no primeiro clique. Recomenda-se adicionar um diálogo de confirmação (`Dialog` ou `AlertDialog`) para evitar exclusões acidentais.
3. **Tratamento Visual de Erro:**
   * Erros capturados em `handleDeleteProduct` atualmente são emitidos apenas no `console.log(result)`. O ideal é exibir um toast de notificação (ex: Sonner ou Toast do Shadcn).
