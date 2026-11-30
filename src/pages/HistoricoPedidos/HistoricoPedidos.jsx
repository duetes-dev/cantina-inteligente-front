import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Clock, Utensils, RotateCcw, Home, ShoppingBag } from 'lucide-react';
import styles from './HistoricoPedidos.module.css';

const PEDIDOS_HISTORICO = [
    {
        id: '#1042',
        data: 'Hoje, 09:42',
        periodo: 'este-mes',
        status: 'Em preparo',
        tipoStatus: 'em-preparo',
        resumoItens: '4 itens (Sanduíche Natural, Suco de Laranja...)',
        total: 26.5,
        acaoPrincipal: 'Acompanhar',
    },
    {
        id: '#1018',
        data: 'Ontem, 10:05',
        periodo: 'este-mes',
        status: 'Concluído',
        tipoStatus: 'concluido',
        resumoItens: '2 itens (Pão de Queijo Mineiro, Suco de L...)',
        total: 10.5,
        acaoPrincipal: 'Ver detalhes',
        podeRepetir: true,
    },
    {
        id: '#0984',
        data: '14 Mai, 15:20',
        periodo: 'outros',
        status: 'Concluído',
        tipoStatus: 'concluido',
        resumoItens: '2 itens (Torta de Frango com Requeijão...)',
        total: 12.5,
        acaoPrincipal: 'Ver detalhes',
        podeRepetir: true,
    },
    {
        id: '#0951',
        data: '10 Mai, 09:50',
        periodo: 'outros',
        status: 'Cancelado',
        tipoStatus: 'cancelado',
        resumoItens: '1 item (Croissant Multigrãos)',
        total: 8.0,
        acaoPrincipal: 'Ver detalhes',
        podeRepetir: false,
    },
];

export default function HistoricoPedidos() {
    const navigate = useNavigate();
    const [filtroAtivo, setFiltroAtivo] = useState('todos');

    const formatarMoeda = (valor) =>
        valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    const pedidosFiltrados = PEDIDOS_HISTORICO.filter((pedido) => {
        if (filtroAtivo === 'este-mes') return pedido.periodo === 'este-mes';
        if (filtroAtivo === 'concluidos') return pedido.tipoStatus === 'concluido';
        return true;
    });

    return (
        <div className={styles['pagina-envoltorio']}>
            <div className={styles['container-celular']}>
                <header className={styles['cabecalho-app']}>
                    <div className={styles['cabecalho-topo']}>
                        <div className={styles['espacador-cabecalho']} />
                        <div className={styles['grupo-titulo-marca']}>
                            <span className={styles['subtitulo-marca']}>Cantina Inteligente</span>
                            <span className={styles['pagina-marca']}>Pedidos</span>
                        </div>
                        <button
                            type="button"
                            className={styles['botao-perfil']}
                            onClick={() => navigate('/login')}
                            aria-label="Perfil">
                            <User size={16} />
                        </button>
                    </div>
                </header>

                <main className={styles['conteudo-principal']}>
                    <div className={styles['cabecalho-lista']}>
                        <h1>Histórico de pedidos</h1>
                        <span className={styles['selo-quantidade']}>
                            {PEDIDOS_HISTORICO.length} pedidos
                        </span>
                    </div>

                    <div className={styles['barra-filtros']}>
                        <button
                            type="button"
                            className={`${styles['botao-filtro']} ${
                                filtroAtivo === 'todos' ? styles['filtro-ativo'] : ''
                            }`}
                            onClick={() => setFiltroAtivo('todos')}>
                            Todos
                        </button>
                        <button
                            type="button"
                            className={`${styles['botao-filtro']} ${
                                filtroAtivo === 'este-mes' ? styles['filtro-ativo'] : ''
                            }`}
                            onClick={() => setFiltroAtivo('este-mes')}>
                            Este mês
                        </button>
                        <button
                            type="button"
                            className={`${styles['botao-filtro']} ${
                                filtroAtivo === 'concluidos' ? styles['filtro-ativo'] : ''
                            }`}
                            onClick={() => setFiltroAtivo('concluidos')}>
                            Concluídos
                        </button>
                    </div>

                    <div className={styles['lista-pedidos']}>
                        {pedidosFiltrados.map((pedido) => (
                            <article key={pedido.id} className={styles['cartao-pedido']}>
                                <div className={styles['topo-pedido']}>
                                    <div>
                                        <h2 className={styles['numero-pedido']}>
                                            Pedido {pedido.id}
                                        </h2>
                                        <span className={styles['data-pedido']}>{pedido.data}</span>
                                    </div>
                                    <span
                                        className={`${styles['selo-status']} ${
                                            pedido.tipoStatus === 'em-preparo'
                                                ? styles['status-preparo']
                                                : pedido.tipoStatus === 'concluido'
                                                  ? styles['status-concluido']
                                                  : styles['status-cancelado']
                                        }`}>
                                        • {pedido.status}
                                    </span>
                                </div>

                                <div className={styles['resumo-itens']}>
                                    <Utensils size={14} className={styles['icone-itens']} />
                                    <span>{pedido.resumoItens}</span>
                                </div>

                                <div className={styles['rodape-pedido']}>
                                    <div>
                                        <span className={styles['rotulo-total']}>TOTAL</span>
                                        <strong className={styles['valor-total']}>
                                            {formatarMoeda(pedido.total)}
                                        </strong>
                                    </div>

                                    <div className={styles['acoes-pedido']}>
                                        {pedido.tipoStatus === 'em-preparo' ? (
                                            <button
                                                type="button"
                                                className={styles['botao-acompanhar']}
                                                onClick={() => navigate('/acompanhar-pedido')}>
                                                <Clock size={14} />
                                                <span>{pedido.acaoPrincipal}</span>
                                            </button>
                                        ) : (
                                            <>
                                                <button
                                                    type="button"
                                                    className={styles['botao-detalhes']}
                                                    onClick={() => navigate('/acompanhar-pedido')}>
                                                    {pedido.acaoPrincipal}
                                                </button>
                                                {pedido.podeRepetir && (
                                                    <button
                                                        type="button"
                                                        className={styles['botao-repetir']}
                                                        onClick={() => navigate('/carrinho')}
                                                        aria-label="Repetir pedido">
                                                        <RotateCcw size={14} />
                                                    </button>
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </main>

                <nav className={styles['navegacao-inferior']}>
                    <Link to="/" className={styles['item-navegacao']}>
                        <Home size={16} />
                        <span>Início</span>
                    </Link>
                    <Link to="/cardapio" className={styles['item-navegacao']}>
                        <Utensils size={16} />
                        <span>Cardápio</span>
                    </Link>
                    <Link
                        to="/historico-pedidos"
                        className={`${styles['item-navegacao']} ${styles['ativo']}`}>
                        <Clock size={16} />
                        <span>Pedidos</span>
                    </Link>
                    <Link to="/carrinho" className={styles['item-navegacao']}>
                        <div className={styles['envoltorio-icone-carrinho']}>
                            <ShoppingBag size={16} />
                            <span className={styles['contador-carrinho']}>2</span>
                        </div>
                        <span>Carrinho</span>
                    </Link>
                    <Link to="/login" className={styles['item-navegacao']}>
                        <User size={16} />
                        <span>Perfil</span>
                    </Link>
                </nav>
            </div>
        </div>
    );
}
