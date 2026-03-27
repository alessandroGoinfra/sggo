# 🏛️ PGFN Styleguide - Design System Reference

> Documentação e base histórica visual da Procuradoria-Geral da Fazenda Nacional.

Este repositório contém a base visual original (HTML/CSS) que serve como fundação para o ecossistema de design da PGFN. Ele é a referência oficial para garantir a consistência de marca, tipografia e componentes em todos os sistemas da instituição.

---

## 🚀 Como Iniciar

### Opção 1: Localmente
Para visualizar o styleguide sem instalar nada, basta abrir o arquivo `index.html` em qualquer navegador moderno.

### Opção 2: Docker (Recomendado)
Se você possui o Docker instalado, pode rodar o styleguide em um servidor Nginx isolado:

**Via Docker Compose:**
```bash
docker-compose up --build
```

**Via Docker CLI:**
```bash
docker build -t pgfn-styleguide .
docker run -d -p 8080:80 --name styleguide pgfn-styleguide
```
Após iniciar, acesse: [http://localhost:8080](http://localhost:8080)

---

## 📂 Estrutura do Projeto

- **`index.html`**: Portal principal do styleguide.
- **`pages/`**: Catálogo de componentes e exemplos de páginas (docs, login, layouts).
- **`css/`**: Variáveis CSS (tokens) e estilos globais.
- **`assets/`**: Recursos visuais, logos e ícones.
- **`src/`**: Lógica de navegação e scripts de suporte.

---

## 🛠️ Tecnologias
- **HTML5** Semântico
- **Tailwind CSS** (via CDN para prototipagem rápida)
- **Lucide Icons**
- **Nginx** (Docker)

---

## 🔗 Relacionado
Para a implementação moderna baseada em **React** e **Storybook**, consulte o projeto centralizado no diretório `ds/`.

---

**© 2026 PGFN - Equipe de Design & UX**

