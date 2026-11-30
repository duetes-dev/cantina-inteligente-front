import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './GerenciarProdutos.module.css';

const initial = [
    {
        id: 1,
        name: 'Sanduíche Natural Frango',
        category: 'Sanduíches',
        price: 14.5,
        stock: 24,
        emoji: '🥪',
        active: true,
    },
    {
        id: 2,
        name: 'Suco Natural Laranja 400ml',
        category: 'Sucos & Bebidas',
        price: 8,
        stock: 32,
        emoji: '🥤',
        active: true,
    },
    {
        id: 3,
        name: 'Pão de Queijo Mineiro',
        category: 'Salgados',
        price: 5.5,
        stock: 18,
        emoji: '🧀',
        active: true,
    },
    {
        id: 4,
        name: 'Salada de Frutas com Mel',
        category: 'Saudáveis & Frutas',
        price: 9,
        stock: 12,
        emoji: '🥗',
        active: false,
    },
    {
        id: 5,
        name: 'Torta de Frango',
        category: 'Salgados',
        price: 11.5,
        stock: 8,
        emoji: '🥧',
        active: true,
    },
    {
        id: 6,
        name: 'Croissant Multigrãos',
        category: 'Sanduíches',
        price: 12,
        stock: 15,
        emoji: '🥐',
        active: true,
    },
];

export default function GerenciarProdutos() {
    const navegar = useNavigate();

    const [items, setItems] = useState(initial);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('Todos');
    const [showForm, setShowForm] = useState(false);

    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Sanduíches');

    const filtered = useMemo(
        () =>
            items.filter(
                (p) =>
                    p.name.toLowerCase().includes(search.toLowerCase()) &&
                    (filter === 'Todos' ||
                        (filter === 'Ativos' && p.active) ||
                        (filter === 'Inativos' && !p.active)),
            ),
        [items, search, filter],
    );

    function add(e) {
        e.preventDefault();

        if (!name.trim() || Number(price) <= 0) return;

        setItems([
            ...items,
            {
                id: Date.now(),
                name,
                category,
                price: Number(price),
                stock: 0,
                emoji: '🍽️',
                active: true,
            },
        ]);

        setName('');
        setPrice('');
        setShowForm(false);
    }

    function toggle(id) {
        setItems(items.map((p) => (p.id === id ? { ...p, active: !p.active } : p)));
    }

    return (
        <main className={styles.page}>
            <header>
                <div>
                    <small>CANTINA GESTOR</small>
                    <h1>Gerenciar Produtos</h1>
                    <p>Gerencie o cardápio digital da cantina</p>
                </div>
                <span className={styles.avatar}>☷</span>
            </header>

            <section className={styles.summary}>
                <div>
                    <b>{items.length}</b>
                    <span>Total de produtos</span>
                </div>

                <div>
                    <b>{items.filter((p) => p.active).length}</b>
                    <span>Ativos</span>
                </div>

                <div>
                    <b>{items.filter((p) => !p.active).length}</b>
                    <span>Inativos</span>
                </div>
            </section>

            <div className={styles.actions}>
                <button type="button" onClick={() => setShowForm(!showForm)}>
                    ＋ Cadastrar
                </button>

                <button
                    type="button"
                    className={styles.light}
                    onClick={() => navegar('/gerenciar-categorias')}>
                    🏷️ Categorias
                </button>

                <button type="button" className={styles.light} onClick={() => setFilter('Todos')}>
                    ⇧ Ajuste Estoque
                </button>
            </div>

            {showForm && (
                <form className={styles.form} onSubmit={add}>
                    <h2>Novo produto</h2>

                    <input
                        placeholder="Nome do produto"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        placeholder="Preço"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />

                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option>Sanduíches</option>
                        <option>Sucos & Bebidas</option>
                        <option>Salgados</option>
                        <option>Saudáveis & Frutas</option>
                        <option>Doces & Sobremesas</option>
                        <option>Combos Promocionais</option>
                    </select>

                    <button type="submit">Salvar produto</button>
                </form>
            )}

            <label className={styles.search}>
                ⌕
                <input
                    placeholder="Buscar produto por nome..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </label>

            <nav className={styles.filters}>
                {['Todos', 'Ativos', 'Inativos'].map((f) => (
                    <button
                        className={filter === f ? styles.selected : ''}
                        onClick={() => setFilter(f)}
                        key={f}>
                        {f}
                    </button>
                ))}
            </nav>

            <section className={styles.list}>
                {filtered.map((p) => (
                    <article className={styles.product} key={p.id}>
                        <div className={styles.food}>{p.emoji}</div>

                        <div className={styles.info}>
                            <div className={styles.nameLine}>
                                <b>{p.name}</b>

                                <span className={p.active ? styles.active : styles.inactive}>
                                    {p.active ? 'Disponível' : 'Indisponível'}
                                </span>
                            </div>

                            <small>{p.category}</small>

                            <strong>R$ {p.price.toFixed(2).replace('.', ',')}</strong>

                            <small>Estoque: {p.stock} unidades</small>
                        </div>

                        <button
                            className={styles.toggle}
                            onClick={() => toggle(p.id)}
                            aria-label="Alternar disponibilidade">
                            {p.active ? '●' : '○'}
                        </button>
                    </article>
                ))}
            </section>
        </main>
    );
}
