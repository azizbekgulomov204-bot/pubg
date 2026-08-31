import { useState, useCallback, useMemo } from 'react';
import { maps } from '../data/maps';
import { weapons } from '../data/weapons';
import { vehicles } from '../data/vehicles';
import { items } from '../data/items';
import { skins } from '../data/skins';
import { players } from '../data/players';
import { teams } from '../data/teams';
import { tournaments } from '../data/tournaments';
import { news } from '../data/news';

export function useSearch() {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const results = useMemo(() => {
    if (!query.trim()) return {};
    const q = query.toLowerCase();

    const mapResults = maps.filter(m =>
      m.name.toLowerCase().includes(q) || m.terrain.toLowerCase().includes(q)
    );
    const weaponResults = weapons.filter(w =>
      w.name.toLowerCase().includes(q) || w.category.toLowerCase().includes(q) || w.ammo.toLowerCase().includes(q)
    );
    const vehicleResults = vehicles.filter(v =>
      v.name.toLowerCase().includes(q) || v.type.toLowerCase().includes(q)
    );
    const itemResults = items.filter(i =>
      i.name.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)
    );
    const skinResults = skins.filter(s =>
      s.name.toLowerCase().includes(q) || s.collection.toLowerCase().includes(q)
    );
    const playerResults = players.filter(p =>
      p.nickname.toLowerCase().includes(q) || p.realName.toLowerCase().includes(q) || p.team.toLowerCase().includes(q)
    );
    const teamResults = teams.filter(t =>
      t.name.toLowerCase().includes(q) || t.region.toLowerCase().includes(q)
    );
    const tournamentResults = tournaments.filter(t =>
      t.name.toLowerCase().includes(q) || t.location.toLowerCase().includes(q)
    );
    const newsResults = news.filter(n =>
      n.title.toLowerCase().includes(q) || n.category.toLowerCase().includes(q)
    );

    const all = {};
    if (mapResults.length) all.Maps = mapResults;
    if (weaponResults.length) all.Weapons = weaponResults;
    if (vehicleResults.length) all.Vehicles = vehicleResults;
    if (itemResults.length) all.Items = itemResults;
    if (skinResults.length) all.Skins = skinResults;
    if (playerResults.length) all.Players = playerResults;
    if (teamResults.length) all.Teams = teamResults;
    if (tournamentResults.length) all.Tournaments = tournamentResults;
    if (newsResults.length) all.News = newsResults;

    return all;
  }, [query]);

  const openSearch = useCallback(() => setIsOpen(true), []);
  const closeSearch = useCallback(() => { setIsOpen(false); setQuery(''); }, []);

  return { query, setQuery, results, isOpen, openSearch, closeSearch };
}
