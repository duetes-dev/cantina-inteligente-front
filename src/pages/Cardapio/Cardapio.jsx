import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User,
    Search,
    SlidersHorizontal,
    Star,
    Droplets,
    Flame,
    Leaf,
    AlertCircle,
    Clock,
    Plus,
    ShoppingBag,
    ArrowRight,
    Home as IconeInicio,
    Utensils,
} from 'lucide-react';
import estilos from './Cardapio.module.css';

useEffect(() => {
    async function fetchCategorias() {
        try {
            const response = await api.get('/categorias');
            // Processar os dados das categorias
        } catch (error) {
            console.error('Erro ao buscar categorias:', error);
        }
    }

    fetchCategorias();
}, []);

useEffect(() => {
    async function fetchProdutos() {
        try {
            const response = await api.get('/produtos');
            // Processar os dados dos produtos
        } catch (error) {
            console.error('Erro ao buscar produtos:', error);
        }
    }

    fetchProdutos();
}, []);

export default function Cardapio() {
    const navegar = useNavigate();
    const [busca, setBusca] = useState('');
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('todos');
    const [quantidadeItens, setQuantidadeItens] = useState(2);
    const [valorTotal, setValorTotal] = useState(14.5);

    const formatarMoeda = (valor) => {
        return valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
        });
    };

    const produtosFiltrados = PRODUTOS_CARDAPIO.filter((produto) => {
        const correspondeCategoria =
            categoriaSelecionada === 'todos' || produto.categoria === categoriaSelecionada;
        const correspondeBusca =
            produto.nome.toLowerCase().includes(busca.toLowerCase()) ||
            produto.descricao.toLowerCase().includes(busca.toLowerCase());

        return correspondeCategoria && correspondeBusca;
    });

    const lidarComAdicionar = (evento, produto) => {
        evento.stopPropagation();
        if (!produto.disponivel) return;
        setQuantidadeItens((anterior) => anterior + 1);
        setValorTotal((anterior) => anterior + produto.preco);
    };

    const renderizarIconeSelo = (nomeSelo) => {
        switch (nomeSelo) {
            case 'Mais pedido':
                return <Star size={11} />;
            case '100% Integral':
                return <Droplets size={11} />;
            case 'Quentinho da Fornada':
                return <Flame size={11} />;
            case 'Fit & Leve':
                return <Leaf size={11} />;
            case 'Últimas unidades':
                return <AlertCircle size={11} />;
            default:
                return null;
        }
    };

    return (
        <div className={estilos.paginaCardapio}>
            <div className={estilos.containerMobile}>
                {/* Cabeçalho Superior */}
                <header className={estilos.cabecalhoSuperior}>
                    <div className={estilos.espacadorTopo} />
                    <div className={estilos.tituloCabecalho}>
                        <span className={estilos.marcaTopo}>CANTINA INTELIGENTE</span>
                        <strong className={estilos.subtituloTopo}>Cardápio</strong>
                    </div>
                    <button
                        type="button"
                        className={estilos.botaoPerfilTopo}
                        onClick={() => navegar('/dashboard')}
                        aria-label="Perfil do estudante">
                        <User size={18} />
                    </button>
                </header>

                {/* Barra de Busca e Filtro */}
                <div className={estilos.linhaBusca}>
                    <div className={estilos.caixaBusca}>
                        <Search size={16} className={estilos.iconeBusca} />
                        <input
                            type="text"
                            className={estilos.campoBusca}
                            placeholder="Buscar sanduíches, sucos, frutas..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                        />
                    </div>
                    <button
                        type="button"
                        className={estilos.botaoFiltro}
                        aria-label="Filtrar cardápio">
                        <SlidersHorizontal size={16} />
                    </button>
                </div>

                {/* Abas de Categorias */}
                <div className={estilos.listaFiltros}>
                    {FILTROS_CATEGORIA.map((filtro) => {
                        const ativo = categoriaSelecionada === filtro.id;
                        return (
                            <button
                                key={filtro.id}
                                type="button"
                                onClick={() => setCategoriaSelecionada(filtro.id)}
                                className={`${estilos.pilulaFiltro} ${ativo ? estilos.pilulaAtiva : ''}`}>
                                <span>{filtro.nome}</span>
                                {filtro.quantidade && (
                                    <span className={estilos.contadorFiltro}>
                                        {filtro.quantidade}
                                    </span>
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Título da Lista */}
                <div className={estilos.cabecalhoLista}>
                    <div className={estilos.tituloComPonto}>
                        <span className={estilos.pontoVerde} />
                        <h1 className={estilos.tituloSecao}>Cardápio do Dia</h1>
                    </div>
                    <span className={estilos.etiquetaProntaEntrega}>• Pronta Entrega</span>
                </div>

                {/* Lista de Cards do Cardápio */}
                <div className={estilos.listaProdutos}>
                    {produtosFiltrados.map((produto) => (
                        <article
                            key={produto.id}
                            className={`${estilos.cartaoProduto} ${
                                !produto.disponivel ? estilos.cartaoIndisponivel : ''
                            }`}
                            onClick={() => produto.disponivel && navegar(`/produto/${produto.id}`)}>
                            {/* Imagem e Selos */}
                            <div className={estilos.caixaImagem}>
                                <img
                                    src={produto.imagem}
                                    alt={produto.nome}
                                    className={`${estilos.imagemProduto} ${
                                        !produto.disponivel ? estilos.imagemEsgotada : ''
                                    }`}
                                />

                                {/* Selo Superior Esquerdo */}
                                {produto.seloSuperior && (
                                    <span
                                        className={`${estilos.seloSuperior} ${
                                            produto.tipoSeloSuperior === 'alerta'
                                                ? estilos.seloAlerta
                                                : estilos.seloVerde
                                        }`}>
                                        {renderizarIconeSelo(produto.seloSuperior)}
                                        <span>{produto.seloSuperior}</span>
                                    </span>
                                )}

                                {/* Selo Inferior Esquerdo */}
                                {produto.seloInferior && (
                                    <span className={estilos.seloInferior}>
                                        <span
                                            className={`${estilos.pontoStatus} ${
                                                produto.tipoSeloInferior === 'pontoAlerta'
                                                    ? estilos.pontoVermelho
                                                    : estilos.pontoVerde
                                            }`}
                                        />
                                        <span>{produto.seloInferior}</span>
                                    </span>
                                )}

                                {/* Overlay Esgotado */}
                                {!produto.disponivel && (
                                    <div className={estilos.overlayEsgotado}>
                                        <span className={estilos.seloEsgotado}>
                                            <Clock size={12} />
                                            <span>Esgotado hoje</span>
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Informações do Produto */}
                            <div className={estilos.conteudoProduto}>
                                <h2 className={estilos.nomeProduto}>{produto.nome}</h2>
                                <p className={estilos.descricaoProduto}>{produto.descricao}</p>

                                <div className={estilos.rodapeProduto}>
                                    <div>
                                        <span className={estilos.rotuloPreco}>VALOR UNITÁRIO</span>
                                        <strong className={estilos.valorPreco}>
                                            {formatarMoeda(produto.preco)}
                                        </strong>
                                    </div>

                                    {produto.disponivel ? (
                                        <button
                                            type="button"
                                            className={estilos.botaoAdicionar}
                                            onClick={(e) => lidarComAdicionar(e, produto)}>
                                            <Plus size={15} />
                                            <span>Adicionar</span>
                                        </button>
                                    ) : (
                                        <span className={estilos.botaoIndisponivel}>
                                            Indisponível
                                        </span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Barra Flutuante Meu Pedido */}
                {quantidadeItens > 0 && (
                    <div className={estilos.barraFlutuanteCarrinho}>
                        <div className={estilos.infoPedidoFlutuante}>
                            <div className={estilos.iconeSacolaFlutuante}>
                                <ShoppingBag size={18} />
                                <span className={estilos.badgeSacola}>{quantidadeItens}</span>
                            </div>
                            <div>
                                <span className={estilos.rotuloMeuPedido}>MEU PEDIDO</span>
                                <strong className={estilos.resumoMeuPedido}>
                                    {quantidadeItens} {quantidadeItens === 1 ? 'item' : 'itens'} •{' '}
                                    {formatarMoeda(valorTotal)}
                                </strong>
                            </div>
                        </div>

                        <button
                            type="button"
                            className={estilos.botaoVerCarrinho}
                            onClick={() => navegar('/carrinho')}>
                            <span>Ver Carrinho</span>
                            <ArrowRight size={14} />
                        </button>
                    </div>
                )}

                {/* Barra de Navegação Inferior Fixa */}
                <nav className={estilos.barraInferior}>
                    <button
                        type="button"
                        className={estilos.itemNav}
                        onClick={() => navegar('/home')}>
                        <IconeInicio size={20} />
                        <span>Início</span>
                    </button>

                    <button
                        type="button"
                        className={`${estilos.itemNav} ${estilos.itemNavAtivo}`}
                        onClick={() => navegar('/cardapio')}>
                        <Utensils size={20} />
                        <span>Cardápio</span>
                    </button>

                    <button
                        type="button"
                        className={estilos.itemNav}
                        onClick={() => navegar('/historico-pedidos')}>
                        <Clock size={20} />
                        <span>Pedidos</span>
                    </button>

                    <button
                        type="button"
                        className={estilos.itemNav}
                        onClick={() => navegar('/carrinho')}>
                        <div className={estilos.iconeComBadge}>
                            <ShoppingBag size={20} />
                            {quantidadeItens > 0 && (
                                <span className={estilos.badgeCarrinho}>{quantidadeItens}</span>
                            )}
                        </div>
                        <span>Carrinho</span>
                    </button>

                    <button
                        type="button"
                        className={estilos.itemNav}
                        onClick={() => navegar('/dashboard')}>
                        <User size={20} />
                        <span>Perfil</span>
                    </button>
                </nav>
            </div>
        </div>
    );
}
