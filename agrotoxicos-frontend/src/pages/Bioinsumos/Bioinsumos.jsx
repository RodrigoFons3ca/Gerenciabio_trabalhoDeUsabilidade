import { useState, useEffect } from 'react';
import { FaSearch, FaFlask, FaStar, FaRegStar, FaInfoCircle, FaFilter } from 'react-icons/fa';
import './Bioinsumos.css';
import { bioinsumosService } from '../../services/bioinsumoService';

function BioinsumoCard({ bioinsumo, toggleFavorite }) {
  return (
    <div className="bioinsumo-card">
      <div className="bioinsumo-header">
        <h3>{bioinsumo.nome}</h3>
        <button 
          className="favorite-btn" 
          onClick={() => toggleFavorite(bioinsumo.id)}
          aria-label={bioinsumo.favorito ? "Remover dos favoritos" : "Adicionar aos favoritos"}
        >
          {bioinsumo.favorito ? <FaStar className="star-icon active" /> : <FaRegStar className="star-icon" />}
        </button>
      </div>
      
      <div className="bioinsumo-tipo">
        <FaFlask className="tipo-icon" />
        <span>{bioinsumo.tipo}</span>
      </div>
      
      <div className="bioinsumo-tags">
        {bioinsumo.tags.map((tag, index) => (
          <span key={index} className="tag">{tag}</span>
        ))}
      </div>
      
      <p className="bioinsumo-descricao">{bioinsumo.descricao}</p>
      
      <div className="bioinsumo-footer">
        <button className="btn btn-secondary btn-sm">
          Ver detalhes
        </button>
        
        {bioinsumo.emUso && (
          <span className="em-uso-badge">Em uso</span>
        )}
      </div>
    </div>
  );
}

function Bioinsumos() {
  const [bioinsumos, setBioinsumos] = useState([]);
  const [filteredBioinsumos, setFilteredBioinsumos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('todos');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const inoculantesData = await bioinsumosService.getAllInoculantes({});
        const produtosBiologicosData = await bioinsumosService.getProdutosBiologicos({});
        const allProdutosBiologicosData = await bioinsumosService.getAllProdutosBiologicos({});

        const dadosUnificados = [
          ...(inoculantesData.resultados || []),
          ...(produtosBiologicosData.resultados || []),
          ...(allProdutosBiologicosData.resultados || [])
        ].map((item, index) => ({
          id: index + 1,
          nome: item.nomeComercial || item.nome || 'Sem nome',
          tipo: item.tipoProduto || item.tipo || 'Desconhecido',
          descricao: item.descricaoProduto || item.descricao || 'Sem descrição',
          tags: item.culturas || ['Sem cultura'],
          favorito: false,
          emUso: false
        }));

        setBioinsumos(dadosUnificados);
        setFilteredBioinsumos(dadosUnificados);
        setLoading(false);
      } catch (error) {
        console.error('Erro ao carregar bioinsumos:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const toggleFavorite = (id) => {
    const updated = bioinsumos.map(item => 
      item.id === id ? { ...item, favorito: !item.favorito } : item
    );
    setBioinsumos(updated);
    filterBioinsumos(updated, searchTerm, activeFilter);
  };

  const filterBioinsumos = (list, term, filter) => {
    let filtered = [...list];
    if (term) {
      filtered = filtered.filter(item =>
        item.nome.toLowerCase().includes(term.toLowerCase()) ||
        item.descricao.toLowerCase().includes(term.toLowerCase()) ||
        item.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    }

    if (filter !== 'todos') {
      if (filter === 'favoritos') {
        filtered = filtered.filter(item => item.favorito);
      } else if (filter === 'em-uso') {
        filtered = filtered.filter(item => item.emUso);
      } else if (filter === 'fungicidas') {
        filtered = filtered.filter(item => item.tipo.toLowerCase().includes('fungicida'));
      } else if (filter === 'inseticidas') {
        filtered = filtered.filter(item => item.tipo.toLowerCase().includes('inseticida'));
      } else if (filter === 'inoculantes') {
        filtered = filtered.filter(item => item.tipo.toLowerCase().includes('inoculante'));
      }
    }

    setFilteredBioinsumos(filtered);
  };

  useEffect(() => {
    filterBioinsumos(bioinsumos, searchTerm, activeFilter);
  }, [searchTerm, activeFilter]);

  return (
    <div className="bioinsumos-container">
      <div className="page-header">
        <h1 className="page-title">Bioinsumos</h1>
        <div className="info-tooltip">
          <FaInfoCircle className="info-icon" />
          <span className="tooltip-text">
            Bioinsumos são produtos biológicos utilizados no controle de pragas, doenças e 
            no fornecimento de nutrientes, substituindo ou complementando os produtos químicos.
          </span>
        </div>
      </div>

      <div className="search-section">
        <div className="search-bar">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Buscar bioinsumo..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="filter-options">
          <span className="filter-label"><FaFilter /> Filtrar:</span>
          <div className="filter-buttons">
            {['todos', 'favoritos', 'em-uso', 'fungicidas', 'inseticidas', 'inoculantes'].map((filtro) => (
              <button
                key={filtro}
                className={`filter-btn ${activeFilter === filtro ? 'active' : ''}`}
                onClick={() => setActiveFilter(filtro)}
              >
                {filtro.charAt(0).toUpperCase() + filtro.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading">Carregando bioinsumos...</div>
      ) : (
        <>
          {filteredBioinsumos.length > 0 ? (
            <div className="bioinsumos-grid">
              {filteredBioinsumos.map(bioinsumo => (
                <BioinsumoCard 
                  key={bioinsumo.id} 
                  bioinsumo={bioinsumo} 
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p>Nenhum bioinsumo encontrado com os filtros selecionados.</p>
              {searchTerm && (
                <button className="btn" onClick={() => setSearchTerm('')}>
                  Limpar busca
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Bioinsumos;
