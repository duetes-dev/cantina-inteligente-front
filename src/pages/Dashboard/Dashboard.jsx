import styles from "./Dashboard.module.css";

const stats = [
  ["Total Pedidos", "184", "+12% vs. ontem"],
  ["Fila / Espera", "6", "Pedidos aguardando"],
  ["Produtos", "24", "Ativos no cardápio"],
  ["Retirados", "170", "Pedidos entregues"],
];

const products = [
  ["🥪", "Sanduíche Natural", "R$ 672,00", "48 vendidos"],
  ["🥤", "Suco de Laranja 400ml", "R$ 420,00", "42 vendidos"],
  ["🍞", "Pão de Queijo Tradicional", "R$ 273,00", "39 vendidos"],
  ["🍰", "Salada de Frutas", "R$ 225,00", "25 vendidos"],
];

const orders = [
  ["#1042", "Lucas Mendes", "1x Misto Quente Especial", "Aguardando"],
  ["#1041", "Beatriz Alves", "2x Pão de Queijo + Suco", "Em preparo"],
  ["#1040", "Rafael Nogueira", "1x Tapioca + Suco", "Pronto"],
];

export default function Dashboard() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <span className={styles.eyebrow}>CANTINA GESTOR</span>
          <h1>Cantina Central <span>⌄</span></h1>
        </div>
        <div className={styles.user}>●</div>
      </header>

      <section className={styles.welcome}>
        <div>
          <span>☀️</span>
          <div>
            <b>Turno Matutino</b>
            <small>Resumo da operação de hoje</small>
          </div>
        </div>
        <span className={styles.time}>◷ 04:32:15</span>
      </section>

      <div className={styles.titleRow}>
        <h2>Visão geral</h2>
        <span>Hoje, 30 de novembro</span>
      </div>

      <section className={styles.stats}>
        {stats.map(([label, value, note]) => (
          <article className={styles.stat} key={label}>
            <small>{label}</small>
            <strong>{value}</strong>
            <span>{note}</span>
          </article>
        ))}
      </section>

      <section className={styles.revenue}>
        <div className={styles.revenueTop}>
          <div>
            <small>Faturamento Hoje</small>
            <h2>R$ 2.480,50</h2>
            <span>Meta diária: R$ 3.000,00</span>
          </div>
          <span className={styles.goal}>Meta 82%</span>
        </div>

        <div className={styles.progress}>
          <i />
        </div>

        <div className={styles.revenueFoot}>
          <span>Palmeiras: R$ 318,50 para fechar alvo</span>
          <b>12 transações</b>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <div>
            <h2>Fluxo & Picos de Recreio</h2>
            <p>Distribuição de pedidos durante o dia</p>
          </div>
          <span>⌁</span>
        </div>

        <div className={styles.chart}>
          <div className={styles.chartLine} />
          <div className={styles.chartLabels}>
            <span>08:00</span>
            <span>09:00</span>
            <span>10:00</span>
            <span>11:00</span>
            <span>12:00</span>
          </div>
        </div>
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <div>
            <h2>Mais Vendidos Hoje</h2>
            <p>Produtos com maior saída</p>
          </div>
          <a href="/gerenciar-produtos">Ver cardápio</a>
        </div>

        {products.map(([emoji, name, total, count], i) => (
          <div className={styles.product} key={name}>
            <span className={styles.food}>{emoji}</span>
            <div>
              <b>{name}</b>
              <small>{count}</small>
            </div>
            <strong>{total}</strong>
            <em>#{i + 1}</em>
          </div>
        ))}
      </section>

      <section className={styles.panel}>
        <div className={styles.panelHead}>
          <div>
            <h2>Pedidos em Tempo Real</h2>
            <p>Acompanhe a fila de pedidos</p>
          </div>
          <a href="/gerenciar-pedidos">Ver todos →</a>
        </div>

        <div className={styles.pills}>
          <span>Todas (184)</span>
          <span>Aguardando (6)</span>
          <span>Em preparo (4)</span>
        </div>

        {orders.map(([id, customer, item, status]) => (
          <article className={styles.order} key={id}>
            <div>
              <b>{id} · {customer}</b>
              <small>{item}</small>
            </div>
            <span className={styles.status}>{status}</span>
          </article>
        ))}
      </section>
    </main>
  );
}
