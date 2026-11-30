import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.info}>
          <h2>Cantina Inteligente</h2>
          <p>Mais praticidade para o seu intervalo!</p>
        </div>

        <div className={styles.copy}>
          <p>
            © {new Date().getFullYear()} Cantina Inteligente.
            Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;