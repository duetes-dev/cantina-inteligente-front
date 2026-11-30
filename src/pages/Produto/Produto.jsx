import React, { useState } from 'react';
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
import './produto.css';

const PRECO_BASE = 8.5;

const OPCOES_PAO = [
    { id: 'australiano', nome: 'Pão Australiano Artesanal', preco: 0 },
    { id: 'multigraos', nome: 'Pão Integral Multigrãos', preco: 0 },
    { id: 'frances', nome: 'Pão Francês Tradicional', preco: 0 },
];

const OPCOES_ADICIONAIS = [
    {
        id: 'queijo',
        nome: 'Queijo branco fresco extra',
        descricao: '+2 fatias generosas',
        preco: 1.5,
    },
    { id: 'tomate', nome: 'Tomate seco marinado', descricao: 'Toque aromático leve', preco: 1.2 },
    {
        id: 'molho',
        nome: 'Molho mostarda e mel da casa',
        descricao: 'Potinho selado de 30ml',
        preco: 1.0,
    },
];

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
            exibirAviso('Guardado nos teus favoritos!');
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
        <div className="pagina-envoltorio">
            <div className="container-celular">
                <header className="cabecalho-app">
                    <div className="cabecalho-topo">
                        <div className="espacador-cabecalho" />
                        <div className="grupo-titulo-marca">
                            <span className="subtitulo-marca">Cantina Inteligente</span>
                            <span className="pagina-marca">Início</span>
                        </div>
                        <button className="botao-perfil" aria-label="Perfil">
                            <User size={16} />
                        </button>
                    </div>

                    <div className="subcabecalho-produto">
                        <button
                            className="botao-icone-circular"
                            onClick={() => window.history.back()}
                            aria-label="Voltar">
                            <ArrowLeft size={16} />
                        </button>
                        <div className="titulo-subcabecalho">
                            <span className="rotulo-categoria">Lanches Artesanais</span>
                            <h1>Sanduíche Natural</h1>
                        </div>
                        <button
                            className={`botao-icone-circular ${favorito ? 'favoritado' : ''}`}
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

                <main className="conteudo-principal">
                    <div className="cartao-destaque">
                        <img
                            src="https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=800&q=85"
                            alt="Sanduíche Natural de Frango Especial"
                        />
                        <div className="etiqueta etiqueta-topo">
                            <Flame size={14} className="icone-etiqueta" />
                            <span>Mais Vendido</span>
                        </div>
                        <div className="etiqueta etiqueta-base">
                            <Zap size={14} className="icone-etiqueta" />
                            <span>Pronto em 3 min</span>
                        </div>
                    </div>

                    <section className="cartao">
                        <div className="cabecalho-info-produto">
                            <h2>Sanduíche Natural de Frango Especial</h2>
                            <div className="caixa-preco">
                                <span className="rotulo-preco">Preço</span>
                                <span className="valor-preco">{formatarMoeda(PRECO_BASE)}</span>
                            </div>
                        </div>

                        <div className="linha-avaliacao">
                            <Star size={16} fill="#fbbf24" color="#fbbf24" />
                            <span className="nota-avaliacao">4.9</span>
                            <span className="total-avaliacoes">(128 avaliações de estudantes)</span>
                        </div>

                        <p className="descricao-produto">
                            Pão artesanal multigrãos levemente tostado, peito de frango desfiado
                            temperado com ervas finas, creme de ricota leve, cenoura crocante ralada
                            e mix de folhas frescas da horta escolar.
                        </p>

                        <div className="grade-nutricional">
                            <div className="item-nutricional">
                                <span className="valor-nutricional">310</span>
                                <span className="rotulo-nutricional">Calorias (kcal)</span>
                            </div>
                            <div className="item-nutricional">
                                <span className="valor-nutricional">24g</span>
                                <span className="rotulo-nutricional">Proteínas</span>
                            </div>
                            <div className="item-nutricional">
                                <span className="valor-nutricional">5g</span>
                                <span className="rotulo-nutricional">Fibras</span>
                            </div>
                        </div>
                    </section>

                    <section className="cartao">
                        <div className="cabecalho-secao">
                            <div className="grupo-titulo-secao">
                                <span className="numero-etapa">1</span>
                                <h3>Tipo de Pão</h3>
                            </div>
                            <span className="selo-status selo-obrigatorio">Obrigatório</span>
                        </div>
                        <p className="subtitulo-secao">
                            Escolha a base ideal para o seu sanduíche.
                        </p>

                        <div className="lista-opcoes">
                            {OPCOES_PAO.map((pao) => {
                                const selecionado = paoSelecionado === pao.id;
                                return (
                                    <label
                                        key={pao.id}
                                        className={`item-opcao ${selecionado ? 'selecionado' : ''}`}>
                                        <div className="opcao-esquerda">
                                            <input
                                                type="radio"
                                                name="tipoPao"
                                                value={pao.id}
                                                checked={selecionado}
                                                onChange={() => setPaoSelecionado(pao.id)}
                                            />
                                            <span className="nome-opcao">{pao.nome}</span>
                                        </div>
                                        <span className="preco-opcao">
                                            +{formatarMoeda(pao.preco)}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    </section>

                    <section className="cartao">
                        <div className="cabecalho-secao">
                            <div className="grupo-titulo-secao">
                                <span className="numero-etapa">2</span>
                                <h3>Turbine seu Lanche</h3>
                            </div>
                            <span className="selo-status selo-opcional">Opcional</span>
                        </div>
                        <p className="subtitulo-secao">
                            Selecione adicionais frescos para complementar.
                        </p>

                        <div className="lista-opcoes">
                            {OPCOES_ADICIONAIS.map((adicional) => {
                                const marcado = adicionaisSelecionados.includes(adicional.id);
                                return (
                                    <label
                                        key={adicional.id}
                                        className={`item-opcao ${marcado ? 'selecionado' : ''}`}>
                                        <div className="opcao-esquerda">
                                            <input
                                                type="checkbox"
                                                checked={marcado}
                                                onChange={() => alternarAdicional(adicional.id)}
                                            />
                                            <div>
                                                <span className="nome-opcao bloco">
                                                    {adicional.nome}
                                                </span>
                                                <span className="descricao-opcao">
                                                    {adicional.descricao}
                                                </span>
                                            </div>
                                        </div>
                                        <span className="preco-opcao destaque">
                                            +{formatarMoeda(adicional.preco)}
                                        </span>
                                    </label>
                                );
                            })}
                        </div>
                    </section>

                    <section className="cartao">
                        <div className="cabecalho-secao">
                            <div className="grupo-titulo-secao">
                                <FileEdit size={16} color="#06371B" />
                                <h3>Observações</h3>
                            </div>
                            <span className="contador-caracteres">{observacoes.length}/140</span>
                        </div>
                        <textarea
                            className="campo-observacoes"
                            maxLength={140}
                            rows={3}
                            value={observacoes}
                            onChange={(e) => setObservacoes(e.target.value)}
                            placeholder="Ex: Tirar cebola, cortar ao meio, maionese à parte..."
                        />
                    </section>
                </main>

                <div className="container-barra-inferior">
                    <div className="barra-acao-carrinho">
                        <div className="seletor-quantidade">
                            <button
                                type="button"
                                className="botao-quantidade"
                                onClick={() => setQuantidade((qtd) => Math.max(1, qtd - 1))}
                                aria-label="Diminuir quantidade">
                                <Minus size={14} />
                            </button>
                            <span className="valor-quantidade">{quantidade}</span>
                            <button
                                type="button"
                                className="botao-quantidade ativo"
                                onClick={() => setQuantidade((qtd) => qtd + 1)}
                                aria-label="Aumentar quantidade">
                                <Plus size={14} />
                            </button>
                        </div>

                        <button
                            type="button"
                            className="botao-adicionar-carrinho"
                            onClick={adicionarAoCarrinho}>
                            <div className="botao-esquerda">
                                <ShoppingBag size={16} />
                                <span>Adicionar</span>
                            </div>
                            <span className="botao-preco">{formatarMoeda(precoTotal)}</span>
                        </button>
                    </div>

                    <nav className="navegacao-inferior">
                        <a href="#inicio" className="item-navegacao">
                            <Home size={16} />
                            <span>Início</span>
                        </a>
                        <a href="#cardapio" className="item-navegacao ativo">
                            <Utensils size={16} />
                            <span>Cardápio</span>
                        </a>
                        <a href="#pedidos" className="item-navegacao">
                            <Clock size={16} />
                            <span>Pedidos</span>
                        </a>
                        <a href="#carrinho" className="item-navegacao">
                            <div className="envoltorio-icone-carrinho">
                                <ShoppingBag size={16} />
                                <span className="contador-carrinho">{itensCarrinho}</span>
                            </div>
                            <span>Carrinho</span>
                        </a>
                        <a href="#perfil" className="item-navegacao">
                            <User size={16} />
                            <span>Perfil</span>
                        </a>
                    </nav>
                </div>

                {mensagemAviso && (
                    <div className="notificacao-aviso">
                        <CheckCircle2 size={16} color="#34d399" />
                        <span>{mensagemAviso}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
