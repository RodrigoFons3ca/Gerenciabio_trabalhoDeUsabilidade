import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaPlus, FaExclamationTriangle, FaCheckCircle, FaFilter, FaSortAmountDown } from 'react-icons/fa';
import './Planejamento.css';

// Componente para exibir um item de aplicação
function AplicacaoItem({ aplicacao, lavouras }) {
  // Encontrar a lavoura correspondente à aplicação
  const lavoura = lavouras.find(l => l.id === aplicacao.lavouraId);
  
  // Determinar classe CSS baseada no status
  const getStatusClass = () => {
    if (aplicacao.status === 'Atrasada') return 'status-atrasada';
    if (aplicacao.status === 'Programada') return 'status-programada';
    return 'status-realizada';
  };

  // Ícone correspondente ao status
  const getStatusIcon = () => {
    if (aplicacao.status === 'Atrasada') return <FaExclamationTriangle />;
    if (aplicacao.status === 'Programada') return <FaCalendarAlt />;
    return <FaCheckCircle />;
  };

  return (
    <div className={`aplicacao-item ${getStatusClass()}`}>
      <div className="aplicacao-data">
        <span className="dia">{aplicacao.data.split('/')[0]}</span>
        <span className="mes-ano">{aplicacao.data.split('/')[1]}/{aplicacao.data.split('/')[2]}</span>
      </div>
      
      <div className="aplicacao-info">
        <h3>{lavoura?.nome || 'Lavoura não encontrada'}</h3>
        <p className="aplicacao-bioinsumo">
          <strong>Bioinsumo:</strong> {aplicacao.bioinsumo}
        </p>
        <p className="aplicacao-dose">
          <strong>Dose:</strong> {aplicacao.dose}
        </p>
        <div className={`aplicacao-status ${getStatusClass()}`}>
          {getStatusIcon()} {aplicacao.status}
        </div>
      </div>
      
      <div className="aplicacao-acoes">
        {aplicacao.status === 'Programada' && (
          <button className="btn-concluir">
            Marcar como Realizada
          </button>
        )}
        <Link to={`/lavouras/${aplicacao.lavouraId}`} className="btn-ver-lavoura">
          Ver Lavoura
        </Link>
      </div>
    </div>
  );
}

function Planejamento() {
  // Estados para armazenar dados
  const [aplicacoes, setAplicacoes] = useState([]);
  const [lavouras, setLavouras] = useState([]);
  const [filtro, setFiltro] = useState('todas');
  const [loading, setLoading] = useState(true);
  
  // Dados simulados (em um app real viriam de uma API)
  useEffect(() => {
    // Simulando carregamento de dados
    setTimeout(() => {
      const lavourasData = [
        { id: 1, nome: "Fazenda São João - Lote 3", cultura: "Soja" },
        { id: 2, nome: "Sítio Esperança - Área Sul", cultura: "Milho" },
        { id: 3, nome: "Fazenda Santa Clara", cultura: "Café" }
      ];
      
      const aplicacoesData = [
        {
          id: 1,
          lavouraId: 1,
          data: "10/05/2025",
          bioinsumo: "Trichoderma harzianum",
          dose: "200g/ha",
          status: "Programada",
          observacoes: "Aplicar após chuva"
        },
        {
          id: 2,
          lavouraId: 2,
          data: "15/05/2025",
          bioinsumo: "Bacillus subtilis",
          dose: "150ml/ha",
          status: "Programada",
          observacoes: ""
        },
        {
          id: 3,
          lavouraId: 3,
          data: "05/05/2025",
          bioinsumo: "Beauveria bassiana",
          dose: "300g/ha",
          status: "Atrasada",
          observacoes: "Prioridade alta"
        },
        {
          id: 4,
          lavouraId: 1,
          data: "25/04/2025",
          bioinsumo: "Trichoderma harzianum",
          dose: "200g/ha",
          status: "Realizada",
          observacoes: "Aplicado com sucesso"
        },
        {
          id: 5,
          lavouraId: 2,
          data: "20/04/2025",
          bioinsumo: "Metarhizium anisopliae",
          dose: "250g/ha",
          status: "Realizada",
          observacoes: ""
        }
      ];
      
      setLavouras(lavourasData);
      setAplicacoes(aplicacoesData);
      setLoading(false);
    }, 600);
  }, []);

  // Filtragem de aplicações baseada no status selecionado
  const aplicacoesFiltradas = aplicacoes.filter(aplicacao => {
    if (filtro === 'todas') return true;
    return aplicacao.status.toLowerCase() === filtro.toLowerCase();
  });

  // Ordenar por data (mais recentes primeiro)
  const aplicacoesOrdenadas = [...aplicacoesFiltradas].sort((a, b) => {
    const dataA = a.data.split('/').reverse().join('');
    const dataB = b.data.split('/').reverse().join('');
    return dataB.localeCompare(dataA);
  });

  // Contagem de cada tipo de aplicação
  const contagens = {
    atrasadas: aplicacoes.filter(a => a.status === 'Atrasada').length,
    programadas: aplicacoes.filter(a => a.status === 'Programada').length,
    realizadas: aplicacoes.filter(a => a.status === 'Realizada').length
  };

  if (loading) {
    return <div className="loading">Carregando dados de aplicações...</div>;
  }

  return (
    <div className="planejamento-container">
      <div className="page-header">
        <h1 className="page-title">Planejamento de Aplicações</h1>
        <Link to="/aplicacoes/nova" className="btn">
          <FaPlus /> Nova Aplicação
        </Link>
      </div>

      <div className="contagens-container">
        <div className={`contagem-card ${filtro === 'atrasada' ? 'active' : ''}`} 
             onClick={() => setFiltro('atrasada')}>
          <div className="contagem-valor atrasada">{contagens.atrasadas}</div>
          <div className="contagem-label">Atrasadas</div>
        </div>
        
        <div className={`contagem-card ${filtro === 'programada' ? 'active' : ''}`}
             onClick={() => setFiltro('programada')}>
          <div className="contagem-valor programada">{contagens.programadas}</div>
          <div className="contagem-label">Programadas</div>
        </div>
        
        <div className={`contagem-card ${filtro === 'realizada' ? 'active' : ''}`}
             onClick={() => setFiltro('realizada')}>
          <div className="contagem-valor realizada">{contagens.realizadas}</div>
          <div className="contagem-label">Realizadas</div>
        </div>
        
        <div className={`contagem-card ${filtro === 'todas' ? 'active' : ''}`}
             onClick={() => setFiltro('todas')}>
          <div className="contagem-valor todas">{aplicacoes.length}</div>
          <div className="contagem-label">Total</div>
        </div>
      </div>

      <div className="filtro-container">
        <div className="filtro-label">
          <FaFilter /> Filtrando: {filtro.charAt(0).toUpperCase() + filtro.slice(1)}
        </div>
        <button className="clear-filtro" onClick={() => setFiltro('todas')}>
          Limpar filtro
        </button>
      </div>

      <div className="aplicacoes-lista">
        {aplicacoesOrdenadas.length > 0 ? (
          aplicacoesOrdenadas.map(aplicacao => (
            <AplicacaoItem 
              key={aplicacao.id} 
              aplicacao={aplicacao} 
              lavouras={lavouras} 
            />
          ))
        ) : (
          <div className="sem-aplicacoes">
            <p>Nenhuma aplicação {filtro !== 'todas' ? `com status "${filtro}"` : ''} encontrada.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Planejamento;