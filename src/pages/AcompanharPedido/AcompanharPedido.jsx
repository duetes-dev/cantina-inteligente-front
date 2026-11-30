import React from 'react';
import { User, Clock, Check, Utensils, ShoppingBag, QrCode, Home } from 'lucide-react';
import styles from './AcompanharPedido.module.css';

const PRODUTOS_SOLICITADOS = [
    { id: 1, qtd: '1x', nome: 'Sanduíche Natural de Frango', preco: 8.5 },
    { id: 2, qtd: '2x', nome: 'Suco de Laranja 400ml', preco: 12.0 },
    { id: 3, qtd: '1x', nome: 'Salada de Frutas com Mel', preco: 7.0 },
];

export default function AcompanharPedido() {
    const formatarMoeda = (valor) =>
        valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    return (
        <div className={styles['pagina-envoltorio']}>
            <div className={styles['container-celular']}>
                {/* Cabeçalho Superior */}
                <header className={styles['cabecalho-app']}>
                    <div className={styles['cabecalho-topo']}>
                        <div className={styles['espacador-cabecalho']} />
                        <div className={styles['grupo-titulo-marca']}>
                            <span className={styles['subtitulo-marca']}>Cantina Inteligente</span>
                            <span className={styles['pagina-marca']}>Início</span>
                        </div>
                        <button
                            type="button"
                            className={styles['botao-perfil']}
                            aria-label="Perfil">
                            <User size={16} />
                        </button>
                    </div>
                </header>

                <main className={styles['conteudo-principal']}>
                    {/* Cartão Principal do Pedido */}
                    <section className={styles['cartao']}>
                        <div className={styles['topo-pedido']}>
                            <div>
                                <span className={styles['rotulo-pedido']}>PEDIDO</span>
                                <h1 className={styles['numero-pedido']}>#1042</h1>
                                <span className={styles['hora-pedido']}>Realizado às 09:42</span>
                            </div>
                            <span className={styles['selo-em-preparo']}>• Em preparo</span>
                        </div>

                        <div className={styles['caixa-previsao']}>
                            <div className={styles['icone-previsao']}>
                                <Clock size={16} />
                            </div>
                            <div>
                                <span className={styles['rotulo-previsao']}>
                                    PREVISÃO DE RETIRADA
                                </span>
                                <strong className={styles['texto-previsao']}>
                                    Retirada às 10:00 (Balcão Expresso 02)
                                </strong>
                            </div>
                        </div>
                    </section>

                    {/* Progresso do Pedido */}
                    <section className={styles['cartao']}>
                        <div className={styles['cabecalho-secao']}>
                            <h2>Progresso do Pedido</h2>
                            <span className={styles['selo-tempo-real']}>Tempo real</span>
                        </div>

                        <div className={styles['linha-do-tempo']}>
                            <div className={styles['etapa-item']}>
                                <div
                                    className={`${styles['circulo-etapa']} ${styles['concluida']}`}>
                                    <Check size={14} />
                                </div>
                                <div className={styles['conteudo-etapa']}>
                                    <div className={styles['linha-titulo-etapa']}>
                                        <strong>Recebido</strong>
                                        <span className={styles['hora-etapa']}>09:42</span>
                                    </div>
                                    <span>Concluído com sucesso</span>
                                </div>
                            </div>

                            <div className={styles['etapa-item']}>
                                <div
                                    className={`${styles['circulo-etapa']} ${styles['ativa-etapa']}`}>
                                    <Utensils size={13} />
                                </div>
                                <div className={styles['conteudo-etapa']}>
                                    <div className={styles['linha-titulo-etapa']}>
                                        <div className={styles['titulo-agora']}>
                                            <strong>Em preparo</strong>
                                            <span className={styles['selo-agora']}>AGORA</span>
                                        </div>
                                    </div>
                                    <span className={styles['texto-ativo']}>
                                        Ativo agora • Na chapa/montagem
                                    </span>
                                </div>
                            </div>

                            <div className={styles['etapa-item']}>
                                <div className={`${styles['circulo-etapa']} ${styles['pendente']}`}>
                                    <ShoppingBag size={13} />
                                </div>
                                <div className={styles['conteudo-etapa']}>
                                    <strong>Pronto</strong>
                                    <span>Aguardando • Retirada no balcão</span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Código de Retirada */}
                    <section className={styles['cartao']}>
                        <div className={styles['cartao-retirada']}>
                            <div>
                                <span className={styles['rotulo-retirada']}>
                                    CÓDIGO DE RETIRADA
                                </span>
                                <div className={styles['codigo-linha']}>
                                    <span className={styles['codigo-grande']}>42-B</span>
                                    <span className={styles['selo-expresso']}>Expresso</span>
                                </div>
                                <p className={styles['aviso-retirada']}>
                                    Apresente no balcão quando o status mudar para Pronto
                                </p>
                            </div>
                            <div className={styles['qr-box']}>
                                <QrCode size={42} color="#06371B" />
                            </div>
                        </div>
                    </section>

                    {/* Produtos Solicitados */}
                    <section className={styles['cartao']}>
                        <div className={styles['cabecalho-secao']}>
                            <h2>Produtos Solicitados</h2>
                            <span className={styles['selo-itens']}>4 itens</span>
                        </div>

                        <div className={styles['lista-solicitados']}>
                            {PRODUTOS_SOLICITADOS.map((prod) => (
                                <div key={prod.id} className={styles['item-solicitado']}>
                                    <div className={styles['esquerda-solicitado']}>
                                        <span className={styles['qtd-badge']}>{prod.qtd}</span>
                                        <span>{prod.nome}</span>
                                    </div>
                                    <strong>{formatarMoeda(prod.preco)}</strong>
                                </div>
                            ))}
                        </div>

                        <div className={styles['caixa-total-pago']}>
                            <div>
                                <strong className={styles['rotulo-pago']}>Total pago</strong>
                                <span className={styles['metodo-pago']}>Saldo Estudante</span>
                            </div>
                            <span className={styles['valor-pago']}>R$ 26,50</span>
                        </div>
                    </section>
                </main>

                {/* Navegação Inferior */}
                <nav className={styles['navegacao-inferior']}>
                    <a href="#inicio" className={styles['item-navegacao']}>
                        <Home size={16} />
                        <span>Início</span>
                    </a>
                    <a href="#cardapio" className={styles['item-navegacao']}>
                        <Utensils size={16} />
                        <span>Cardápio</span>
                    </a>
                    <a href="#pedidos" className={`${styles['item-navegacao']} ${styles['ativo']}`}>
                        <Clock size={16} />
                        <span>Pedidos</span>
                    </a>
                    <a href="#carrinho" className={styles['item-navegacao']}>
                        <div className={styles['envoltorio-icone-carrinho']}>
                            <ShoppingBag size={16} />
                            <span className={styles['contador-carrinho']}>2</span>
                        </div>
                        <span>Carrinho</span>
                    </a>
                    <a href="#perfil" className={styles['item-navegacao']}>
                        <User size={16} />
                        <span>Perfil</span>
                    </a>
                </nav>
            </div>
        </div>
    );
}
