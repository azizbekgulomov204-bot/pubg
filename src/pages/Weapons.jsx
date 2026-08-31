import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';
import { weapons } from '../data/weapons';
import WeaponCard from '../components/WeaponCard';
import Modal from '../components/Modal';
import './Weapons.css';

const filters = ['ALL', 'AR', 'DMR', 'SNIPER', 'SMG', 'SHOTGUN', 'PISTOL', 'LMG'];

const categoryMap = {
  'ALL': null,
  'AR': 'Assault Rifles',
  'DMR': 'DMR',
  'SNIPER': 'Sniper Rifles',
  'SMG': 'SMG',
  'SHOTGUN': 'Shotguns',
  'PISTOL': 'Pistols',
  'LMG': 'LMG'
};

const statBars = (weapon) => [
  { label: 'Damage', value: weapon.damage / 1.2 },
  { label: 'Range', value: weapon.range },
  { label: 'Accuracy', value: weapon.accuracy },
  { label: 'Mobility', value: weapon.mobility }
];

export default function Weapons() {
  const [filter, setFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const { isFavorite, toggleFavorite } = useFavorites('pubg-hub-weapons');
  const open = selected !== null;

  const filtered = categoryMap[filter]
    ? weapons.filter(w => w.category === categoryMap[filter])
    : weapons;

  const selectedWeapon = selected ? weapons.find(w => w.id === selected.id) : null;

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">WEAPONS</h1>
        <p className="page-subtitle">Complete arsenal database — select a weapon for details</p>
      </div>

      <div className="weapon-filters">
        <div className="filter-tabs" role="group" aria-label="Weapon category filters">
          {filters.map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="weapon-grid">
        {filtered.map((weapon, i) => (
          <motion.div
            key={weapon.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
          >
            <WeaponCard
              weapon={weapon}
              isFavorite={isFavorite(weapon.id)}
              onToggleFavorite={toggleFavorite}
              onSelect={(w) => setSelected({ id: w.id })}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedWeapon && (
          <Modal isOpen={open} onClose={() => setSelected(null)}>
            <div className="weapon-modal">
              <div className="weapon-modal-image">
                <img
                  src={selectedWeapon.image}
                  alt={selectedWeapon.name}
                  onError={(e) => { e.target.onerror = null; }}
                />
                <span className="weapon-modal-category">{selectedWeapon.category}</span>
              </div>
              <div className="weapon-modal-content">
                <h2 className="weapon-modal-name">{selectedWeapon.name}</h2>
                <div className="weapon-modal-specs">
                  <div className="wm-spec"><span className="wms-label">AMMO</span><span className="wms-value">{selectedWeapon.ammo}</span></div>
                  <div className="wm-spec"><span className="wms-label">DAMAGE</span><span className="wms-value">{selectedWeapon.damage}</span></div>
                  <div className="wm-spec"><span className="wms-label">FIRE RATE</span><span className="wms-value">{selectedWeapon.fireRate}s</span></div>
                  <div className="wm-spec"><span className="wms-label">MAGAZINE</span><span className="wms-value">{selectedWeapon.magazine}</span></div>
                </div>
                <p className="weapon-modal-desc">{selectedWeapon.description}</p>
                <div className="weapon-stat-bars">
                  {statBars(selectedWeapon).map((stat, i) => (
                    <div key={stat.label} className="weapon-stat-row">
                      <span className="wsr-label">{stat.label}</span>
                      <div className="wsr-track">
                        <motion.div
                          className={`wsr-fill ${stat.label.toLowerCase()}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(stat.value, 100)}%` }}
                          transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
                        />
                      </div>
                      <span className="wsr-value">{Math.round(stat.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Modal>
        )}
      </AnimatePresence>
    </main>
  );
}
