import { motion } from 'framer-motion';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import FavoriteButton from './FavoriteButton';
import './VehicleCard.css';

export default function VehicleCard({ vehicle, isFavorite, onToggleFavorite, onSelect }) {
  return (
    <motion.div
      className="vehicle-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onClick={() => onSelect?.(vehicle)}
    >
      <div className="vehicle-card-fav">
        <FavoriteButton isFavorite={isFavorite} onClick={() => onToggleFavorite?.(vehicle)} />
      </div>
      <div className="vehicle-card-image">
        <img
          src={getSafeImage(vehicle.image)}
          alt={vehicle.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <span className="vehicle-card-type">{vehicle.type}</span>
      </div>
      <div className="vehicle-card-content">
        <h3 className="vehicle-card-name">{vehicle.name}</h3>
        <p className="vehicle-card-desc">{vehicle.description}</p>
        <div className="vehicle-card-stats">
          <div className="vehicle-stat">
            <span className="vs-label">SPEED</span>
            <span className="vs-value">{vehicle.speed}</span>
          </div>
          <div className="vehicle-stat">
            <span className="vs-label">DURABILITY</span>
            <span className="vs-value">{vehicle.durability}</span>
          </div>
          <div className="vehicle-stat">
            <span className="vs-label">SEATS</span>
            <span className="vs-value">{vehicle.seats}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
