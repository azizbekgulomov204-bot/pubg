import { useFavorites } from '../hooks/useFavorites';
import { maps } from '../data/maps';
import MapCard from '../components/MapCard';
import { motion } from 'framer-motion';
import './ListPages.css';

export default function Maps() {
  const { isFavorite, toggleFavorite } = useFavorites('pubg-hub-maps');

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">MAPS</h1>
        <p className="page-subtitle">Battle royale arenas across the world</p>
      </div>
      <div className="page-grid map-grid">
        {maps.map((map, i) => (
          <motion.div
            key={map.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.04 }}
          >
            <MapCard
              map={map}
              isFavorite={isFavorite(map.id)}
              onToggleFavorite={toggleFavorite}
            />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
