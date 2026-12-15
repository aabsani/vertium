import { useParams } from 'react-router-dom';
import { SERVICES_DATA } from '../data/servicesData.js';

function Services() {
  const { serviceSlug } = useParams();
  const activeService = SERVICES_DATA.find(
    (service) => service.slug === serviceSlug
  );

  return (
    <main>
      <section>
        <h1>{activeService?.title || 'Our Services'}</h1>
        <p>
          {activeService?.body ||
            'End-to-end coordination tailored to your needs.'}
        </p>
      </section>
    </main>
  );
}

export default Services;
