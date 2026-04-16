function GameCard({ game, active, onSelect, compatibility }) {
  return (
    <article className={`game-card ${active ? 'active' : ''}`} onClick={onSelect}>
      <div className="game-card-header">
        <div>
          <h3>{game.name}</h3>
          <p>{game.genre}</p>
        </div>
        <span className="badge soft">{game.platform}</span>
      </div>

      <p className="game-description">{game.description}</p>

      <div className="game-card-footer">
        <div>
          <strong>Min:</strong> {game.requirements.min.cpu}, {game.requirements.min.gpu}, {game.requirements.min.ram} GB
        </div>
        <div>
          <strong>Espacio:</strong> {game.requirements.min.storage} GB · {game.requirements.min.drive}
        </div>
        <span className="badge small">{compatibility}</span>
      </div>
    </article>
  );
}

export default GameCard;
