import { useParams } from 'react-router-dom';

// Maps URL route slugs to human-readable service headings
const SERVICE_TITLES = {
  'international-health': 'International Health',
  'tech-solutions': 'Tech Solutions',
  aviation: 'Aviation',
  'travel-coordination': 'Travel Coordination',
};

function Services() {
  const { serviceSlug } = useParams();
  const title = SERVICE_TITLES[serviceSlug] || 'Our Services';

  return (
    <main>
      <section>
        <h1>{title}</h1>
        <p>End-to-end coordination tailored to your needs.</p>
      </section>
    </main>
  );
}

export default Services;
