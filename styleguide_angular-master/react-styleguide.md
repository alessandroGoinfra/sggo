# SGP React Design System: Technical Documentation

Como Senior Frontend Engineer, este manual descreve a implementação técnica do Design System SGP em um ambiente React, focando em acessibilidade, componentização e performance.

## 1. Guia de Setup

### Instalação de Dependências
Para garantir a manipulação eficiente de classes e ícones consistentes, instale os seguintes pacotes:

```bash
# Instalação via npm
npm install lucide-react clsx tailwind-merge

# Instalação via yarn
yarn add lucide-react clsx tailwind-merge
```

### Estrutura de Pastas Sugerida
Mantenha a organização atômica para facilitar a manutenção e escalabilidade:

```text
/src
  /components
    /Toggle
      Toggle.jsx
      Toggle.module.css
    /AdminCard
      AdminCard.jsx
      AdminCard.module.css
  /styles
    /tokens
      tokens.css
  App.js
```

---

## 2. Design Tokens (CSS Variables)

Arquivo: `/src/styles/tokens/tokens.css`

Este arquivo centraliza a verdade visual do sistema. Utilizamos a escala de 8px e a paleta obrigatória com conformidade WCAG.

```css
:root {
  /* 1. Cores Institucionais (Paleta Obrigatória) */
  --brand-primary: #9E1830;   /* WCAG AAA Pass */
  --brand-secondary: #A38400; /* WCAG AA Pass */
  --brand-main: var(--brand-primary);
  
  --text-primary: #1A202C;
  --text-secondary: #4A5568;
  --neutral-300: #E2E8F0;
  
  /* 2. Escala de Espaçamento (8px Grid) */
  --spacing-xxs: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 16px;
  --spacing-md: 24px;
  --spacing-lg: 32px;

  /* 3. Rounding & Shadows */
  --radius-md: 8px;
  --radius-pill: 9999px;
  --shadow-subtle: 0 1px 2px 0 rgba(0, 0, 0, 0.05);

  /* 4. Switch Config */
  --switch-width: 44px;
  --switch-height: 24px;
  --switch-knob-size: 20px;
}
```

---

## 3. Componente Switch (Toggle)

Componente acessível e performático utilizando **CSS Modules** para evitar vazamento de escopo.

### `Toggle.jsx`
```jsx
import React, { useState } from 'react';
import styles from './Toggle.module.css';

export const Toggle = ({ initialChecked = false, onChange }) => {
  const [isChecked, setIsChecked] = useState(initialChecked);

  const handleToggle = () => {
    const newState = !isChecked;
    setIsChecked(newState);
    if (onChange) onChange(newState);
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isChecked}
      className={styles.toggle}
      onClick={handleToggle}
    >
      <span className={styles.knob} />
    </button>
  );
};
```

### `Toggle.module.css`
```css
.toggle {
  width: var(--switch-width);
  height: var(--switch-height);
  background-color: var(--neutral-300);
  border-radius: var(--radius-pill);
  border: none;
  position: relative;
  cursor: pointer;
  transition: background-color 0.2s ease;
  padding: 0;
  flex-shrink: 0;
}

.toggle[aria-checked="true"] {
  background-color: var(--brand-primary);
}

.knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: var(--switch-knob-size);
  height: var(--switch-knob-size);
  background: white;
  border-radius: 50%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

.toggle[aria-checked="true"] .knob {
  transform: translateX(20px);
}
```

---

## 4. Componente Admin Card

Correção de legibilidade: o badge utiliza cores sólidas com contraste aprovado.

### `AdminCard.jsx`
```jsx
import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Toggle } from '../Toggle/Toggle';
import styles from './AdminCard.module.css';

export const AdminCard = ({ title, description, badgeText, onToggle }) => {
  return (
    <div className={styles.card}>
      <div className={styles.iconContainer}>
        <ShieldCheck className={styles.icon} />
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <h3 className={styles.title}>{title}</h3>
          <span className={styles.badge}>{badgeText}</span>
        </div>
        <p className={styles.description}>{description}</p>
      </div>

      <div className={styles.actions}>
        <Toggle onChange={onToggle} />
      </div>
    </div>
  );
};
```

### `AdminCard.module.css`
```css
.card {
  display: flex;
  align-items: center;
  padding: var(--spacing-md);
  background: white;
  border: 1px solid var(--neutral-300);
  border-radius: var(--radius-md);
  gap: var(--spacing-sm);
  transition: box-shadow 0.2s ease;
}

.card:hover {
  box-shadow: var(--shadow-subtle);
}

.iconContainer {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #FDF2F4; /* Primary Tint */
  border-radius: var(--radius-md);
  color: var(--brand-primary);
  flex-shrink: 0;
}

.icon { width: 24px; height: 24px; }

.content { flex: 1; }

.header {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-xxs);
}

.title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.badge {
  font-size: 10px;
  font-weight: 700;
  background-color: var(--neutral-300);
  color: var(--text-secondary);
  padding: 2px 8px;
  border-radius: 4px;
  text-transform: uppercase;
}

.description {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
  margin: 0;
}
```

---

## 5. Exemplo de Implementação (App.js)

```jsx
import React from 'react';
import { AdminCard } from './components/AdminCard/AdminCard';
import './styles/tokens/tokens.css';

const App = () => {
  const cards = [
    { id: 1, title: 'Adm. Regional', badge: 'PGFN/PRFN1', desc: 'Controle total da unidade.' },
    { id: 2, title: 'Gestor Local', badge: 'NACIONAL', desc: 'Permissão de leitura e auditoria.' },
    { id: 3, title: 'Auditor Externo', badge: 'LIMITADO', desc: 'Acesso restrito a logs específicos.' }
  ];

  return (
    <div style={{ padding: 'var(--spacing-lg)', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <header style={{ marginBottom: 'var(--spacing-lg)' }}>
        <h1 style={{ color: 'var(--brand-primary)', fontWeight: 700, fontSize: '2rem' }}>Styleguide React SGP</h1>
      </header>
      
      <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: 'var(--spacing-md)' }}>
        {cards.map(card => (
          <AdminCard 
            key={card.id}
            title={card.title}
            badgeText={card.badge}
            description={card.desc}
            onToggle={(state) => console.log(`Card ${card.id} changed to: ${state}`)}
          />
        ))}
      </main>
    </div>
  );
};

export default App;
```

> [!IMPORTANT]
> **Nota de Acessibilidade:** Nunca utilize cinza claro (`#CCCCCC` ou similar) sobre fundo branco. O token `--text-secondary` (#4A5568) deve ser o limite mínimo de contraste para textos de apoio.
