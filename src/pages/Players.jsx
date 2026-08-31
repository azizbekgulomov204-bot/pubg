import { useFavorites } from '../hooks/useFavorites';
import { players } from '../data/players';
import PlayerCard from '../components/PlayerCard';
import { motion } from 'framer-motion';
import './Players.css';

export default function Players() {
  const { isFavorite, toggleFavorite } = useFavorites('pubg-hub-players');

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">PRO PLAYERS</h1>
        <p className="page-subtitle">Elite competitors from the global PUBG esports scene</p>
      </div>
      <div className="player-grid">
        {players.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
          >
            <PlayerCard
              player={player}
              isFavorite={isFavorite(player.id)}
              onToggleFavorite={toggleFavorite}
            />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
