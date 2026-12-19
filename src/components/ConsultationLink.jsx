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
 * Pass `className` to match the host section's styling and `showArrow` for a trailing arrow icon.
 */
function ConsultationLink({
  className,
  showArrow = false,
  label = CONSULTATION_CTA.label,
  to = CONSULTATION_CTA.to,
  onClick,
}) {
  return (
    <Link to={to} className={className} onClick={onClick}>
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
