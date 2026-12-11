import styles from './Home.module.css';

function Home() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
        <h1 className={styles.title}>Welcome to Vertium</h1>
        <p className={styles.subtitle}>
          Start building your website from <code>src/pages/Home/Home.jsx</code>.
        </p>
        <div className={styles.actions}>
          <a href="#get-started" className={styles.primaryButton}>
            Get Started
          </a>
          <a href="#learn-more" className={styles.secondaryButton}>
            Learn More
          </a>
        </div>
      </section>
    </main>
  );
}

export default Home;
