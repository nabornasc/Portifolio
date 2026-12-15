# Vitrines e página inicial — dezembro de 2026

Registro da atualização das páginas que não são a calculadora, feita em
15/12/2026. A referência foi a vitrine de State of Decay 2
(`projetos/sod2.html`): estrutura, acessibilidade, metadados e cuidado visual.
O objetivo não foi copiar a identidade escura da SOD2, e sim o nível de
acabamento. Cada projeto continua com a própria paleta e o próprio conteúdo.

## 1. Pedido

- Atualizar a página inicial e as vitrines do Arandu, da Calculadora de ésteres,
  do Navegador e do motorGrafico com base na SOD2.
- Preservar a identidade de cada projeto.
- Não alterar `projetos/calculadora.html` nem os CSS/JS da calculadora.
- Documentar, commitar e verificar o deploy no GitHub Pages.

## 2. Diagnóstico

| # | Problema | Onde |
| --- | --- | --- |
| 1 | Só a SOD2 tinha atalho "Pular para o conteúdo" e `main` com `id`. Nas outras páginas, o leitor de tela não tinha um destino explícito. | `index.html`, `projetos/*.html` |
| 2 | As vitrines tinham um único link "Voltar ao portfólio" no topo, fora da largura do conteúdo e sem uma ação principal ao lado. | `projetos/*.html` |
| 3 | Os metadados sociais estavam incompletos: a maioria das páginas não tinha `og:image`, `twitter:card`, `canonical`, `author` nem `theme-color`. | `index.html`, `projetos/*.html` |
| 4 | Não havia `robots.txt` nem `sitemap.xml`. | raiz |
| 5 | O rodapé da página inicial era só um `<hr>`; não havia link de contato. | `index.html` |
| 6 | O título ainda era "Meu Portfolio", sem acento, e o botão de tema tinha um rótulo genérico. | `index.html` |
| 7 | As imagens não tinham `decoding="async"` (a SOD2 também não tinha). | todas as páginas |
| 8 | `css/vitrine.css` não tinha estilos para atalho de acessibilidade, barra de topo nem texto só para leitores de tela. | `css/vitrine.css` |
| 9 | O link "Ver resultados" do motorGrafico é uma âncora interna, mas não havia `scroll-behavior` nem `scroll-padding-top`. | `css/vitrine.css` |
| 10 | A calculadora continua sem `meta description`, sem `<h1>` e sem atalho de acessibilidade. Ficou fora do escopo por pedido. | `projetos/calculadora.html` |

## 3. Decisões

1. **A SOD2 é referência de estrutura, não de visual.** Ela continua sempre
   escura e com CSS próprio; as outras vitrines seguem com `css/vitrine.css`
   mais os tokens de cor de cada projeto.
2. **O que é comum vai para a base.** Atalho, barra de topo, utilitário para
   leitores de tela e rolagem suave entraram em `css/vitrine.css`; o atalho e o
   rodapé da página inicial entraram em `css/style.css`.
3. **Cada vitrine ganhou uma barra de topo com uma ação principal.** O link
   "Portfólio" fica à esquerda; à direita, a ação que faz sentido para o
   projeto: demo ao vivo (Arandu), abrir simulador (ésteres), ver código
   (Navegador) e ver resultados (motorGrafico, âncora interna).
4. **O rodapé continua com o link de volta.** A barra de topo não substitui o
   rodapé; ela só deixa a navegação visível sem precisar rolar até o fim.
5. **Metadados completos e imagem 1200×630.** Cada página ganhou `canonical`,
   `author`, `theme-color`, Open Graph e Twitter Card. As imagens de
   compartilhamento foram geradas a partir das capturas que já existiam, em
   JPEG 1200×630.
6. **Nenhum contato inventado.** O rodapé da página inicial ganhou só o GitHub
   (`https://github.com/nabornasc`), que é o endereço verificado no remoto do
   repositório. LinkedIn e e-mail ficaram de fora porque não há URL confirmada
   no projeto.
7. **A calculadora não foi tocada.** O `sitemap.xml` inclui a página da
   calculadora porque ela é pública, mas nenhum arquivo dela foi alterado.
8. **Nenhum fato novo.** Os textos das vitrines e da página inicial não foram
   reescritos; a mudança é de estrutura, navegação, metadados e acabamento.

## 4. O que mudou

| Arquivo | Mudança |
| --- | --- |
| `index.html` | Atalho "Pular para o conteúdo"; `<main id="conteudo">`; `author`, `theme-color`, `canonical`, Open Graph e Twitter Card; título "Meu Portfólio"; botão de tema com rótulo que muda entre "Ativar tema claro" e "Ativar tema escuro"; ícone do tema com `width`/`height`; rodapé com GitHub; `decoding="async"` nas imagens. |
| `css/style.css` | Estilos do atalho `.pular` (com foco visível nos dois temas) e do rodapé `.rodape`. |
| `js/main.js` | O botão de tema também atualiza `aria-label` conforme o tema atual. |
| `css/vitrine.css` | Utilitário `.visualmente-oculto`; atalho `.pular`; barra `.topo`; rolagem suave com `scroll-padding-top`; `scroll-behavior: auto` em `prefers-reduced-motion`. |
| `projetos/arandue.html` | Metadados completos; atalho; barra de topo com "Portfólio" e "Demo ao vivo"; `main id="conteudo"`; `decoding="async"`. |
| `projetos/calculadora-de-ester.html` | O mesmo padrão, com a ação "Abrir simulador". |
| `projetos/navegador.html` | O mesmo padrão, com a ação "Ver código". |
| `projetos/motor.html` | O mesmo padrão, com a ação "Ver resultados" apontando para `#titulo-godot`. |
| `projetos/sod2.html` | Só metadados: `author`, `canonical`, `og:locale`, `og:site_name`, `og:url`, `og:image:alt`, `twitter:card` e `decoding="async"` nas imagens. O visual e o conteúdo não mudaram. |
| `img/og/` | Cinco imagens novas em JPEG 1200×630: `portfolio.jpg` (54 KB, a página inicial), `arandue.jpg` (62 KB, o painel do Arandu), `calculadora-de-ester.jpg` (78 KB), `navegador.jpg` (37 KB) e `motor.jpg` (48 KB). |
| `robots.txt` | Novo. Libera o site e aponta para o sitemap. |
| `sitemap.xml` | Novo. As sete URLs públicas, incluindo a calculadora. |
| `README.md` | Link do site publicado e referência a este registro e ao registro da calculadora. |
| `docs/VITRINES_2026-12.md` | Este arquivo. |
| `docs/CALCULADORA_AJUSTES_2026-12.md` | Código e explicações da calculadora, sem alterar os arquivos dela. |

### Detalhes da barra de topo

| Página | Ação à direita |
| --- | --- |
| Arandu Gestão | `Demo ao vivo` → `https://arandu-gestao.vercel.app` |
| Calculadora de ésteres | `Abrir simulador` → `https://nabornasc.github.io/calculadora-de-ester/` |
| Navegador Web Simplificado | `Ver código` → `https://github.com/nabornasc/navegador-rs` |
| motorGrafico | `Ver resultados` → `#titulo-godot` |
| Página inicial | Sem barra de topo; o rodapé tem o link do GitHub. |

Os links externos abrem em nova aba com `rel="noopener noreferrer"` e um texto
só para leitores de tela avisando disso.

## 5. Verificação

Feita antes do commit, em 15/12/2026:

- **Checklist estático** em Python nas 7 páginas HTML: 0 erros. O script
  confere IDs duplicados, destinos de `aria-labelledby`/`aria-describedby`,
  âncoras internas, links e assets locais com maiúsculas/minúsculas exatas,
  `url()` dos CSS, `alt`/`width`/`height`/`decoding` das imagens,
  `target="_blank"` com `rel=noopener`, `meta description`, `theme-color`,
  canonical e Open Graph. Os 4 avisos restantes são imagens acima da dobra sem
  `loading="lazy"`, o que é intencional.
- **Sintaxe JavaScript:** `node --check` em `js/main.js`, nos scripts da SOD2 e
  nos scripts da calculadora: todos OK.
- **Servidor local + Chrome/Playwright:** capturas em 1440×1000 e 390×844, nos
  temas claro e escuro. A barra de topo, o rodapé, o atalho de foco e o rodapé
  da página inicial foram conferidos visualmente.
- **Sem rolagem horizontal** em 390 px e 320 px nas 6 páginas públicas
  verificadas (a calculadora ficou fora por não ter sido alterada).
- **Atalho de acessibilidade:** com `Tab`, o primeiro foco é "Pular para o
  conteúdo" na página inicial e nas vitrines; o link fica visível e com
  contraste alto.
- **Calculadora em cópia temporária:** 13 testes automatizados passaram e o
  navegador confirmou `2 + 3 = 5`, `200 + 10%` seguido de `5` resultando em
  `205`, apagar `-7` resultando em `0` e `4 * 6 Enter = 24` pelo teclado. Os
  arquivos reais da calculadora não foram alterados; o código está em
  `docs/CALCULADORA_AJUSTES_2026-12.md`.
- **Deploy:** conferido depois do push, com URL em maiúsculas
  (`https://nabornasc.github.io/Portifolio/`) e query de cache. O caminho em
  minúsculas continua retornando 404, como esperado no GitHub Pages.

## 6. Em aberto

- **Calculadora:** falta `meta description`, `<h1>`, atalho de acessibilidade e
  metadados sociais em `projetos/calculadora.html`. Ficou fora do escopo; as
  correções de código estão no outro documento.
- **Botão de tema nas vitrines:** elas seguem o tema salvo pela página inicial,
  mas ainda não têm um botão próprio. É uma melhoria possível para quem entra
  direto em uma vitrine.
- **Contato:** o rodapé da página inicial tem só o GitHub. LinkedIn e e-mail
  podem entrar quando houver URLs confirmadas.
- **Imagem social da SOD2:** continua sendo a capa remota do Nexus Mods. Uma
  imagem local 1200×630 deixaria o compartilhamento independente do Nexus.
- **Lighthouse:** não foi rodado nesta passagem. A verificação foi estática,
  com servidor local, capturas e testes de rolagem.
