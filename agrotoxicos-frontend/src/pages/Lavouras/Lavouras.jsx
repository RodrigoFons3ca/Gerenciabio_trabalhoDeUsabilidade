import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPlus,
  FaMapMarkerAlt,
  FaCropAlt,
  FaCalendarAlt,
  FaArrowRight
} from 'react-icons/fa';
import './Lavouras.css';

// Componente para o card de cada lavoura
function LavouraCard({ lavoura }) {
  return (
    <div className="lavoura-card">
      <div className="lavoura-header">
        <h3>{lavoura.nome}</h3>
        <span className={`cultura-badge ${lavoura.cultura.toLowerCase()}`}>
          {lavoura.cultura}
        </span>
      </div>

      <div className="lavoura-info">
        <div className="info-item">
          <FaMapMarkerAlt className="info-icon" />
          <span>{lavoura.localizacao}</span>
        </div>
        <div className="info-item">
          <FaCropAlt className="info-icon" />
          <span>{lavoura.area} hectares</span>
        </div>
        <div className="info-item">
          <FaCalendarAlt className="info-icon" />
          <span>Próxima aplicação: {lavoura.proximaAplicacao}</span>
        </div>
      </div>

      <div className="bioinsumo-current">
        <strong>Bioinsumo atual:</strong> {lavoura.bioinsumoAtual}
      </div>

      <Link to={`/lavouras/${lavoura.id}`} className="view-details">
        Ver detalhes <FaArrowRight />
      </Link>
    </div>
  );
}

function Lavouras() {
  const [lavouras, setLavouras] = useState(() => {
    const stored = localStorage.getItem('lavouras');
    return stored ? JSON.parse(stored) : [];
  });

  // Campos do formulário
  const [nome, setNome] = useState('');
  const [cultura, setCultura] = useState('');
  const [localizacao, setLocalizacao] = useState('');
  const [area, setArea] = useState('');
  const [proximaAplicacao, setProximaAplicacao] = useState('');
  const [bioinsumoAtual, setBioinsumoAtual] = useState('');

  // Salva no localStorage sempre que lavouras mudarem
  useEffect(() => {
    localStorage.setItem('lavouras', JSON.stringify(lavouras));
  }, [lavouras]);

  const handleAddLavoura = (e) => {
    e.preventDefault();

    const novaLavoura = {
      id: Date.now(),
      nome,
      cultura,
      localizacao,
      area: parseFloat(area),
      proximaAplicacao,
      bioinsumoAtual
    };

    setLavouras([...lavouras, novaLavoura]);

    // Limpa o formulário
    setNome('');
    setCultura('');
    setLocalizacao('');
    setArea('');
    setProximaAplicacao('');
    setBioinsumoAtual('');
  };

  return (
    <div className="lavouras-container">
      <div className="page-header">
        <h1 className="page-title">Minhas Lavouras</h1>
        <Link to="/lavouras/nova" className="btn">
          <FaPlus /> Nova Lavoura
        </Link>
      </div>

      {/* Formulário para adicionar nova lavoura */}
      <form className="nova-lavoura-form" onSubmit={handleAddLavoura}>
        <h2>Adicionar Nova Lavoura</h2>
        <input
          type="text"
          placeholder="Nome da lavoura"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Cultura (ex: Soja, Milho)"
          value={cultura}
          onChange={(e) => setCultura(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Localização"
          value={localizacao}
          onChange={(e) => setLocalizacao(e.target.value)}
          required
        />
        <input
          type="number"
          step="0.1"
          placeholder="Área em hectares"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          required
        />
        <input
          type="date"
          value={proximaAplicacao}
          onChange={(e) => setProximaAplicacao(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Bioinsumo atual"
          value={bioinsumoAtual}
          onChange={(e) => setBioinsumoAtual(e.target.value)}
          required
        />
        <button type="submit" className="btn">
          <FaPlus /> Adicionar
        </button>
      </form>

      {lavouras.length > 0 ? (
        <div className="lavouras-grid">
          {lavouras.map((lavoura) => (
            <LavouraCard key={lavoura.id} lavoura={lavoura} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Você ainda não tem nenhuma lavoura cadastrada.</p>
          <Link to="/lavouras/nova" className="btn">
            <FaPlus /> Cadastrar Primeira Lavoura
          </Link>
        </div>
      )}
    </div>
  );
}

export default Lavouras;
