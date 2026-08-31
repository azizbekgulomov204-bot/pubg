import { motion } from 'framer-motion';
import './FavoriteButton.css';

export default function FavoriteButton({ isFavorite, onClick, size = 'md' }) {
  return (
    <motion.button
      className={`fav-btn ${isFavorite ? 'active' : ''} ${size}`}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick?.(); }}
      whileTap={{ scale: 0.8 }}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </motion.button>
  );
}
