import { useState } from 'react';
import { motion } from 'framer-motion';
import { useFavorites } from '../hooks/useFavorites';
import { vehicles } from '../data/vehicles';
import VehicleCard from '../components/VehicleCard';
import Modal from '../components/Modal';
import './Vehicles.css';

const types = ['ALL', 'Cars', 'SUVs', 'Motorcycles', 'Boats', 'Special Vehicles'];

export default function Vehicles() {
  const [type, setType] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const { isFavorite, toggleFavorite } = useFavorites('pubg-hub-vehicles');
  const open = selected !== null;

  const filtered = type === 'ALL' ? vehicles : vehicles.filter(v => v.type === type);
  const selectedVehicle = selected ? vehicles.find(v => v.id === selected.id) : null;

  return (
    <main className="page">
      <div className="page-header">
        <h1 className="page-title">VEHICLES</h1>
        <p className="page-subtitle">Land, sea and air transportation for every tactical situation</p>
      </div>

      <div className="vehicle-filters">
        <div className="filter-tabs" role="group">
          {types.map(t => (
            <button
              key={t}
              className={`filter-tab ${type === t ? 'active' : ''}`}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="vehicle-grid">
        {filtered.map((vehicle, i) => (
          <motion.div
            key={vehicle.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: i * 0.02 }}
          >
            <VehicleCard
              vehicle={vehicle}
              isFavorite={isFavorite(vehicle.id)}
              onToggleFavorite={toggleFavorite}
              onSelect={(v) => setSelected({ id: v.id })}
            />
          </motion.div>
        ))}
      </div>

      <Modal isOpen={open} onClose={() => setSelected(null)}>
        {selectedVehicle && (
          <div className="vehicle-modal">
            <div className="vehicle-modal-image">
              <img src={selectedVehicle.image} alt={selectedVehicle.name} onError={(e) => { e.target.onerror = null; }} />
            </div>
            <div className="vehicle-modal-content">
              <span className="vm-type">{selectedVehicle.type}</span>
              <h2 className="vm-name">{selectedVehicle.name}</h2>
              <p className="vm-desc">{selectedVehicle.description}</p>
              <div className="vm-stats">
                <div className="vm-stat"><span className="vms-label">SPEED</span><span className="vms-value">{selectedVehicle.speed}</span></div>
                <div className="vm-stat"><span className="vms-label">DURABILITY</span><span className="vms-value">{selectedVehicle.durability}</span></div>
                <div className="vm-stat"><span className="vms-label">SEATS</span><span className="vms-value">{selectedVehicle.seats}</span></div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </main>
  );
}
