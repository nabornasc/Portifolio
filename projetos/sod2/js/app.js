// Monta a vitrine dos mods de State of Decay 2 a partir de mods.js:
// contagens, totais, filtros por categoria, ordenação e o catálogo.
// Depois busca os números atuais no Nexus Mods. As duas fontes são públicas,
// sem chave de API, e liberam o acesso pelo navegador (CORS):
// - CSV de estatísticas do jogo (id do mod, downloads, downloads únicos, visualizações);
// - API GraphQL v2 (endorsements e versão).
// Se alguma falhar, a página fica com a última cópia salva em mods.js e o aviso
// diz isso; o erro vai para o console.

(() => {
  const dados = window.SOD2;
  if (!dados) return;

  const formatar = new Intl.NumberFormat("pt-BR");
  const dataCopia = new Date(`${dados.numerosEm}T12:00:00`).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const estado = { categoria: "todas", ordem: "publicacao" };

  // ---------- utilidades ----------

  function el(tag, atributos = {}, ...filhos) {
    const no = document.createElement(tag);
    for (const [chave, valor] of Object.entries(atributos)) {
      if (valor === undefined || valor === null || valor === false) continue;
      if (chave === "class") no.className = valor;
      else if (chave === "text") no.textContent = valor;
      else no.setAttribute(chave, valor === true ? "" : valor);
    }
    for (const filho of filhos) {
      if (filho !== null && filho !== undefined) no.append(filho);
    }
    return no;
  }

  const UNIDADES = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove",
    "dez", "onze", "doze", "treze", "catorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
  const DEZENAS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];

  function porExtenso(n) {
    if (n < 20) return UNIDADES[n];
    if (n < 100) {
      const resto = n % 10;
      return DEZENAS[Math.floor(n / 10)] + (resto ? ` e ${UNIDADES[resto]}` : "");
    }
    return formatar.format(n);
  }

  function preencher(chave, valor) {
    for (const no of document.querySelectorAll(`[data-sod2="${chave}"]`)) {
      no.textContent = typeof valor === "number" ? formatar.format(valor) : valor;
    }
  }

  const urlDoMod = (id) => `https://www.nexusmods.com/${dados.jogo.dominio}/mods/${id}`;

  // ---------- contagens e totais ----------

  function mostrarTotais() {
    let downloads = 0;
    let views = 0;
    let endorsements = 0;
    for (const mod of dados.mods) {
      downloads += mod.numeros?.downloads ?? 0;
      views += mod.numeros?.views ?? 0;
      endorsements += mod.numeros?.endorsements ?? 0;
    }
    preencher("downloads", downloads);
    preencher("views", views);
    preencher("endorsements", endorsements);
  }

  const total = dados.mods.length;
  preencher("mods", total);
  preencher("mods-extenso", porExtenso(total));
  preencher("versao-jogo", dados.jogo.versao);
  mostrarTotais();

  // ---------- filtros ----------

  const filtros = document.getElementById("filtros");
  const ordem = document.getElementById("ordem");
  const catalogo = document.getElementById("catalogo");
  const info = document.getElementById("catalogo-info");

  function botaoFiltro(chave, rotulo, quantidade) {
    const botao = el(
      "button",
      { type: "button", class: "filtro", "data-categoria": chave, "aria-pressed": String(chave === estado.categoria) },
      rotulo,
      el("span", { class: "filtro__qtd", text: String(quantidade) }),
    );
    botao.addEventListener("click", () => {
      estado.categoria = chave;
      for (const outro of filtros.querySelectorAll(".filtro")) {
        outro.setAttribute("aria-pressed", String(outro === botao));
      }
      montarCatalogo();
    });
    return botao;
  }

  filtros.append(botaoFiltro("todas", "Todos", total));
  for (const [chave, rotulo] of Object.entries(dados.categorias)) {
    const quantidade = dados.mods.filter((mod) => mod.categoria === chave).length;
    if (quantidade) filtros.append(botaoFiltro(chave, rotulo, quantidade));
  }

  ordem.addEventListener("change", () => {
    estado.ordem = ordem.value;
    montarCatalogo();
  });

  // ---------- catálogo ----------

  function cartao(mod) {
    const n = mod.numeros ?? {};
    const categoria = dados.categorias[mod.categoria] ?? mod.categoria;

    return el(
      "li",
      { class: "mod", "data-categoria": mod.categoria },
      el(
        "a",
        { class: "mod__capa", href: urlDoMod(mod.id), target: "_blank", rel: "noopener noreferrer", tabindex: "-1", "aria-hidden": "true" },
        el("img", { src: mod.capa, alt: "", width: "1920", height: "1080", loading: "lazy", decoding: "async" }),
      ),
      el(
        "div",
        { class: "mod__corpo" },
        el(
          "p",
          { class: "mod__meta" },
          el("span", { class: "mod__cat", text: categoria }),
          n.versao ? el("span", { class: "mod__ver", text: `v${n.versao}` }) : null,
        ),
        el("h3", { class: "mod__nome", text: mod.nome }),
        el("p", { class: "mod__resumo", text: mod.resumo }),
        mod.limite
          ? el("details", { class: "mod__limite" }, el("summary", { text: "Limitação" }), el("p", { text: mod.limite }))
          : null,
        el(
          "div",
          { class: "mod__rodape" },
          el(
            "p",
            { class: "mod__num" },
            el("strong", { text: n.downloads !== undefined ? formatar.format(n.downloads) : "—" }),
            " downloads",
            n.endorsements !== undefined ? el("span", { text: ` · ${formatar.format(n.endorsements)} endorsements` }) : null,
          ),
          el(
            "a",
            { class: "mod__link", href: urlDoMod(mod.id), target: "_blank", rel: "noopener noreferrer" },
            "Abrir no Nexus",
            el("span", { class: "visualmente-oculto", text: `: ${mod.nome} (abre em nova aba)` }),
            el("span", { "aria-hidden": "true", text: " ↗" }),
          ),
        ),
      ),
    );
  }

  function montarCatalogo() {
    let lista = dados.mods.filter((mod) => estado.categoria === "todas" || mod.categoria === estado.categoria);
    if (estado.ordem === "downloads") {
      lista = [...lista].sort((a, b) => (b.numeros?.downloads ?? 0) - (a.numeros?.downloads ?? 0));
    } else if (estado.ordem === "recentes") {
      lista = [...lista].reverse();
    }
    catalogo.replaceChildren(...lista.map(cartao));
    const rotulo = estado.categoria === "todas" ? "" : ` em ${dados.categorias[estado.categoria]}`;
    info.textContent = `Mostrando ${lista.length} de ${total} mods${rotulo}.`;
  }

  montarCatalogo();

  // ---------- números ao vivo do Nexus Mods ----------

  const aviso = document.querySelector('[data-sod2="status"]');
  aviso.textContent = `Números salvos em ${dataCopia}. Buscando os atuais no Nexus Mods…`;

  const ids = dados.mods.map((mod) => mod.id);

  async function buscarEstatisticas() {
    const url = `https://staticstats.nexusmods.com/live_download_counts/mods/${dados.jogo.id}.csv`;
    const resposta = await fetch(url, { cache: "no-store" });
    if (!resposta.ok) throw new Error(`CSV de estatísticas respondeu ${resposta.status}`);
    const estatisticas = {};
    for (const linha of (await resposta.text()).split("\n")) {
      const [id, downloads, , views] = linha.trim().split(",").map(Number);
      if (ids.includes(id)) estatisticas[id] = { downloads, views };
    }
    return estatisticas;
  }

  async function buscarDetalhes() {
    const lista = ids.map((id) => `{gameDomain:"${dados.jogo.dominio}",modId:${id}}`).join(",");
    const resposta = await fetch("https://api.nexusmods.com/v2/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `{ legacyModsByDomain(ids:[${lista}]) { nodes { modId endorsements version } } }`,
      }),
    });
    if (!resposta.ok) throw new Error(`API GraphQL respondeu ${resposta.status}`);
    const corpo = await resposta.json();
    if (corpo.errors) throw new Error(`API GraphQL: ${corpo.errors.map((e) => e.message).join("; ")}`);
    const detalhes = {};
    for (const mod of corpo.data.legacyModsByDomain.nodes) detalhes[mod.modId] = mod;
    return detalhes;
  }

  async function atualizarNumeros() {
    try {
      const [estatisticas, detalhes] = await Promise.all([buscarEstatisticas(), buscarDetalhes()]);
      for (const mod of dados.mods) {
        // Mod recém-publicado demora a entrar no CSV: fica com a cópia salva.
        const novo = { ...mod.numeros };
        if (estatisticas[mod.id]) Object.assign(novo, estatisticas[mod.id]);
        else console.warn(`mod ${mod.id} ainda não está no CSV de estatísticas`);
        if (detalhes[mod.id]) {
          novo.endorsements = detalhes[mod.id].endorsements;
          novo.versao = detalhes[mod.id].version;
        }
        mod.numeros = novo;
      }
      mostrarTotais();
      montarCatalogo();
      const agora = new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
      aviso.textContent = `Ao vivo do Nexus Mods · ${agora}`;
      aviso.dataset.estado = "ao-vivo";
    } catch (erro) {
      console.error("Não foi possível atualizar os números do Nexus Mods:", erro);
      aviso.textContent = `Sem resposta do Nexus Mods agora. Números salvos em ${dataCopia}.`;
      aviso.dataset.estado = "copia";
    }
  }

  atualizarNumeros();
})();
