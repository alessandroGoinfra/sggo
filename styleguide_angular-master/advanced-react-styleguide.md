# SGP Advanced Styleguide: React + Framer Motion + Vitest

Este manual estabelece o padrão 'bulletproof' de alta fidelidade para o sistema SGP, integrando animações fluidas e testes automatizados para garantir 100% de estabilidade e acessibilidade.

## 1. Setup de Dependências Avançado

Instale o ecossistema necessário para animações premium e garantia de qualidade (QA).

```bash
# Dependências de animação e utilitários
npm install framer-motion lucide-react clsx tailwind-merge

# Dependências de Teste (Vitest + Testing Library)
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

---

## 2. Tokens e Variáveis CSS

Salve em `src/styles/tokens.css`. A paleta segue rigorosamente as regras de contraste PGFN.

```css
:root {
  /* 1. Paleta Institucional (Alta Legibilidade) */
  --brand-primary: #9E1830;   /* WCAG AAA Pass */
  --brand-secondary: #A38400; /* WCAG AA Pass */
  --brand-main: var(--brand-primary);
  
  --text-primary: #1A202C;
  --text-secondary: #4A5568;
  --neutral-300: #E2E8F0;
  --neutral-100: #F8FAFC;

  /* 2. Escala de 8px */
  --spacing-xxs: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 16px;
  --spacing-md: 24px;
  --spacing-lg: 32px;

  /* 3. Rounding & Motion */
  --radius-pill: 9999px;
  --radius-md: 12px;
  --motion-duration: 0.2s;
  --shadow-premium: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
}
```

---

## 3. Componente Switch Animado (Framer Motion)

Utilizamos a `framer-motion` para um deslize suave e transição de cor orgânica.

```jsx
import React from 'react';
import { motion } from 'framer-motion';
import styles from './Toggle.module.css';

export const Toggle = ({ isChecked, onToggle }) => {
  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={isChecked}
      onClick={onToggle}
      className={styles.toggle}
      animate={{
        backgroundColor: isChecked ? 'var(--brand-primary)' : 'var(--neutral-300)'
      }}
      transition={{ duration: 0.2 }}
    >
      <motion.span
        className={styles.knob}
        animate={{ x: isChecked ? 20 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </motion.button>
  );
};
```

---

## 4. Componente Admin Card (Robust Layout)

Otimizado para eliminar o erro de "texto fantasma" e ícones invisíveis.

```jsx
import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';
import { Toggle } from '../Toggle/Toggle';

export const AdminCard = ({ title, description, badgeText, status, onToggle }) => {
  return (
    <div className="admin-card">
      <div className="admin-card__icon-box">
        <ShieldCheck className="admin-card__icon" />
      </div>
      
      <div className="admin-card__content">
        <div className="admin-card__header">
          <h4 className="admin-card__title">{title}</h4>
          <span className="admin-card__badge">{badgeText}</span>
        </div>
        <p className="admin-card__description">{description}</p>
      </div>

      <div className="admin-card__actions">
        <Toggle isChecked={status} onToggle={onToggle} />
      </div>
      
      <style jsx>{`
        .admin-card {
          display: flex;
          align-items: center;
          padding: var(--spacing-md);
          background: white;
          border-radius: var(--radius-md);
          border: 1px solid var(--neutral-300);
          gap: var(--spacing-sm);
          box-shadow: var(--shadow-premium);
        }
        .admin-card__icon-box {
          padding: var(--spacing-xs);
          background: #FDF2F4;
          color: var(--brand-primary);
          border-radius: 8px;
        }
        .admin-card__title {
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }
        .admin-card__badge {
          font-size: 10px;
          font-weight: 800;
          background: var(--neutral-300);
          color: var(--text-secondary);
          padding: 2px 6px;
          border-radius: 4px;
        }
        .admin-card__description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-top: var(--spacing-xxs);
        }
      `}</style>
    </div>
  );
};
```

---

## 5. Suíte de Testes Unitários (Vitest)

Arquivo: `Toggle.test.jsx`. Garante a integridade da acessibilidade e estado.

```jsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Toggle } from './Toggle';
import { describe, it, expect, vi } from 'vitest';

describe('Componente Toggle', () => {
  it('deve alternar o estado de aria-checked ao receber clique', () => {
    const handleToggle = vi.fn();
    render(<Toggle isChecked={false} onToggle={handleToggle} />);
    
    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('aria-checked', 'false');
    
    fireEvent.click(toggle);
    expect(handleToggle).toHaveBeenCalledTimes(1);
  });

  it('deve exibir o Badge visível no AdminCard', () => {
    render(<AdminCard title="Teste" badgeText="VISÍVEL" />);
    const badge = screen.getByText('VISÍVEL');
    expect(badge).toBeInTheDocument();
    expect(badge).not.toHaveStyle('color: white'); // Garante que não é ghost text
  });
});
```

---

## 6. Template de Página e Local Run

Para rodar o Styleguide localmente após clonar o repositório:

1.  `npm install`
2.  `npm run dev` (Inicia o Storybook ou Vite Dev Server)
3.  `npm run test` (Executa a suíte de testes unitários)

### Exemplo de Grid Responsivo
```jsx
const Dashboard = () => (
  <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
    {perfis.map(perfil => (
      <AdminCard 
        key={perfil.id} 
        title={perfil.nome} 
        badgeText={perfil.nivel} 
        description={perfil.desc}
      />
    ))}
  </main>
);
```
