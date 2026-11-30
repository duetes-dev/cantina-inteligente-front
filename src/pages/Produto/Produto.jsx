import { useEffect, useState } from 'react';
import {
    User,
    ArrowLeft,
    Heart,
    Flame,
    Zap,
    Star,
    FileEdit,
    Minus,
    Plus,
    ShoppingBag,
    Home,
    Utensils,
    Clock,
    CheckCircle2,
} from 'lucide-react';
import styles from './Produto.module.css';

useEffect(() => {
    async function fetchOpcaoPao() {
        try {
            const response = await fetch('http://localhost:3000/opcao_pao');
            const data = await response.json();
            // Processar os dados das opções de pão
        } catch (error) {
            console.error('Erro ao buscar opções de pães:', error);
        }
    }

    fetchOpcaoPao();
}, []);

useEffect(() => {
    async function fetchOpcaoAdicionais() {
        try {
            const response = await fetch('http://localhost:3000/opcao_adicionais');
            const data = await response.json();
            // Processar os dados das opções de adicionais
        } catch (error) {
            console.error('Erro ao buscar opções de adicionais:', error);
        }
    }

    fetchOpcaoAdicionais();
}, []);

export default function Produto() {
    const [paoSelecionado, setPaoSelecionado] = useState('multigraos');
    const [adicionaisSelecionados, setAdicionaisSelecionados] = useState([]);
    const [observacoes, setObservacoes] = useState('');
    const [quantidade, setQuantidade] = useState(1);
    const [itensCarrinho, setItensCarrinho] = useState(2);
    const [favorito, setFavorito] = useState(false);
    const [mensagemAviso, setMensagemAviso] = useState('');

    const formatarMoeda = (valor) => {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    const exibirAviso = (mensagem) => {
        setMensagemAviso(mensagem);
        setTimeout(() => {
            setMensagemAviso('');
        }, 2200);
    };

    const alternarAdicional = (id) => {
        setAdicionaisSelecionados((listaAtual) =>
            listaAtual.includes(id)
                ? listaAtual.filter((item) => item !== id)
                : [...listaAtual, id],
        );
    };

    const alternarFavorito = () => {
        const proximoEstado = !favorito;
        setFavorito(proximoEstado);
        if (proximoEstado) {
            exibirAviso('Salvo nos seus favoritos!');
        }
    };

    const adicionarAoCarrinho = () => {
        setItensCarrinho((totalAtual) => totalAtual + quantidade);
        exibirAviso(`${quantidade}x Sanduíche Natural adicionado!`);
    };

    const totalAdicionais = adicionaisSelecionados.reduce((soma, idAdicional) => {
        const adicionalEncontrado = OPCOES_ADICIONAIS.find((item) => item.id === idAdicional);
        return soma + (adicionalEncontrado ? adicionalEncontrado.preco : 0);
    }, 0);

    const precoTotal = (PRECO_BASE + totalAdicionais) * quantidade;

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
                        <button className={styles['botao-perfil']} aria-label="Perfil">
                            <User size={16} />
                        </button>
                    </div>

                    <div className={styles['subcabecalho-produto']}>
                        <button
                            className={styles['botao-icone-circular']}
                            onClick={() => window.history.back()}
                            aria-label="Voltar">
                            <ArrowLeft size={16} />
                        </button>
                        <div className={styles['titulo-subcabecalho']}>
                            <span className={styles['rotulo-categoria']}>Lanches Artesanais</span>
                            <h1>Sanduíche Natural</h1>
                        </div>
                        <button
                            className={`${styles['botao-icone-circular']} ${favorito ? styles['favoritado'] : ''}`}
                            onClick={alternarFavorito}
                            aria-label="Favoritar">
                            <Heart
                                size={16}
                                fill={favorito ? '#f43f5e' : 'none'}
                                color={favorito ? '#f43f5e' : 'currentColor'}
                            />
                        </button>
                    </div>
                </header>

                {/* Conteúdo Principal */}
                <main className={styles['conteudo-principal']}>
                    {/* Cartão da Imagem */}
                    <div className={styles['cartao-destaque']}>
                        <img
                            src="https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=800&q=85"
                            alt="Sanduíche Natural de Frango Especial"
                        />
                        <div className={`${styles['etiqueta']} ${styles['etiqueta-topo']}`}>
                            <Flame size={14} className={styles['icone-etiqueta']} />
                            <span>Mais Vendido</span>
                        </div>
                        <div className={`${styles['etiqueta']} ${styles['etiqueta-base']}`}>
                            <Zap size={14} className={styles['icone-etiqueta']} />
                            <span>Pronto em 3 min</span>
                        </div>
                    </div>

                    {/* Detalhes e Nutrição */}
                    <section className={styles['cartao']}>
                        <div className={styles['cabecalho-info-produto']}>
                            <h2>Sanduíche Natural de Frango Especial</h2>
                            <div className={styles['caixa-preco']}>
                                <span className={styles['rotulo-preco']}>Preço</span>
                                <span className={styles['valor-preco']}>
                                    {formatarMoeda(PRECO_BASE)}
                                </span>
                            </div>
                        </div>

                        <div className={styles['linha-avaliacao']}>
                            <Star size={16} fill="#fbbf24" color="#fbbf24" />
                            <span className={styles['nota-avaliacao']}>4.9</span>
                            <span className={styles['total-avaliacoes']}>
                                (128 avaliações de estudantes)
                            </span>
                        </div>

                        <p className={styles['descricao-produto']}>
                            Pão artesanal multigrãos levemente tostado, peito de frango desfiado
                            temperado com ervas finas, creme de ricota leve, cenoura crocante ralada
                            e mix de folhas frescas da horta escolar.
                        </p>

                        <div className={styles['grade-nutricional']}>
                            <div className={styles['item-nutricional']}>
                                <span className={styles['valor-nutricional']}>310</span>
                                <span className={styles['rotulo-nutricional']}>
                                    Calorias (kcal)
                                </span>
                            </div>
                            <div className={styles['item-nutricional']}>
                                <span className={styles['valor-nutricional']}>24g</span>
                                <span className={styles['rotulo-nutricional']}>Proteínas</span>
                            </div>
                            <div className={styles['item-nutricional']}>
                                <span className={styles['valor-nutricional']}>5g</span>
                                <span className={styles['rotulo-nutricional']}>Fibras</span>
                            </div>
                        </div>
                    </section>

                    {/* Etapa 1: Tipo de Pão */}
                    <section className={styles['cartao']}>
                        <div className={styles['cabecalho-secao']}>
                            <div className={styles['grupo-titulo-secao']}>
                                <span className={styles['numero-etapa']}>1</span>
                                <h3>Tipo de Pão</h3>
                            </div>
                            <span
                                className={`${styles['selo-status']} ${styles['selo-obrigatorio']}`}>
                                Obrigatório
                            </span>
                        </div>
                        <p className={styles['subtitulo-secao']}>
                            Escolha a base ideal para o seu sanduíche.
                        </p>

                        <div className={styles['lista-opcoes']}>
                            {OPCOES_PAO.map((pao) => {
                                const selecionado = paoSelecionado === pao.id;
                                return (
                                    <label
                                        key={pao.id}
                                        className={`${styles['item-opcao']} ${selecionado ? styles['selecionado'] : ''}`}>
                                        <div className={styles['opcao-esquerda']}>
                                            <input
                                                type="radio"
                                                name="tipoPao"
                                                value={pao.id}
                                                checked={selecionado}
                                                onChange={() => setPaoSelecionado(pao.id)}
                                            />
                                            <span className={styles['nome-opcao']}>{pao.nome}</span>
                                        </div>
                                        <span className={styles['preco-opcao']}>
                                            +{formatarMoeda(pao.preco)}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    </section>

                    {/* Etapa 2: Turbine seu Lanche */}
                    <section className={styles['cartao']}>
                        <div className={styles['cabecalho-secao']}>
                            <div className={styles['grupo-titulo-secao']}>
                                <span className={styles['numero-etapa']}>2</span>
                                <h3>Turbine seu Lanche</h3>
                            </div>
                            <span className={`${styles['selo-status']} ${styles['selo-opcional']}`}>
                                Opcional
                            </span>
                        </div>
                        <p className={styles['subtitulo-secao']}>
                            Selecione adicionais frescos para complementar.
                        </p>

                        <div className={styles['lista-opcoes']}>
                            {OPCOES_ADICIONAIS.map((adicional) => {
                                const marcado = adicionaisSelecionados.includes(adicional.id);
                                return (
                                    <label
                                        key={adicional.id}
                                        className={`${styles['item-opcao']} ${marcado ? styles['selecionado'] : ''}`}>
                                        <div className={styles['opcao-esquerda']}>
                                            <input
                                                type="checkbox"
                                                checked={marcado}
                                                onChange={() => alternarAdicional(adicional.id)}
                                            />
                                            <div>
                                                <span
                                                    className={`${styles['nome-opcao']} ${styles['bloco']}`}>
                                                    {adicional.nome}
                                                </span>
                                                <span className={styles['descricao-opcao']}>
                                                    {adicional.descricao}
                                                </span>
                                            </div>
                                        </div>
                                        <span
                                            className={`${styles['preco-opcao']} ${styles['destaque']}`}>
                                            +{formatarMoeda(adicional.preco)}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    </section>

                    {/* Observações */}
                    <section className={styles['cartao']}>
                        <div className={styles['cabecalho-secao']}>
                            <div className={styles['grupo-titulo-secao']}>
                                <FileEdit size={16} color="#06371B" />
                                <h3>Observações</h3>
                            </div>
                            <span className={styles['contador-caracteres']}>
                                {observacoes.length}/140
                            </span>
                        </div>
                        <textarea
                            className={styles['campo-observacoes']}
                            maxLength={140}
                            rows={3}
                            value={observacoes}
                            onChange={(e) => setObservacoes(e.target.value)}
                            placeholder="Ex: Tirar cebola, cortar ao meio, maionese à parte..."
                        />
                    </section>
                </main>

                {/* Barra Inferior Fixa */}
                <div className={styles['container-barra-inferior']}>
                    <div className={styles['barra-acao-carrinho']}>
                        <div className={styles['seletor-quantidade']}>
                            <button
                                type="button"
                                className={styles['botao-quantidade']}
                                onClick={() => setQuantidade((qtd) => Math.max(1, qtd - 1))}
                                aria-label="Diminuir quantidade">
                                <Minus size={14} />
                            </button>
                            <span className={styles['valor-quantidade']}>{quantidade}</span>
                            <button
                                type="button"
                                className={`${styles['botao-quantidade']} ${styles['ativo']}`}
                                onClick={() => setQuantidade((qtd) => qtd + 1)}
                                aria-label="Aumentar quantidade">
                                <Plus size={14} />
                            </button>
                        </div>

                        <button
                            type="button"
                            className={styles['botao-adicionar-carrinho']}
                            onClick={adicionarAoCarrinho}>
                            <div className={styles['botao-esquerda']}>
                                <ShoppingBag size={16} />
                                <span>Adicionar</span>
                            </div>
                            <span className={styles['botao-preco']}>
                                {formatarMoeda(precoTotal)}
                            </span>
                        </button>
                    </div>

                    <nav className={styles['navegacao-inferior']}>
                        <a href="#inicio" className={styles['item-navegacao']}>
                            <Home size={16} />
                            <span>Início</span>
                        </a>
                        <a
                            href="#cardapio"
                            className={`${styles['item-navegacao']} ${styles['ativo']}`}>
                            <Utensils size={16} />
                            <span>Cardápio</span>
                        </a>
                        <a href="#pedidos" className={styles['item-navegacao']}>
                            <Clock size={16} />
                            <span>Pedidos</span>
                        </a>
                        <a href="#carrinho" className={styles['item-navegacao']}>
                            <div className={styles['envoltorio-icone-carrinho']}>
                                <ShoppingBag size={16} />
                                <span className={styles['contador-carrinho']}>{itensCarrinho}</span>
                            </div>
                            <span>Carrinho</span>
                        </a>
                        <a href="#perfil" className={styles['item-navegacao']}>
                            <User size={16} />
                            <span>Perfil</span>
                        </a>
                    </nav>
                </div>

                {/* Notificação Flutuante */}
                {mensagemAviso && (
                    <div className={styles['notificacao-aviso']}>
                        <CheckCircle2 size={16} color="#34d399" />
                        <span>{mensagemAviso}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
