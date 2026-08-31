import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import FavoriteButton from './FavoriteButton';
import './PlayerCard.css';

export default function PlayerCard({ player, isFavorite, onToggleFavorite }) {
  return (
    <motion.div
      className="player-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="player-card-fav">
        <FavoriteButton isFavorite={isFavorite} onClick={() => onToggleFavorite?.(player)} />
      </div>
      <Link to={`/players/${player.id}`} className="player-card-image">
        <img
          src={getSafeImage(player.image)}
          alt={player.nickname}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <div className="player-card-overlay" />
        <span className="player-rating">{player.rating}</span>
      </Link>
      <div className="player-card-content">
        <h3 className="player-card-nick">{player.nickname}</h3>
        <p className="player-card-realname">{player.realName}</p>
        <div className="player-card-meta">
          <span className="player-card-country">{player.country}</span>
          <span className="player-card-team">{player.team}</span>
        </div>
        <p className="player-card-role">{player.role}</p>
      </div>
    </motion.div>
  );
}
