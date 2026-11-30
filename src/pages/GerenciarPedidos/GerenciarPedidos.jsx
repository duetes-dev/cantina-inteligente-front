
import { useState } from "react";
import styles from "./GerenciarPedidos.module.css";

const initial = [
  {
    id: 1040,
    name: "Gabriel Antunes",
    time: "10:00",
    status: "Pronto",
    items: [
      "Wrap de Frango Desfiado com Alface",
      "Cookie de Cacau 70%"
    ],
    total: 30
  },
  {
    id: 1042,
    name: "Lucas Mendes da Silva",
    time: "10:00",
    status: "Aguardando",
    items: [
      "Sanduíche Natural de Frango",
      "Suco de Laranja 400ml"
    ],
    total: 38.5
  },
  {
    id: 1038,
    name: "Mariana Souza Ramos",
    time: "09:45",
    status: "Em preparo",
    items: [
      "Bolo de Laranja Caseiro",
      "Suco de Coco Integral"
    ],
    total: 19.5
  }
];

const next = {
  "Aguardando": "Em preparo",
  "Em preparo": "Pronto",
  "Pronto": "Retirado",
  "Retirado": "Retirado"
};

export default function GerenciarPedidos() {
  const [orders, setOrders] = useState(initial);
  const [filter, setFilter] = useState("Todos");

  const filtered = orders.filter(o =>
    filter === "Todos" || o.status === filter
  );

  function advance(id) {
    setOrders(orders.map(o =>
      o.id === id
        ? { ...o, status: next[o.status] }
        : o
    ));
  }

  return (
    <main className={styles.page}>
      <header>
        <div>
          <small>CANTINA GESTOR</small>
          <h1>Gerenciar Pedidos</h1>
          <p>Acompanhe os pedidos em tempo real</p>
        </div>

        <button onClick={() => setFilter("Todos")}>
          ＋ Novo
        </button>
      </header>

      <section className={styles.overview}>
        <div>
          <b>12</b>
          <span>Pedidos hoje</span>
        </div>

        <div>
          <b>3,6 min</b>
          <span>Tempo médio</span>
        </div>

        <div>
          <b>6</b>
          <span>Na fila</span>
        </div>
      </section>

      <section className={styles.alert}>
        <b>◉ Fila balcão expresso</b>
        <strong>8 pedidos nos próximos 15 min.</strong>
        <small>Previsão de pico: 10:00 – 10:20</small>
      </section>

      <div className={styles.toolbar}>
        <h2>Intervalo da Manhã</h2>
        <span>⌄</span>
      </div>

      <label className={styles.search}>
        ⌕
        <input placeholder="Buscar por nº do pedido, item ou aluno..." />
      </label>

      <nav className={styles.filters}>
        {["Todos", "Aguardando", "Em preparo", "Pronto"].map(f => (
          <button
            key={f}
            className={filter === f ? styles.selected : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </nav>

      <section>
        {filtered.map(o => (
          <article className={styles.order} key={o.id}>
            <div className={styles.orderHead}>
              <b>#{o.id}</b>
              <span>{o.time}</span>
            </div>

            <div className={styles.customer}>
              <span className={styles.avatar}>👤</span>

              <div>
                <b>{o.name}</b>
                <small>{o.items.length} itens · Pedido no balcão</small>
              </div>

              <span className={styles.status}>{o.status}</span>
            </div>

            <ul>
              {o.items.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <footer>
              <strong>
                R$ {o.total.toFixed(2).replace(".", ",")}
              </strong>

              <button
                onClick={() => advance(o.id)}
                disabled={o.status === "Retirado"}
              >
                {o.status === "Aguardando"
                  ? "Iniciar preparo"
                  : o.status === "Em preparo"
                  ? "Marcar pronto"
                  : o.status === "Pronto"
                  ? "Confirmar retirada"
                  : "Retirado"}
              </button>
            </footer>
          </article>
        ))}
      </section>
    </main>
  );
}
