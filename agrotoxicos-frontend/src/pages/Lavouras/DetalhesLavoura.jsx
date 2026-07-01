import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaMapMarkerAlt, FaCropAlt, FaCalendarAlt, FaFlask, FaHistory } from 'react-icons/fa';
import './DetalhesLavoura.css';

// FUTURO MAPA
function MapView({ localizacao }) {
  return (
    <div className="map-container">
      <div className="map-placeholder">
        <FaMapMarkerAlt className="map-marker" />
        <p>{localizacao}</p>
        <span className="map-note">Mapa interativo seria implementado aqui</span>
      </div>
    </div>
  );
}

// registros de aplicação
function AplicacaoItem({ aplicacao }) {
  return (
    <div className="aplicacao-item">
      <div className="aplicacao-header">
        <div className="aplicacao-data">
          <FaCalendarAlt />
          <strong>{aplicacao.data}</strong>
        </div>
        <span className={`aplicacao-status ${aplicacao.status.toLowerCase()}`}>
          {aplicacao.status}
        </span>
      </div>
      
      <div className="aplicacao-detalhes">
        <p><strong>Bioinsumo:</strong> {aplicacao.bioinsumo}</p>
        <p><strong>Dose:</strong> {aplicacao.dose}</p>
        {aplicacao.observacoes && <p><strong>Observações:</strong> {aplicacao.observacoes}</p>}
      </div>
    </div>
  );
}

function DetalhesLavoura() {
  const { id } = useParams();
  const [lavoura, setLavoura] = useState(null);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    // Simulando dados
    setTimeout(() => {
      const lavouraData = {
        id: parseInt(id),
        nome: "Fazenda São João - Lote 3",
        cultura: "Soja",
        localizacao: "São João da Boa Vista, SP",
        area: 25.5,
        dataPlantio: "10/11/2024",
        proximaAplicacao: "15/05/2025",
        bioinsumoAtual: "Trichoderma harzianum",
        aplicacoes: [
          {
            id: 1,
            data: "10/04/2025",
            bioinsumo: "Trichoderma harzianum",
            dose: "200g/ha",
            status: "Realizada",
            observacoes: "Aplicação após chuva de 15mm"
          },
          {
            id: 2,
            data: "25/03/2025",
            bioinsumo: "Bacillus subtilis",
            dose: "150ml/ha",
            status: "Realizada",
            observacoes: ""
          },
          {
            id: 3,
            data: "15/05/2025",
            bioinsumo: "Trichoderma harzianum",
            dose: "200g/ha",
            status: "Programada",
            observacoes: "Verificar previsão de chuva"
          }
        ]
      };
      
      setLavoura(lavouraData);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return <div className="loading">Carregando dados da lavoura...</div>;
  }

  if (!lavoura) {
    return <div className="error">Lavoura não encontrada.</div>;
  }

 return (
    <div className="lavoura-detalhes-container">
      <div className="detalhes-header">
        <Link to="/lavouras" className="voltar-link">
          <FaArrowLeft /> Voltar
        </Link>
        <h1>{lavoura.nome}</h1>
        <span className={`cultura-badge ${lavoura.cultura.toLowerCase()}`}>
          {lavoura.cultura}
        </span>
      </div>

      <div className="detalhes-grid">
        <div className="card info-card">
          <h2>Informações da Lavoura</h2>
          <p><strong>Localização:</strong> {lavoura.localizacao}</p>
          <p><strong>Área:</strong> {lavoura.area} hectares</p>
          <p><strong>Data do Plantio:</strong> {lavoura.dataPlantio}</p>
          <p><strong>Próxima Aplicação:</strong> {lavoura.proximaAplicacao}</p>
          <p><strong>Bioinsumo Atual:</strong> {lavoura.bioinsumoAtual}</p>
        </div>

        <div className="card map-card">
          <h2>Localização no Mapa</h2>
          <MapView localizacao={lavoura.localizacao} />
        </div>
      </div>

      <div className="aplicacoes-section">
        <h2>Histórico de Aplicações</h2>
        {lavoura.aplicacoes.map(aplicacao => (
          <AplicacaoItem key={aplicacao.id} aplicacao={aplicacao} />
        ))}
      </div>
    </div>
  );
}

export default DetalhesLavoura;
