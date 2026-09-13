---
name: design-tokens
description: Guia operacional e arquitetura de Design Tokens em 3 camadas (Global/Primitivo, Semântico e Componente) para Tailwind CSS v4 CSS-first, com Dark Theme como padrão.
use: Use esta skill sempre que precisar consultar, definir, expandir ou refatorar tokens de design, variáveis CSS, temas (Dark/Light) e estilização de componentes em globals.css.
---

# Arquitetura de Design Tokens: Estratégia em 3 Camadas (Tailwind CSS v4)

Este documento estabelece o guia oficial para criação, estruturação e governança de **Design Tokens** no projeto. A arquitetura segue uma hierarquia estrita em 3 camadas (**Componente ➔ Semântico ➔ Global/Primitivo**), adotando o modelo **CSS-first do Tailwind CSS v4**, o espaço de cor **OKLCH** e o **Dark Theme como tema principal/default**.

---

## 1. Visão Geral da Arquitetura

O objetivo central desta arquitetura é proporcionar **máxima flexibilidade visual** com **segurança total contra quebras de refatoração** (Zero Style Drift).

```
┌────────────────────────────────────────────────────────┐
│  Camada 3: Tokens de Componente                        │
│  --[componente]-[elemento]-[propriedade]-[estado]      │
│  Ex: --button-primary-bg, --card-surface-bg            │
└───────────────────────────▲────────────────────────────┘
                            │ (Referencia APENAS Semântico)
┌───────────────────────────┴────────────────────────────┐
│  Camada 2: Tokens Semânticos (Coração do Theming)      │
│  --[categoria]-[contexto/papel]-[estado]               │
│  :root (Dark Padrão)  |  .light (Alternância Usuário)  │
│  Ex: --color-background, --color-action-primary        │
└───────────────────────────▲────────────────────────────┘
                            │ (Mapeia valores brutos)
┌───────────────────────────┴────────────────────────────┐
│  Camada 1: Tokens Globais (Primitivos)                 │
│  [categoria]-[família]-[escala]                        │
│  Ex: --color-zinc-950, --color-emerald-500, --spacing-4│
│  Paleta bruta OKLCH, escalas de espaçamento e motion   │
└────────────────────────────────────────────────────────┘
```

> [!IMPORTANT]
> **A Regra de Ouro da Governança:**
> **NUNCA PULE A CAMADA SEMÂNTICA.**
> Um componente ou token de componente NUNCA deve referenciar diretamente um token primitivo (ex: `bg-zinc-900` ou `var(--color-blue-600)` no botão). Tokens de componentes apontam para tokens semânticos; os tokens semânticos apontam para primitivos e se adaptam conforme o tema ativo.

---

## 2. As 3 Camadas de Tokens

### Camada 1: Tokens Globais (Primitivos)
São valores brutos, estáticos e puramente descritivos. **Não possuem significado semântico nem intenção de uso em interface**. Constituem a biblioteca de materiais básicos da aplicação.

* **Convenção Estrutural:** `[categoria]-[família]-[escala]`
* **Cores (OKLCH):**
  O Tailwind v4 adota nativamente o espaço de cor **OKLCH** (`oklch(L C H)`), pois garante **uniformidade perceptiva de luminosidade**:
  * `L` (Lightness): 0% (preto absoluto) a 100% (branco absoluto).
  * `C` (Chroma): Saturação/pureza da cor.
  * `H` (Hue): Ângulo na roda de cores (0 a 360).
* **Escalas:**
  * Cores: `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950`.
  * Espaçamento: Base modular (ex: `0.25rem`, `0.5rem`, `1rem`, `1.5rem`).
  * Raio de Borda: Escala geométrica (`sm`, `md`, `lg`, `xl`, `full`).
  * Motion: Duração e curvas bézier de aceleração.

#### Exemplo em CSS:
```css
/* Primitivos Globais */
:root {
  /* Cores Primitivas - Paleta Neutra (Zinc) em OKLCH */
  --color-zinc-50:  oklch(0.985 0.002 247.8);
  --color-zinc-100: oklch(0.967 0.003 264.5);
  --color-zinc-200: oklch(0.920 0.004 286.3);
  --color-zinc-300: oklch(0.871 0.006 286.3);
  --color-zinc-400: oklch(0.705 0.015 286.1);
  --color-zinc-500: oklch(0.552 0.016 285.9);
  --color-zinc-600: oklch(0.442 0.017 285.8);
  --color-zinc-700: oklch(0.370 0.013 285.8);
  --color-zinc-800: oklch(0.274 0.006 286.0);
  --color-zinc-900: oklch(0.210 0.006 285.9);
  --color-zinc-950: oklch(0.141 0.005 285.8);

  /* Cores Primitivas - Brand / Primary (Amber/Orange) */
  --color-brand-400: oklch(0.750 0.160 55.0);
  --color-brand-500: oklch(0.680 0.190 48.0);
  --color-brand-600: oklch(0.580 0.180 42.0);

  /* Cores Primitivas - Feedback */
  --color-emerald-500: oklch(0.696 0.170 162.5);
  --color-rose-500:    oklch(0.645 0.246 16.4);
  --color-amber-500:   oklch(0.769 0.188 70.1);

  /* Espaçamentos Primitivos */
  --spacing-1: 0.25rem;  /* 4px */
  --spacing-2: 0.5rem;   /* 8px */
  --spacing-3: 0.75rem;  /* 12px */
  --spacing-4: 1rem;     /* 16px */
  --spacing-6: 1.5rem;   /* 24px */
  --spacing-8: 2rem;     /* 32px */
  --spacing-12: 3rem;    /* 48px */

  /* Raios de Borda Primitivos */
  --radius-sm: 0.375rem; /* 6px */
  --radius-md: 0.5rem;   /* 8px */
  --radius-lg: 0.75rem;  /* 12px */
  --radius-full: 9999px;

  /* Motion Primitivos */
  --duration-instant: 50ms;
  --duration-fast: 150ms;
  --duration-normal: 250ms;
  --duration-slow: 400ms;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  --ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-spring: cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
```

---

### Camada 2: Tokens Semânticos (Theming & Intent)
Expressam **propósito e intenção de design**, desacoplando o significado do valor físico.
Esta é a camada que gerencia a transição de temas:

* **Convenção Estrutural:** `--[categoria]-[contexto/papel]-[estado]`
* **Tema Principal (Padrão): DARK THEME**
  O `:root` define diretamente as cores para o modo escuro, pois este é o tema base do aplicativo.
* **Tema Secundário: LIGHT THEME**
  A classe `.light` redefine as variáveis semânticas para a estética clara quando o usuário clica no botão de alternância.

#### Subcategorias Semânticas:
1. **Surfaces (Superfícies):** `--color-surface-base`, `--color-surface-card`, `--color-surface-overlay`
2. **Text / Foreground:** `--color-text-primary`, `--color-text-muted`, `--color-text-inverse`
3. **Actions (Ações Interativas):** `--color-action-primary`, `--color-action-primary-hover`, `--color-action-destructive`
4. **Borders & Rings:** `--color-border-subtle`, `--color-border-strong`, `--color-ring-focus`
5. **States (Estados de Feedback):** `--color-state-success`, `--color-state-warning`, `--color-state-error`
6. **Spacing Semântico:** `--space-content-gap`, `--space-card-padding`, `--space-section-gap`

#### Exemplo em CSS:
```css
/* DARK THEME (Tema Principal / Padrão) */
:root {
  /* Surfaces */
  --color-background:        var(--color-zinc-950);
  --color-surface-card:      var(--color-zinc-900);
  --color-surface-overlay:   var(--color-zinc-800);

  /* Typography / Foreground */
  --color-text-primary:      var(--color-zinc-50);
  --color-text-muted:        var(--color-zinc-400);
  --color-text-subtle:       var(--color-zinc-500);

  /* Actions */
  --color-action-primary:         var(--color-brand-500);
  --color-action-primary-hover:   var(--color-brand-400);
  --color-action-destructive:     var(--color-rose-500);

  /* Borders */
  --color-border-subtle:     oklch(1 0 0 / 10%);
  --color-border-strong:     var(--color-zinc-700);
  --color-ring-focus:        var(--color-brand-500);

  /* Feedback */
  --color-state-success:     var(--color-emerald-500);
  --color-state-warning:     var(--color-amber-500);
  --color-state-error:       var(--color-rose-500);

  /* Layout / Spacing Semântico */
  --space-card-padding:      var(--spacing-6);
  --space-input-padding-x:   var(--spacing-4);
  --space-input-padding-y:   var(--spacing-2);
}

/* LIGHT THEME (Ativado sob demanda via classe .light) */
.light {
  /* Surfaces */
  --color-background:        var(--color-zinc-50);
  --color-surface-card:      oklch(1 0 0); /* Branco puro */
  --color-surface-overlay:   var(--color-zinc-100);

  /* Typography / Foreground */
  --color-text-primary:      var(--color-zinc-900);
  --color-text-muted:        var(--color-zinc-600);
  --color-text-subtle:       var(--color-zinc-400);

  /* Actions */
  --color-action-primary:         var(--color-brand-600);
  --color-action-primary-hover:   var(--color-brand-500);
  --color-action-destructive:     var(--color-rose-500);

  /* Borders */
  --color-border-subtle:     var(--color-zinc-200);
  --color-border-strong:     var(--color-zinc-300);
  --color-ring-focus:        var(--color-brand-600);
}
```

---

### Camada 3: Tokens de Componente
Tokens específicos para as propriedades de um componente e suas variantes. **Eles consomem EXCLUSIVAMENTE tokens semânticos**, garantindo isolamento de cada bloco de UI.

* **Convenção Estrutural:** `--[componente]-[elemento]-[propriedade]-[estado]`
* **Exemplos:**
  * `--button-primary-bg`: Fundo do botão variante primária.
  * `--button-primary-bg-hover`: Hover do botão primário.
  * `--card-base-radius`: Raio de borda do container card.
  * `--input-field-border`: Borda padrão do campo de input.
  * `--input-field-border-focus`: Borda em estado de foco.

#### Exemplo em CSS:
```css
/* Tokens de Componente */
:root {
  /* Button - Variante Primary */
  --button-primary-bg:           var(--color-action-primary);
  --button-primary-bg-hover:     var(--color-action-primary-hover);
  --button-primary-text:         var(--color-zinc-950);
  --button-radius:               var(--radius-md);
  --button-transition:           all var(--duration-fast) var(--ease-out);

  /* Card */
  --card-bg:                     var(--color-surface-card);
  --card-border:                 var(--color-border-subtle);
  --card-radius:                 var(--radius-lg);
  --card-padding:                var(--space-card-padding);

  /* Input */
  --input-bg:                    var(--color-surface-card);
  --input-border:                var(--color-border-subtle);
  --input-border-focus:          var(--color-ring-focus);
  --input-radius:                var(--radius-md);
}
```

---

## 3. Integração com Tailwind CSS v4 (CSS-First)

No Tailwind v4, toda a configuração que antes ficava em arquivos JavaScript (`tailwind.config.js`) é substituída pela diretiva `@theme` dentro da folha de estilo.

### Registro via `@theme` e `@theme inline`

Para que as variáveis semânticas gerem utilitários nativos do Tailwind (como `bg-background`, `text-text-primary`, `border-border-subtle`, `rounded-button`), declaramos o mapeamento dentro de `globals.css`:

```css
@import "tailwindcss";

/* Mapeamento de tokens semânticos para utilitários do Tailwind v4 */
@theme inline {
  --color-background: var(--color-background);
  --color-surface-card: var(--color-surface-card);
  --color-surface-overlay: var(--color-surface-overlay);

  --color-text-primary: var(--color-text-primary);
  --color-text-muted: var(--color-text-muted);

  --color-action-primary: var(--color-action-primary);
  --color-action-primary-hover: var(--color-action-primary-hover);
  --color-action-destructive: var(--color-action-destructive);

  --color-border-subtle: var(--color-border-subtle);
  --color-border-strong: var(--color-border-strong);
  --color-ring-focus: var(--color-ring-focus);

  --radius-button: var(--button-radius);
  --radius-card: var(--card-radius);

  --ease-spring: var(--ease-spring);
}
```

Dessa forma, o compilador do Tailwind v4 gera automaticamente classes otimizadas em tempo de compilação:
* `bg-background`
* `bg-surface-card`
* `text-text-primary`
* `text-text-muted`
* `border-border-subtle`
* `rounded-button`

---

## 4. Estrutura de Arquivos Recomendada

Para escalabilidade corporativa, modularizamos a declaração de estilos preservando a centralização no CSS global:

```
src/
├── app/
│   ├── globals.css           # Arquivo principal (@import "tailwindcss", tokens e variantes)
│   └── layout.tsx            # Inclusão da classe base e atributos de tema
├── styles/ (Opcional para projetos maiores)
│   ├── tokens/
│   │   ├── primitives.css    # Camada 1: Cores OKLCH, motion, escalas brutas
│   │   └── semantic.css      # Camada 2: :root (dark) e .light
│   └── components.css        # Camada 3: Mapeamento de botões, inputs, cards
```

---

## 5. Exemplo de Implementação em Componentes React

Utilizando `class-variance-authority` (CVA) de forma 100% segura contra quebras:

```tsx
import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-focus disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // Usa as classes geradas a partir dos tokens semânticos
        primary: "bg-action-primary text-zinc-950 hover:bg-action-primary-hover",
        destructive: "bg-action-destructive text-zinc-50 hover:opacity-90",
        outline: "border border-border-subtle bg-transparent text-text-primary hover:bg-surface-overlay",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-button",
        md: "h-10 px-4 text-sm rounded-button",
        lg: "h-12 px-6 text-base rounded-button",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
```

---

## 6. Checklist de Validação do Desenvolvedor

Antes de comitar qualquer alteração visual, valide:
1. [ ] **Verificação de Camada:** O componente consome tokens semânticos ou de componente? *(Nunca primitivo direto)*
2. [ ] **Dark Mode Nativo:** A tela renderiza perfeitamente no `:root` sem necessidade de ativar classes adicionais?
3. [ ] **Light Mode Suportado:** Ao adicionar a classe `.light` no elemento raiz (`<html className="light">`), todas as superfícies e contrastes invertem com perfeição?
4. [ ] **Zero Valores Arbitrários:** Não foram adicionados hexadecimais brutos (`#...`) ou medidas arbitrárias (`h-[37px]`, `rounded-[5px]`).
5. [ ] **CSS-First Tailwind v4:** Nenhuma regra depende de `tailwind.config.js`.
