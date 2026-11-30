import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.css";

function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>C</div>

        <div>
          <h2>Cantina</h2>
          <span>Área administrativa</span>
        </div>
      </div>

      <div className={styles.menuTitle}>
        MENU PRINCIPAL
      </div>

      <nav className={styles.menu}>
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? styles.active : styles.link
          }
        >
          <span>▦</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/gerenciar-produtos"
          className={({ isActive }) =>
            isActive ? styles.active : styles.link
          }
        >
          <span>▣</span>
          Produtos
        </NavLink>

        <NavLink
          to="/gerenciar-pedidos"
          className={({ isActive }) =>
            isActive ? styles.active : styles.link
          }
        >
          <span>▤</span>
          Pedidos
        </NavLink>

        <NavLink
          to="/gerenciar-categorias"
          className={({ isActive }) =>
            isActive ? styles.active : styles.link
          }
        >
          <span>▧</span>
          Categorias
        </NavLink>
      </nav>

      <div className={styles.footer}>
        <p>Gestão da Cantina</p>
        <span>Sistema Cantina Inteligente</span>
      </div>
    </aside>
  );
}

export default Sidebar;