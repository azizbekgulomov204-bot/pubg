import { motion } from 'framer-motion';
import './Modes.css';

const modes = [
  { id: 'classic', name: 'Classic', players: '100 Players', style: 'Squad / Duo / Solo', image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=900&q=80', description: 'The original battle royale experience. Drop, loot, survive and be the last one standing across all major maps.' },
  { id: 'ranked', name: 'Ranked', players: '100 Players', style: 'Competitive', image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&q=80', description: 'Competitive play with altered rules and a ranking system. Earn RP and climb the competitive ladder with your squad.' },
  { id: 'arcade', name: 'Arcade', players: 'Up to 16 Players', style: 'Fast-Paced', image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=900&q=80', description: 'Quick, action-packed modes with limited time. Perfect for practicing aim and warming up before competitive matches.' },
  { id: 'tdm', name: 'Team Deathmatch', players: '8v8', style: 'Respawning FPS', image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=900&q=80', description: 'Classic team deathmatch with respawns on a dedicated map. Custom weapons and unlimited respawn for non-stop action.' },
  { id: 'custom', name: 'Custom', players: 'Full Lobby', style: 'Player-Controlled', image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=900&q=80', description: 'Create your own match with custom settings. Ideal for tournaments, practice lobbies, or casual games with friends.' },
  { id: 'event', name: 'Event Modes', players: 'Varies', style: 'Limited Time', image: 'https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=900&q=80', description: 'Limited-time modes featuring unique rules, map variations, and special equipment. Check patch notes for upcoming events.' }
];

export default function Modes() {
  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">GAME MODES</h1>
        <p className="page-subtitle">Every way to play the battleground</p>
      </div>
      <div className="modes-grid">
        {modes.map((mode, i) => (
          <motion.div
            key={mode.id}
            className="mode-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -6 }}
          >
            <div className="mode-image">
              <img src={mode.image} alt={mode.name} loading="lazy" />
              <div className="mode-overlay" />
              <h3 className="mode-name">{mode.name}</h3>
            </div>
            <div className="mode-content">
              <div className="mode-meta">
                <span className="mode-players">{mode.players}</span>
                <span className="mode-style">{mode.style}</span>
              </div>
              <p className="mode-desc">{mode.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </main>
  );
}
