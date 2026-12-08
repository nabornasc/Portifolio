// Atualiza a seção "Números" da vitrine dos mods de State of Decay 2 com os
// valores atuais do Nexus Mods. As duas fontes são públicas, sem chave de API,
// e liberam o acesso pelo navegador (CORS):
// - CSV de estatísticas do jogo (id do mod, downloads, downloads únicos, visualizações);
// - API GraphQL v2 (endorsements e versão).
// Se alguma falhar, a página continua com a última cópia salva no HTML e o
// aviso diz isso; o erro vai para o console.

const ID_DO_JOGO = 2433; // State of Decay 2 no Nexus Mods
const MODS = [1823, 1827, 1837, 1838, 1839, 1840, 1844, 1845, 1846, 1847, 1848, 1849, 1850, 1852, 1853]; // Backpack, Trunk, Facility, Pockets, HUD, Timers, Outposts, Companion AI, Enclaves, Infirmary, Safezone, Loot, Hordes, Light, Creator Menu

const URL_ESTATISTICAS = `https://staticstats.nexusmods.com/live_download_counts/mods/${ID_DO_JOGO}.csv`;
const URL_GRAPHQL = "https://api.nexusmods.com/v2/graphql";

const formatar = new Intl.NumberFormat("pt-BR");

async function buscarEstatisticas() {
  const resposta = await fetch(URL_ESTATISTICAS, { cache: "no-store" });
  if (!resposta.ok) {
    throw new Error(`CSV de estatísticas respondeu ${resposta.status}`);
  }
  const linhas = (await resposta.text()).split("\n");
  const estatisticas = {};
  for (const linha of linhas) {
    const [id, total, unicos, visualizacoes] = linha.trim().split(",").map(Number);
    if (MODS.includes(id)) {
      estatisticas[id] = { total, unicos, visualizacoes };
    }
  }
  // Mod recém-publicado demora a entrar no CSV: conta como zero em vez de
  // derrubar a atualização dos outros.
  for (const id of MODS) {
    if (!estatisticas[id]) {
      console.warn(`mod ${id} ainda não está no CSV de estatísticas`);
      estatisticas[id] = { total: 0, unicos: 0, visualizacoes: 0 };
    }
  }
  return estatisticas;
}

async function buscarDetalhes() {
  const ids = MODS.map((id) => `{gameDomain:"stateofdecay2",modId:${id}}`).join(",");
  const resposta = await fetch(URL_GRAPHQL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `{ legacyModsByDomain(ids:[${ids}]) { nodes { modId endorsements version } } }`,
    }),
  });
  if (!resposta.ok) {
    throw new Error(`API GraphQL respondeu ${resposta.status}`);
  }
  const corpo = await resposta.json();
  if (corpo.errors) {
    throw new Error(`API GraphQL: ${corpo.errors.map((e) => e.message).join("; ")}`);
  }
  const detalhes = {};
  for (const mod of corpo.data.legacyModsByDomain.nodes) {
    detalhes[mod.modId] = mod;
  }
  for (const id of MODS) {
    if (!detalhes[id]) {
      throw new Error(`mod ${id} não veio da API GraphQL`);
    }
  }
  return detalhes;
}

function preencher(chave, valor) {
  for (const elemento of document.querySelectorAll(`[data-nexus="${chave}"]`)) {
    elemento.textContent = typeof valor === "number" ? formatar.format(valor) : valor;
  }
}

async function atualizarNumeros() {
  const aviso = document.querySelector('[data-nexus="status"]');
  try {
    const [estatisticas, detalhes] = await Promise.all([buscarEstatisticas(), buscarDetalhes()]);

    let downloads = 0;
    let visualizacoes = 0;
    let endorsements = 0;
    for (const id of MODS) {
      downloads += estatisticas[id].total;
      visualizacoes += estatisticas[id].visualizacoes;
      endorsements += detalhes[id].endorsements;
      preencher(`downloads-${id}`, estatisticas[id].total);
      preencher(`unique-${id}`, estatisticas[id].unicos);
      preencher(`version-${id}`, detalhes[id].version);
    }
    preencher("downloads-total", downloads);
    preencher("views-total", visualizacoes);
    preencher("endorsements-total", endorsements);

    const agora = new Date().toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" });
    aviso.textContent = `Números atuais do Nexus Mods, buscados em ${agora}.`;
  } catch (erro) {
    console.error("Não foi possível atualizar os números do Nexus Mods:", erro);
    aviso.textContent =
      "Não foi possível falar com o Nexus Mods agora. Os números abaixo são de 8 de dezembro de 2026.";
  }
}

atualizarNumeros();
