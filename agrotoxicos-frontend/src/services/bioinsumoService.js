import axios from 'axios';

const API_BASE_URL = 'https://api.cnptia.embrapa.br/bioinsumos/v2';

const bioinsumos_client = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

bioinsumos_client.interceptors.request.use(config => {
    config.headers['Authorization'] = 'Bearer 87c3de6f-0be6-3d5b-a997-b29b56dc89b4';
    return config;
}, error => {
    return Promise.reject(error);
});

export const bioinsumosService = {
    getAllInoculantes: async ({
        q = null,
        atividade = null,
        cultura = null,
        cultura_nome_cientifico = null,
        especie = null,
        natureza_fisica = null,
        razao_social = null,
        registro_produto = null,
        tipo = null,
        uf = null,
        page = 1
    } = {}) => {
        // eslint-disable-next-line no-useless-catch
        try {
            const response = await bioinsumos_client.get('/search/inoculantes', {
                params: {
                    q,
                    atividade,
                    cultura,
                    cultura_nome_cientifico,
                    especie,
                    natureza_fisica,
                    razao_social,
                    registro_produto,
                    tipo,
                    uf,
                    page
                }
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getProdutosBiologicos: async ({
        q = null,
        atividade = null,
        cultura = null,
        cultura_nome_cientifico = null,
        especie = null,
        natureza_fisica = null,
        razao_social = null,
        registro_produto = null,
        tipo = null,
        uf = null,
        page = 1
    } = {}) => {
        // eslint-disable-next-line no-useless-catch
        try {
            const response = await bioinsumos_client.get('/search/produtos-biologicos', {
                params: {
                    q,
                    atividade,
                    cultura,
                    cultura_nome_cientifico,
                    especie,
                    natureza_fisica,
                    razao_social,
                    registro_produto,
                    tipo,
                    uf,
                    page
                }
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getAllProdutosBiologicos: async ({
        q = null,
        praga_nome_cientifico = null,
        praga_nome_comum = null,
        numero_registro = null,
        marca_comercial = null,
        titular_registro = null,
        cultura = null,
        classe_categoria_agronomica = null,
        classificacao_ambiental = null,
        classificacao_toxicologica = null,
        formulacao = null,
        ingrediente_ativo = null,
        grupo_quimico = null,
        modo_acao = null,
        tecnica_aplicacao = null,
        produto_biologico = null,
        produto_agricultura_organica = null,
        inflamavel = null,
        corrosivo = null,
        page = 1
    } = {}) => {
        // eslint-disable-next-line no-useless-catch
        try {
            const response = await bioinsumos_client.get('/search/produtos-biologicos', {
                params: {
                    q,
                    praga_nome_cientifico,
                    praga_nome_comum,
                    numero_registro,
                    marca_comercial,
                    titular_registro,
                    cultura,
                    classe_categoria_agronomica,
                    classificacao_ambiental,
                    classificacao_toxicologica,
                    formulacao,
                    ingrediente_ativo,
                    grupo_quimico,
                    modo_acao,
                    tecnica_aplicacao,
                    produto_biologico,
                    produto_agricultura_organica,
                    inflamavel,
                    corrosivo,
                    page
                }
            });
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};

export default bioinsumos_client;
