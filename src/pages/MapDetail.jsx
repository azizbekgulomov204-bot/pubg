import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { maps, getMapById } from '../data/maps';
import { getSafeImage, handleImageError } from '../utils/imageLoader';
import './MapDetail.css';

const getOtherMaps = (id) => maps.filter(m => m.id !== id).slice(0, 3);

export default function MapDetail() {
  const { id } = useParams();
  const map = getMapById(id);
  let otherMaps = [];

  if (!map) {
    return (
      <main className="page">
        <div className="not-found">
          <h1>MAP NOT FOUND</h1>
          <Link to="/maps" className="btn-primary">BACK TO MAPS</Link>
        </div>
      </main>
    );
  }
  
  otherMaps = getOtherMaps(map.id);

  return (
    <main className="map-detail">
      <div className="map-detail-hero">
        <img
          src={getSafeImage(map.background)}
          alt={map.name}
          onError={(e) => handleImageError(e)}
        />
        <div className="map-detail-overlay" />
        <div className="map-detail-hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="map-detail-location">{map.location}</span>
            <h1 className="map-detail-title">{map.name}</h1>
            <p className="map-detail-desc">{map.description}</p>
          </motion.div>
        </div>
        <div className="map-detail-stats">
          <div className="map-detail-stat">
            <span className="mds-value">{map.size}</span>
            <span className="mds-label">MAP SIZE</span>
          </div>
          <div className="map-detail-stat">
            <span className="mds-value">{map.players}</span>
            <span className="mds-label">PLAYERS</span>
          </div>
          <div className="map-detail-stat">
            <span className="mds-value">{map.terrain}</span>
            <span className="mds-label">TERRAIN</span>
          </div>
        </div>
      </div>

      <div className="map-detail-body">
        <div className="map-detail-weather">
          <h3>WEATHER CONDITIONS</h3>
          <div className="weather-tags">
            {map.weather.map(w => (
              <span key={w} className="weather-tag">{w}</span>
            ))}
          </div>
        </div>

        <div className="map-detail-grid">
          <div className="map-detail-section hot-drop">
            <div className="map-section-header">
              <h3>HOT DROP</h3>
              <span className="map-section-icon">🔥</span>
            </div>
            <p className="map-section-note">High-risk, high-reward landing zones for aggressive players.</p>
            <ul>
              {map.hotDrops.map(loc => <li key={loc}>{loc}</li>)}
            </ul>
          </div>
          <div className="map-detail-section safe-landing">
            <div className="map-section-header">
              <h3>SAFE LANDING</h3>
              <span className="map-section-icon">🛡️</span>
            </div>
            <p className="map-section-note">Quiet zones for players prioritizing early survival.</p>
            <ul>
              {map.safeLanding.map(loc => <li key={loc}>{loc}</li>)}
            </ul>
          </div>
          <div className="map-detail-section loot-zone">
            <div className="map-section-header">
              <h3>LOOT ZONES</h3>
              <span className="map-section-icon">🎒</span>
            </div>
            <p className="map-section-note">High-tier loot spawns for gearing up quickly.</p>
            <ul>
              {map.lootZones.map(loc => <li key={loc}>{loc}</li>)}
            </ul>
          </div>
          <div className="map-detail-section key-location">
            <div className="map-section-header">
              <h3>KEY LOCATIONS</h3>
              <span className="map-section-icon">📍</span>
            </div>
            <p className="map-section-note">Strategic landmarks that shape the mid-game.</p>
            <ul>
              {map.keyLocations.map(loc => <li key={loc}>{loc}</li>)}
            </ul>
          </div>
        </div>

        <p className="demo-label">NOTE: Tactical information presented as demo/reference data. Verify with in-game experience for competitive play.</p>

        <div className="other-maps">
          <h3 className="other-maps-title">OTHER MAPS</h3>
          <div className="other-maps-grid">
            {otherMaps.map(om => (
              <Link key={om.id} to={`/maps/${om.id}`} className="other-map-link">
                <div className="other-map-card">
                  <img src={getSafeImage(om.image)} alt={om.name} loading="lazy" onError={(e) => handleImageError(e)} />
                  <span className="other-map-name">{om.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
