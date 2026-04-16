import GameCard from './GameCard.jsx';

function GameSearchPanel({
  query,
  onQueryChange,
  platformFilter,
  genreFilter,
  platformOptions,
  genreOptions,
  onPlatformChange,
  onGenreChange,
  onSearch,
  games,
  status,
  error,
  onSelectGame,
  selectedGame,
  isCompatible,
}) {
  return (
    <section className="panel search-panel">
      <div className="panel-title">
        <div>
          <p className="eyebrow">Buscar juego</p>
          <h2>Compatibilidad</h2>
        </div>
        <span className="badge accent">Live</span>
      </div>

      <div className="filters-row">
        <label className="filter-field">
          Plataforma
          <select value={platformFilter} onChange={(e) => onPlatformChange(e.target.value)}>
            {platformOptions.map((platform) => (
              <option key={platform} value={platform}>{platform}</option>
            ))}
          </select>
        </label>
        <label className="filter-field">
          Categoría
          <select value={genreFilter} onChange={(e) => onGenreChange(e.target.value)}>
            {genreOptions.map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </label>
      </div>

      <form className="search-form" onSubmit={(e) => { e.preventDefault(); onSearch(query); }}>
        <input
          type="text"
          placeholder="Escribe el nombre del juego..."
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
        <button type="submit" className="primary-button" disabled={!query.trim() && platformFilter === 'All' && genreFilter === 'All'}>
          Buscar
        </button>
      </form>

      <div className="search-status">
        {status === 'idle' && <p className="info">Escribe el nombre de un juego y presiona Buscar.</p>}
        {status === 'loading' && <p className="info">Buscando juegos...</p>}
        {error && <p className="error-message">{error}</p>}
        {status === 'success' && games.length === 0 && !error && <p className="info">Ningún juego encontrado.</p>}
      </div>

      <div className="game-list">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            active={selectedGame?.id === game.id}
            onSelect={() => onSelectGame(game)}
            compatibility={selectedGame?.id === game.id ? (isCompatible ? 'Compatible' : 'No compatible') : 'Seleccionar'}
          />
        ))}
      </div>
    </section>
  );
}

export default GameSearchPanel;
