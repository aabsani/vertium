import styles from './Home.module.css';

function Home() {
  return (
    <main className={styles.container}>
      <section className={styles.hero}>
<div>
   <h1>Health journeys can be complex. Coordination shouldn’t be. We are Vertium.</h1>
        <p>From specialist international healthcare and private air charter to end-to-end travel and 
          modern security solutions, Vertium brings every critical detail under one roof. Wherever your 
          journey takes you, we coordinate it with precision, care, and discretion.</p>
</div>

<div><img src='/images/health/opsroom.jpg' alt='Operations Room'/></div>
       
      </section>
    </main>
  );
}

export default Home;
