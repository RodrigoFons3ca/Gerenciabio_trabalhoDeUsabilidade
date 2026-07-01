import { Link } from 'react-router-dom';
import { FaPlus, FaSeedling, FaFlask, FaCalendarAlt, FaInfoCircle } from 'react-icons/fa';
import './rome.css';

function Home() {
  // exepmlo, mas vao vir da api
  const resumo = {
    totalLavouras: 3,
    proximaAplicacao: '12/05/2025',
    bioinsumoAtivo: 2,
  };

  return (
    <div className="home-container">
      <div className="welcome-section">
        <h1>Bem-vindo ao GerenciaBio</h1>
        <p className="subtitle">
          Gerencie suas lavouras e aplicações de bioinsumos de forma simples e eficiente
        </p>
      </div>

      <div className="info-card">
        <div className="info-header">
          <FaInfoCircle className="info-icon" />
          <h2>O que é o GerenciaBio?</h2>
        </div>
        <p>
          Um sistema para ajudar agricultores a gerenciar o uso de bioinsumos em suas lavouras,
          controlando aplicações, acompanhando resultados e otimizando o manejo sustentável.
        </p>
      </div>

      <section className="resumo-section">
        <h2>Resumo</h2>
        <div className="cards-grid">
          <div className="stat-card">
            <FaSeedling className="stat-icon" />
            <div className="stat-content">
              <span className="stat-value">{resumo.totalLavouras}</span>
              <span className="stat-label">Lavouras cadastradas</span>
            </div>
          </div>

          <div className="stat-card">
            <FaCalendarAlt className="stat-icon" />
            <div className="stat-content">
              <span className="stat-value">{resumo.proximaAplicacao}</span>
              <span className="stat-label">Próxima aplicação</span>
            </div>
          </div>

          <div className="stat-card">
            <FaFlask className="stat-icon" />
            <div className="stat-content">
              <span className="stat-value">{resumo.bioinsumoAtivo}</span>
              <span className="stat-label">Bioinsumos em uso</span>
            </div>
          </div>
        </div>
      </section>

      <section className="actions-section">
        <h2>Ações rápidas</h2>
        <div className="action-buttons">
          <Link to="/lavouras/nova" className="action-button">
            <FaPlus className="action-icon" />
            <span>Nova Lavoura</span>
          </Link>
          <Link to="/bioinsumos" className="action-button">
            <FaFlask className="action-icon" />
            <span>Bioinsumos</span>
          </Link>
          <Link to="/planejamento" className="action-button">
            <FaCalendarAlt className="action-icon" />
            <span>Aplicações</span>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;