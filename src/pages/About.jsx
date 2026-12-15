import VertiumOrbit from "../components/VertiumOrbit";
function About() {
  return (
    <main>
      <section>
        <VertiumOrbit transparentBg onSelectService={(service) => [...service]} />
        <span>The world of vertium</span>
        <h1>Who We Are</h1>
        <p></p>
      </section>
    </main>
  );
}

export default About;
