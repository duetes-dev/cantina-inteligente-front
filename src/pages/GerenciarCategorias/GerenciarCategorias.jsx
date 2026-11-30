import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './GerenciarCategorias.module.css';

const initial = [
    ['🥪', 'Sanduíches', 4, true],
    ['🥤', 'Sucos & Bebidas', 3, true],
    ['🥟', 'Salgados', 3, true],
    ['🥗', 'Saudáveis & Frutas', 3, true],
    ['🍰', 'Sobremesas & Doces', 3, true],
    ['📦', 'Combos Promocionais', 2, true],
];

export default function GerenciarCategorias() {
    const navegar = useNavigate();

    // Carrega as categorias salvas ou usa a lista inicial
    const [categories, setCategories] = useState(() => {
        const salvas = localStorage.getItem('categoriasCantina');
        return salvas ? JSON.parse(salvas) : initial;
    });

    const [show, setShow] = useState(false);
    const [name, setName] = useState('');
    const [busca, setBusca] = useState('');

    // Salva automaticamente sempre que houver alteração (criar, editar ou excluir)
    useEffect(() => {
        localStorage.setItem('categoriasCantina', JSON.stringify(categories));
    }, [categories]);

    function add(e) {
        e.preventDefault();

        if (!name.trim()) return;

        // Evita categoria duplicada
        const jaExiste = categories.some(
            ([, title]) => title.toLowerCase() === name.trim().toLowerCase(),
        );
        if (jaExiste) {
            alert('Já existe uma categoria com esse nome!');
            return;
        }

        setCategories([...categories, ['🍽️', name.trim(), 0, true]]);

        setName('');
        setShow(false);
    }

    function remove(index) {
        if (window.confirm('Deseja excluir esta categoria?')) {
            setCategories(categories.filter((_, i) => i !== index));
        }
    }

    function edit(index, title) {
        const updated = prompt('Nome da categoria:', title);

        if (updated?.trim()) {
            setCategories(
                categories.map((c, i) => (i === index ? [c[0], updated.trim(), c[2], c[3]] : c)),
            );
        }
    }

    const categoriasFiltradas = categories.filter(([, title]) =>
        title.toLowerCase().includes(busca.toLowerCase()),
    );

    return (
        <main className={styles.page}>
            <header>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <button
                        type="button"
                        onClick={() => navegar('/gerenciar-produtos')}
                        aria-label="Voltar para Gerenciar Produtos"
                        style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            border: '1px solid #d1d5db',
                            backgroundColor: '#ffffff',
                            color: '#1f5135',
                            fontSize: '16px',
                            fontWeight: '700',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            marginTop: '4px',
                        }}>
                        ←
                    </button>

                    <div>
                        <small>CANTINA GESTOR</small>
                        <h1>Gerenciar Categorias</h1>
                        <p>Organize e classifique os produtos do cardápio</p>
                    </div>
                </div>

                <button type="button" onClick={() => setShow(!show)}>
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
                    <b>{categories.reduce((a, c) => a + c[2], 0)}</b>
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
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nome da categoria"
                        autoFocus
                    />

                    <button type="submit">Salvar categoria</button>
                </form>
            )}

            <div className={styles.sectionTitle}>
                <h2>Estrutura do Cardápio</h2>
                <span>{categoriasFiltradas.length} grupos</span>
            </div>

            <label className={styles.search}>
                ⌕
                <input
                    placeholder="Filtrar por nome..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
            </label>

            <section className={styles.list}>
                {categoriasFiltradas.map(([emoji, title, count], i) => (
                    <article className={styles.category} key={title}>
                        <span className={styles.icon}>{emoji}</span>

                        <div>
                            <b>{title}</b>
                            <small>{count} produtos vinculados</small>
                        </div>

                        <span className={styles.count}>{count}</span>

                        <button
                            type="button"
                            className={styles.edit}
                            onClick={() => edit(i, title)}>
                            ✎
                        </button>

                        <button type="button" className={styles.delete} onClick={() => remove(i)}>
                            ⌫
                        </button>
                    </article>
                ))}
            </section>
        </main>
    );
}
