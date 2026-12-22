import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';

// Single source of truth for the primary consultation CTA label and route
export const CONSULTATION_CTA = {
  label: 'Request Consultation',
  to: '/contact',
};

/**
 * Reusable link button routing visitors to the consultation/contact page.
 * Pass `service` (a division slug) to pre-select that division and jump to the form.
 * Pass `className` to match the host section's styling and `showArrow` for a trailing arrow icon.
 */
function ConsultationLink({
  className,
  showArrow = false,
  service,
  label = CONSULTATION_CTA.label,
  to = CONSULTATION_CTA.to,
  onClick,
}) {
  // Append the service query parameter and form anchor only when using the default consultation route
  const destination =
    service && to === CONSULTATION_CTA.to
      ? `${CONSULTATION_CTA.to}?service=${encodeURIComponent(service)}#consultation-form`
      : to;

  return (
    <Link to={destination} className={className} onClick={onClick}>
      {showArrow ? (
        <>
          <span>{label}</span>
          <FontAwesomeIcon icon={faArrowRight} aria-hidden="true" />
        </>
      ) : (
        label
      )}
    </Link>
  );
}

export default ConsultationLink;
