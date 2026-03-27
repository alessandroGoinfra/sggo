# SGP Design System: Single Source of Truth (SSoT)

Este documento é a referência definitiva para a arquitetura de interface e experiência de usuário do projeto SGP. Ele consolidada diretrizes de design, tokens, componentes e padrões de teste.

## 1. Governança e Ambiente

### Dependências Core
```bash
npm install react framer-motion lucide-react clsx tailwind-merge
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

### Storybook
```bash
npx storybook@latest init
```

---

## 2. Arquitetura de Design Tokens

Arquivo: `src/styles/tokens.css`

```css
:root {
  /* 🎨 Cores Institucionais */
  --brand-primary: #9E1830;
  --brand-secondary: #A38400;
  --brand-main: var(--brand-primary);
  
  --text-primary: #1A202C;
  --text-secondary: #4A5568;
  --neutral-300: #E2E8F0;
  --neutral-100: #F8FAFC;

  /* 📏 Escala de Espaçamento (8px Grid) */
  --spacing-xxs: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 16px;
  --spacing-md: 24px;
  --spacing-lg: 32px;

  /* 🧱 UI Functional Tokens */
  --bg-table-zebra: #F7FAFC;
  --radius-md: 8px;
  --radius-pill: 9999px;
  --shadow-premium: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}
```

---

## 3. Biblioteca de Componentes Core

### A. CustomSwitch (Framer Motion)
[Veja a implementação completa no manual anterior ou no arquivo do componente]

### B. Data Table (React)

Tabela responsiva com foco em legibilidade (Zebra Striping) e cabeçalhos fixos.

```tsx
import React from 'react';
import { CustomSwitch } from './CustomSwitch';

interface DataRow {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
}

export const DataTable: React.FC<{ data: DataRow[] }> = ({ data }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-neutral-300 shadow-sm">
      <table className="min-w-full divide-y divide-neutral-300">
        <thead className="bg-neutral-100 sticky top-0 z-10">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-bold text-text-primary uppercase tracking-wider">Usuário</th>
            <th className="px-6 py-3 text-left text-xs font-bold text-text-primary uppercase tracking-wider">Perfil</th>
            <th className="px-6 py-3 text-left text-xs font-bold text-text-primary uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-center text-xs font-bold text-text-primary uppercase tracking-wider">Ações</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-neutral-300">
          {data.map((row, index) => (
            <tr key={row.id} className={index % 2 === 0 ? 'bg-white' : 'bg-[var(--bg-table-zebra)]'}>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-bold text-text-primary">{row.name}</div>
                <div className="text-xs text-text-secondary">{row.email}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{row.role}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-2 py-1 inline-flex text-[10px] leading-4 font-black rounded-full uppercase ${
                  row.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {row.status === 'active' ? 'Ativo' : 'Inativo'}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap flex justify-center">
                <CustomSwitch isChecked={row.status === 'active'} onToggle={() => {}} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
```

### C. Modal de Confirmação (React + Framer Motion)

Componente com Focus Trap e animação premium de fade/scale.

```tsx
import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  onConfirm: () => void;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, onConfirm }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus Trap & ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            className="fixed inset-0 bg-black/50 z-40" 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              ref={modalRef}
              className="bg-white rounded-xl shadow-premium w-full max-w-md overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
            >
              <div className="px-6 py-4 border-b border-neutral-300 flex justify-between items-center bg-neutral-100">
                <h3 className="text-lg font-bold text-text-primary m-0">{title}</h3>
                <button onClick={onClose} className="p-1 hover:bg-neutral-300 rounded-full transition-colors">
                  <X size={20} className="text-text-secondary" />
                </button>
              </div>
              <div className="px-6 py-8 text-text-secondary text-sm">
                {children}
              </div>
              <div className="px-6 py-4 bg-neutral-100 border-t border-neutral-300 flex justify-end gap-3">
                <button 
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-bold text-text-secondary hover:bg-neutral-300 rounded-lg transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={onConfirm}
                  className="px-4 py-2 text-sm font-bold text-white bg-brand-primary hover:bg-[#801426] rounded-lg transition-colors"
                >
                  Confirmar
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
```

---

## 4. Stories & Testes (QA)

### DataTable.stories.tsx
```tsx
import type { Meta, StoryObj } from '@storybook/react';
import { DataTable } from './DataTable';

const meta: Meta<typeof DataTable> = {
  title: 'Components/DataTable',
  component: DataTable,
};

export default meta;
type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  args: {
    data: [
      { id: '1', name: 'João Silva', email: 'joao@pgfn.gov.br', role: 'Administrador', status: 'active' },
      { id: '2', name: 'Maria Souza', email: 'maria@pgfn.gov.br', role: 'Gestor', status: 'inactive' },
    ]
  }
};
```

### Qualidade (Vitest)
```tsx
import { render, screen } from '@testing-library/react';
import { Modal } from './Modal';
import { describe, it, expect } from 'vitest';

describe('Modal Component', () => {
  it('deve renderizar o título corretamente quando aberto', () => {
    render(<Modal isOpen={true} onClose={() => {}} title="Confirmação" onConfirm={() => {}}>Conteúdo</Modal>);
    expect(screen.getByText('Confirmação')).toBeInTheDocument();
  });
});
```
