import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './CategoryCard.css';

export default function CategoryCard({ title, icon, image, link, subtitle }) {
  return (
    <Link to={link} className="category-card-link">
      <motion.div
        className="category-card"
        whileHover={{ y: -8 }}
        transition={{ duration: 0.3 }}
      >
        <div className="category-card-image">
          <img
            src={getSafeImage(image)}
            alt={title}
            loading="lazy"
            onError={(e) => handleImageError(e)}
          />
          <div className="category-card-overlay" />
        </div>
        <div className="category-card-content">
          <span className="category-card-icon">{icon}</span>
          <h3 className="category-card-title">{title}</h3>
          {subtitle && <p className="category-card-subtitle">{subtitle}</p>}
          <span className="category-card-link-text">
            EXPLORE
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </motion.div>
    </Link>
  );
}
