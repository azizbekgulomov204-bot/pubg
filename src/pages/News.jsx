import { useState } from 'react';
import { motion } from 'framer-motion';
import { news } from '../data/news';
import NewsCard from '../components/NewsCard';
import './News.css';

const categories = ['ALL', 'Updates', 'Patch Notes', 'Esports', 'Events', 'Community'];

export default function News() {
  const [category, setCategory] = useState('ALL');
  const filtered = category === 'ALL' ? news : news.filter(n => n.category === category);

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">LATEST PUBG NEWS</h1>
        <p className="page-subtitle">Updates, patch notes and events from the battleground</p>
      </div>

      <div className="news-filters">
        <div className="filter-tabs" role="group">
          {categories.map(c => (
            <button key={c} className={`filter-tab ${category === c ? 'active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="news-grid">
        {filtered.map((item, i) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <NewsCard newsItem={item} />
          </motion.div>
        ))}
      </div>
    </main>
  );
}
