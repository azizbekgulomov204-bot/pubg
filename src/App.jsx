import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import CustomCursor from './components/CustomCursor';
import { useSearch } from './hooks/useSearch';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Maps from './pages/Maps';
import MapDetail from './pages/MapDetail';
import Weapons from './pages/Weapons';
import Vehicles from './pages/Vehicles';
import Items from './pages/Items';
import Skins from './pages/Skins';
import Modes from './pages/Modes';
import Players from './pages/Players';
import PlayerDetail from './pages/PlayerDetail';
import Esports from './pages/Esports';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Favorites from './pages/Favorites';
import './main.css';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/maps" element={<PageTransition><Maps /></PageTransition>} />
        <Route path="/maps/:id" element={<PageTransition><MapDetail /></PageTransition>} />
        <Route path="/weapons" element={<PageTransition><Weapons /></PageTransition>} />
        <Route path="/vehicles" element={<PageTransition><Vehicles /></PageTransition>} />
        <Route path="/items" element={<PageTransition><Items /></PageTransition>} />
        <Route path="/skins" element={<PageTransition><Skins /></PageTransition>} />
        <Route path="/modes" element={<PageTransition><Modes /></PageTransition>} />
        <Route path="/players" element={<PageTransition><Players /></PageTransition>} />
        <Route path="/players/:id" element={<PageTransition><PlayerDetail /></PageTransition>} />
        <Route path="/esports" element={<PageTransition><Esports /></PageTransition>} />
        <Route path="/news" element={<PageTransition><News /></PageTransition>} />
        <Route path="/news/:id" element={<PageTransition><NewsDetail /></PageTransition>} />
        <Route path="/favorites" element={<PageTransition><Favorites /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const search = useSearch();

  return (
    <Router>
      <div className="app">
        <CustomCursor />
        <Navbar onSearchOpen={search.openSearch} />
        <SearchModal
          isOpen={search.isOpen}
          onClose={search.closeSearch}
          query={search.query}
          setQuery={search.setQuery}
          results={search.results}
        />
        <AnimatedRoutes />
        <Footer />
      </div>
    </Router>
  );
}

export default App;
