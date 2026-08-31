export const teams = [
  { id: "tsm", name: "TSM", region: "North America", players: ["TSM_ImperialHal"], wins: 15, rating: 92, logo: "https://i.imgur.com/tsm-placeholder.png" },
  { id: "geng", name: "Gen.G", region: "Asia", players: ["GenG_TGLTN"], wins: 18, rating: 91, logo: "https://i.imgur.com/geng-placeholder.png" },
  { id: "navi", name: "Natus Vincere", region: "Europe", players: ["NAVI_A缙"], wins: 14, rating: 90, logo: "https://i.imgur.com/navi-placeholder.png" },
  { id: "falcons", name: "Team Falcons", region: "Europe", players: ["Falcon_Jembty"], wins: 12, rating: 88, logo: "https://i.imgur.com/falcons-placeholder.png" },
  { id: "17gaming", name: "17 Gaming", region: "Asia", players: ["17_Suyin"], wins: 16, rating: 89, logo: "https://i.imgur.com/17-placeholder.png" },
  { id: "faze", name: "FaZe Clan", region: "Europe", players: ["FaZe_Ubor"], wins: 11, rating: 86, logo: "https://i.imgur.com/faze-placeholder.png" },
  { id: "pero", name: "PeRo", region: "Asia", players: ["PERO_Aixleft"], wins: 13, rating: 87, logo: "https://i.imgur.com/pero-placeholder.png" },
  { id: "virtuspro", name: "Virtus.pro", region: "CIS", players: ["VP_Lu"], wins: 10, rating: 85, logo: "https://i.imgur.com/vp-placeholder.png" },
  { id: "buriram", name: "Buriram United", region: "Asia", players: ["BRU_Kairos"], wins: 9, rating: 83, logo: "https://i.imgur.com/bru-placeholder.png" },
  { id: "twistedminds", name: "Twisted Minds", region: "Middle East", players: ["Twisted_Raikou"], wins: 8, rating: 84, logo: "https://i.imgur.com/twisted-placeholder.png" }
];

export const getTeamById = (id) => teams.find(t => t.id === id);
