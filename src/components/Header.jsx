import { Link } from "react-router-dom";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <div className="logo-icon">C</div>

          <div className="logo-text">
            <h1>Cantina Inteligente</h1>
            <span>Praticidade no seu intervalo</span>
          </div>
        </Link>

        <nav className="header-nav">
          <Link to="/">Cardápio</Link>
          <Link to="/historico-pedidos">Meus pedidos</Link>
          <Link to="/carrinho" className="header-cart">
            Carrinho
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;