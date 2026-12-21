# Portfólio Dev — Nabor N Silva

> Um portfólio em construção, feito para transformar aprendizado em projetos
> reais — com código, criatividade e um toque de neon. ✨

**Site publicado:** [nabornasc.github.io/Portifolio](https://nabornasc.github.io/Portifolio/)

Este repositório reúne a evolução do meu portfólio pessoal e os projetos
apresentados nele:

- **Arandu Gestão** *(projeto em destaque, concluído)* — SaaS de gestão para
  MEIs, com orçamentos, vendas, estoque, compras, financeiro, CRM como central
  (linha do tempo de todos os setores e anexos), agenda, relatórios, histórico
  de alterações, manual com vídeos e assistente de IA no sistema e no Telegram
  que só grava depois da confirmação, multiempresa e com permissões por ação em
  grupos de acesso. O código fica em
  [nabornasc/arandu-gestao](https://github.com/nabornasc/arandu-gestao).
- **Minha Calculadora** — calculadora web, atualmente na versão **0.1**.
- **Calculadora de ésteres** *(projeto 03)* — simulador educacional que desenha
  a curva estimada de compostos e ésteres a partir de meia-vida, dose,
  intervalo e datas, com fonte e nível de evidência em cada parâmetro. Feito em
  Next.js, PostgreSQL e Prisma; a demo roda no
  [GitHub Pages](https://nabornasc.github.io/calculadora-de-ester/) e o código
  fica em [nabornasc/calculadora-de-ester](https://github.com/nabornasc/calculadora-de-ester).
- **Navegador Web Simplificado** *(projeto 04)* — projeto final de Estrutura de
  Dados: voltar e avançar com pilhas, histórico em lista encadeada e favoritos
  numa árvore binária de busca, com uma janela que desenha as estruturas. Feito
  em C com raylib e portado para Rust com egui; o código fica em
  [nabornasc/navegador-rs](https://github.com/nabornasc/navegador-rs).
- **motorGrafico** *(projeto 05, em andamento)* — estudo de um método para
  paralelizar o frame de um jogo sem perder estabilidade nem determinismo.
  Começou em C17 com pthreads: 8 casos de estudo medidos, um mini motor (ECS,
  job system com work stealing, grafo de tarefas) 2,2× mais rápido com 4
  executores num notebook de 2 núcleos, e a comparação com o 0 A.D., medido com
  e sem gráficos. Depois o motor foi portado para Rust (mesmo hash do mundo do
  C, bit a bit) e virou um plugin GDExtension para o Godot 4.8: num i5-12400
  com GTX 1650, 400 mil entidades cabem em 60 Hz dentro do Godot (quadro de
  22,5 para 13,4 ms), o desenho por frame cai de 9,43 para 0,44 ms mandando só
  a posição numa textura e fixando o AABB do MultiMesh, e a simulação fica
  3,38× mais rápida com 12 executores. O código é privado.
- **Mods State of Decay 2** *(projeto 06)* — dezesseis mods publicados no
  [Nexus Mods](https://www.nexusmods.com/profile/nabornasc/mods), todos para a
  versão 38.2 e feitos a partir dos arquivos do próprio jogo:
  [Backpack Plus v3](https://www.nexusmods.com/stateofdecay2/mods/1823) (todas as
  mochilas maiores e mais leves, com o inventário em páginas),
  [Trunk Plus](https://www.nexusmods.com/stateofdecay2/mods/1827) (porta-malas em
  dobro, reabastecer e reparar 2× mais rápido),
  [Facility Plus](https://www.nexusmods.com/stateofdecay2/mods/1837) (3 mods por
  facility e ações em páginas),
  [Pockets Plus](https://www.nexusmods.com/stateofdecay2/mods/1838) (bolso extra em
  mais especializações),
  [HUD Plus](https://www.nexusmods.com/stateofdecay2/mods/1839) (motor e lataria
  do carro no HUD),
  [Mission Timers Plus](https://www.nexusmods.com/stateofdecay2/mods/1840) (prazos
  de missão ×3),
  [Outposts Plus](https://www.nexusmods.com/stateofdecay2/mods/1844) (defesas e
  funções de facility nos outposts),
  [Companion AI Plus](https://www.nexusmods.com/stateofdecay2/mods/1845)
  (seguidores que atiram e reagem),
  [Enclaves Plus](https://www.nexusmods.com/stateofdecay2/mods/1846) (vizinhos que
  ficam ao recrutar e comércio em dobro),
  [Infirmary Beds](https://www.nexusmods.com/stateofdecay2/mods/1847) (camas em
  toda enfermaria),
  [Safezone Plus](https://www.nexusmods.com/stateofdecay2/mods/1848) (zona segura
  da base em tamanhos intermediários),
  [Loot Balance](https://www.nexusmods.com/stateofdecay2/mods/1849) (menos saque
  no mapa),
  [Bigger Hordes](https://www.nexusmods.com/stateofdecay2/mods/1850) (hordas
  maiores),
  [Light Plus](https://www.nexusmods.com/stateofdecay2/mods/1852) (lanterna e
  faróis mais fortes),
  [Creator Menu](https://www.nexusmods.com/stateofdecay2/mods/1853) (mod menu
  por teclado, com aba de gravação) e
  [Weapon Ratings Plus](https://www.nexusmods.com/stateofdecay2/mods/1891) (nota
  de 1 a 6 no ícone de cada arma). Feitos com UAssetGUI, JPEXS FFDec (P-code),
  repak, um kit de mod do Unreal 4.13 com C++ e testes automáticos no jogo em
  PowerShell com OCR. Tem também um
  [tópico no fórum do Nexus Mods](https://forums.nexusmods.com/topic/13550363-sod2-community-hub-mod-ideas-broken-mods-you-miss-and-your-own-mods/)
  para juntar os pedidos de mods da comunidade.

O objetivo é construir uma experiência simples, visual e funcional para
apresentar meus estudos em desenvolvimento web, registrando não apenas o
resultado final, mas também o processo por trás de cada etapa.

## Visão geral

O projeto possui sete experiências principais:

1. **Página inicial do portfólio** — uma apresentação pessoal com slideshow,
   alternância entre tema claro e escuro, o projeto em destaque e, logo abaixo,
   os outros projetos.
2. **Página-vitrine do Arandu Gestão** — apresenta o problema, as funcionalidades, a
   stack, os indicadores de qualidade e capturas de tela reais. Como o Arandu Gestão
   precisa de servidor e banco de dados, ele não roda no GitHub Pages: a página
   leva ao código e à [demo ao vivo](https://arandu-gestao.vercel.app).
3. **Minha Calculadora** — uma calculadora web com operações básicas, funções
   extras e interface neumórfica responsiva.
4. **Página-vitrine da Calculadora de ésteres** — apresenta o simulador, as
   telas, a stack e a situação do projeto. O sistema completo usa banco de
   dados, mas o simulador também foi exportado como site estático: o botão
   **Abrir o simulador** leva à versão que roda no GitHub Pages.
5. **Página-vitrine do Navegador Web Simplificado** — apresenta as telas, as
   estruturas de dados, a stack e os testes. É um aplicativo de computador,
   então a página leva ao código em Rust e à versão original em C.
6. **Página-vitrine do motorGrafico** — abre com os resultados mais recentes
   (o motor em Rust dentro do Godot: números, três gráficos de barras feitos em
   HTML e CSS, que seguem o tema, e as capturas dos modos de desenho), depois a
   ideia, o que o projeto faz, a stack, a primeira fase em C17 (gráficos e
   números) e os limites. O código é privado, então a página não tem link para
   ele.
7. **Página-vitrine dos mods de State of Decay 2** — tem identidade visual
   própria (sempre escura, em clima de sobrevivência) e fala com dois
   públicos: quem joga e quem avalia o trabalho. Traz um painel com os números
   ao vivo do Nexus Mods, o catálogo com filtro por categoria e ordenação, os
   bastidores de quatro problemas resolvidos (inventário em páginas, contador
   do porta-malas em P-code, HUD gerado em C++, testes no jogo com OCR), o
   pipeline do arquivo do jogo ao Nexus Mods e o retorno da comunidade. Tudo
   sai de um arquivo só, `projetos/sod2/js/mods.js`: publicar um mod novo é
   acrescentar um objeto nele. Os downloads, as visualizações e os
   endorsements são buscados ao vivo (CSV público de estatísticas e API
   GraphQL v2, sem chave); se a busca falhar, a página mostra a última cópia
   salva em `mods.js` e avisa.

Na página inicial, cada projeto tem um cartão interativo com a imagem do próprio
projeto como fundo, efeito de vidro e neon. O Arandu Gestão usa o cartão grande, em
roxo; a calculadora usa a versão compacta, em ciano, logo abaixo, e a
Calculadora de ésteres usa a mesma versão compacta em verde-água, com descrição,
e o Navegador Web Simplificado usa a versão compacta em azul, o motorGrafico
usa a versão compacta em âmbar e os mods de State of Decay 2 usam a versão
compacta em verde-oliva.

As vitrines do Arandu Gestão, da Calculadora de ésteres, do Navegador e do
motorGrafico compartilham a mesma base, `css/vitrine.css`; o `style.css` de
cada uma só troca as cores. O registro da reestruturação de dezembro de 2026
fica em [`docs/REESTRUTURACAO_2026-12.md`](docs/REESTRUTURACAO_2026-12.md).
A revisão das vitrines e da página inicial feita em 15/12/2026 está em
[`docs/VITRINES_2026-12.md`](docs/VITRINES_2026-12.md), e as correções
propostas para a calculadora estão em
[`docs/CALCULADORA_AJUSTES_2026-12.md`](docs/CALCULADORA_AJUSTES_2026-12.md).

## Resultado atual

### Página inicial

- Identidade visual simples e centralizada;
- apresentação com nome e descrição do portfólio;
- slideshow automático com intervalo de três segundos;
- botão de tema claro/escuro;
- preferência de tema salva no `localStorage`;
- cartões de acesso para cada projeto, com o Arandu Gestão em destaque;
- cartões responsivos com:
  - imagem de fundo do próprio projeto;
  - efeito cristalizado;
  - iluminação neon;
  - animação ao passar o mouse;
  - estado de foco para navegação por teclado;
  - suporte a `prefers-reduced-motion`.

### Calculadora — versão 0.1

- soma, subtração, multiplicação e divisão;
- números decimais;
- porcentagem;
- troca de sinal positivo/negativo;
- apagar o último dígito;
- limpar a operação atual;
- limite de 12 dígitos na entrada;
- bloqueio de pontos decimais repetidos;
- tratamento de divisão por zero;
- exibição da expressão e do resultado;
- layout responsivo para telas menores;
- efeitos de profundidade e interação nos botões.

## O processo de criação

### 1. Construção da base

O projeto começou com uma estrutura enxuta em HTML, CSS e JavaScript. A
prioridade inicial foi separar a interface da lógica e manter os arquivos
organizados por responsabilidade:

- HTML para a estrutura;
- CSS para a identidade visual e responsividade;
- JavaScript para interações e comportamento.

### 2. Desenvolvimento da calculadora

A calculadora foi montada com um display para expressão e resultado, além de um
teclado organizado em uma grade de quatro colunas. Cada botão possui atributos
`data-*`, permitindo que o JavaScript identifique números, operadores e ações
sem depender do texto visual do botão.

O estado da calculadora controla a entrada atual, o primeiro número, o operador
selecionado e o status do cálculo. Essa organização permite que recursos como
porcentagem, apagar, limpar e troca de sinal funcionem de forma integrada.

### 3. Refinamento visual

Depois da funcionalidade básica, a interface recebeu uma camada visual
neumórfica:

- sombras externas para criar profundidade;
- sombras internas no display;
- botões com estados de `hover` e `active`;
- cores diferentes para ações, operadores e resultado;
- adaptação para dispositivos móveis.

### 4. Evolução do portfólio

Com a calculadora pronta, o próximo passo foi transformar o projeto em uma
experiência apresentável. A página inicial ganhou:

- slideshow de imagens;
- alternância persistente de tema;
- seção de projeto em destaque;
- navegação direta para `projetos/calculadora.html`.

### 5. Criação do botão de destaque

O botão **Minha Calculadora** foi pensado como uma pequena “porta de entrada”
para o projeto. Em vez de ser apenas um link, ele combina:

- uma prévia visual da calculadora;
- camada escura para melhorar a leitura;
- reflexo diagonal animado;
- brilho ciano;
- movimento sutil no hover;
- foco visível para acessibilidade.

O resultado é um componente que comunica a proposta do projeto antes mesmo de o
visitante abrir a calculadora.

### 6. Arandu Gestão como novo destaque

Com a chegada do Arandu Gestão, o botão virou um componente reutilizável
(`.botao-projeto`), com duas variantes:

- `.botao-projeto--arandue` — cartão grande em roxo, com a tela real do sistema
  como fundo e uma linha de descrição;
- `.botao-projeto--secundario` — versão compacta, usada pela calculadora abaixo
  do destaque.

A vitrine do Arandu Gestão respeita o tema escolhido no portfólio e foi feita para ser
lida no celular.

## Tecnologias utilizadas

| Tecnologia | Uso |
| --- | --- |
| HTML5 | Estrutura das páginas e dos componentes |
| CSS3 | Layout, responsividade, temas, sombras e animações |
| JavaScript | Operações, interações, slideshow e persistência do tema |
| `localStorage` | Salvamento da preferência de tema |
| Git | Controle da evolução do projeto |

## Organização do projeto

```text
Portifolio/
├── index.html                         # Página inicial do portfólio
├── css/
│   ├── style.css                      # Estilos da página inicial
│   └── vitrine.css                    # Base comum das páginas-vitrine
├── js/
│   └── main.js                        # Slideshow e alternância de tema
├── img/                               # Imagens, ícones e recursos visuais
├── projetos/
│   ├── arandue.html                   # Página-vitrine do Arandu Gestão
│   ├── calculadora.html               # Página da calculadora
│   ├── calculadora-de-ester.html      # Página-vitrine da Calculadora de ésteres
│   ├── navegador.html                 # Página-vitrine do Navegador Web Simplificado
│   ├── motor.html                     # Página-vitrine do motorGrafico
│   └── sod2.html                      # Página-vitrine dos mods de State of Decay 2
├── projetos/arandue/css/style.css     # Cores da vitrine (roxo)
├── img/arandue/                       # Capturas de tela do Arandu Gestão
├── projetos/calculadora-de-ester/css/style.css  # Cores da vitrine (verde-água)
├── img/calculadora-de-ester/          # Capturas de tela da Calculadora de ésteres
├── projetos/navegador/css/style.css   # Cores da vitrine (azul)
├── img/navegador/                     # Capturas de tela do Navegador Web Simplificado
├── projetos/motor/css/style.css       # Cores da vitrine (âmbar) e gráficos de barras
├── img/motor/                         # Gráficos e capturas do Godot do motorGrafico
├── projetos/sod2/css/style.css        # Identidade própria da vitrine dos mods (sempre escura)
├── projetos/sod2/js/mods.js           # Fonte única dos mods: catálogo, categorias e última cópia dos números
├── projetos/sod2/js/app.js            # Monta a vitrine e busca os números ao vivo no Nexus Mods
├── projetos/calculadora/
│   ├── css/style.css                  # Estilos da calculadora
│   ├── js/operacoes.js                # Operações matemáticas
│   ├── js/script.js                   # Estado e eventos da interface
│   └── teste-calculadora.js           # Testes do projeto
├── docs/                              # Registros de dezembro de 2026 e relatórios da calculadora
├── LICENSE                            # Licença MIT do código
└── README.md                          # Documentação
```

As imagens de compartilhamento ficam em `img/og/`; `robots.txt` e
`sitemap.xml` ficam na raiz.

## Como executar

Como o projeto utiliza arquivos estáticos, não é necessário instalar
dependências para visualizar a aplicação.

### Opção 1 — abrir diretamente

Abra o arquivo `index.html` no navegador. Tudo funciona assim, inclusive a
vitrine dos mods (os dados ficam num `.js`, não num `.json`, justamente para
não depender de servidor).

### Opção 2 — servidor local

```bash
python -m http.server 8000
```

E abra `http://localhost:8000`.

### Opção 3 — usar o Live Server

No VS Code:

1. instale a extensão **Live Server**;
2. abra o arquivo `index.html`;
3. clique com o botão direito no arquivo;
4. selecione **Open with Live Server**.

O Live Server é recomendado durante o desenvolvimento porque atualiza a página
automaticamente após as alterações.

## Próximos passos

A versão 0.1 estabelece a base visual e funcional. As próximas evoluções podem
incluir:

- aplicar as correções de estado e de testes da calculadora descritas em
  [`docs/CALCULADORA_AJUSTES_2026-12.md`](docs/CALCULADORA_AJUSTES_2026-12.md);
- histórico de operações;
- expressões com múltiplos operadores e precedência matemática;
- testes automatizados mais amplos;
- melhorias de acessibilidade nos controles;
- botão de tema próprio nas vitrines;
- novos projetos exibidos na página inicial.

## Aprendizados

Este projeto foi construído passo a passo para praticar conceitos fundamentais
do desenvolvimento front-end:

- estrutura semântica em HTML;
- organização de estilos em CSS;
- manipulação do DOM;
- eventos de clique;
- gerenciamento de estado;
- persistência com `localStorage`;
- responsividade;
- acessibilidade;
- documentação técnica.

Mais do que uma calculadora, este projeto representa o início de uma coleção de
experimentos e aprendizados. A ideia é continuar evoluindo, testar novas
soluções e transformar cada funcionalidade em uma oportunidade de aprender algo
novo. 🚀

## Licença

O código deste repositório (HTML, CSS, JavaScript e a calculadora) está sob a
licença MIT. Consulte o arquivo [LICENSE](LICENSE).

Ficam fora da MIT, com todos os direitos reservados: a foto pessoal, as
capturas de tela do Arandu Gestão em `img/arandue/`, as capturas da
Calculadora de ésteres em `img/calculadora-de-ester/`, as capturas do
Navegador Web Simplificado em `img/navegador/` e os textos do portfólio.
Os ícones de sol e lua vêm do [SVG Repo](https://www.svgrepo.com), cada um com
a licença indicada na página de origem.

## Autor

**Nabor N Silva**

Desenvolvedor em formação, construindo projetos com curiosidade, prática e
vontade de transformar ideias em experiências digitais.
