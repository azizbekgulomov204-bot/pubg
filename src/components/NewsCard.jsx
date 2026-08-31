import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './NewsCard.css';

export default function NewsCard({ newsItem }) {
  return (
    <motion.div
      className="news-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <Link to={`/news/${newsItem.id}`} className="news-card-image">
        <img
          src={getSafeImage(newsItem.image)}
          alt={newsItem.title}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <div className="news-card-overlay" />
        <span className="news-card-category">{newsItem.category}</span>
        <span className="news-card-date">{newsItem.date}</span>
      </Link>
      <div className="news-card-content">
        <h3 className="news-card-title">
          <Link to={`/news/${newsItem.id}`}>{newsItem.title}</Link>
        </h3>
        <p className="news-card-desc">{newsItem.description}</p>
        <Link to={`/news/${newsItem.id}`} className="news-card-link">
          READ MORE
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </motion.div>
  );
}
