import { useState } from 'react';
import { motion } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';
import { items } from '../data/items';
import ItemCard from '../components/ItemCard';
import './Items.css';

const categories = ['ALL', 'Healing', 'Boost', 'Armor', 'Throwable'];

export default function Items() {
  const [category, setCategory] = useState('ALL');
  const { isFavorite, toggleFavorite } = useFavorites('pubg-hub-items');

  const filtered = category === 'ALL' ? items : items.filter(i => i.category === category);

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">ITEMS</h1>
        <p className="page-subtitle">Survival supplies and tactical equipment</p>
      </div>

      <div className="item-filters">
        <div className="filter-tabs" role="group">
          {categories.map(c => (
            <button key={c} className={`filter-tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="item-grid">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
          >
            <ItemCard
              item={item}
              isFavorite={isFavorite(item.id)}
              onToggleFavorite={toggleFavorite}
            />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
