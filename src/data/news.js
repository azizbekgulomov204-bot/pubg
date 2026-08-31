export const news = [
  {
    id: "news1",
    title: "PUBG Update 32.1 - New Map Feature Announced",
    category: "Updates",
    date: "August 15, 2026",
    description: "The latest update brings exciting new features including map improvements, weapon balance changes, and quality-of-life updates that enhance the overall gameplay experience.",
    image: "https://i.imgur.com/news1-placeholder.png"
  },
  {
    id: "news2",
    title: "Patch Notes - Weapon Balance Adjustments",
    category: "Patch Notes",
    date: "August 10, 2026",
    description: "Detailed patch notes covering all weapon balance changes, bug fixes, and performance improvements in the latest update cycle.",
    image: "https://i.imgur.com/news2-placeholder.png"
  },
  {
    id: "news3",
    title: "PGC 2025 Grand Finals - Full Schedule Released",
    category: "Esports",
    date: "August 8, 2026",
    description: "The full schedule for the PUBG Global Championship 2025 Grand Finals has been announced. 32 teams will compete for the $2.5 million prize pool in Berlin.",
    image: "https://i.imgur.com/news3-placeholder.png"
  },
  {
    id: "news4",
    title: "Summer Combat Event - Limited Time Game Mode",
    category: "Events",
    date: "August 5, 2026",
    description: "The Summer Combat event brings a new limited-time game mode with exclusive rewards, special challenges, and unique gameplay mechanics.",
    image: "https://i.imgur.com/news4-placeholder.png"
  },
  {
    id: "news5",
    title: "Community Tournament Series - Register Now",
    category: "Community",
    date: "August 1, 2026",
    description: "Join the official PUBG Community Tournament Series. Teams can now register for regional competitions with in-game rewards for all participants.",
    image: "https://i.imgur.com/news5-placeholder.png"
  },
  {
    id: "news6",
    title: "New Weapon Skins Collection - Dragon Series",
    category: "Updates",
    date: "July 28, 2026",
    description: "The Dragon Series collection features stunning new weapon skins inspired by Eastern mythology. Available in the shop for a limited time.",
    image: "https://i.imgur.com/news6-placeholder.png"
  },
  {
    id: "news7",
    title: "Season 25 Rewards and Leaderboard Reset",
    category: "Patch Notes",
    date: "July 25, 2026",
    description: "Season 25 is coming to an end. Review the upcoming rewards, rank distribution changes, and leaderboard reset schedule.",
    image: "https://i.imgur.com/news7-placeholder.png"
  },
  {
    id: "news8",
    title: "ESL PUBG Masters Results - FaZe Dominates",
    category: "Esports",
    date: "July 20, 2026",
    description: "FaZe Clan takes the ESL PUBG Masters title with an impressive performance across all maps. Full results and highlights inside.",
    image: "https://i.imgur.com/news8-placeholder.png"
  }
];

export const getNewsById = (id) => news.find(n => n.id === id);
export const getNewsByCategory = (category) => news.filter(n => n.category === category);
