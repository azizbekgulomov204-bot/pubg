export const tournaments = [
  {
    id: "pgc2024",
    name: "PUBG Global Championship 2024",
    location: "Seoul, South Korea",
    date: "November 2024",
    prizePool: "$2,000,000",
    teams: 32,
    status: "completed",
    image: "https://i.imgur.com/pgc-placeholder.png"
  },
  {
    id: "pgs1-2024",
    name: "PUBG Global Series Phase 1",
    location: "Bali, Indonesia",
    date: "March 2024",
    prizePool: "$500,000",
    teams: 24,
    status: "completed",
    image: "https://i.imgur.com/pgs-placeholder.png"
  },
  {
    id: "pcs8",
    name: "PUBG Continental Series 8",
    location: "Online",
    date: "June 2024",
    prizePool: "$300,000",
    teams: 16,
    status: "completed",
    image: "https://i.imgur.com/pcs-placeholder.png"
  },
  {
    id: "pgc2025",
    name: "PUBG Global Championship 2025",
    location: "Berlin, Germany",
    date: "December 2025",
    prizePool: "$2,500,000",
    teams: 32,
    status: "upcoming",
    image: "https://i.imgur.com/pgc25-placeholder.png"
  },
  {
    id: "pgs2-2025",
    name: "PUBG Global Series Phase 2",
    location: "Singapore",
    date: "September 2025",
    prizePool: "$500,000",
    teams: 24,
    status: "upcoming",
    image: "https://i.imgur.com/pgs2-placeholder.png"
  }
];

export const matches = [
  { id: "m1", teamA: "TSM", teamB: "Gen.G", tournament: "PGC 2024", map: "Erangel", score: "12 - 8", winner: "TSM", status: "completed", time: "" },
  { id: "m2", teamA: "17 Gaming", teamB: "FaZe Clan", tournament: "PGC 2024", map: "Miramar", score: "6 - 10", winner: "FaZe Clan", status: "completed", time: "" },
  { id: "m3", teamA: "Natus Vincere", teamB: "Team Falcons", tournament: "PGS Phase 1", map: "Erangel", score: "9 - 11", winner: "Team Falcons", status: "completed", time: "" },
  { id: "m4", teamA: "PeRo", teamB: "TSM", tournament: "PGS Phase 2", map: "Sanhok", score: "", winner: "", status: "upcoming", time: "18:00 UTC" },
  { id: "m5", teamA: "Gen.G", teamB: "17 Gaming", tournament: "PGS Phase 2", map: "Livik", score: "", winner: "", status: "upcoming", time: "19:00 UTC" },
  { id: "m6", teamA: "Virtus.pro", teamB: "FaZe Clan", tournament: "PCS 8", map: "Vikendi", score: "", winner: "", status: "live", time: "LIVE NOW" }
];

export const getTournamentById = (id) => tournaments.find(t => t.id === id);
