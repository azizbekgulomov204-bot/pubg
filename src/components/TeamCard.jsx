import { motion } from 'framer-motion';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './TeamCard.css';

export default function TeamCard({ team }) {
  return (
    <motion.div
      className="team-card"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
    >
      <div className="team-card-image">
        <img
          src={getSafeImage(team.logo)}
          alt={team.name}
          loading="lazy"
          onError={(e) => handleImageError(e)}
        />
        <span className={`team-rating ${team.rating >= 90 ? 'high' : team.rating >= 86 ? 'mid' : ''}`}>
          {team.rating}
        </span>
      </div>
      <div className="team-card-content">
        <h3 className="team-card-name">{team.name}</h3>
        <span className="team-card-region">{team.region}</span>
        <div className="team-card-meta">
          <span className="team-card-wins">{team.wins} WINS</span>
        </div>
      </div>
    </motion.div>
  );
}
