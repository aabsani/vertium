import styles from './Home.module.css';

function Home() {
  return (
    <main id="home" className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.title}>
            Health journeys can be complex. Coordination shouldn’t be.{' '}
            <em className={styles.titleEmphasis}>We are Vertium.</em>
          </h1>
          <p className={styles.subtitle}>
            From specialist international healthcare and private air charter to
            end-to-end travel and modern security solutions, Vertium brings
            every critical detail under one roof. Wherever your journey takes
            you, we coordinate it with precision, care, and discretion.
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.secondaryButton}>
              About Us
            </button>
            <button type="button" className={styles.heroButton}>
              Explore Services
            </button>
          </div>
        </div>

        <div className={styles.heroImageWrapper}>
          <img
            src="/images/health/opsroom.jpg"
            alt="Operations Room"
            className={styles.heroImage}
          />
        </div>
      </section>
    </main>
  );
}

export default Home;
