
import { useState } from "react";
import styles from "./GerenciarCategorias.module.css";

const initial = [
  ["🥪", "Sanduíches", 4, true],
  ["🥤", "Sucos & Bebidas", 3, true],
  ["🥟", "Salgados", 3, true],
  ["🥗", "Saudáveis & Frutas", 3, true],
  ["🍰", "Sobremesas & Doces", 3, true],
  ["📦", "Combos Promocionais", 2, true]
];

export default function GerenciarCategorias() {
  const [categories, setCategories] = useState(initial);
  const [show, setShow] = useState(false);
  const [name, setName] = useState("");

  function add(e) {
    e.preventDefault();

    if (!name.trim()) return;

    setCategories([
      ...categories,
      ["🍽️", name, 0, true]
    ]);

    setName("");
    setShow(false);
  }

  function remove(index) {
    if (window.confirm("Deseja excluir esta categoria?")) {
      setCategories(
        categories.filter((_, i) => i !== index)
      );
    }
  }

  function edit(index, title) {
    const updated = prompt("Nome da categoria:", title);

    if (updated?.trim()) {
      setCategories(categories.map((c, i) =>
        i === index
          ? [c[0], updated.trim(), c[2], c[3]]
          : c
      ));
    }
  }

  return (
    <main className={styles.page}>
      <header>
        <div>
          <small>CANTINA GESTOR</small>
          <h1>Gerenciar Categorias</h1>
          <p>Organize e classifique os produtos do cardápio</p>
        </div>

        <button onClick={() => setShow(!show)}>
          ＋ Nova
        </button>
      </header>

      <section className={styles.stats}>
        <div>
          <small>Total</small>
          <b>{categories.length}</b>
          <span>Categorias</span>
        </div>

        <div>
          <small>Itens ativos</small>
          <b>
            {categories.reduce((a, c) => a + c[2], 0)}
          </b>
          <span>Produtos vinculados</span>
        </div>
      </section>

      <section className={styles.highlight}>
        <b>✦ Mais acessadas</b>

        <p>
          🥪 Sanduíches
          <strong>42% dos pedidos</strong>
        </p>

        <p>
          🥤 Sucos & Bebidas
          <strong>Sincronizado</strong>
        </p>
      </section>

      {show && (
        <form className={styles.form} onSubmit={add}>
          <h2>Nova categoria</h2>

          <input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Nome da categoria"
          />

          <button type="submit">
            Salvar categoria
          </button>
        </form>
      )}

      <div className={styles.sectionTitle}>
        <h2>Estrutura do Cardápio</h2>
        <span>{categories.length} grupos</span>
      </div>

      <label className={styles.search}>
        ⌕
        <input placeholder="Filtrar por nome ou código..." />
      </label>

      <section className={styles.list}>
        {categories.map(([emoji, title, count], i) => (
          <article className={styles.category} key={title}>
            <span className={styles.icon}>{emoji}</span>

            <div>
              <b>{title}</b>
              <small>{count} produtos vinculados</small>
            </div>

            <span className={styles.count}>{count}</span>

            <button
              className={styles.edit}
              onClick={() => edit(i, title)}
            >
              ✎
            </button>

            <button
              className={styles.delete}
              onClick={() => remove(i)}
            >
              ⌫
            </button>
          </article>
        ))}
      </section>
    </main>
  );
}
