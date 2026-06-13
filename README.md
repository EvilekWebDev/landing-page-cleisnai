# Cleisnai — Engenharia Ambiental e Sanitária

Landing page profissional para Cleisnai, Engenheira Ambiental e Sanitarista, com foco em consultoria e regularização ambiental para empresas e produtores rurais.

## ✨ Stack

- **HTML5** semântico
- **CSS3** vanilla (com variáveis CSS)
- **JavaScript** vanilla (vanilla JS, sem dependências externas)
- **Mobile-first**, 100% responsivo
- Sem build tools, sem frameworks, sem CDN obrigatórios

## 📁 Estrutura de Pastas

```
/
├── index.html                # Página principal (HTML semântico)
├── README.md                 # Este arquivo
├── css/
│   ├── reset.css             # Reset/normalização cross-browser
│   ├── variables.css         # Cores, fontes, espaçamentos, tokens
│   ├── base.css              # Tipografia, body, container, animações
│   ├── components.css        # Botões, cards, formulários, flutuante
│   ├── layout.css            # Header, footer, grids
│   └── sections.css          # Hero, Sobre, Serviços, Diferenciais...
├── js/
│   ├── main.js               # Inicialização, ano automático
│   ├── menu.js               # Menu mobile (hambúrguer)
│   ├── scroll.js             # Scroll spy + animações on-scroll
│   └── form.js               # Validação e envio do formulário
└── assets/
    ├── images/               # Imagens estáticas (fotos, OG image)
    └── icons/                # Ícones SVG (favicon, etc.)
```

## 🚀 Como Usar

### Local
Basta abrir o arquivo `index.html` no navegador, ou servir a pasta com qualquer servidor estático:

```bash
# Python 3
python -m http.server 8000

# Node (caso tenha npx)
npx serve .

# Acesse: http://localhost:8000
```

### Publicação
Faça upload de **todos os arquivos e pastas** para qualquer serviço de hospedagem estática:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Hospedagem compartilhada (Hostinger, Locaweb, etc.)

## 🛠️ Manutenção e Personalização

### Trocar cores e identidade visual
Edite **apenas** o arquivo `css/variables.css`. As variáveis `--color-primary`, `--color-secondary`, etc. são usadas em todo o site.

```css
:root {
    --color-primary: #1b8754;       /* verde principal */
    --color-secondary: #1a5f7a;     /* azul principal */
    --color-accent: #f4a300;        /* cor de destaque */
    /* ... */
}
```

### Trocar fontes
1. Altere as importações no `<head>` do `index.html` (Google Fonts).
2. Atualize `--font-heading` e `--font-body` em `variables.css`.

### Editar conteúdo
Todo o conteúdo está no `index.html` dentro de seções claramente comentadas. Procure por `SEÇÃO HERO`, `SEÇÃO SOBRE`, etc.

### Configurar WhatsApp e e-mail
O número já está configurado como **+55 71 9719-9720** (`https://wa.me/557197199720`). Para alterar, basta substituir essa string em todos os arquivos do projeto (`index.html`).

Formato: `55` (Brasil) + DDD + número, sem espaços. Exemplo: `5511999999999`.

Substitua `contato@cleisnai.com.br` pelo e-mail real.

### Configurar envio do formulário
Por padrão, `js/form.js` apenas simula o envio (`console.log`). Para produção, edite a função `submitForm()` em `js/form.js` e substitua o `setTimeout` por uma chamada `fetch()` ao seu backend ou serviço (Formspree, Getform, EmailJS, etc.).

Exemplo com **Formspree**:
```javascript
function submitForm(data) {
    return fetch('https://formspree.io/f/SEU_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(r => r.ok ? r.json() : Promise.reject(r));
}
```

### Imagens
- Coloque a foto da Cleisnai em `assets/images/sobre.jpg` (recomendado: 800x1000px, otimizada).
- Coloque a imagem Open Graph em `assets/images/og-image.jpg` (recomendado: 1200x630px).
- Use ferramentas como [TinyPNG](https://tinypng.com) ou [Squoosh](https://squoosh.app) para otimizar.

## ♿ Acessibilidade

- HTML semântico (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<nav>`).
- `alt` descritivo em todas as imagens.
- `aria-label` em botões com ícone.
- Foco visível em todos os elementos interativos.
- Suporte a `prefers-reduced-motion`.
- Navegação completa por teclado (Tab, Esc, Enter).

## 🔍 SEO

- Meta tags básicas (title, description, keywords).
- Open Graph + Twitter Card (compartilhamento em redes sociais).
- Estrutura semântica que facilita crawling.
- `loading="lazy"` em imagens abaixo da dobra.
- Linguagem HTML `lang="pt-BR"`.

## 📱 Responsividade

- **Mobile-first**: o CSS base já é otimizado para telas pequenas.
- Breakpoints principais:
  - `768px` — tablets e celulares grandes
  - `1024px` — tablets horizontais e desktops
  - `480px` — celulares muito pequenos

## 📞 Contato do desenvolvedor
Em caso de dúvidas sobre o código, basta abrir uma issue ou entrar em contato com quem desenvolveu o site.

---

© Cleisnai Engenharia Ambiental e Sanitária — todos os direitos reservados.
