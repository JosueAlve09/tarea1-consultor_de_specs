import { useEffect, useState } from 'react';
import HardwarePanel from '../components/HardwarePanel.jsx';
import GameSearchPanel from '../components/GameSearchPanel.jsx';
import { searchGames } from '../services/gameApi.js';

const cpuTiers = {
  'Intel i3': 1,
  'Intel i5': 2,
  'Intel i7': 3,
  'Intel i9': 4,
  'AMD Ryzen 3': 1,
  'AMD Ryzen 5': 2,
  'AMD Ryzen 7': 3,
  'AMD Ryzen 9': 4,
};

const gpuTiers = {
  'GTX 1050': 1,
  'GTX 1660': 2,
  'RTX 2060': 3,
  'RTX 3070': 4,
  'RTX 4090': 5,
  'RX 6500 XT': 2,
  'RX 6600 XT': 3,
  'RX 6700 XT': 4,
  'RX 7800 XT': 5,
};

const platformOptions = ['All', 'PC', 'PS5', 'Xbox', 'Multiplatform'];
const genreOptions = ['All', 'RPG', 'Aventura', 'Shooter', 'Carreras', 'Battle Royale'];

function normalizeCpu(value) {
  if (typeof value !== 'string') return value;
  const parts = value.split(' ');
  return parts.length >= 2 ? `${parts[0]} ${parts[1]}` : value;
}

function compareLevel(selected, required, tiers) {
  const selectedTier = tiers[normalizeCpu(selected)] ?? 0;
  const requiredTier = tiers[normalizeCpu(required)] ?? 0;
  return selectedTier >= requiredTier;
}

function checkCompatibility(hardware, requirements) {
  if (!requirements) return false;
  const cpuOk = compareLevel(hardware.cpu, requirements.min.cpu, cpuTiers);
  const gpuOk = compareLevel(hardware.gpu, requirements.min.gpu, gpuTiers);
  const ramOk = hardware.ram >= requirements.min.ram;
  return cpuOk && gpuOk && ramOk;
}

function GamePage() {
  const [searchQuery, setSearchQuery] = useState('Cyberpunk');
  const [selectedHardware, setSelectedHardware] = useState({
    cpu: 'Intel i5 11ª gen',
    gpu: 'RTX 2060',
    ram: 16,
  });
  const [games, setGames] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [platformFilter, setPlatformFilter] = useState('All');
  const [genreFilter, setGenreFilter] = useState('All');
  const [selectedGame, setSelectedGame] = useState(null);
  const [isCompatible, setIsCompatible] = useState(false);

  const handleSearch = async (query, platform = platformFilter, genre = genreFilter) => {
    if (!query.trim() && platform === 'All' && genre === 'All') {
      setStatus('idle');
      setError('Ingresa el nombre de un juego, o selecciona filtros.');
      setGames([]);
      return;
    }

    setStatus('loading');
    setError('');
    setSelectedGame(null);

    try {
      const results = await searchGames(query, { platform, genre });
      setGames(results);
      setStatus('success');
      if (results.length === 0) {
        setError('No se encontraron juegos para esa búsqueda.');
      }
    } catch (err) {
      setStatus('error');
      setError('Error al buscar juegos. Intenta más tarde.');
    }
  };

  useEffect(() => {
    if (!searchQuery.trim()) return;
    handleSearch(searchQuery);
  }, []);

  useEffect(() => {
    if (!selectedGame) return;
    setIsCompatible(checkCompatibility(selectedHardware, selectedGame.requirements));
  }, [selectedGame, selectedHardware]);

  const handleHardwareChange = (field, value) => {
    setSelectedHardware((prev) => ({
      ...prev,
      [field]: field === 'ram' ? Number(value) : value,
    }));
  };

  const handlePlatformChange = (value) => {
    setPlatformFilter(value);
  };

  const handleGenreChange = (value) => {
    setGenreFilter(value);
  };

  const handleSelectGame = (game) => {
    setSelectedGame(game);
    setIsCompatible(checkCompatibility(selectedHardware, game.requirements));
  };

  return (
    <main className="game-page">
      <section className="page-header">
        <div>
          <p className="eyebrow">Game System</p>
          <h1>Busca tu juego y verifica tus requisitos</h1>
          <p className="lead">
            Selecciona tu CPU, GPU y RAM para ver si tu equipo cumple con los requisitos mínimos del juego.
          </p>
        </div>
        <div className="header-pill">
          <span>Gaming</span>
          <strong>Modern UI</strong>
        </div>
      </section>

      <div className="page-grid">
        <HardwarePanel
          hardware={selectedHardware}
          onHardwareChange={handleHardwareChange}
          selectedGame={selectedGame}
          isCompatible={isCompatible}
        />

        <GameSearchPanel
          query={searchQuery}
          onQueryChange={setSearchQuery}
          platformFilter={platformFilter}
          genreFilter={genreFilter}
          platformOptions={platformOptions}
          genreOptions={genreOptions}
          onPlatformChange={handlePlatformChange}
          onGenreChange={handleGenreChange}
          onSearch={handleSearch}
          games={games}
          status={status}
          error={error}
          onSelectGame={handleSelectGame}
          selectedGame={selectedGame}
          isCompatible={isCompatible}
        />
      </div>
    </main>
  );
}

export default GamePage;
