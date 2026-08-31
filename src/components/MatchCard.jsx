import { motion } from 'framer-motion';
import { getTeamById } from '../data/teams';
import './MatchCard.css';

export default function MatchCard({ match, index = 0 }) {
  const teamA = getTeamById(match.teamA.toLowerCase().replace(/[^a-z]/g, ''));
  const teamB = getTeamById(match.teamB.toLowerCase().replace(/[^a-z]/g, ''));

  return (
    <motion.div
      className={`match-card ${match.status}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <div className="match-card-header">
        <span className="match-tournament">{match.tournament}</span>
        <span className={`match-status-badge ${match.status}`}>
          {match.status === 'live' && <span className="live-dot" />}
          {match.status.toUpperCase()}
        </span>
      </div>
      <div className="match-card-body">
        <div className="match-team">
          <div className="match-team-logo">
            {teamA ? teamA.name.slice(0, 2) : match.teamA.slice(0, 2)}
          </div>
          <span className="match-team-name">{match.teamA}</span>
        </div>
        <div className="match-versus">
          <span className="match-vs">VS</span>
          {match.score && (
            <span className="match-score">{match.score}</span>
          )}
          {match.time && !match.score && (
            <span className="match-time">{match.time}</span>
          )}
        </div>
        <div className="match-team">
          <div className="match-team-logo">
            {teamB ? teamB.name.slice(0, 2) : match.teamB.slice(0, 2)}
          </div>
          <span className="match-team-name">{match.teamB}</span>
        </div>
      </div>
      <div className="match-card-footer">
        <span className="match-map">MAP: {match.map}</span>
        {match.winner && (
          <span className="match-winner">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            WINNER: {match.winner}
          </span>
        )}
      </div>
    </motion.div>
  );
}
