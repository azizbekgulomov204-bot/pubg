import { motion } from 'framer-motion';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import FavoriteButton from './FavoriteButton';
import './ItemCard.css';

export default function ItemCard({ item, isFavorite, onToggleFavorite }) {
  return (
    <motion.div
      className="item-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="item-card-fav">
        <FavoriteButton isFavorite={isFavorite} onClick={() => onToggleFavorite?.(item)} />
      </div>
      <div className="item-card-image">
        <img
          src={getSafeImage(item.image)}
          alt={item.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <span className={`item-rarity rarity-${item.rarity.toLowerCase().replace(' ', '-')}`}>
          {item.rarity}
        </span>
      </div>
      <div className="item-card-content">
        <span className="item-card-category">{item.category}</span>
        <h3 className="item-card-name">{item.name}</h3>
        <p className="item-card-desc">{item.description}</p>
      </div>
    </motion.div>
  );
}
