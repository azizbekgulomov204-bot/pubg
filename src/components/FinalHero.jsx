import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import './FinalHero.css';

export default function FinalHero() {
  return (
    <section className="final-hero">
      <div className="final-hero-bg">
        <div className="final-hero-overlay" />
        <div className="final-hero-smoke" />
      </div>
      <div className="final-hero-content">
        <motion.h2
          className="final-hero-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          READY TO <span className="final-hero-accent">DROP?</span>
        </motion.h2>
        <motion.p
          className="final-hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Choose your map. Build your loadout. Enter the battleground.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link to="/maps" className="btn-primary final-hero-btn">
            EXPLORE PUBG
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </motion.div>
        <motion.div
          className="final-hero-cats"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <span>MAPS</span>
          <span className="final-hero-dot">•</span>
          <span>WEAPONS</span>
          <span className="final-hero-dot">•</span>
          <span>VEHICLES</span>
          <span className="final-hero-dot">•</span>
          <span>ESPORTS</span>
        </motion.div>
      </div>
    </section>
  );
}
