# Ajustes da calculadora — dezembro de 2026

Este documento entrega o código e as explicações para corrigir a calculadora.
**Nenhum arquivo da calculadora foi alterado no repositório.** As correções
foram aplicadas numa cópia temporária, testadas com Node e no navegador, e o
resultado está abaixo para você aplicar quando quiser.

## 1. Sintoma

Rodando o teste atual:

```bash
node projetos/calculadora/teste-calculadora.js
```

o Node para antes de executar qualquer teste:

```text
ReferenceError: criarControleTeclasNumericas is not defined
    at projetos/calculadora/js/script.js:83
```

Se essa chamada fosse resolvida, a próxima falha seria
`criarControleOperacoesFuncoes is not defined` na linha 240. Depois dela,
`calcularOperacao` também estaria indefinida. O problema não é a lógica da
calculadora: é o ambiente de teste, que carrega só o `script.js`.

## 2. Por que o teste falha

O `projetos/calculadora.html` carrega quatro scripts:

```html
<script src="calculadora/js/teclas-numericas-isoladas.js"></script>
<script src="calculadora/js/teclas-operacoes-funcoes-isoladas.js"></script>
<script src="calculadora/js/operacoes.js" defer></script>
<script src="calculadora/js/script.js" defer></script>
```

O `script.js` depende dos outros três:

- `criarControleTeclasNumericas` vem de `teclas-numericas-isoladas.js`;
- `criarControleOperacoesFuncoes` vem de
  `teclas-operacoes-funcoes-isoladas.js`;
- `calcularOperacao` e `calcularPorcentagem` vêm de `operacoes.js`.

O teste atual lê apenas `script.js` e roda esse texto sozinho:

```js
const scriptPath = path.join(__dirname, "js", "script.js");
const script = fs.readFileSync(scriptPath, "utf8");
// ...
vm.runInNewContext(script, contexto, { filename: scriptPath });
```

Além disso, o DOM simulado não tem uma raiz `.calculadora`:

- `document.querySelector(".calculadora")` devolve `undefined`;
- o módulo de teclas numéricas tenta usar o `document` simulado como raiz e
  chama `document.addEventListener`, que não existe;
- `document.querySelectorAll("[data-acao]")` devolve `[]`, então os botões
  `limpar`, `apagar` e `igual` não recebem listener.

O conserto tem duas partes: carregar os quatro arquivos no mesmo contexto, na
mesma ordem do HTML, e simular a raiz `.calculadora`.

## 3. Passo 1: carregar os quatro scripts no teste

No topo de `teste-calculadora.js`, troque:

```js
const scriptPath = path.join(__dirname, "js", "script.js");
const script = fs.readFileSync(scriptPath, "utf8");
```

por:

```js
const arquivos = [
  "operacoes.js",
  "teclas-numericas-isoladas.js",
  "teclas-operacoes-funcoes-isoladas.js",
  "script.js",
];
```

Depois, dentro de `criarAmbiente()`, troque:

```js
vm.runInNewContext(script, contexto, { filename: scriptPath });
```

por:

```js
vm.createContext(contexto);

for (const arquivo of arquivos) {
  const caminho = path.join(__dirname, "js", arquivo);
  vm.runInContext(fs.readFileSync(caminho, "utf8"), contexto, {
    filename: caminho,
  });
}
```

`vm.createContext` cria um único contexto global e `vm.runInContext` executa
cada arquivo nesse mesmo contexto. É o equivalente ao que o navegador faz com
os quatro `<script>`: o `operacoes.js` define as funções antes de o
`script.js` chamá-las.

## 4. Passo 2: simular a raiz `.calculadora`

Ainda em `criarAmbiente()`, depois de `todosOsBotoes`, crie a raiz:

```js
// O script principal usa .calculadora como raiz dos listeners. No navegador
// esse elemento é o <main class="calculadora">; no teste, é este objeto.
const raiz = {
  addEventListener() {},
  removeEventListener() {},
  querySelectorAll(seletor) {
    if (seletor === ".numerico") return botoesNumeros;
    if (seletor === ".operador") return botoesOperadores;
    if (seletor === "[data-acao]") return Object.values(botoesFuncoes);
    return [];
  },
};
```

E faça o `document.querySelector` devolver essa raiz:

```js
querySelector(seletor) {
  if (seletor === ".calculadora") return raiz;
  const match = seletor.match(/data-acao="([^"]+)"/);
  return match ? botoesFuncoes[match[1]] : undefined;
},
```

Por que isso resolve:

- `criarControleTeclasNumericas` busca `.numerico` e registra clique em cada
  botão;
- `criarControleOperacoesFuncoes` busca `.operador` e `[data-acao]` e registra
  clique em `limpar`, `apagar` e `igual`;
- os botões `porcentagem` e `sinal` continuam sendo ligados diretamente pelo
  `script.js`, como já eram;
- a raiz tem `addEventListener` e `removeEventListener`, então os módulos
  podem instalar e remover o listener de teclado sem erro.

O `querySelectorAll` do `document` simulado pode continuar como está; quem
recebe as buscas agora é a `raiz`.

## 5. Passo 3: alinhar as expectativas

Dois testes esperavam um estado que o script atual não produz:

```js
// antes
assert.equal(displayExpressao.textContent, "0");
```

O `atualizarDisplay()` escreve `expressaoAtual` na linha de expressão. No
início e depois de `limparDisplay()`, `expressaoAtual` é `""`, não `"0"`. A
linha de resultado já mostra `0`; repetir `0` na expressão é redundante. O
ajuste é:

```js
assert.equal(displayExpressao.textContent, "");
```

Isso aparece em dois testes: "atualizarDisplay inicializa resultado e
expressão" e "limparDisplay restaura todo o estado".

A outra expectativa é a mensagem de divisão por zero. O código atual mostra
uma mensagem genérica; o teste espera a específica. A correção do código está
no passo 6, e a expectativa do teste pode continuar assim:

```js
assert.equal(alertas.at(-1), "Erro: Divisão por zero não é permitida.");
```

## 6. Passo 4: corrigir o estado do `%`

### O problema

Com o código atual:

```text
200 + 10 %   → display 20, expressão "200 + 10%"
digitar 5    → display 205 (o 5 é concatenado ao 20)
=            → 220 (o cálculo ainda usa 10%), não 205
```

O display e o resultado discordam porque `porcentagemAtual` continua valendo
`10` e `calcularResultado()` usa `porcentagemAtual` em vez de `entradaAtual`.
O mesmo acontece ao apagar:

```text
200 + 10 %   → display 20
apagar       → display 2, mas porcentagemAtual continua 10
=            → 220 (deveria ser 202)
```

### A correção em `digitarNumero`

Depois do bloco que trata `calculoFinalizado`, insira:

```js
if (porcentagemAtual !== null) {
    // Depois do %, o display mostra o valor calculado (ex.: 20 para 10% de
    // 200). Se a pessoa digitar, esse valor deixa de ser uma porcentagem:
    // começa um número novo e o cálculo final usa o que está no display.
    entradaAtual = "0";
    porcentagemAtual = null;

    if (primeiroNumero !== null && operador !== null) {
        expressaoAtual = `${primeiroNumero} ${operador}`;
    }
}
```

O trecho fica entre o `if (calculoFinalizado) { ... }` e o
`if (entradaAtual === "0" && numero !== ".")`. O resto de `digitarNumero` não
muda.

Com isso, digitar depois do `%` começa um número novo, e o `=` usa o número
que está no display. A expressão volta para `200 +` enquanto você digita.

### A correção em `apagarUltimoDigito`

Substitua a função inteira por:

```js
function apagarUltimoDigito() {
    if (calculoFinalizado) {
        limparDisplay();
        return;
    }

    if (porcentagemAtual !== null) {
        // Apagar depois do % edita o valor que está no display, não a
        // porcentagem original. Sem isso, o próximo = voltaria a usar 10%.
        porcentagemAtual = null;

        if (primeiroNumero !== null && operador !== null) {
            expressaoAtual = `${primeiroNumero} ${operador}`;
        }
    }

    if (entradaAtual.length <= 1) {
        entradaAtual = "0";
    } else {
        entradaAtual = entradaAtual.slice(0, -1);
    }

    // "-7" vira "-", que não é um número. Melhor voltar para zero.
    if (entradaAtual === "-" || entradaAtual === "-0") {
        entradaAtual = "0";
    }

    atualizarDisplay();
}
```

Essa versão junta duas correções: limpa a porcentagem ao editar e trata o
caso do número negativo (explicado no passo 5).

### A correção em `alternarSinal`

O `alternarSinal` original já zerava `porcentagemAtual` no fim, mas a
expressão continuava dizendo `200 + 10%` enquanto o display virava `-20`.
Deixe a função assim:

```js
function alternarSinal() {
    if (entradaAtual === "0") {
        return; // não altera o sinal se o número for zero
    }

    if (porcentagemAtual !== null) {
        // O sinal vale sobre o valor exibido; a porcentagem anterior deixa de
        // valer para o cálculo final.
        porcentagemAtual = null;

        if (primeiroNumero !== null && operador !== null) {
            expressaoAtual = `${primeiroNumero} ${operador}`;
        }
    }

    entradaAtual = entradaAtual.startsWith("-")
        ? entradaAtual.slice(1)
        : `-${entradaAtual}`;
    atualizarDisplay();
}
```

## 7. Passo 5: corrigir o backspace de números negativos

O código antigo era:

```js
entradaAtual = entradaAtual.length > 1 ? entradaAtual.slice(0, -1) : "0";
```

Para `-7`, isso devolve `"-"`. O display mostra só o sinal de menos e a próxima
operação tenta converter `"-"` em número, o que dá `NaN`.

A correção está dentro da nova `apagarUltimoDigito`:

```js
if (entradaAtual.length <= 1) {
    entradaAtual = "0";
} else {
    entradaAtual = entradaAtual.slice(0, -1);
}

if (entradaAtual === "-" || entradaAtual === "-0") {
    entradaAtual = "0";
}
```

O `"-0"` também vira `0`; `"-12"` continua virando `"-1"`, e `"0."` continua
virando `"0"`.

## 8. Passo 6: separar divisão por zero de operador inválido

O `calcularOperacao()` devolve `null` para os dois casos: divisor zero e
operador desconhecido. O `calcularResultado()` antigo mostrava sempre:

```js
alert(
    "Erro: Operação inválida (divisão por zero ou operador inválido).",
);
```

O teste espera a mensagem específica de divisão por zero. Substitua o bloco:

```js
if (resultado === null) {
    alert(
        "Erro: Operação inválida (divisão por zero ou operador inválido).",
    );
    limparDisplay();
    return;
}
```

por:

```js
if (resultado === null || !Number.isFinite(resultado)) {
    const divisorZero =
        operador === "/" &&
        (porcentagemAtual !== null
            ? porcentagemAtual === 0
            : segundoNumero === 0);

    alert(
        divisorZero
            ? "Erro: Divisão por zero não é permitida."
            : "Erro: Operação inválida (operador inválido).",
    );
    limparDisplay();
    return;
}
```

O `Number.isFinite` é uma rede de segurança: se algum caminho produzir `NaN`
ou `Infinity`, a calculadora avisa em vez de mostrar `NaN` no display.

## 9. Passo 7: acrescentar os testes que cobrem os bugs

Depois do teste "apagarUltimoDigito remove o último caractere", acrescente:

```js
executarTeste("porcentagem seguida de dígito usa o número digitado", () => {
  botoesFuncoes.limpar.listeners.click();
  for (const digito of "200") {
    ambiente.botoesNumeros.find((botao) => botao.dataset.numero === digito).listeners.click();
  }
  ambiente.botoesOperadores.find((botao) => botao.dataset.operador === "+").listeners.click();
  for (const digito of "10") {
    ambiente.botoesNumeros.find((botao) => botao.dataset.numero === digito).listeners.click();
  }
  botoesFuncoes.porcentagem.listeners.click();
  ambiente.botoesNumeros.find((botao) => botao.dataset.numero === "5").listeners.click();
  botoesFuncoes.igual.listeners.click();
  assert.equal(displayResultado.textContent, "205");
});

executarTeste("apagar depois da porcentagem usa o valor editado", () => {
  botoesFuncoes.limpar.listeners.click();
  for (const digito of "200") {
    ambiente.botoesNumeros.find((botao) => botao.dataset.numero === digito).listeners.click();
  }
  ambiente.botoesOperadores.find((botao) => botao.dataset.operador === "+").listeners.click();
  for (const digito of "10") {
    ambiente.botoesNumeros.find((botao) => botao.dataset.numero === digito).listeners.click();
  }
  botoesFuncoes.porcentagem.listeners.click();
  botoesFuncoes.apagar.listeners.click();
  botoesFuncoes.igual.listeners.click();
  assert.equal(displayResultado.textContent, "202");
});

executarTeste("apagar em número negativo volta para zero", () => {
  botoesFuncoes.limpar.listeners.click();
  ambiente.botoesNumeros.find((botao) => botao.dataset.numero === "7").listeners.click();
  botoesFuncoes.sinal.listeners.click();
  botoesFuncoes.apagar.listeners.click();
  assert.equal(displayResultado.textContent, "0");
});
```

Os três testes falham no código antigo:

| Teste | Código antigo | Código corrigido |
| --- | --- | --- |
| `200 + 10%`, digita `5`, `=` | 220 | 205 |
| `200 + 10%`, apaga, `=` | 220 | 202 |
| `7`, `±`, apaga | `"-"` | `0` |

## 10. Como validar

### Teste automatizado

```bash
node projetos/calculadora/teste-calculadora.js
```

Resultado esperado: 13 linhas `PASS` e a mensagem
`Resultado: todos os testes da calculadora passaram.`

### Teste manual no navegador

Abra `projetos/calculadora.html` com um servidor local (por exemplo,
`python -m http.server 8000`) e confira:

| Ação | Resultado esperado |
| --- | --- |
| `2 + 3 =` | `5` no display e `2 + 3 = 5` na expressão |
| `200 + 10 %` | `20` no display e `200 + 10%` na expressão |
| depois do `%`, digitar `5` e `=` | `205` e expressão `200 + 5 = 205` |
| `200 + 10 %`, apagar e `=` | `202` |
| `7 ±` e apagar | `0` |
| `5 ÷ 0 =` | alerta "Erro: Divisão por zero não é permitida." e display `0` |
| teclado `4 * 6 Enter` | `24` |

O teste de teclado funciona porque os dois módulos isolados instalam listeners
de `keydown` na raiz `.calculadora`. O teste automatizado atual usa cliques;
se quiser cobrir teclado no Node, troque o objeto `listeners` do mock por
listas de callbacks, porque hoje ele guarda só um callback por tipo de evento.

## 11. O que não mudou

- `projetos/calculadora.html`, `projetos/calculadora/css/style.css` e os
  módulos `teclas-numericas-isoladas.js` e
  `teclas-operacoes-funcoes-isoladas.js` continuam iguais.
- `operacoes.js` continua igual: a divisão por zero ainda devolve `null`; quem
  decide a mensagem é o `calcularResultado()`.
- `aplicarPorcentagem()`, `seletorOperacao()` e `limparDisplay()` continuam
  iguais.
- `iniciarNovaEntrada()` continua definida e sem uso. O reset de uma entrada
  nova é feito dentro de `digitarNumero()`. Ela pode ser removida numa limpeza
  futura, mas não é necessária para os testes passarem.
- As linhas `var calcularOperacao;` e `var calcularPorcentagem;` no topo do
  `script.js` só declaram os nomes; não definem as funções. Quem as define é o
  `operacoes.js`, carregado antes. Se um dia o projeto virar módulos ES, o
  caminho certo é importar as funções em vez de depender de globais.
