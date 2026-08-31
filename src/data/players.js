export const players = [
  { id: "player1", nickname: "TSM_ImperialHal", realName: "Phillip Drian", country: "USA", team: "TSM", role: "IGL / Entry Fragger", rating: 92, image: "https://i.imgur.com/player1-placeholder.png" },
  { id: "player2", nickname: "GenG_TGLTN", realName: "James Giezen", country: "Australia", team: "Gen.G", role: "Support / IGL", rating: 90, image: "https://i.imgur.com/player2-placeholder.png" },
  { id: "player3", nickname: "NAVI_A溍", realName: "Dmytro Patsai", country: "Ukraine", team: "Natus Vincere", role: "Fragger", rating: 89, image: "https://i.imgur.com/player3-placeholder.png" },
  { id: "player4", nickname: "Falcon_Jembty", realName: "Johannes Reeb", country: "Germany", team: "Team Falcons", role: "IGL", rating: 88, image: "https://i.imgur.com/player4-placeholder.png" },
  { id: "player5", nickname: "Twisted_Raikou", realName: "Park Jong-seok", country: "South Korea", team: "Twisted Minds", role: "Entry Fragger", rating: 87, image: "https://i.imgur.com/player5-placeholder.png" },
  { id: "player6", nickname: "17_Suyin", realName: "Sheng En", country: "China", team: "17 Gaming", role: "Fragger", rating: 86, image: "https://i.imgur.com/player6-placeholder.png" },
  { id: "player7", nickname: "FaZe_Ubor", realName: "Andreas Nielsen", country: "Sweden", team: "FaZe Clan", role: "Support", rating: 85, image: "https://i.imgur.com/player7-placeholder.png" },
  { id: "player8", nickname: "PERO_Aixleft", realName: "Zeng Qinghao", country: "China", team: "PeRo", role: "IGL / Fragger", rating: 84, image: "https://i.imgur.com/player8-placeholder.png" },
  { id: "player9", nickname: "VP_Lu", realName: "Lu Weizheng", country: "China", team: "Virtus.pro", role: "Fragger", rating: 83, image: "https://i.imgur.com/player9-placeholder.png" },
  { id: "player10", nickname: "BRU_Kairos", realName: "Thitipong Jaroenrung", country: "Thailand", team: "Buriram United", role: "Support / Sniper", rating: 82, image: "https://i.imgur.com/player10-placeholder.png" }
];

export const getPlayerById = (id) => players.find(p => p.id === id);
