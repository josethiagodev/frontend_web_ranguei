# Regras de Governança: Design Tokens & Tailwind CSS v4 (CSS-First)

Esta regra é de cumprimento obrigatório para qualquer código gerado, editado ou refatorado no frontend. Ela impõe o modelo **CSS-first do Tailwind v4**, bloqueia vícios legados da versão v3 e blinda a arquitetura de tokens em 3 camadas.

---

## 1. Diretrizes Obrigatórias de Arquitetura

### 1.1 Hierarquia Estrita em 3 Camadas
1. **Camada 1: Globais (Primitivos)**
   - Formato: `[categoria]-[família]-[escala]` (ex: `--color-zinc-950`, `--spacing-4`, `--radius-md`).
   - Cores devem utilizar **OKLCH** para uniformidade perceptual.
   - **PROIBIDO**: Consumir tokens primitivos diretamente nos componentes da interface (`<div className="bg-zinc-950">` ou `var(--color-zinc-900)`).
2. **Camada 2: Semânticos (Theming & Intent)**
   - Formato: `--[categoria]-[contexto/papel]-[estado]` (ex: `--color-background`, `--color-surface-card`, `--color-action-primary`, `--color-action-primary-hover`).
   - Esta é a única camada que define os temas e deve ser referenciada pelos componentes ou tokens de componente.
3. **Camada 3: Componentes**
   - Formato: `--[componente]-[elemento]-[propriedade]-[estado]` (ex: `--button-primary-bg`, `--input-field-border-focus`).
   - **OBRIGATÓRIO**: Consumir estritamente tokens da Camada 2 (Semânticos).

### 1.2 Regra do Tema Principal: DARK THEME como Default
- O tema principal da aplicação é o **DARK THEME**.
- O seletor `:root` deve conter os valores do modo escuro.
- O modo claro (**LIGHT THEME**) só é ativado quando o elemento raiz possuir a classe `.light` (ou data-attribute de alternância explícita via clique do usuário).
- **NUNCA** inverta a lógica tornando o Light Mode o padrão sem instrução explícita.

---

## 2. Bloqueio Estrito de Vícios do Tailwind v3

| Prática Proibida (Tailwind v3 Legado) | Padrão Exigido (Tailwind v4 CSS-First) |
| :--- | :--- |
| Criar ou editar `tailwind.config.js` / `tailwind.config.ts` | **PROIBIDO**. Todo o design system é configurado via CSS em `globals.css` usando `@theme`. |
| `@tailwind base; @tailwind components; @tailwind utilities;` | **PROIBIDO**. Use unicamente `@import "tailwindcss";`. |
| Cores hexadecimais hardcoded (`#ffffff`, `#09090b`, `#f97316`) | **PROIBIDO**. Use tokens semânticos e OKLCH mapeados em `@theme`. |
| Valores arbitrários não justificados (`p-[17px]`, `rounded-[7px]`) | **PROIBIDO**. Utilize a escala padronizada de tokens (`p-4`, `rounded-button`, etc.). |
| Extensão de tema via objetos JavaScript (`theme.extend = { ... }`) | **PROIBIDO**. Defina variáveis CSS e exponha via `@theme inline { ... }`. |

---

## 3. Localização e Declaração de Tokens
- Todos os tokens devem ser declarados no arquivo de estilos global (`src/app/globals.css`) ou em subarquivos CSS modulares importados pelo mesmo.
- Tokens semânticos que devem gerar classes utilitárias no Tailwind v4 devem ser expostos através do bloco `@theme inline`:
  ```css
  @theme inline {
    --color-background: var(--color-background);
    --color-surface-card: var(--color-surface-card);
    --color-action-primary: var(--color-action-primary);
    --color-border-subtle: var(--color-border-subtle);
  }
  ```

---

## 4. Anti-Patterns e Violações Graves

1. **Pular a Camada Semântica:**
   ```tsx
   // ❌ VIOLAÇÃO GRAVE: Componente acoplando com token primitivo
   <button className="bg-zinc-900 text-zinc-50 border-zinc-700" />

   // ✅ CORRETO: Componente consumindo utilitário semântico
   <button className="bg-action-primary text-text-inverse border-border-subtle" />
   ```

2. **Cores Hexadecimais no JSX / CSS:**
   ```tsx
   // ❌ VIOLAÇÃO GRAVE: Hexadecimal arbitrário
   <div className="bg-[#121214] border-[#27272a]" />

   // ✅ CORRETO:
   <div className="bg-surface-card border-border-subtle" />
   ```

3. **Motion Arbitrário:**
   ```tsx
   // ❌ VIOLAÇÃO: Transições com durações aleatórias
   <div className="transition-all duration-[340ms]" />

   // ✅ CORRETO: Consumindo tokens de motion
   <div className="transition-all duration-normal ease-out" />
   ```

---

## 5. Resumo Operacional para o Agente
Ao criar ou editar qualquer componente:
1. Verifique se existe o token semântico correspondente em `globals.css`.
2. Se não existir, crie primeiro a definição semântica em `globals.css` (para `:root` no tema dark e `.light` no tema claro).
3. Utilize as classes semânticas geradas no JSX.
