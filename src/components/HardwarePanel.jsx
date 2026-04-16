function HardwarePanel({ hardware, onHardwareChange, selectedGame, isCompatible }) {
  return (
    <section className="panel hardware-panel">
      <div className="panel-title">
        <div>
          <p className="eyebrow">Tu configuración</p>
          <h2>Componentes</h2>
        </div>
        <span className="badge soft">Updated</span>
      </div>

      {selectedGame && (
        <div className="panel-card game-selected-card">
          <p className="label">Juego seleccionado</p>
          <div className="hardware-summary">
            <span>{selectedGame.name}</span>
            <span>{selectedGame.genre}</span>
          </div>
          <div className={`status-badge ${isCompatible ? 'success' : 'danger'}`}>
            {isCompatible ? 'Compatible' : 'No compatible'}
          </div>
        </div>
      )}

      <div className="hardware-fields">
        <label>
          CPU
          <select value={hardware.cpu} onChange={(e) => onHardwareChange('cpu', e.target.value)}>
            <option>Intel i3 10ª gen</option>
            <option>Intel i5 11ª gen</option>
            <option>Intel i7 12ª gen</option>
            <option>Intel i9 13ª gen</option>
            <option>AMD Ryzen 3 3100</option>
            <option>AMD Ryzen 5 5600</option>
            <option>AMD Ryzen 7 5800</option>
            <option>AMD Ryzen 9 7900</option>
          </select>
        </label>

        <label>
          GPU
          <select value={hardware.gpu} onChange={(e) => onHardwareChange('gpu', e.target.value)}>
            <option>GTX 1050</option>
            <option>GTX 1660</option>
            <option>RTX 2060</option>
            <option>RTX 3070</option>
            <option>RTX 4090</option>
            <option>RX 6500 XT</option>
            <option>RX 6600 XT</option>
            <option>RX 6700 XT</option>
            <option>RX 7800 XT</option>
          </select>
        </label>

        <label>
          RAM
          <select value={hardware.ram} onChange={(e) => onHardwareChange('ram', e.target.value)}>
            <option value="8">8 GB</option>
            <option value="16">16 GB</option>
            <option value="32">32 GB</option>
            <option value="64">64 GB</option>
          </select>
        </label>
      </div>

      <div className="panel-card">
        <p className="label">Estado del equipo</p>
        <div className="hardware-summary">
          <span>{hardware.cpu}</span>
          <span>{hardware.gpu}</span>
          <span>{hardware.ram} GB RAM</span>
        </div>
        <div className={`status-badge ${selectedGame ? (isCompatible ? 'success' : 'danger') : 'neutral'}`}>
          {selectedGame ? (isCompatible ? 'Compatible' : 'No compatible') : 'Selecciona un juego'}
        </div>
      </div>
    </section>
  );
}

export default HardwarePanel;
