# Manual de Integração: Componentes PGFN Styleguide (Angular)

Este guia descreve como instalar e utilizar os componentes do Styleguide em um novo projeto Angular, utilizando as mesmas tecnologias e padrões (Angular Signals, Standalone Components, Tailwind CSS e Lucide Icons).

---

## 1. Pré-requisitos e Tecnologias

Certifique-se de que o seu projeto de destino possua as seguintes tecnologias instaladas:

*   **Angular 17+** (com suporte a Signals e Componentes Standalone)
*   **Tailwind CSS 3.4+** 
*   **Lucide Icons**

---

## 2. Configuração do Tailwind CSS

Para que os componentes tenham as cores e espaçamentos institucionais da PGFN, você deve configurar o arquivo `tailwind.config.js` do seu projeto com os tokens do Styleguide:

```javascript
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
    "./src/app/components/**/*.{ts,html}"
  ],
  darkMode: 'class', // Ativa suporte a modo escuro via classe .dark
  theme: {
    extend: {
      colors: {
        "brand-primary": "#9E1830",    // Vinho PGFN
        "brand-secondary": "#A38400",  // Dourado PGFN
        "brand-blue": "#00274B",       // Azul Institucional
        "text-primary": "#1A202C",
        "text-secondary": "#4A5568",
        "background-dark": "#221015",
      },
      boxShadow: {
        'premium': '0 20px 40px rgba(0,0,10,0.05), 0 1px 3px rgba(0,0,0,0.05)',
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
```

---

## 3. Configuração do Lucide Icons

No `styleguide_angular`, os ícones são carregados via script global no `index.html`. Adicione a seguinte linha no seu `<head>`:

```html
<!-- src/index.html -->
<script src="https://unpkg.com/lucide@latest"></script>
```

Para garantir que os ícones sejam renderizados após o Angular atualizar o DOM, recomenda-se criar um pequeno helper ou utilizar o `lucide.createIcons()` nos hooks de ciclo de vida (`ngAfterViewInit` ou `AfterViewChecked`):

```typescript
// Exemplo de refresh de ícones
declare var lucide: any;
// ... no componente ...
ngAfterViewChecked() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
}
```

---

## 4. Passo a Passo: Rodando em Desenvolvimento (Dev Mode)

Siga este roteiro para testar os componentes em um novo projeto rapidamente:

### Passo 1: Instalação de Dependências
No seu projeto destino, instale o Tailwind CSS (se ainda não tiver):
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Passo 2: Sincronizar Tokens de Design
Copie a configuração do `tailwind.config.js` descrita na **Seção 2** deste manual para garantir as cores e sombras.

### Passo 3: Adicionar Lucide ao index.html
Adicione o script no `<head>` do seu `src/index.html`:
```html
<script src="https://unpkg.com/lucide@latest"></script>
```

### Passo 4: Copiar a Pasta de Componentes
1. Navegue até `c:\UI\styleguide_angular\src\app\components\cursos-cards`.
2. Copie os arquivos desejados para a pasta `src/app/shared/components/pgfn/` do seu novo projeto.

### Passo 5: Registrar e Testar
No seu `app.component.ts` (ou o que estiver rodando):
1. Adicione o componente copiado ao array `imports`.
2. Adicione a tag no template.
3. Execute o comando:
```bash
npm start
```

---

## 5. Instalando os Componentes (Modo Avançado)

1.  Crie uma pasta em seu projeto: `src/app/shared/components/pgfn/`.
2.  Copie os arquivos `.ts` dos componentes desejados do repositório do Styleguide (ex: `cursos-trilha-card.ts`, `admin-card.ts`).
3.  No componente onde deseja utilizá-los, importe-os no array `imports`:

```typescript
import { Component } from '@angular/core';
import { CursosTrilhaCardComponent } from './shared/components/pgfn/cursos-trilha-card';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CursosTrilhaCardComponent], // <-- Importação aqui
  template: `
    <app-cursos-trilha-card 
      title="Agilidade no Serviço Público"
      description="Como aplicar metodologias ágeis..."
      [eventsCount]="12"
      [hoursCount]="45"
      gradient="from-emerald-500/20 to-teal-500/10"
      iconColor="text-emerald-500"
    />
  `
})
export class DashboardComponent {}
```

---

## 5. Padronização Institucional

*   **Acessibilidade:** Utilize sempre tags semânticas dentro dos componentes.
*   **Modo Escuro:** Todos os componentes suportam o prefixo `dark:`. Tenha certeza de que seu app gerencia o tema alternando a classe `dark` no elemento `html`.
*   **Fontes:** Recomenda-se o uso da fonte **Inter** (Google Fonts) para manter a fidelidade visual.

---

**Dúvidas ou Suporte:** Entre em contato com a equipe de Design - ESTRUTURA CGTI.
