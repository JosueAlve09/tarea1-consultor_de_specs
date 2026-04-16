const games = [
  {
    id: 'cyberpunk2077',
    name: 'Cyberpunk 2077',
    genre: 'RPG / Acción',
    platform: 'PC / PS5',
    description: 'Mundo abierto futurista con misiones, combates y mucho estilo neon.',
    requirements: {
      min: { cpu: 'Intel i5', gpu: 'GTX 1660', ram: 16, storage: 70, drive: 'SSD' },
      rec: { cpu: 'Intel i7', gpu: 'RTX 3070', ram: 32, storage: 90, drive: 'SSD' },
    },
  },
  {
    id: 'horizon-zero-dawn',
    name: 'Horizon Zero Dawn',
    genre: 'Aventura / Acción',
    platform: 'PC',
    description: 'Aventura épica en un mundo postapocalíptico con máquinas futuristas.',
    requirements: {
      min: { cpu: 'Intel i5', gpu: 'GTX 1050', ram: 8, storage: 50, drive: 'SSD' },
      rec: { cpu: 'Intel i7', gpu: 'RTX 2060', ram: 16, storage: 65, drive: 'SSD' },
    },
  },
  {
    id: 'resident-evil-village',
    name: 'Resident Evil Village',
    genre: 'Horror / Survival',
    platform: 'PC / PS5',
    description: 'Terror, exploración y combate en una villa inquietante.',
    requirements: {
      min: { cpu: 'Intel i5', gpu: 'GTX 1050', ram: 8, storage: 40, drive: 'SSD' },
      rec: { cpu: 'Intel i7', gpu: 'RTX 2060', ram: 16, storage: 55, drive: 'SSD' },
    },
  },
  {
    id: 'forza-horizon-5',
    name: 'Forza Horizon 5',
    genre: 'Carreras',
    platform: 'PC / Xbox',
    description: 'Carreras de mundo abierto con paisajes vibrantes y autos de alto desempeño.',
    requirements: {
      min: { cpu: 'Intel i5', gpu: 'GTX 1660', ram: 16, storage: 110, drive: 'SSD' },
      rec: { cpu: 'Intel i7', gpu: 'RTX 3070', ram: 32, storage: 130, drive: 'SSD' },
    },
  },
  {
    id: 'valorant',
    name: 'Valorant',
    genre: 'Shooter táctico',
    platform: 'PC',
    description: 'FPS competitivo con partidas ágiles y un estilo gráfico moderno.',
    requirements: {
      min: { cpu: 'Intel i3', gpu: 'GTX 1050', ram: 8, storage: 20, drive: 'HDD' },
      rec: { cpu: 'Intel i5', gpu: 'RTX 2060', ram: 16, storage: 30, drive: 'HDD' },
    },
  },
  {
    id: 'elden-ring',
    name: 'Elden Ring',
    genre: 'RPG / Fantasía',
    platform: 'PC / PS5',
    description: 'Aventura épica en un mundo abierto medieval lleno de desafíos.',
    requirements: {
      min: { cpu: 'AMD Ryzen 5', gpu: 'RX 6600 XT', ram: 12, storage: 60, drive: 'SSD' },
      rec: { cpu: 'AMD Ryzen 7', gpu: 'RX 7800 XT', ram: 16, storage: 80, drive: 'SSD' },
    },
  },
  {
    id: 'doom-eternal',
    name: 'Doom Eternal',
    genre: 'Shooter / Acción',
    platform: 'PC / Xbox',
    description: 'Aplasta demonios a alta velocidad con una experiencia gráfica explosiva.',
    requirements: {
      min: { cpu: 'Intel i5', gpu: 'GTX 1060', ram: 8, storage: 50, drive: 'HDD' },
      rec: { cpu: 'Intel i7', gpu: 'RTX 3070', ram: 16, storage: 60, drive: 'HDD' },
    },
  },
  {
    id: 'assassins-creed-valhalla',
    name: 'Assassin’s Creed Valhalla',
    genre: 'Aventura / Acción',
    platform: 'PC / PS5 / Xbox',
    description: 'Viaja al mundo vikingo con combate dinámico y exploración masiva.',
    requirements: {
      min: { cpu: 'AMD Ryzen 5', gpu: 'RX 6600 XT', ram: 12, storage: 80, drive: 'SSD' },
      rec: { cpu: 'AMD Ryzen 7', gpu: 'RX 6700 XT', ram: 16, storage: 100, drive: 'SSD' },
    },
  },
  {
    id: 'fortnite',
    name: 'Fortnite',
    genre: 'Battle Royale',
    platform: 'Multiplatform',
    description: 'Partidas competitivas con construcción rápida y estilo colorido.',
    requirements: {
      min: { cpu: 'AMD Ryzen 3', gpu: 'RX 6500 XT', ram: 8, storage: 30, drive: 'HDD' },
      rec: { cpu: 'AMD Ryzen 5', gpu: 'RX 6600 XT', ram: 16, storage: 40, drive: 'HDD' },
    },
  },
];

export async function searchGames(query, filters = {}) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const normalized = query.toLowerCase();
      let filtered = games.filter((game) => {
        const matchesQuery = !normalized || game.name.toLowerCase().includes(normalized);
        const matchesPlatform = !filters.platform || filters.platform === 'All'
          ? true
          : filters.platform === 'Multiplatform'
            ? game.platform.includes('/')
            : game.platform.toLowerCase().includes(filters.platform.toLowerCase());
        const matchesGenre = !filters.genre || filters.genre === 'All'
          ? true
          : game.genre.toLowerCase().includes(filters.genre.toLowerCase());
        return matchesQuery && matchesPlatform && matchesGenre;
      });
      resolve(filtered);
    }, 250);
  });
}

export async function getGameRequirements(gameId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const game = games.find((item) => item.id === gameId);
      resolve(game?.requirements || null);
    }, 200);
  });
}
