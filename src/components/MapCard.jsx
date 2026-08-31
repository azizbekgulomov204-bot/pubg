import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import FavoriteButton from './FavoriteButton';
import './MapCard.css';

export default function MapCard({ map, isFavorite, onToggleFavorite }) {
  return (
    <motion.div
      className="map-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="map-card-image">
        <img
          src={getSafeImage(map.image)}
          alt={map.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <div className="map-card-overlay" />
        <div className="map-card-fav">
          <FavoriteButton isFavorite={isFavorite} onClick={() => onToggleFavorite?.(map)} />
        </div>
        <div className="map-card-stats">
          <div className="map-stat">
            <span className="map-stat-value">{map.size}</span>
            <span className="map-stat-label">SIZE</span>
          </div>
          <div className="map-stat-divider" />
          <div className="map-stat">
            <span className="map-stat-value">{map.players}</span>
            <span className="map-stat-label">PLAYERS</span>
          </div>
        </div>
      </div>
      <div className="map-card-content">
        <h3 className="map-card-name">{map.name}</h3>
        <p className="map-card-terrain">{map.terrain}</p>
        <p className="map-card-desc">{map.description}</p>
        <Link to={`/maps/${map.id}`} className="map-card-link">
          EXPLORE MAP
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
}
