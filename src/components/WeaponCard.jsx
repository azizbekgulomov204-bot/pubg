import { motion } from 'framer-motion';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import FavoriteButton from './FavoriteButton';
import './WeaponCard.css';

export default function WeaponCard({ weapon, isFavorite, onToggleFavorite, onSelect }) {
  return (
    <motion.div
      className="weapon-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect?.(weapon)}
    >
      <div className="weapon-card-fav">
        <FavoriteButton isFavorite={isFavorite} onClick={() => onToggleFavorite?.(weapon)} />
      </div>
      <div className="weapon-card-image">
        <img
          src={getSafeImage(weapon.image)}
          alt={weapon.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
      </div>
      <div className="weapon-card-content">
        <div className="weapon-card-header">
          <h3 className="weapon-card-name">{weapon.name}</h3>
          <span className="weapon-card-category">{weapon.category}</span>
        </div>
        <div className="weapon-card-stats">
          <div className="weapon-card-stat">
            <span className="wcs-label">DMG</span>
            <span className="wcs-value">{weapon.damage}</span>
          </div>
          <div className="weapon-card-stat">
            <span className="wcs-label">FIRE RATE</span>
            <span className="wcs-value">{weapon.fireRate}s</span>
          </div>
          <div className="weapon-card-stat">
            <span className="wcs-label">MAG</span>
            <span className="wcs-value">{weapon.magazine}</span>
          </div>
          <div className="weapon-card-stat">
            <span className="wcs-label">AMMO</span>
            <span className="wcs-value">{weapon.ammo}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
