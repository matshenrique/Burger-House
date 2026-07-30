# 🍔 Burger House — Landing Page

Landing page moderna e totalmente responsiva para uma hamburgueria artesanal, desenvolvida com foco em conversão de clientes, boas práticas de UI/UX e organização de código. Projeto criado para compor portfólio de desenvolvimento Front-end.

![status](https://img.shields.io/badge/status-conclu%C3%ADdo-brightgreen)
![license](https://img.shields.io/badge/license-MIT-blue)

## 📸 Preview

> Substitua os placeholders abaixo por screenshots reais do projeto rodando (desktop e mobile) antes de publicar no seu portfólio.

| Desktop | Mobile |
| --- | --- |
| `docs/preview-desktop.png` | `docs/preview-mobile.png` |

## ✨ Sobre o projeto

O **Burger House** é uma landing page de uma página só (one-page), pensada para uma hamburgueria artesanal apresentar sua marca, cardápio e diferenciais, guiando o visitante até a ação principal: fazer um pedido. O layout usa uma paleta escura com contraste em vermelho e âmbar, remetendo à chapa quente e ao fogo do preparo artesanal.

## 🚀 Tecnologias

- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- JavaScript (sem TypeScript)
- CSS puro organizado por componente
- [React Icons](https://react-icons.github.io/react-icons/)

## 🧩 Funcionalidades

- Navbar fixa, com efeito ao rolar a página e menu hambúrguer responsivo no mobile
- Hero com chamada principal, estatísticas e selo animado de qualidade
- Seção "Sobre" com cards de diferenciais (ingredientes frescos, produção artesanal, entrega rápida)
- Cardápio com 6 hambúrgueres, cada um com imagem, descrição, preço e botão "Adicionar" com feedback visual
- Seção de avaliações com depoimentos, foto, nome e estrelas
- Call-to-action final com botão de pedido via WhatsApp
- Footer com logo, redes sociais e direitos autorais
- Botão flutuante de "voltar ao topo"
- Animações suaves ao rolar a tela (scroll reveal), respeitando `prefers-reduced-motion`
- Scroll suave entre seções
- Lazy loading em todas as imagens
- Componentes reutilizáveis e código comentado

## 📁 Estrutura de pastas

```
src/
├── assets/
├── components/
│   ├── Navbar/
│   │   ├── Navbar.jsx
│   │   └── Navbar.css
│   ├── Hero/
│   ├── About/
│   ├── Menu/
│   ├── Testimonials/
│   ├── CTA/
│   ├── Footer/
│   └── ScrollTop/
├── hooks/
│   ├── useReveal.js
│   └── useScrollPosition.js
├── App.jsx
├── main.jsx
└── index.css
```

Cada componente possui seu próprio arquivo `.jsx` e `.css`, mantendo os estilos isolados e o código organizado.

## ▶️ Como executar

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/burger-house.git

# Acesse a pasta do projeto
cd burger-house

# Instale as dependências
npm install

# Rode o projeto em ambiente de desenvolvimento
npm run dev
```

O projeto ficará disponível em `http://localhost:5173`.

### Outros comandos

```bash
npm run build     # gera a versão de produção na pasta dist/
npm run preview   # serve a build de produção localmente
```

## 🎨 Paleta de cores

| Cor | Hex |
| --- | --- |
| Fundo | `#121212` |
| Vermelho | `#E63946` |
| Amarelo | `#F4A261` |
| Branco | `#F8F9FA` |
| Cinza | `#6C757D` |

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Desenvolvido como projeto de portfólio, aplicando boas práticas de React, UI/UX e responsividade.
