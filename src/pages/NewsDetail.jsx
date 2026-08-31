import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getNewsById, news } from '../data/news';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './NewsDetail.css';

export default function NewsDetail() {
  const { id } = useParams();
  const article = getNewsById(id);
  const related = news.filter(n => n.id !== id).slice(0, 3);

  if (!article) {
    return (
      <main className="page">
        <div className="not-found">
          <h1>ARTICLE NOT FOUND</h1>
          <Link to="/news" className="btn-primary">BACK TO NEWS</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="news-detail">
      <div className="news-detail-hero">
        <img src={getSafeImage(article.image)} alt={article.title} onError={(e) => handleImageError(e)} />
        <div className="news-detail-overlay" />
        <div className="news-detail-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="news-detail-tags">
              <span className="news-detail-category">{article.category}</span>
              <span className="news-detail-date">{article.date}</span>
            </div>
            <h1 className="news-detail-title">{article.title}</h1>
          </motion.div>
        </div>
      </div>
      <div className="news-detail-body">
        <p className="news-detail-body-text">{article.description}</p>
        <p className="news-detail-body-text">
          The PUBG Hub community continues to grow as players around the world drop into the battleground. 
          Our platform brings together maps, weapons, strategies and the competitive esports scene in one 
          comprehensive resource for every kind of player.
        </p>
        <p className="news-detail-body-text">
          Stay tuned for more detailed coverage, in-depth analysis and community highlights. Follow us across 
          social channels to never miss an update from the world of PUBG.
        </p>
        <div className="news-detail-related">
          <h3>RELATED ARTICLES</h3>
          <div className="news-detail-related-grid">
            {related.map(rel => (
              <Link key={rel.id} to={`/news/${rel.id}`} className="nd-related-link">
                <div className="nd-related-card">
                  <span className="nd-related-title">{rel.title}</span>
                  <span className="nd-related-date">{rel.date}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
