import React, { useState } from 'react';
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

const FILTROS_CATEGORIA = [
    { id: 'todos', nome: 'Todos', quantidade: 24 },
    { id: 'sanduiches', nome: 'Sanduíches' },
    { id: 'sucos', nome: 'Sucos & Bebidas' },
    { id: 'salgados', nome: 'Salgados' },
    { id: 'saudaveis', nome: 'Saudáveis' },
];

const PRODUTOS_CARDAPIO = [
    {
        id: 1,
        nome: 'Sanduíche Natural de Frango',
        descricao:
            'Pão integral multigrãos, frango desfiado temperado com ervas, ricota cremosa e cenoura fresca ralada.',
        preco: 8.5,
        categoria: 'sanduiches',
        seloSuperior: 'Mais pedido',
        tipoSeloSuperior: 'verde',
        seloInferior: 'Pronta entrega',
        tipoSeloInferior: 'pontoVerde',
        disponivel: true,
        imagem: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 2,
        nome: 'Suco Natural de Laranja 400ml',
        descricao:
            'Laranjas frescas da estação espremidas na hora, sem conservantes e sem adição de açúcares.',
        preco: 6.0,
        categoria: 'sucos',
        seloSuperior: '100% Integral',
        tipoSeloSuperior: 'verde',
        seloInferior: 'Geladinho no balcão',
        tipoSeloInferior: 'pontoVerde',
        disponivel: true,
        imagem: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 3,
        nome: 'Pão de Queijo Mineiro',
        descricao:
            'Tradicional receita mineira com polvilho artesanal e queijo meia cura da serra da Canastra.',
        preco: 4.5,
        categoria: 'salgados',
        seloSuperior: 'Quentinho da Fornada',
        tipoSeloSuperior: 'verde',
        seloInferior: 'Fornada a cada 20 min',
        tipoSeloInferior: 'pontoVerde',
        disponivel: true,
        imagem: 'https://images.unsplash.com/photo-1598142982901-df6cec10ae35?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 4,
        nome: 'Salada de Frutas com Mel',
        descricao:
            'Mix balanceado de manga, morango fresco, kiwi e uvas selecionadas com sachê de mel silvestre.',
        preco: 7.0,
        categoria: 'saudaveis',
        seloSuperior: 'Fit & Leve',
        tipoSeloSuperior: 'verde',
        seloInferior: 'Em estoque (fresco)',
        tipoSeloInferior: 'pontoVerde',
        disponivel: true,
        imagem: 'https://images.unsplash.com/photo-1568158879083-c42860933ed7?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 5,
        nome: 'Torta de Frango com Requeijão',
        descricao:
            'Massa artesanal que derrete na boca com frango desfiado temperado e camada farta de requeijão cremoso.',
        preco: 9.0,
        categoria: 'salgados',
        seloSuperior: 'Últimas unidades',
        tipoSeloSuperior: 'alerta',
        seloInferior: 'Apenas 3 restantes',
        tipoSeloInferior: 'pontoAlerta',
        disponivel: true,
        imagem: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 6,
        nome: 'Croissant Multigrãos',
        descricao:
            'Massa folhada francesa de fermentação lenta com mix de sementes e grãos tostados selecionados.',
        preco: 8.0,
        categoria: 'salgados',
        seloSuperior: null,
        seloInferior: null,
        disponivel: false,
        imagem: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80',
    },
];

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
