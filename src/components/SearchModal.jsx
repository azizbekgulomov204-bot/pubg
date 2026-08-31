import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import './SearchModal.css';

const categoryRoutes = {
  Maps: '/maps',
  Weapons: '/weapons',
  Vehicles: '/vehicles',
  Items: '/items',
  Skins: '/skins',
  Players: '/players',
  Teams: '/esports',
  Tournaments: '/esports',
  News: '/news'
};

export default function SearchModal({ isOpen, onClose, query, setQuery, results }) {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSelect = (category, item) => {
    const base = categoryRoutes[category] || '/';
    if (category === 'Maps') navigate(`/maps/${item.id}`);
    else if (category === 'Weapons') navigate(`/weapons`);
    else if (category === 'Players') navigate(`/players/${item.id}`);
    else navigate(base);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="search-modal"
            initial={{ opacity: 0, y: -30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.97 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="search-input-wrap">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                ref={inputRef}
                type="text"
                placeholder="Search maps, weapons, vehicles, players..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
              />
              <kbd className="search-kbd">ESC</kbd>
            </div>
            <div className="search-results">
              {Object.keys(results).length === 0 && query.trim() && (
                <div className="search-empty">No results found for &ldquo;{query}&rdquo;</div>
              )}
              {Object.keys(results).length === 0 && !query.trim() && (
                <div className="search-empty">Start typing to search across all content</div>
              )}
              {Object.entries(results).map(([category, items]) => (
                <div key={category} className="search-group">
                  <div className="search-group-title">{category}</div>
                  {items.map(item => (
                    <button
                      key={item.id}
                      className="search-result-item"
                      onClick={() => handleSelect(category, item)}
                    >
                      <span className="search-result-name">{item.name || item.nickname || item.title}</span>
                      <span className="search-result-meta">
                        {item.category || item.type || item.role || item.team || ''}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
