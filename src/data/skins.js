export const skins = [
  { id: "skin1", name: "Bloodhound", category: "Characters", collection: "Phantom Series", rarity: "Legendary", image: "https://i.imgur.com/skin1-placeholder.png" },
  { id: "skin2", name: "Lone Survivor", category: "Characters", collection: "Survivor Series", rarity: "Epic", image: "https://i.imgur.com/skin2-placeholder.png" },
  { id: "skin3", name: "Shadow Blade", category: "Characters", collection: "Shadow Series", rarity: "Legendary", image: "https://i.imgur.com/skin3-placeholder.png" },
  { id: "skin4", name: "Desert Warrior", category: "Characters", collection: "Military Series", rarity: "Rare", image: "https://i.imgur.com/skin4-placeholder.png" },
  { id: "skin5", name: "Arctic Ghost", category: "Characters", collection: "Winter Series", rarity: "Epic", image: "https://i.imgur.com/skin5-placeholder.png" },
  { id: "skin6", name: "Tactical Dragon", category: "Weapons", collection: "Dragon Series", rarity: "Legendary", image: "https://i.imgur.com/skin6-placeholder.png" },
  { id: "skin7", name: "Neon Strike", category: "Weapons", collection: "Neon Series", rarity: "Epic", image: "https://i.imgur.com/skin7-placeholder.png" },
  { id: "skin8", name: "Military Spec", category: "Weapons", collection: "Military Series", rarity: "Rare", image: "https://i.imgur.com/skin8-placeholder.png" },
  { id: "skin9", name: "Gold Plated", category: "Weapons", collection: "Luxury Series", rarity: "Legendary", image: "https://i.imgur.com/skin9-placeholder.png" },
  { id: "skin10", name: "Rust Storm", category: "Weapons", collection: "Apocalypse Series", rarity: "Epic", image: "https://i.imgur.com/skin10-placeholder.png" },
  { id: "skin11", name: "Urban Camo", category: "Weapons", collection: "Camouflage Series", rarity: "Common", image: "https://i.imgur.com/skin11-placeholder.png" },
  { id: "skin12", name: "Dragon Flame", category: "Vehicles", collection: "Dragon Series", rarity: "Epic", image: "https://i.imgur.com/skin12-placeholder.png" },
  { id: "skin13", name: "Military Green", category: "Vehicles", collection: "Military Series", rarity: "Rare", image: "https://i.imgur.com/skin13-placeholder.png" },
  { id: "skin14", name: "Neon Racer", category: "Vehicles", collection: "Neon Series", rarity: "Legendary", image: "https://i.imgur.com/skin14-placeholder.png" },
  { id: "skin15", name: "Stealth Ops", category: "Outfits", collection: "Shadow Series", rarity: "Legendary", image: "https://i.imgur.com/skin15-placeholder.png" },
  { id: "skin16", name: "Recon Gear", category: "Outfits", collection: "Military Series", rarity: "Epic", image: "https://i.imgur.com/skin16-placeholder.png" },
  { id: "skin17", name: "Bounty Hunter", category: "Outfits", collection: "Phantom Series", rarity: "Rare", image: "https://i.imgur.com/skin17-placeholder.png" },
  { id: "skin18", name: "Sky Dancer", category: "Parachutes", collection: "Sky Series", rarity: "Epic", image: "https://i.imgur.com/skin18-placeholder.png" },
  { id: "skin19", name: "Tactical Wings", category: "Parachutes", collection: "Military Series", rarity: "Rare", image: "https://i.imgur.com/skin19-placeholder.png" },
  { id: "skin20", name: "Dragon Wings", category: "Parachutes", collection: "Dragon Series", rarity: "Legendary", image: "https://i.imgur.com/skin20-placeholder.png" }
];

export const getSkinById = (id) => skins.find(s => s.id === id);
export const getSkinsByCategory = (category) => skins.filter(s => s.category === category);
