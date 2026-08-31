import { motion } from 'framer-motion';
import { tournaments, matches } from '../data/tournaments';
import { teams } from '../data/teams';
import TournamentCard from '../components/TournamentCard';
import MatchCard from '../components/MatchCard';
import TeamCard from '../components/TeamCard';
import './Esports.css';

function motionWrapper({ children, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Esports() {
  const sorted = [...teams].sort((a, b) => b.rating - a.rating);

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">PUBG ESPORTS</h1>
        <p className="page-subtitle">The competitive battleground — tournaments, teams and live matches</p>
      </div>

      <section className="esp-section">
        <h2 className="esp-section-title">MATCH CENTER</h2>
        <p className="esp-section-note">Schedules and scores shown are demo/reference data, not verified live broadcasts.</p>
        <div className="esp-matches-grid">
          {matches.map((match, i) => (
            <MatchCard key={match.id} match={match} index={i} />
          ))}
        </div>
      </section>

      <section className="esp-section">
        <h2 className="esp-section-title">TOURNAMENTS</h2>
        <div className="esp-tournaments-grid">
          {tournaments.map((t, i) => (
            <motionWrapper key={t.id} delay={i * 0.05}>
              <TournamentCard tournament={t} />
            </motionWrapper>
          ))}
        </div>
      </section>

      <section className="esp-section">
        <h2 className="esp-section-title">RANKINGS</h2>
        <div className="esp-rankings-table">
          <div className="rank-table-header">
            <span>#</span><span>TEAM</span><span>REGION</span><span>WINS</span><span>RATING</span>
          </div>
          {sorted.map((team, i) => (
            <motionWrapper key={team.id} delay={i * 0.03}>
              <div className={`rank-table-row ${i < 3 ? 'top' : ''}`}>
                <span className="rank-pos">{i + 1}</span>
                <span className="rank-team">{team.name}</span>
                <span className="rank-region">{team.region}</span>
                <span className="rank-wins">{team.wins}</span>
                <span className="rank-rating">{team.rating}</span>
              </div>
            </motionWrapper>
          ))}
        </div>
      </section>

      <section className="esp-section">
        <h2 className="esp-section-title">FEATURED TEAMS</h2>
        <div className="esp-teams-grid">
          {teams.slice(0, 8).map((team, i) => (
            <motionWrapper key={team.id} delay={i * 0.05}>
              <TeamCard team={team} />
            </motionWrapper>
          ))}
        </div>
      </section>
    </main>
  );
}
