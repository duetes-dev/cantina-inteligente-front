import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  ArrowLeft,
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  Leaf,
  ArrowRight,
  Home,
  Utensils,
  Clock,
  CheckCircle2
} from 'lucide-react';
import styles from './Carrinho.module.css';

const ITENS_INICIAIS = [
  {
    id: 1,
    nome: 'Sanduíche Natural de Frango',
    detalhes: 'Pão Integral • Sem cebola',
    precoUnitario: 8.50,
    quantidade: 1,
    imagem: 'https://images.unsplash.com/photo-1554433607-66b5efe9d304?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 2,
    nome: 'Suco de Laranja 400ml',
    detalhes: 'Gelado • Sem açúcar',
    precoUnitario: 6.00,
    quantidade: 2,
    imagem: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=200&q=80'
  }
];

export default function Carrinho() {
  const navigate = useNavigate();

  const [itens, setItens] = useState(ITENS_INICIAIS);
  const [copoSustentavel, setCopoSustentavel] = useState(true);
  const [cupom, setCupom] = useState('');
  const [aviso, setAviso] = useState('');

  const formatarMoeda = (valor) =>
    valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const exibirAviso = (mensagem) => {
    setAviso(mensagem);
    setTimeout(() => setAviso(''), 2000);
  };

  const alterarQuantidade = (id, delta) => {
    setItens((listaAtual) =>
      listaAtual
        .map((item) =>
          item.id === id
            ? { ...item, quantidade: item.quantidade + delta }
            : item
        )
        .filter((item) => item.quantidade > 0)
    );
  };

  const removerItem = (id) => {
    setItens((listaAtual) => listaAtual.filter((item) => item.id !== id));
    exibirAviso('Item removido do carrinho');
  };

  const subtotal = itens.reduce(
    (soma, item) => soma + item.precoUnitario * item.quantidade,
    0
  );

  const descontoCopo = copoSustentavel && subtotal > 0 ? 1.00 : 0;
  const totalPagar = Math.max(0, subtotal - descontoCopo);
  const totalUnidades = itens.reduce((soma, item) => soma + item.quantidade, 0);

  const finalizarPedido = () => {
    exibirAviso('Pedido enviado para a cantina!');
    setTimeout(() => {
      navigate('/acompanhar-pedido');
    }, 600);
  };

  return (
    <div className={styles['pagina-envoltorio']}>
      <div className={styles['container-celular']}>

        <header className={styles['cabecalho-app']}>
          <div className={styles['cabecalho-topo']}>
            <div className={styles['espacador-cabecalho']} />
            <div className={styles['grupo-titulo-marca']}>
              <span className={styles['subtitulo-marca']}>Cantina Inteligente</span>
              <span className={styles['pagina-marca']}>Carrinho</span>
            </div>
            <button
              type="button"
              className={styles['botao-perfil']}
              onClick={() => navigate('/login')}
              aria-label="Perfil"
            >
              <User size={16} />
            </button>
          </div>

          <div className={styles['subcabecalho-carrinho']}>
            <button
              type="button"
              className={styles['botao-icone-circular']}
              onClick={() => navigate('/cardapio')}
              aria-label="Voltar"
            >
              <ArrowLeft size={16} />
            </button>
            <div className={styles['titulo-subcabecalho']}>
              <span className={styles['rotulo-categoria']}>Seu Pedido</span>
              <h1>Carrinho de Compras</h1>
            </div>
            <span className={styles['selo-quantidade']}>{totalUnidades} itens</span>
          </div>
        </header>

        <main className={styles['conteudo-principal']}>
          {itens.length === 0 ? (
            <section className={`${styles['cartao']} ${styles['carrinho-vazio']}`}>
              <ShoppingBag size={36} className={styles['icone-vazio']} />
              <h2>Seu carrinho está vazio</h2>
              <p>Adicione lanches ou bebidas do cardápio para montar seu pedido.</p>
              <button
                type="button"
                className={styles['botao-continuar']}
                onClick={() => navigate('/cardapio')}
              >
                <span>Ir para o cardápio</span>
              </button>
            </section>
          ) : (
            <>
              <section className={styles['lista-itens']}>
                {itens.map((item) => (
                  <article key={item.id} className={styles['cartao-item']}>
                    <img
                      src={item.imagem}
                      alt={item.nome}
                      className={styles['foto-item']}
                    />

                    <div className={styles['info-item']}>
                      <div className={styles['topo-item']}>
                        <h2>{item.nome}</h2>
                        <button
                          type="button"
                          className={styles['botao-remover']}
                          onClick={() => removerItem(item.id)}
                          aria-label={`Remover ${item.nome}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <span className={styles['detalhes-item']}>{item.detalhes}</span>

                      <div className={styles['base-item']}>
                        <strong className={styles['preco-item']}>
                          {formatarMoeda(item.precoUnitario * item.quantidade)}
                        </strong>

                        <div className={styles['seletor-quantidade']}>
                          <button
                            type="button"
                            className={styles['botao-qtd']}
                            onClick={() => alterarQuantidade(item.id, -1)}
                            aria-label="Diminuir quantidade"
                          >
                            <Minus size={13} />
                          </button>
                          <span className={styles['valor-qtd']}>{item.quantidade}</span>
                          <button
                            type="button"
                            className={`${styles['botao-qtd']} ${styles['ativo-qtd']}`}
                            onClick={() => alterarQuantidade(item.id, 1)}
                            aria-label="Aumentar quantidade"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </section>

              <label className={styles['cartao-sustentavel']}>
                <div className={styles['sustentavel-esquerda']}>
                  <div className={styles['icone-folha']}>
                    <Leaf size={16} />
                  </div>
                  <div>
                    <strong>Levo meu próprio copo ou garrafa</strong>
                    <span>Ganhe {formatarMoeda(1.00)} de desconto ecológico</span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={copoSustentavel}
                  onChange={(e) => setCopoSustentavel(e.target.checked)}
                  className={styles['checkbox-verde']}
                />
              </label>

              <section className={styles['cartao']}>
                <label htmlFor="campo-cupom" className={styles['rotulo-cupom']}>
                  Cupom ou código escolar
                </label>
                <div className={styles['linha-cupom']}>
                  <input
                    id="campo-cupom"
                    type="text"
                    value={cupom}
                    onChange={(e) => setCupom(e.target.value)}
                    placeholder="Ex: INTERVALO10"
                    className={styles['input-cupom']}
                  />
                  <button
                    type="button"
                    className={styles['botao-cupom']}
                    onClick={() => {
                      if (cupom.trim()) {
                        exibirAviso(`Cupom ${cupom.toUpperCase()} aplicado`);
                      }
                    }}
                  >
                    Aplicar
                  </button>
                </div>
              </section>

              <section className={styles['cartao']}>
                <h2 className={styles['titulo-resumo']}>Resumo do Pedido</h2>

                <div className={styles['linha-resumo']}>
                  <span>Subtotal</span>
                  <strong>{formatarMoeda(subtotal)}</strong>
                </div>

                {descontoCopo > 0 && (
                  <div className={styles['linha-resumo']}>
                    <span className={styles['texto-desconto']}>Desconto copo sustentável</span>
                    <strong className={styles['valor-desconto']}>
                      - {formatarMoeda(descontoCopo)}
                    </strong>
                  </div>
                )}

                <div className={styles['linha-resumo']}>
                  <span>Taxa de serviço escolar</span>
                  <span className={styles['selo-gratis']}>GRÁTIS</span>
                </div>

                <div className={styles['caixa-total']}>
                  <div>
                    <span className={styles['rotulo-total-pequeno']}>TOTAL ESTIMADO</span>
                    <strong className={styles['rotulo-total']}>Total</strong>
                  </div>
                  <span className={styles['valor-total']}>{formatarMoeda(totalPagar)}</span>
                </div>
              </section>
            </>
          )}
        </main>

        <div className={styles['container-barra-inferior']}>
          {itens.length > 0 && (
            <div className={styles['barra-continuar']}>
              <button
                type="button"
                className={styles['botao-continuar']}
                onClick={finalizarPedido}
              >
                <span>Finalizar pedido</span>
                <div className={styles['continuar-direita']}>
                  <strong>{formatarMoeda(totalPagar)}</strong>
                  <ArrowRight size={16} />
                </div>
              </button>
            </div>
          )}

          <nav className={styles['navegacao-inferior']}>
            <Link to="/" className={styles['item-navegacao']}>
              <Home size={16} />
              <span>Início</span>
            </Link>
            <Link to="/cardapio" className={styles['item-navegacao']}>
              <Utensils size={16} />
              <span>Cardápio</span>
            </Link>
            <Link to="/historico-pedidos" className={styles['item-navegacao']}>
              <Clock size={16} />
              <span>Pedidos</span>
            </Link>
            <Link to="/carrinho" className={`${styles['item-navegacao']} ${styles['ativo']}`}>
              <div className={styles['envoltorio-icone-carrinho']}>
                <ShoppingBag size={16} />
                <span className={styles['contador-carrinho']}>{totalUnidades}</span>
              </div>
              <span>Carrinho</span>
            </Link>
            <Link to="/login" className={styles['item-navegacao']}>
              <User size={16} />
              <span>Perfil</span>
            </Link>
          </nav>
        </div>

        {aviso && (
          <div className={styles['notificacao-aviso']}>
            <CheckCircle2 size={16} color="#34d399" />
            <span>{aviso}</span>
          </div>
        )}
      </div>
    </div>
  );
}
