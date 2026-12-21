import React, { useState } from 'react';
import './ServicesHero.css';

export const DEFAULT_SERVICE_PANELS = [
  {
    id: 'health',
    title: 'International Health',
    subtitle: 'Specialist Care, Medical Concierge & Air Ambulance',
    image: '/images/services-hero/service-health.jpg',
  },
  {
    id: 'aviation',
    title: 'Private Aviation',
    subtitle: 'Private Jet Charter & 24/7 Medevac',
    image: '/images/services-hero/service-aviation.jpg',
  },
  {
    id: 'travel',
    title: 'Travel Coordination',
    subtitle: 'Visas, Flights, Hotels, Transfers & Hajj/Umrah',
    image: '/images/services-hero/service-travel.jpg',
  },
  {
    id: 'tech',
    title: 'Tech Solutions',
    subtitle: 'Surveillance, Tracking & Asset Security Systems',
    image: '/images/services-hero/service-tech.jpg',
  },
];

/**
 * Minimalist editorial image showcase for Vertium's Services Overview Hero.
 * Pass `visualOnly` to render only the four staggered service panels inside a custom hero layout.
 */
export default function ServicesHero({
  panels = DEFAULT_SERVICE_PANELS,
  visualOnly = false,
  onSelectPanel,
}) {
  // Tracks the hovered, focused, or selected division to synchronize pills and image panels
  const [activeId, setActiveId] = useState(null);

  const handleSelect = (panel) => {
    setActiveId((prev) => (prev === panel.id ? null : panel.id));
    if (onSelectPanel) {
      onSelectPanel(panel);
    }
  };

  return (
    <section
      className={`vertium-services-hero${
        visualOnly ? ' vertium-services-hero--visual-only' : ''
      }`}
    >
      <div
        className={`vertium-services-inner${
          visualOnly ? ' vertium-services-inner--visual-only' : ''
        }`}
      >
        {!visualOnly && (
          <div className="vertium-services-copy">
            <h1 className="vertium-services-title">Our Services</h1>
            <p className="vertium-services-lead">
              Vertium brings international healthcare, private aviation, global
              travel coordination, and modern security technology under one
              roof—linking every moving part through a single trusted command.
            </p>
            <div className="vertium-services-pills">
              {panels.map((panel) => (
                <button
                  key={panel.id}
                  type="button"
                  className={`vertium-services-pill${
                    activeId === panel.id ? ' is-active' : ''
                  }`}
                  onMouseEnter={() => setActiveId(panel.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(panel.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() => handleSelect(panel)}
                >
                  {panel.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          className={`vertium-services-gallery${
            activeId ? ' has-active' : ''
          }`}
          aria-label="Vertium four core service divisions"
        >
          {panels.map((panel) => {
            const isActive = activeId === panel.id;

            return (
              <button
                key={panel.id}
                type="button"
                aria-label={`${panel.title}: ${panel.subtitle}`}
                className={`vertium-service-panel vertium-service-panel--${panel.id}${
                  isActive ? ' is-active' : ''
                }`}
                onMouseEnter={() => setActiveId(panel.id)}
                onMouseLeave={() => setActiveId(null)}
                onFocus={() => setActiveId(panel.id)}
                onBlur={() => setActiveId(null)}
                onClick={() => handleSelect(panel)}
              >
                <img
                  src={panel.image}
                  alt={panel.title}
                  className="vertium-service-panel-img"
                  decoding="async"
                  draggable="false"
                />
                <span
                  className="vertium-service-panel-scrim"
                  aria-hidden="true"
                />
                <span className="vertium-service-panel-label">
                  <span className="vertium-service-panel-title">
                    {panel.title}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
