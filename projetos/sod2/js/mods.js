// Fonte única dos dados da vitrine dos mods de State of Decay 2.
//
// Para publicar um mod novo: acrescente um objeto em `mods` (id do Nexus,
// nome, categoria, resumo, capa) e, se quiser, os números de hoje em `numeros`.
// A página monta o catálogo, os filtros, as contagens ("quinze mods"), os
// totais e a lista de limites a partir daqui, e o app.js troca os números
// pelos atuais do Nexus Mods quando a página abre.
//
// `numeros` é a última cópia salva, usada se o Nexus Mods não responder.
// Atualize `numerosEm` junto quando trocar os números.

window.SOD2 = {
  jogo: { id: 2433, dominio: "stateofdecay2", versao: "38.2" },
  perfil: "https://www.nexusmods.com/profile/nabornasc/mods",
  forum:
    "https://forums.nexusmods.com/topic/13550363-sod2-community-hub-mod-ideas-broken-mods-you-miss-and-your-own-mods/",
  numerosEm: "2026-12-12",

  // A ordem aqui é a ordem dos filtros.
  categorias: {
    inventario: "Inventário",
    veiculos: "Veículos",
    base: "Base",
    mundo: "Mundo e sobrevivência",
    ferramentas: "Ferramentas",
  },

  // Na ordem de publicação.
  mods: [
    {
      id: 1823,
      nome: "Backpack Plus v3",
      categoria: "inventario",
      resumo: "Todas as mochilas maiores e mais leves, em escada (6 a 24 espaços), com o inventário em páginas.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1823/1823-1796661166-2090023896.png",
      limite: "Substitui o character.uasset: não funciona com outros mods da interface do inventário. Esvazie os espaços extras antes de desinstalar.",
      numeros: { downloads: 798, views: 2825, endorsements: 19, versao: "3.0.0" },
    },
    {
      id: 1827,
      nome: "Trunk Plus",
      categoria: "veiculos",
      resumo: "Porta-malas em dobro nos 53 veículos, reabastecer e reparar 2× mais rápido e contador de espaços.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1827/1827-1796390812-2014983134.png",
      limite: "Substitui o character.uasset: não funciona com outros mods da interface do inventário. Esvazie os espaços extras antes de desinstalar.",
      numeros: { downloads: 303, views: 1064, endorsements: 4, versao: "1.2.0" },
    },
    {
      id: 1837,
      nome: "Facility Plus",
      categoria: "base",
      resumo: "3 espaços de mod por facility e a lista de ações em páginas, para usar todas as ações dos mods.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1837/1837-1796650201-2069544029.png",
      numeros: { downloads: 238, views: 944, endorsements: 5, versao: "1.0.0" },
    },
    {
      id: 1838,
      nome: "Pockets Plus",
      categoria: "inventario",
      resumo: "O bolso extra em todas as especializações de Cardio e Wits, não só em Backpacking e Resourcefulness.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1838/1838-1796657069-1520493614.png",
      numeros: { downloads: 187, views: 644, endorsements: 6, versao: "1.0.0" },
    },
    {
      id: 1839,
      nome: "HUD Plus",
      categoria: "veiculos",
      resumo: "Saúde do motor e da lataria embaixo do medidor de combustível, no mesmo estilo do jogo.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1839/1839-1796677486-852493301.png",
      limite: "Precisa da integração do SoD2 Mod Manager.",
      numeros: { downloads: 263, views: 889, endorsements: 6, versao: "1.3.0" },
    },
    {
      id: 1840,
      nome: "Mission Timers Plus",
      categoria: "mundo",
      resumo: "Todos os prazos de missão ×3, trocando só os números nos arquivos da 38.2.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1840/1840-1796679819-1127399432.png",
      numeros: { downloads: 152, views: 440, endorsements: 5, versao: "1.0.0" },
    },
    {
      id: 1844,
      nome: "Outposts Plus",
      categoria: "base",
      resumo: "Defesas em todos os outposts e funções de facility nos outposts de recurso de nível 2 e 3.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1844/1844-1796728436-1075492960.png",
      limite: "As funções inéditas do Outpost Overhaul (upgrades do Safehouse, chamar ajuda) ficaram para uma próxima versão.",
      numeros: { downloads: 157, views: 575, endorsements: 2, versao: "1.0.0" },
    },
    {
      id: 1845,
      nome: "Companion AI Plus",
      categoria: "mundo",
      resumo: "Seguidores que usam a arma em combate, ajudam o líder e se esquivam em vez de ficar parados.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1845/1845-1796728733-805714874.png",
      limite: "O comportamento em combate foi ajustado por valores e ainda depende do retorno dos jogadores.",
      numeros: { downloads: 341, views: 1104, endorsements: 5, versao: "1.0.0" },
    },
    {
      id: 1846,
      nome: "Enclaves Plus",
      categoria: "base",
      resumo: "Recrutar um vizinho sem perder o enclave, e o dobro de itens para trocar com vizinhos e comerciantes.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1846/1846-1796746545-180926702.png",
      numeros: { downloads: 179, views: 530, endorsements: 2, versao: "1.0.0" },
    },
    {
      id: 1847,
      nome: "Infirmary Beds",
      categoria: "base",
      resumo: "Toda enfermaria dá camas para dormir, tantas quanto os leitos de tratamento da praga (1 a 3).",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1847/1847-1796746837-249105224.png",
      numeros: { downloads: 141, views: 411, endorsements: 1, versao: "1.0.0" },
    },
    {
      id: 1848,
      nome: "Safezone Plus",
      categoria: "base",
      resumo: "Zona segura da base maior, em tamanhos intermediários: 90, 110 ou 145 m (no jogo base, 72,5 m).",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1848/1848-1796753153-1796583459.png",
      numeros: { downloads: 121, views: 413, endorsements: 1, versao: "1.0.0" },
    },
    {
      id: 1849,
      nome: "Loot Balance",
      categoria: "mundo",
      resumo: "Menos saque no mapa: a cota de cada mapa em 0,5×, 0,75× ou 0,25×, sem mexer em veículos e itens únicos.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1849/1849-1796754780-316149331.png",
      numeros: { downloads: 26, views: 212, endorsements: 1, versao: "1.0.0" },
    },
    {
      id: 1850,
      nome: "Bigger Hordes",
      categoria: "mundo",
      resumo: "Hordas comuns e de praga com 2×, 1,5× ou 3× zumbis; os freaks da horda continuam um só.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1850/1850-1796755062-2132424941.png",
      numeros: { downloads: 111, views: 405, endorsements: 1, versao: "1.0.0" },
    },
    {
      id: 1852,
      nome: "Light Plus",
      categoria: "mundo",
      resumo: "Lanterna e faróis mais fortes, no meio-termo, sem integração e sem nada rodando em segundo plano.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1852/1852-1796766157-703804973.png",
      numeros: { downloads: 96, views: 412, endorsements: 2, versao: "1.0.0" },
    },
    {
      id: 1853,
      nome: "Creator Menu",
      categoria: "ferramentas",
      resumo: "Mod menu por teclado (F7) com aba de gravação para criadores, sem substituir nenhum arquivo do jogo.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1853/1853-1796769999-813679572.png",
      numeros: { downloads: 49, views: 561, endorsements: 1, versao: "0.2.0" },
    },
    {
      id: 1891,
      nome: "Weapon Ratings Plus",
      categoria: "inventario",
      resumo: "Nota de 1 a 6 no ícone de 384 armas, com cor por nota e fórmula aberta sobre os atributos do jogo base.",
      capa: "https://staticdelivery.nexusmods.com/mods/2433/images/1891/1891-1797885340-809209919.png",
      numeros: { downloads: 0, views: 0, endorsements: 0, versao: "1.0.0" },
    },
  ],
};
