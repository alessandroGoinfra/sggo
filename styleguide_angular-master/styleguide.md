# SGP Project Styleguide & Technical Documentation

Este manual fornece todas as diretrizes técnicas para configurar e desenvolver componentes seguindo o Design System do SGP (Sistema de Gestão de Perfis).

## 1. Guia de Instalação

### Dependências Necessárias
Para manter a consistência visual e a acessibilidade, o projeto utiliza as seguintes bibliotecas:
- **Ícones:** [Lucide Icons](https://lucide.dev/) (para SVG leves e semânticos).
- **Tipografia:** [Inter](https://fonts.google.com/specimen/Inter) (fonte padrão do sistema).
- **Utilitários:** [Tailwind CSS](https://tailwindcss.com/) (opcional, para layouts responsivos) e `tailwind-merge` (para evitar conflitos de classes).

### Comandos de Configuração
```bash
# Instalação das dependências via npm
npm install lucide-react tailwind-merge

# Instalação via yarn
yarn add lucide-react tailwind-merge
```

---

## 2. Dicionário de Tokens (CSS Variables)

Salve as variáveis abaixo no arquivo principal de estilos (ex: `tokens.css` ou `variables.css`) para garantir que o espaçamento e as cores sejam seguidos à risca.

```css
:root {
  /* 1. Cores Globais (Paleta Obrigatória) */
  --brand-primary: #9E1830;   /* WCAG AAA Pass */
  --brand-secondary: #A38400; /* WCAG AA Pass */
  --brand-main: var(--brand-primary);
  
  --text-primary: #1A202C;
  --text-secondary: #4A5568;
  --neutral-300: #E2E8F0;
  --feedback-success: #10B981;
  --feedback-error: #EF4444;

  /* 2. Espaçamento (8px Grid Scale) */
  --spacing-xxs: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 16px;
  --spacing-md: 24px;
  --spacing-lg: 32px;

  /* 3. Superfícies e Bordas */
  --bg-card: #ffffff;
  --border-color: var(--neutral-300);
  --bg-icon-container: #FDF2F4; /* Light tint of primary */
  --radius-md: 0.5rem;
  --radius-pill: 9999px;
  --shadow-subtle: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

  /* 4. Configuração do Switch */
  --switch-width: 44px;
  --switch-height: 24px;
  --switch-knob-size: 20px;
  --switch-bg-off: var(--neutral-300);
  --switch-bg-on: var(--brand-primary);
  --switch-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}
```

---

## 3. Biblioteca de Componentes (Código Vivo)

### A. Card de Administrador
Este componente utiliza BEM (Block Element Modifier) e garante que o contraste seja preservado.

#### HTML
```html
<div class="admin-card">
  <div class="admin-card__icon-container">
    <i data-lucide="shield-check" class="admin-card__icon"></i>
  </div>
  
  <div class="admin-card__content">
    <div class="admin-card__header">
      <h3 class="admin-card__title">Administrador Regional</h3>
      <span class="admin-card__badge">UNIDADE ADMINISTRATIVA</span>
    </div>
    <p class="admin-card__description">
      Controle administrativo e operacional restrito à unidade regional e órgãos vinculados.
    </p>
  </div>

  <div class="admin-card__actions">
    <button type="button" role="switch" aria-checked="true" class="ui-switch" onclick="handleToggle(this)">
      <span class="ui-switch__knob"></span>
    </button>
  </div>
</div>
```

#### CSS
```css
.admin-card {
  display: flex;
  align-items: center;
  padding: var(--spacing-md);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  gap: var(--spacing-sm);
  transition: box-shadow 0.2s;
}

.admin-card:hover {
  box-shadow: var(--shadow-subtle);
}

.admin-card__icon-container {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-icon-container);
  border-radius: var(--radius-md);
  color: var(--brand-primary);
  flex-shrink: 0;
}

.admin-card__icon { width: 24px; height: 24px; }

.admin-card__content { flex: 1; }

.admin-card__header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-xxs);
}

.admin-card__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.admin-card__badge {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.admin-card__description {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
}
```

### B. Switch (Toggle) Padrão 'Pill-shaped'
Garante feedback visual imediato e acessibilidade via ARIA.

#### CSS
```css
.ui-switch {
  width: var(--switch-width);
  height: var(--switch-height);
  background-color: var(--switch-bg-off);
  border-radius: var(--radius-pill);
  border: none;
  position: relative;
  cursor: pointer;
  transition: background-color 0.2s;
  padding: 0;
  flex-shrink: 0;
}

.ui-switch[aria-checked="true"] {
  background-color: var(--switch-bg-on);
}

.ui-switch__knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: var(--switch-knob-size);
  height: var(--switch-knob-size);
  background: white;
  border-radius: 50%;
  box-shadow: var(--switch-shadow);
  transition: transform 0.2s;
}

.ui-switch[aria-checked="true"] .ui-switch__knob {
  transform: translateX(20px);
}
```

#### JavaScript
```javascript
function handleToggle(button) {
  const isChecked = button.getAttribute('aria-checked') === 'true';
  button.setAttribute('aria-checked', !isChecked);
  
  // Logic for API calls or state updates goes here
  console.log(`Switch state changed to: ${!isChecked}`);
}
```

---

## 4. Template de Implementação Responsiva

Exemplo de uso prático dentro de um grid:

```html
<main class="grid-container">
  <section class="admin-grid">
    <!-- Componente Card de Administrador -->
    <div class="admin-card">
       <!-- Conteúdo do card aqui... -->
    </div>
  </section>
</main>

<style>
.grid-container {
  padding: var(--spacing-lg);
  max-width: 1200px;
  margin: 0 auto;
}

.admin-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-md);
}
</style>
```

---

## 5. Instruções de Manutenção

Para adicionar novos componentes:
1.  **Nomenclatura (BEM):** Use o padrão `.block__element--modifier`.
2.  **Uso de Tokens:** Sempre utilize `var(--token-name)` em vez de valores "hardcoded".
3.  **Acessibilidade:** Certifique-se de usar `aria-` attributes para componentes interativos.
4.  **Grid:** Mantenha todos os alinhamentos dentro da escala de 8px definida nos tokens de espaçamento.
