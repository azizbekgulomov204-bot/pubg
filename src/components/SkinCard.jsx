import { motion } from 'framer-motion';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import FavoriteButton from './FavoriteButton';
import './SkinCard.css';

export default function SkinCard({ skin, isFavorite, onToggleFavorite }) {
  return (
    <motion.div
      className="skin-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="skin-card-fav">
        <FavoriteButton isFavorite={isFavorite} onClick={() => onToggleFavorite?.(skin)} />
      </div>
      <div className="skin-card-image">
        <img
          src={getSafeImage(skin.image)}
          alt={skin.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <div className="skin-card-glow" />
      </div>
      <div className="skin-card-content">
        <span className="skin-card-category">{skin.category}</span>
        <h3 className="skin-card-name">{skin.name}</h3>
        <div className="skin-card-meta">
          <span className="skin-card-collection">{skin.collection}</span>
          <span className={`skin-card-rarity rarity-${skin.rarity.toLowerCase().replace(' ', '-')}`}>
            {skin.rarity}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
