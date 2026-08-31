import { motion } from 'framer-motion';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './TournamentCard.css';

export default function TournamentCard({ tournament }) {
  return (
    <motion.div
      className="tournament-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="tournament-card-image">
        <img
          src={getSafeImage(tournament.image)}
          alt={tournament.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <div className="tournament-card-overlay" />
        <span className={`tournament-status ${tournament.status}`}>
          {tournament.status.toUpperCase()}
        </span>
      </div>
      <div className="tournament-card-content">
        <h3 className="tournament-card-name">{tournament.name}</h3>
        <div className="tournament-card-info">
          <span>{tournament.location}</span>
          <span>{tournament.date}</span>
        </div>
        <div className="tournament-card-prizes">
          <div className="tournament-prize">
            <span className="tp-label">PRIZE POOL</span>
            <span className="tp-value">{tournament.prizePool}</span>
          </div>
          <div className="tournament-prize">
            <span className="tp-label">TEAMS</span>
            <span className="tp-value">{tournament.teams}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
