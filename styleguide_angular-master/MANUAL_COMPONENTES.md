# Manual de Uso: Componentes PGFN em Angular

Este manual detalha como integrar e utilizar os componentes do **Styleguide PGFN** em qualquer outro projeto Angular (v17+).

---

## 1. Configuração do Ambiente de Destino
Para que os componentes mantenham a identidade visual oficial da PGFN, o projeto de destino precisa de uma configuração mínima de **Tailwind CSS**.

### Passo A: Tailwind CSS & Plugins
Certifique-se de que as seguintes dependências estão no seu `package.json`:

```bash
npm install -D tailwindcss @tailwindcss/forms @tailwindcss/container-queries
```

### Passo B: Configuração do Tailwind (`tailwind.config.js`)
Adicione as cores e tokens institucionais:

```javascript
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "brand-primary": "#9E1830",   // Vinho PGFN
        "brand-secondary": "#A38400", // Dourado PGFN
        "background-dark": "#221015", // Fundo Dark institucional
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries'),
  ],
}
```

---

## 2. Estilos Globais e Tokens (CSS Variables)
Os componentes utilizam Variáveis CSS para facilitar mudanças de tema globais. Adicione estas definições ao seu `src/styles.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --brand-primary: #9E1830;
  --brand-secondary: #A38400;
  --border-color: #E2E8F0;
  --text-primary: #1A202C;
  --text-secondary: #4A5568;
  /* Consulte o arquivo styles.css completo para todos os tokens */
}
```

---

## 3. Ícones (Lucide)
No arquivo `src/index.html` do seu projeto, inclua o script dos ícones:

```html
<script src="https://unpkg.com/lucide@latest"></script>
```

---

## 4. Como Importar e Usar os Componentes

Como os componentes são **Standalone**, você não precisa de um `AppModule`. Basta importá-los diretamente no componente onde deseja usá-los.

### Exemplo: AdminCard (Cards de Estatística)
Localização sugerida: `src/app/components/admin-card/`

**No seu componente Angular:**
```typescript
import { AdminCardComponent } from './path/to/admin-card';

@Component({
  standalone: true,
  imports: [AdminCardComponent],
  template: `
    <app-admin-card 
      title="Acessos Totais" 
      value="12.450" 
      icon="activity" 
      badge="PGFN" 
      description="Dados sincronizados com o banco central">
    </app-admin-card>
  `
})
```

---

## 5. Exemplo de Uso: Custom Switch (Interruptor)
Ideal para formulários e configurações.

```html
<app-custom-switch 
  [isChecked]="valorBooleano" 
  (toggle)="seuMetodo($event)">
</app-custom-switch>
```

---

## 6. Dicas de Implementação
1. **Dark Mode**: Os componentes já possuem classes `dark:`. Se o seu projeto tiver a classe `.dark` no elemento `<html>`, eles mudarão de estilo automaticamente.
2. **Signals**: Estes componentes usam **Angular Signals** (`input()`). Recomendamos o uso do Angular 17+ para melhor performance.
3. **Fidelidade Visual**: O design utiliza a fonte **Inter**. Adicione-a ao seu projeto via Google Fonts no `index.html`.
