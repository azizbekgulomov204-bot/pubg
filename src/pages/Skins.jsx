import { useState } from 'react';
import { motion } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';
import { skins } from '../data/skins';
import SkinCard from '../components/SkinCard';
import './Skins.css';

const categories = ['ALL', 'Characters', 'Weapons', 'Vehicles', 'Outfits', 'Parachutes'];

export default function Skins() {
  const [category, setCategory] = useState('ALL');
  const { isFavorite, toggleFavorite } = useFavorites('pubg-hub-skins');

  const filtered = category === 'ALL' ? skins : skins.filter(s => s.category === category);

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">SKINS</h1>
        <p className="page-subtitle">Premium collection showcase — browse and favorite your loadout</p>
      </div>

      <div className="skin-filters">
        <div className="filter-tabs" role="group">
          {categories.map(c => (
            <button key={c} className={`filter-tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="skin-grid">
        {filtered.map((skin, i) => (
          <motion.div
            key={skin.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
          >
            <SkinCard
              skin={skin}
              isFavorite={isFavorite(skin.id)}
              onToggleFavorite={toggleFavorite}
            />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
