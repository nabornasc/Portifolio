# Reestruturação do portfólio — dezembro de 2026

Registro do processo de reestruturação feito em 12/12/2026: o diagnóstico, as
decisões, o que mudou em cada arquivo, como foi verificado e o que ficou em
aberto. O objetivo do portfólio não mudou: apresentar os projetos, com uma
página-vitrine para cada um.

## 1. Pedido

- Refazer a landing page do projeto 06, **Mods State of Decay 2**
  (`projetos/sod2.html`), porque a página atual não agradava.
- Público: **jogadores e recrutadores, com o mesmo peso**.
- Visual: **identidade própria**, diferente das outras vitrines.
- Escopo: **otimizar o repositório inteiro**, sem mudar o objetivo dele.
- Registrar todo o processo em Markdown no repositório (este arquivo).

## 2. Diagnóstico da página antiga

A página antiga tinha bom conteúdo técnico. Os problemas estavam na
estrutura e na manutenção.

| # | Problema | Onde |
| --- | --- | --- |
| 1 | A quantidade de mods era diferente em cada lugar: "oito" na `meta description` e no parágrafo de abertura, "quinze" no botão e nos títulos. | `projetos/sod2.html` |
| 2 | O card da página inicial ainda falava do "Backpack Plus v2 e Trunk Plus" e de "mais de 300 downloads". | `index.html` |
| 3 | Publicar um mod exigia editar uns 7 lugares: o card no HTML, o array `MODS` no `nexus.js`, a meta, o lead, "quinze" em 4 pontos e o card do index. Por isso os textos ficavam desatualizados. | `sod2.html`, `nexus.js`, `index.html` |
| 4 | Hierarquia invertida: 15 cards iguais em fila logo no topo, e os números (a melhor prova social) quase no fim. | `sod2.html` |
| 5 | Os mods não tinham categorias. | `sod2.html` |
| 6 | Só o Backpack e o Trunk tinham detalhe técnico. HUD Plus (C++) e os testes com OCR ficavam num parágrafo. | `sod2.html` |
| 7 | A página não sabia com quem falava: os cards falavam com o jogador, as seções técnicas com o recrutador. | `sod2.html` |
| 8 | "Comunidade" e "Limites" liam como relatório; os limites ficavam longe dos mods a que se referiam. | `sod2.html` |

### Diagnóstico do resto do repositório

| # | Problema | Onde |
| --- | --- | --- |
| 9 | As vitrines do Arandu, da Calculadora de ésteres, do Navegador e do motorGrafico tinham o **mesmo CSS copiado** (341 linhas cada); só os tokens de cor mudavam. Uma correção precisava ser feita 4 vezes. | `projetos/*/css/style.css` |
| 10 | O tema escuro da página inicial era aplicado no `<body>` depois que a página aparecia (piscava), enquanto as vitrines o aplicavam no `<html>` antes. | `index.html`, `js/main.js`, `css/style.css` |
| 11 | O slideshow usava `inline-block` e deslocava 103% para compensar o espaço entre os slides. O número de slides estava fixo no código, e o slideshow ignorava `prefers-reduced-motion`. | `js/main.js`, `css/style.css` |
| 12 | A `transition` do `.botao-projeto` tinha uma declaração quebrada (`border-color: 280ms ease;` em vez de `, border-color 280ms ease`), então a borda não animava. | `css/style.css` |
| 13 | O logo de 512×512 em PNG (392 KB) era exibido num círculo de 8rem. | `img/android-chrome-512x512.png` |
| 14 | A página inicial não tinha `meta description`, o título era "Meu Portfolio", as imagens do slideshow não tinham texto alternativo e o botão de tema não tinha nome acessível. | `index.html` |

## 3. Decisões

1. **Dados num `.js`, não num `.json`.** O `mods.js` define
   `window.SOD2`. Com `fetch` de um `.json`, a página quebraria ao ser aberta
   direto do disco (`file://`), e o README promete que abrir o `index.html`
   basta.
2. **O catálogo é montado no navegador.** Assim, a quantidade de mods, os
   filtros, os totais e os cards saem todos do `mods.js`. Sem JavaScript, um
   `<noscript>` leva ao perfil no Nexus Mods.
3. **Nenhuma contagem escrita à mão.** O "quinze" agora sai de
   `mods.length`, por extenso. O card do index diz "mais de 3 mil downloads",
   que continua verdade quando o número cresce.
4. **Os limites ficam dentro do card do mod** (um `<details>` "Limitação"),
   e não numa seção separada.
5. **A página fala com os dois públicos logo depois do topo:** dois blocos,
   "Se você joga" e "Se você avalia meu trabalho", cada um com um atalho para a
   seção que interessa (o catálogo ou os bastidores).
6. **Identidade própria, sempre escura.** A vitrine dos mods não segue o
   tema claro/escuro do portfólio e não usa o `css/vitrine.css`. As outras
   vitrines continuam iguais.
7. **Nenhum fato novo.** Todo texto técnico da página nova saiu da página
   antiga, do README ou da API do Nexus Mods.
8. **Ícones e capas continuam no Nexus Mods** (hotlink), como antes, para não
   pesar o repositório.

## 4. O que mudou

### Vitrine dos mods de State of Decay 2

| Arquivo | Mudança |
| --- | --- |
| `projetos/sod2.html` | Reescrita. Ordem: topo com o fundo do Creator Menu e o painel de números ao vivo; faixa de sinalização; blocos para os dois públicos; catálogo com filtros e ordenação; bastidores (4 casos: inventário em páginas, contador do porta-malas, HUD gerado por código, testes no jogo); pipeline em 5 etapas com as ferramentas; comunidade; rodapé com o aviso de marca. Ganhou link "Pular para o conteúdo", Open Graph e `theme-color`. |
| `projetos/sod2/css/style.css` | Reescrito. Paleta: fundo `#0d0f0b`, texto cor de osso `#ebe7da`, destaque âmbar `#f0a63a`, verde de rádio `#9ccf4f` para "ao vivo", laranja `#e07a4f` para limitações. Fontes: Barlow Condensed (títulos), Barlow (texto) e JetBrains Mono (rótulos), do Google Fonts. Tem grão de filme em SVG, layout pensado primeiro para o celular e respeita `prefers-reduced-motion`. |
| `projetos/sod2/js/mods.js` | Novo. Fonte única: dados do jogo, links, categorias, os 15 mods (id, nome, categoria, resumo, capa, limitação) e a última cópia dos números (12/12/2026). |
| `projetos/sod2/js/app.js` | Novo. Substitui o `nexus.js`. Monta os números, os filtros, a ordenação e os cards (com `createElement`/`textContent`, sem `innerHTML`). Depois busca o CSV de estatísticas e a API GraphQL v2 do Nexus Mods e atualiza a página; se falhar, mostra a cópia salva e avisa. |
| `projetos/sod2/js/nexus.js` | Removido (a lógica foi para o `app.js`). |

Categorias:

| Categoria | Mods |
| --- | --- |
| Inventário | Backpack Plus v3, Pockets Plus |
| Veículos | Trunk Plus, HUD Plus |
| Base | Facility Plus, Outposts Plus, Enclaves Plus, Infirmary Beds, Safezone Plus |
| Mundo e sobrevivência | Mission Timers Plus, Companion AI Plus, Loot Balance, Bigger Hordes, Light Plus |
| Ferramentas | Creator Menu |

### Resto do repositório

| Arquivo | Mudança |
| --- | --- |
| `css/vitrine.css` | Novo. A base comum das vitrines, extraída do CSS que estava copiado. O botão principal usa o token `--gradiente`. |
| `projetos/{arandue,calculadora-de-ester,navegador,motor}/css/style.css` | Passaram de 341 linhas para 14 a 18: só os tokens de cor de cada vitrine. O do Arandu usava `--roxo`/`--roxo-claro`; agora usa `--destaque`/`--destaque-claro`, como os outros. |
| `projetos/{arandue,calculadora-de-ester,navegador,motor}.html` | Carregam `../css/vitrine.css` antes do próprio `style.css`. |
| `index.html` | `lang="pt-BR"`, título "Nabor N Silva · Portfólio Dev", `meta description`, script no `<head>` que aplica o tema antes da página aparecer, texto alternativo e dimensões nas imagens do slideshow, botão de tema com `type`, `aria-label` e `aria-pressed`, e o card do projeto 06 atualizado. |
| `js/main.js` | Reescrito: o tema vai no `<html>` (como nas vitrines), o número de slides vem do DOM, o deslocamento é de 100%, o slideshow para com `prefers-reduced-motion`, e o `localStorage` fica num `try/catch` (navegação privada). |
| `css/style.css` | Seletores `body.dark` viraram `html.dark body`; o slideshow usa `flex`; a `transition` quebrada do `.botao-projeto` foi corrigida; o slideshow entra na regra de `prefers-reduced-motion`; o fundo do card da calculadora agora é WebP. |
| `img/logo.webp` | Novo: o logo em 256×256 WebP (6 KB), no lugar de `img/android-chrome-512x512.png` (392 KB), que foi removido. |
| `img/calc-preview.webp` | Novo: 6 KB, no lugar de `img/calc-preview.png` (64 KB), que foi removido. |
| `README.md` | Descrição da vitrine dos mods, a base comum das vitrines, a árvore de pastas, como rodar com servidor local e o link para este registro. |

Saldo: as 5 folhas de estilo das vitrines antigas somavam cerca de 1.770
linhas; as 4 que seguem o padrão agora somam cerca de 400 (base + tokens).
As imagens da página inicial ficaram cerca de 450 KB mais leves.

## 5. Verificação

Feita num servidor local (`python -m http.server`) e no Chrome:

- `node --check` em `app.js`, `mods.js` e `main.js`: sem erro de sintaxe.
- Vitrine dos mods: carregou os 15 cards e 6 filtros (Todos 15, Inventário 2,
  Veículos 2, Base 5, Mundo e sobrevivência 5, Ferramentas 1). O título ficou
  "quinze mods". O painel mostrou **15 mods, 3.162 downloads, 11.429
  visualizações e 61 endorsements**, e o aviso "Ao vivo do Nexus Mods". O
  filtro "Base" mostrou "Mostrando 5 de 15 mods em Base".
- Largura de 375 px (iframe): sem rolagem horizontal na vitrine nem na página
  inicial.
- As 4 vitrines que agora usam `vitrine.css`: em cada uma e nos dois temas,
  `--fundo`, `--destaque`, `--cartao`, o gradiente do botão principal e o fundo
  do `body` ficaram iguais aos valores antigos. O motorGrafico não tem botão
  principal.
- Página inicial: o botão de tema troca para escuro, grava `tema=escuro`,
  marca `aria-pressed="true"`, e o tema continua depois de recarregar, sem
  piscar.

## 6. Como publicar um mod novo

1. Em `projetos/sod2/js/mods.js`, acrescente um objeto no fim de `mods`:
   ```js
   {
     id: 1860,                       // número na URL do Nexus Mods
     nome: "Nome do Mod",
     categoria: "base",              // uma das chaves de `categorias`
     resumo: "Uma frase, em português.",
     capa: "https://staticdelivery.nexusmods.com/mods/2433/images/...",
     limite: "Opcional: o que o mod não faz ou com o que conflita.",
     numeros: { downloads: 0, views: 0, endorsements: 0, versao: "1.0.0" },
   },
   ```
2. Pronto: a contagem, os filtros, os totais e o card se atualizam. O
   `app.js` busca os números do mod novo no Nexus Mods (um mod recém-publicado
   pode demorar a entrar no CSV; até lá, vale a cópia salva).
3. De vez em quando, atualize os `numeros` e o `numerosEm` com os valores do
   dia, para que a cópia salva não fique muito para trás.

## 7. Em aberto

- **Compatibilidade entre o Backpack Plus e o Trunk Plus.** A página antiga
  dizia que os mods "funcionam juntos: cada um mexe em arquivos diferentes do
  jogo", mas também dizia que **os dois** substituem o `character.uasset`. A
  frase saiu da página nova até isso ser esclarecido. Se o Trunk Plus já inclui
  a mochila em páginas (a captura dele mostra "BACKPACK 1/2"), vale dizer isso
  nos dois cards.
- **Capturas próprias para o HUD Plus e o Creator Menu.** Hoje o caso 03 usa a
  capa do Nexus. Uma captura do HUD no jogo e uma do menu aberto deixariam os
  bastidores mais fortes.
- **Botão de tema nas outras vitrines.** Elas seguem o tema escolhido na
  página inicial, mas não têm botão próprio.
