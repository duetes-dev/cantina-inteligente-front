import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User,
    Wallet,
    Utensils,
    ChevronRight,
    Search,
    Zap,
    ArrowRight,
    Star,
    Plus,
    Leaf,
    Home as IconeInicio,
    Clock,
    ShoppingBag,
} from 'lucide-react';
import estilos from './Home.module.css';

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

export default function Home() {
    const navegar = useNavigate();
    const [busca, setBusca] = useState('');
    const [categoriaAtiva, setCategoriaAtiva] = useState('sanduiches');
    const [itensCarrinho, setItensCarrinho] = useState(2);

    const produtosFiltrados = DESTAQUES_CANTINA.filter(
        (produto) =>
            produto.nome.toLowerCase().includes(busca.toLowerCase()) ||
            produto.descricao.toLowerCase().includes(busca.toLowerCase()),
    );

    const adicionarAoCarrinho = (evento, produto) => {
        evento.stopPropagation();
        setItensCarrinho((anterior) => anterior + 1);
    };

    return (
        <div className={estilos.paginaHome}>
            <div className={estilos.containerMobile}>
                {/* Cabeçalho Superior */}
                <header className={estilos.cabecalhoSuperior}>
                    <div className={estilos.espacadorTopo} />
                    <div className={estilos.tituloCabecalho}>
                        <span className={estilos.marcaTopo}>CANTINA INTELIGENTE</span>
                        <strong className={estilos.subtituloTopo}>Início</strong>
                    </div>
                    <button
                        type="button"
                        className={estilos.botaoPerfilTopo}
                        onClick={() => navegar('/historico-pedidos')}
                        aria-label="Perfil do estudante">
                        <User size={18} />
                    </button>
                </header>

                {/* Saudação e Saldo */}
                <section className={estilos.secaoSaudacao}>
                    <div>
                        <h1 className={estilos.tituloOla}>Olá, Lucas 👋</h1>
                        <p className={estilos.textoSubtitulo}>
                            Pronto para o<br />
                            lanche do recreio?
                        </p>
                    </div>

                    <div className={estilos.etiquetaSaldo}>
                        <Wallet size={15} color="#1f5135" />
                        <span>R$ 38,50</span>
                    </div>
                </section>

                {/* Card de Status do Pedido em Andamento */}
                <div
                    className={estilos.cartaoPedidoAtivo}
                    onClick={() => navegar('/acompanhar-pedido')}
                    role="button"
                    tabIndex={0}>
                    <div className={estilos.iconeStatusPedido}>
                        <Utensils size={18} />
                        <span className={estilos.pontoNotificacao} />
                    </div>

                    <div className={estilos.infoStatusPedido}>
                        <span className={estilos.codigoPedido}>
                            <strong>PEDIDO #1042</strong> • Fila: ~3 min
                        </span>
                        <p className={estilos.textoStatus}>Em preparo na cantina</p>
                    </div>

                    <div className={estilos.botaoSetaPedido}>
                        <ChevronRight size={16} />
                    </div>
                </div>

                {/* Barra de Busca */}
                <div className={estilos.caixaBusca}>
                    <Search size={17} className={estilos.iconeBusca} />
                    <input
                        type="text"
                        className={estilos.campoBusca}
                        placeholder="O que você quer saborear hoje?"
                        value={busca}
                        onChange={(e) => setBusca(e.target.value)}
                    />
                </div>

                {/* Banner Promocional Verde */}
                <section className={estilos.bannerPromocional}>
                    <div className={estilos.conteudoBanner}>
                        <div className={estilos.seloBanner}>
                            <Zap size={11} />
                            <span>Poupe tempo no intervalo</span>
                        </div>

                        <h2 className={estilos.tituloBanner}>Lanche fresquinho sem pegar fila!</h2>
                        <p className={estilos.descricaoBanner}>
                            Peça pelo app e retire na bancada expressa assim que o sinal tocar.
                        </p>

                        <button
                            type="button"
                            className={estilos.botaoBanner}
                            onClick={() => navegar('/cardapio')}>
                            <span>Ver cardápio</span>
                            <ArrowRight size={14} />
                        </button>
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=300&q=80"
                        alt="Sanduíche natural"
                        className={estilos.imagemBanner}
                    />
                </section>

                {/* Seção de Categorias */}
                <section className={estilos.secaoCategorias}>
                    <div className={estilos.cabecalhoSecao}>
                        <h3 className={estilos.tituloSecao}>Categorias</h3>
                        <button
                            type="button"
                            className={estilos.linkVerTodas}
                            onClick={() => navegar('/cardapio')}>
                            Ver todas
                        </button>
                    </div>

                    <div className={estilos.listaCategorias}>
                        {LISTA_CATEGORIAS.map((cat) => {
                            const ativa = categoriaAtiva === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setCategoriaAtiva(cat.id)}
                                    className={`${estilos.cartaoCategoria} ${
                                        ativa ? estilos.categoriaAtiva : ''
                                    }`}>
                                    <span className={estilos.emojiCategoria}>{cat.icone}</span>
                                    <span className={estilos.nomeCategoria}>{cat.nome}</span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Seção Destaques da Cantina */}
                <section className={estilos.secaoDestaques}>
                    <div className={estilos.cabecalhoSecao}>
                        <div className={estilos.tituloComIcone}>
                            <Star size={16} color="#1f5135" />
                            <h3 className={estilos.tituloSecao}>Destaques da Cantina</h3>
                        </div>
                        <span className={estilos.dicaSecao}>Fresquinhos agora</span>
                    </div>

                    <div className={estilos.gradeProdutos}>
                        {produtosFiltrados.map((produto) => (
                            <div
                                key={produto.id}
                                className={estilos.cartaoProduto}
                                onClick={() => navegar(`/produto/${produto.id}`)}>
                                <div className={estilos.caixaImagemProduto}>
                                    <span className={estilos.seloProduto}>{produto.selo}</span>
                                    <img
                                        src={produto.imagem}
                                        alt={produto.nome}
                                        className={estilos.imagemProduto}
                                    />
                                </div>

                                <div className={estilos.corpoProduto}>
                                    <h4 className={estilos.nomeProduto}>{produto.nome}</h4>
                                    <p className={estilos.descricaoProduto}>{produto.descricao}</p>

                                    <div className={estilos.rodapeProduto}>
                                        <span className={estilos.precoProduto}>
                                            R$ {produto.preco}
                                        </span>
                                        <button
                                            type="button"
                                            className={estilos.botaoAdicionar}
                                            onClick={(e) => adicionarAoCarrinho(e, produto)}
                                            aria-label={`Adicionar ${produto.nome}`}>
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Aviso Cantina Sustentável */}
                <div className={estilos.bannerSustentavel}>
                    <div className={estilos.iconeSustentavel}>
                        <Leaf size={18} />
                    </div>
                    <div>
                        <h4 className={estilos.tituloSustentavel}>Cantina Sustentável</h4>
                        <p className={estilos.textoSustentavel}>
                            Traga seu copo reutilizável para o suco e ganhe 5% de desconto no
                            balcão!
                        </p>
                    </div>
                </div>

                {/* Barra de Navegação Inferior Fixa */}
                <nav className={estilos.barraInferior}>
                    <button
                        type="button"
                        className={`${estilos.itemNav} ${estilos.itemNavAtivo}`}
                        onClick={() => navegar('/home')}>
                        <IconeInicio size={20} />
                        <span>Início</span>
                    </button>

                    <button
                        type="button"
                        className={estilos.itemNav}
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
                            {itensCarrinho > 0 && (
                                <span className={estilos.badgeCarrinho}>{itensCarrinho}</span>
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
