import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getPlayerById, players } from '../data/players';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './PlayerDetail.css';

export default function PlayerDetail() {
  const { id } = useParams();
  const player = getPlayerById(id);
  const otherPlayers = players.filter(p => p.id !== id).slice(0, 3);

  if (!player) {
    return (
      <main className="page">
        <div className="not-found">
          <h1>PLAYER NOT FOUND</h1>
          <Link to="/players" className="btn-primary">BACK TO PLAYERS</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="player-detail">
      <div className="player-detail-hero">
        <img src={getSafeImage(player.image)} alt={player.nickname} onError={(e) => handleImageError(e)} />
        <div className="player-detail-bg">
          <div className="player-detail-overlay" />
          <div className="player-detail-info">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="pd-country">{player.country}</span>
              <h1 className="pd-nickname">{player.nickname}</h1>
              <p className="pd-realname">{player.realName}</p>
              <div className="pd-tags">
                <span className="pd-teams">{player.team}</span>
                <span className="pd-role">{player.role}</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="player-detail-body">
        <div className="pd-stats-row">
          <div className="pd-stat-card">
            <span className="pd-stat-value">{player.rating}</span>
            <span className="pd-stat-label">RATING</span>
          </div>
          <div className="pd-stat-card">
            <span className="pd-stat-value">--</span>
            <span className="pd-stat-label">KILLS</span>
          </div>
          <div className="pd-stat-card">
            <span className="pd-stat-value">--</span>
            <span className="pd-stat-label">WINS</span>
          </div>
          <div className="pd-stat-card">
            <span className="pd-stat-value">--</span>
            <span className="pd-stat-label">KNOCKOUTS</span>
          </div>
        </div>

        <div className="pd-achievements">
          <h3>ACHIEVEMENTS & TOURNAMENT HISTORY</h3>
          <div className="pd-tournaments">
            <div className="pd-tournament-item">
              <span className="pd-tournament-name">PUBG Global Championship</span>
              <span className="pd-tournament-result">1st Place</span>
            </div>
            <div className="pd-tournament-item">
              <span className="pd-tournament-name">PUBG Global Series</span>
              <span className="pd-tournament-result">Top 3</span>
            </div>
            <div className="pd-tournament-item">
              <span className="pd-tournament-name">Continental Series</span>
              <span className="pd-tournament-result">Champion</span>
            </div>
          </div>
          <p className="pd-demo-note">Demo data — personal statistics are illustrative and not official live performance records.</p>
        </div>

        <div className="pd-other">
          <h3>MORE PLAYERS</h3>
          <div className="pd-other-grid">
            {otherPlayers.map(op => (
              <Link key={op.id} to={`/players/${op.id}`} className="pd-other-link">
                <div className="pd-other-card">
                  <span className="pd-other-nick">{op.nickname}</span>
                  <span className="pd-other-team">{op.team}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
