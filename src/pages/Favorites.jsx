import { useFavorites } from '../hooks/useFavorites';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './Favorites.css';

const sections = [
  { key: 'pubg-hub-weapons', title: 'WEAPONS', route: '/weapons' },
  { key: 'pubg-hub-maps', title: 'MAPS', route: '/maps' },
  { key: 'pubg-hub-vehicles', title: 'VEHICLES', route: '/vehicles' },
  { key: 'pubg-hub-skins', title: 'SKINS', route: '/skins' },
  { key: 'pubg-hub-players', title: 'PLAYERS', route: '/players' },
  { key: 'pubg-hub-items', title: 'ITEMS', route: '/items' }
];

export default function Favorites() {
  const weapons = useFavorites(sections[0].key);
  const maps = useFavorites(sections[1].key);
  const vehicles = useFavorites(sections[2].key);
  const skins = useFavorites(sections[3].key);
  const players = useFavorites(sections[4].key);
  const items = useFavorites(sections[5].key);

  const groups = [
    { ...sections[0], favorites: weapons.favorites, toggle: weapons.toggleFavorite },
    { ...sections[1], favorites: maps.favorites, toggle: maps.toggleFavorite },
    { ...sections[2], favorites: vehicles.favorites, toggle: vehicles.toggleFavorite },
    { ...sections[3], favorites: skins.favorites, toggle: skins.toggleFavorite },
    { ...sections[4], favorites: players.favorites, toggle: players.toggleFavorite },
    { ...sections[5], favorites: items.favorites, toggle: items.toggleFavorite }
  ];

  const hasAny = groups.some(g => g.favorites.length > 0);

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">FAVORITES</h1>
        <p className="page-subtitle">Your saved loadout and collections</p>
      </div>

      {!hasAny && (
        <div className="favorites-empty">
          <div className="favorites-empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </div>
          <h2 className="favorites-empty-title">Your loadout is empty.</h2>
          <p className="favorites-empty-text">
            Browse weapons, maps, vehicles, skins, players and items, then tap the heart to save them here.
          </p>
          <Link to="/weapons" className="btn-primary">
            EXPLORE LOADOUT
          </Link>
        </div>
      )}

      {hasAny && (
        <div className="favorites-groups">
          {groups.map(({ key, title, route, favorites, toggle }) => (
            favorites.length > 0 && (
              <section key={key} className="fav-group">
                <div className="fav-group-header">
                  <h2 className="fav-group-title">{title}</h2>
                  <span className="fav-group-count">{favorites.length}</span>
                </div>
                <div className="fav-group-grid">
                  {favorites.map(fav => (
                    <motion.div
                      key={fav.id}
                      className="fav-item"
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                    >
                      <div className="fav-item-info">
                        <span className="fav-item-name">{fav.name || fav.nickname || 'Item'}</span>
                        <span className="fav-item-cat">{fav.category || fav.type || fav.role || ''}</span>
                      </div>
                      <div className="fav-item-actions">
                        <Link to={route || '/'} className="fav-item-open">OPEN</Link>
                        <button className="fav-item-remove" onClick={() => toggle(fav)} aria-label="Remove">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>
            )
          ))}
        </div>
      )}
    </main>
  );
}
