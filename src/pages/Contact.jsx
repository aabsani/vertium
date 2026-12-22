import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faArrowRight,
  faCheck,
  faCircleCheck,
  faCircleExclamation,
  faLock,
  faShieldHalved,
} from '@fortawesome/free-solid-svg-icons';
import TurnstileWidget from '../components/TurnstileWidget.jsx';
import { CONTACT_CHANNELS, SOCIAL_CHANNELS } from '../data/brandData.js';
import {
  CONSULTATION_SERVICE_OPTIONS,
  CONTACT_ASSURANCES,
  CONTACT_HERO,
  CONTACT_OFFICE_HOURS,
  SENSITIVE_DATA_NOTICE,
  URGENCY_OPTIONS,
} from '../data/contactData.js';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import {
  FIELD_LIMITS,
  MIN_FORM_FILL_MS,
  validateConsultationPayload,
} from '../utils/consultationValidation.js';
import styles from './Contact.module.css';

const SOCIAL_LINKS = Object.values(SOCIAL_CHANNELS);
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || '';
const SUBMIT_TIMEOUT_MS = 15000;

// Maps ?service= query parameters to a valid division option, falling back to 'general'
function resolveInitialService(param) {
  if (!param) return 'general';
  const match = CONSULTATION_SERVICE_OPTIONS.find(
    (option) => option.value === param
  );
  return match ? match.value : 'general';
}

// Builds a clean initial form state object with the active division selected
function createInitialValues(service) {
  return {
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    service,
    urgency: 'standard',
    message: '',
  };
}

// Unified Contact & Consultation page with direct channels and service-aware intake form
function Contact() {
  const revealRef = useScrollReveal();
  const [searchParams] = useSearchParams();
  const serviceParam = searchParams.get('service');
  const resolvedParamService = resolveInitialService(serviceParam);
  const isPreselectedFromUrl = Boolean(
    serviceParam && resolvedParamService === serviceParam
  );

  const [formValues, setFormValues] = useState(() =>
    createInitialValues(resolvedParamService)
  );
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetCount, setTurnstileResetCount] = useState(0);
  const [submittedRequest, setSubmittedRequest] = useState(null);

  // Records when the form session began for minimum human fill-time enforcement
  const formStartedAtRef = useRef(Date.now());
  // Refs used to move keyboard focus to the first invalid field or confirmation heading
  const fieldRefs = useRef({});
  const confirmationHeadingRef = useRef(null);

  // Sync the selected division whenever the URL ?service= query parameter changes
  useEffect(() => {
    setFormValues((prev) =>
      prev.service === resolvedParamService
        ? prev
        : { ...prev, service: resolvedParamService }
    );
  }, [resolvedParamService]);

  // Focus the confirmation heading after a successful submission for screen-reader clarity
  useEffect(() => {
    if (submittedRequest && confirmationHeadingRef.current) {
      confirmationHeadingRef.current.focus();
    }
  }, [submittedRequest]);

  const activeServiceOption = useMemo(
    () =>
      CONSULTATION_SERVICE_OPTIONS.find(
        (option) => option.value === formValues.service
      ) || CONSULTATION_SERVICE_OPTIONS[CONSULTATION_SERVICE_OPTIONS.length - 1],
    [formValues.service]
  );

  const clearFieldError = useCallback((fieldName) => {
    setErrors((prev) => {
      if (!prev[fieldName]) return prev;
      const next = { ...prev };
      delete next[fieldName];
      return next;
    });
  }, []);

  const handleTurnstileVerify = useCallback(
    (token) => {
      setTurnstileToken(token);
      clearFieldError('turnstile');
    },
    [clearFieldError]
  );

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  const handleTurnstileError = useCallback(() => {
    setTurnstileToken('');
    setErrors((prev) => ({
      ...prev,
      turnstile:
        'Security verification could not load. Please refresh or contact us directly.',
    }));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    clearFieldError(name);
    if (submitError) setSubmitError('');
  };

  const resetTurnstile = () => {
    setTurnstileToken('');
    setTurnstileResetCount((count) => count + 1);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitError('');

    const { isValid, errors: validationErrors, sanitized } =
      validateConsultationPayload(formValues);
    const nextErrors = { ...validationErrors };

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      nextErrors.turnstile =
        'Please complete the security verification before submitting.';
    }

    const errorKeys = Object.keys(nextErrors);
    if (!isValid || errorKeys.length > 0) {
      setErrors(nextErrors);
      const firstInvalidField = fieldRefs.current[errorKeys[0]];
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
      return;
    }

    // Client-side guard matching server MIN_FORM_FILL_MS to deter instant submissions
    if (Date.now() - formStartedAtRef.current < MIN_FORM_FILL_MS) {
      setSubmitError(
        'Please take a moment to review your details before submitting.'
      );
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(
      () => controller.abort(),
      SUBMIT_TIMEOUT_MS
    );

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...sanitized,
          website: honeypot,
          formStartedAt: formStartedAtRef.current,
          turnstileToken,
        }),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setErrors(data.fieldErrors);
          const firstServerErrorKey = Object.keys(data.fieldErrors)[0];
          const targetEl = fieldRefs.current[firstServerErrorKey];
          if (targetEl) targetEl.focus();
        }
        setSubmitError(
          data?.error ||
            'We could not submit your request right now. Please try again or reach our desk directly.'
        );
        resetTurnstile();
        return;
      }

      const urgencyOption = URGENCY_OPTIONS.find(
        (option) => option.value === sanitized.urgency
      );

      setSubmittedRequest({
        referenceId: data.referenceId,
        fullName: sanitized.fullName,
        email: sanitized.email,
        serviceLabel: activeServiceOption.label,
        urgencyLabel: urgencyOption
          ? urgencyOption.label
          : URGENCY_OPTIONS[0].label,
      });
    } catch (error) {
      setSubmitError(
        error?.name === 'AbortError'
          ? 'The request timed out. Please try again or reach our desk directly.'
          : 'A network error prevented delivery. Please check your connection or contact our desk directly.'
      );
      resetTurnstile();
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setErrors({});
    setSubmitError('');
    setHoneypot('');
    formStartedAtRef.current = Date.now();
    resetTurnstile();
    setFormValues(createInitialValues(resolvedParamService));
  };

  const phoneChannel = CONTACT_CHANNELS.find((item) => item.id === 'phone');
  const emailChannel = CONTACT_CHANNELS.find((item) => item.id === 'email');

  return (
    <main ref={revealRef}>
      {/* Dark emerald hero band harmonized with Approach */}
      <section
        className={styles.heroSection}
        aria-labelledby="contact-hero-title"
      >
        <div className={styles.heroGlow} aria-hidden="true" />

        <div className={styles.heroInner}>
          <div className={styles.heroContent} data-reveal="">
            <span className={styles.heroEyebrow}>{CONTACT_HERO.eyebrow}</span>
            <h1 id="contact-hero-title" className={styles.heroTitle}>
              {CONTACT_HERO.headlineLead}{' '}
              <em className={styles.heroTitleEmphasis}>
                {CONTACT_HERO.headlineEmphasis}
              </em>
            </h1>
            <p className={styles.heroIntro}>{CONTACT_HERO.intro}</p>
          </div>
        </div>
      </section>

      {/* Main 2-column workspace: direct channels & trust info + consultation form */}
      <section
        id="consultation-form"
        className={styles.workspaceSection}
        aria-labelledby="consultation-heading"
      >
        <div className={styles.workspaceInner}>
          {/* Left column: Direct contact channels, hours, assurances & socials */}
          <aside
            className={styles.infoColumn}
            aria-label="Direct contact information"
            data-reveal=""
          >
            <div className={styles.channelsCard}>
              <span className={styles.columnEyebrow}>Direct Channels</span>
              <h2 className={styles.infoTitle}>Reach Our Desk Directly</h2>
              <p className={styles.infoSubtitle}>
                Prefer to speak with an advisor right away? Use any of our
                verified contact lines below.
              </p>

              <ul className={styles.channelList}>
                {CONTACT_CHANNELS.map(({ id, label, value, href, icon }) => (
                  <li key={id} className={styles.channelItem}>
                    <span className={styles.channelIconWrap} aria-hidden="true">
                      <FontAwesomeIcon icon={icon} />
                    </span>
                    <div className={styles.channelMeta}>
                      <span className={styles.channelLabel}>{label}</span>
                      {href ? (
                        <a href={href} className={styles.channelLink}>
                          {value}
                        </a>
                      ) : (
                        <span className={styles.channelValue}>{value}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className={styles.hoursBlock}>
                <span className={styles.channelLabel}>
                  {CONTACT_OFFICE_HOURS.label}
                </span>
                <p className={styles.hoursPrimary}>
                  {CONTACT_OFFICE_HOURS.primary}
                </p>
                <p className={styles.hoursNote}>{CONTACT_OFFICE_HOURS.note}</p>
              </div>

              <div className={styles.socialBlock}>
                <span className={styles.channelLabel}>Connect</span>
                <div className={styles.socialLinks} aria-label="Social media">
                  {SOCIAL_LINKS.map(({ label, href, icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={styles.socialLink}
                    >
                      <FontAwesomeIcon icon={icon} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <ul className={styles.assuranceList}>
              {CONTACT_ASSURANCES.map(({ id, icon, title, detail }) => (
                <li key={id} className={styles.assuranceItem}>
                  <span className={styles.assuranceIcon} aria-hidden="true">
                    <FontAwesomeIcon icon={icon} />
                  </span>
                  <div>
                    <h3 className={styles.assuranceTitle}>{title}</h3>
                    <p className={styles.assuranceDetail}>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          {/* Right column: Service-aware consultation form or confirmation state */}
          <div
            className={styles.formCard}
            data-reveal=""
            data-reveal-delay="1"
          >
            {submittedRequest ? (
              <div
                className={styles.confirmationPanel}
                role="status"
                aria-live="polite"
              >
                <span className={styles.confirmationIcon} aria-hidden="true">
                  <FontAwesomeIcon icon={faCircleCheck} />
                </span>
                <span className={styles.columnEyebrow}>Request Received</span>
                <h2
                  id="consultation-heading"
                  ref={confirmationHeadingRef}
                  tabIndex={-1}
                  className={styles.confirmationTitle}
                >
                  Thank you, {submittedRequest.fullName}.
                </h2>
                <p className={styles.confirmationBody}>
                  Your confidential inquiry has been dispatched to our
                  coordination desk. A dedicated advisor will follow up at{' '}
                  <strong>{submittedRequest.email}</strong>.
                </p>

                <dl className={styles.summaryList}>
                  <div className={styles.summaryRow}>
                    <dt>Reference ID</dt>
                    <dd className={styles.referenceCode}>
                      {submittedRequest.referenceId}
                    </dd>
                  </div>
                  <div className={styles.summaryRow}>
                    <dt>Division</dt>
                    <dd>{submittedRequest.serviceLabel}</dd>
                  </div>
                  <div className={styles.summaryRow}>
                    <dt>Priority</dt>
                    <dd>{submittedRequest.urgencyLabel}</dd>
                  </div>
                </dl>

                <p className={styles.urgentFallback}>
                  Need immediate assistance? Call{' '}
                  {phoneChannel?.href && (
                    <a href={phoneChannel.href}>{phoneChannel.value}</a>
                  )}{' '}
                  or email{' '}
                  {emailChannel?.href && (
                    <a href={emailChannel.href}>{emailChannel.value}</a>
                  )}
                  .
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className={styles.secondaryButton}
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <div className={styles.formHeader}>
                  <span className={styles.columnEyebrow}>
                    Consultation &amp; Inquiry Form
                  </span>
                  <h2 id="consultation-heading" className={styles.formTitle}>
                    Tell Us How We Can Assist
                  </h2>
                  <p className={styles.formSubtitle}>
                    Select the relevant division below and share a brief
                    overview. Fields marked with an asterisk (*) are required.
                  </p>

                  {isPreselectedFromUrl && (
                    <p className={styles.preselectedBadge}>
                      <FontAwesomeIcon icon={faCheck} aria-hidden="true" />
                      <span>
                        Inquiry pre-selected:{' '}
                        <strong>{activeServiceOption.label}</strong>
                      </span>
                    </p>
                  )}
                </div>

                <form
                  className={styles.form}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  {/* Honeypot field hidden from human visitors and assistive tech to trap bots */}
                  <div className={styles.honeypotField} aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(event) => setHoneypot(event.target.value)}
                    />
                  </div>

                  <fieldset className={styles.fieldset}>
                    <legend className={styles.fieldLegend}>
                      Which division does your inquiry relate to?
                    </legend>
                    <div className={styles.serviceGrid}>
                      {CONSULTATION_SERVICE_OPTIONS.map((option) => {
                        const isSelected = formValues.service === option.value;
                        return (
                          <label
                            key={option.value}
                            className={`${styles.serviceOption} ${
                              isSelected ? styles.serviceOptionSelected : ''
                            }`}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={option.value}
                              checked={isSelected}
                              onChange={handleChange}
                              className={styles.srOnlyInput}
                            />
                            <span className={styles.serviceOptionHeader}>
                              <span className={styles.serviceOptionLabel}>
                                {option.label}
                              </span>
                              <span
                                className={styles.serviceRadioDot}
                                aria-hidden="true"
                              />
                            </span>
                            <span className={styles.serviceOptionHint}>
                              {option.hint}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className={styles.fieldRow}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="fullName" className={styles.label}>
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        maxLength={FIELD_LIMITS.fullName.max}
                        required
                        ref={(el) => {
                          fieldRefs.current.fullName = el;
                        }}
                        value={formValues.fullName}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? 'fullName-error' : undefined
                        }
                        placeholder="e.g. Amina Bello"
                        className={`${styles.input} ${
                          errors.fullName ? styles.inputError : ''
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className={styles.errorMessage}>
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="email" className={styles.label}>
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={FIELD_LIMITS.email.max}
                        required
                        ref={(el) => {
                          fieldRefs.current.email = el;
                        }}
                        value={formValues.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'email-error' : undefined
                        }
                        placeholder="you@organization.com"
                        className={`${styles.input} ${
                          errors.email ? styles.inputError : ''
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" className={styles.errorMessage}>
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.fieldGroup}>
                      <label htmlFor="phone" className={styles.label}>
                        Phone / WhatsApp{' '}
                        <span className={styles.optionalTag}>(Optional)</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        maxLength={FIELD_LIMITS.phone.max}
                        ref={(el) => {
                          fieldRefs.current.phone = el;
                        }}
                        value={formValues.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'phone-error' : undefined
                        }
                        placeholder="+234 800 000 0000"
                        className={`${styles.input} ${
                          errors.phone ? styles.inputError : ''
                        }`}
                      />
                      {errors.phone && (
                        <p id="phone-error" className={styles.errorMessage}>
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className={styles.fieldGroup}>
                      <label htmlFor="organization" className={styles.label}>
                        Organization{' '}
                        <span className={styles.optionalTag}>(Optional)</span>
                      </label>
                      <input
                        id="organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        maxLength={FIELD_LIMITS.organization.max}
                        value={formValues.organization}
                        onChange={handleChange}
                        placeholder="Company or family office"
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="urgency" className={styles.label}>
                      Timeline &amp; Priority
                    </label>
                    <select
                      id="urgency"
                      name="urgency"
                      value={formValues.urgency}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      {URGENCY_OPTIONS.map(({ value, label }) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className={styles.fieldGroup}>
                    <label htmlFor="message" className={styles.label}>
                      Brief Overview <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={FIELD_LIMITS.message.max}
                      required
                      ref={(el) => {
                        fieldRefs.current.message = el;
                      }}
                      value={formValues.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message
                          ? 'message-error message-count'
                          : 'message-count'
                      }
                      placeholder={activeServiceOption.placeholder}
                      className={`${styles.textarea} ${
                        errors.message ? styles.inputError : ''
                      }`}
                    />
                    <div className={styles.fieldMetaRow}>
                      {errors.message ? (
                        <p id="message-error" className={styles.errorMessage}>
                          {errors.message}
                        </p>
                      ) : (
                        <span />
                      )}
                      <span id="message-count" className={styles.charCount}>
                        {formValues.message.length} / {FIELD_LIMITS.message.max}
                      </span>
                    </div>
                  </div>

                  <div className={styles.sensitiveNotice}>
                    <FontAwesomeIcon
                      icon={faShieldHalved}
                      aria-hidden="true"
                    />
                    <p>{SENSITIVE_DATA_NOTICE}</p>
                  </div>

                  {TURNSTILE_SITE_KEY && (
                    <div className={styles.turnstileBlock}>
                      <TurnstileWidget
                        siteKey={TURNSTILE_SITE_KEY}
                        onVerify={handleTurnstileVerify}
                        onExpire={handleTurnstileExpire}
                        onError={handleTurnstileError}
                        resetSignal={turnstileResetCount}
                      />
                      {errors.turnstile && (
                        <p className={styles.errorMessage}>
                          {errors.turnstile}
                        </p>
                      )}
                    </div>
                  )}

                  {submitError && (
                    <div className={styles.submitErrorBanner} role="alert">
                      <FontAwesomeIcon
                        icon={faCircleExclamation}
                        aria-hidden="true"
                      />
                      <div>
                        <p>{submitError}</p>
                        <p className={styles.submitErrorLinks}>
                          Direct desk:{' '}
                          {phoneChannel?.href && (
                            <a href={phoneChannel.href}>{phoneChannel.value}</a>
                          )}
                          {' · '}
                          {emailChannel?.href && (
                            <a href={emailChannel.href}>{emailChannel.value}</a>
                          )}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className={styles.formFooter}>
                    <p className={styles.privacyNote}>
                      <FontAwesomeIcon icon={faLock} aria-hidden="true" />
                      <span>
                        Your details are kept strictly confidential and used
                        solely to coordinate your request.
                      </span>
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={styles.submitButton}
                    >
                      <span>
                        {isSubmitting
                          ? 'Sending Request...'
                          : 'Request Consultation'}
                      </span>
                      {!isSubmitting && (
                        <FontAwesomeIcon
                          icon={faArrowRight}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
