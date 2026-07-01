function BioinsumoCard({ bioinsumo }) {
    return (
      <div className="bioinsumo-card">
        <div className="bioinsumo-header">
          <h3>{bioinsumo.nome}</h3>
        </div>
  
        <div className="bioinsumo-tipo">
          <span className={`tipo-badge ${bioinsumo.tipo}`}>
            {bioinsumo.tipo.replace('-', ' ')}
          </span>
        </div>
  
        <div className="bioinsumo-descricao">
          {bioinsumo.descricao}
        </div>
  
        <div className="bioinsumo-culturas">
          <strong>Culturas:</strong>
          <div className="culturas-lista">
            {bioinsumo.culturas.map((cultura, index) => (
              <span key={index} className="cultura-item">{cultura}</span>
            ))}
          </div>
        </div>
      </div>
    );
  }
  
  export default BioinsumoCard;
  