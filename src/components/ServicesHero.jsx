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
 * 3D Angled Smoked-Glass Monoliths for Vertium's Services Overview Hero.
 * Pass `visualOnly` if you only want the 3D monoliths stage inside your own hero grid.
 */
export default function ServicesHero({
  panels = DEFAULT_SERVICE_PANELS,
  visualOnly = false,
  onSelectPanel,
}) {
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
      {!visualOnly && (
        <svg
          className="vertium-services-bg-arcs"
          viewBox="0 0 1440 720"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="80"
            cy="120"
            r="260"
            stroke="#a7f3d0"
            strokeOpacity="0.1"
            strokeWidth="1"
          />
          <circle
            cx="-20"
            cy="560"
            r="340"
            stroke="#34d399"
            strokeOpacity="0.09"
            strokeWidth="1"
          />
          <circle
            cx="190"
            cy="640"
            r="210"
            stroke="#a7f3d0"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
        </svg>
      )}

      <div
        className={`vertium-services-inner${
          visualOnly ? ' vertium-services-inner--visual-only' : ''
        }`}
      >
        {!visualOnly && (
          <div className="vertium-services-copy">
            {/* <p className="vertium-services-eyebrow">Our Services</p> */}
            {/* <h1 className="vertium-services-title">
              Four Critical Capabilities. One Seamless Trajectory.
            </h1> */}
              <h1 className="vertium-services-title">
              Our Services
            </h1>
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
                  onClick={() => handleSelect(panel)}
                >
                  {panel.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          className="vertium-monolith-stage"
          aria-label="Vertium four interconnected service monoliths"
        >
          <div className="vertium-monolith-ambient" aria-hidden="true" />

          {/* 4 Angled 3D Smoked-Glass Monoliths */}
          <div className="vertium-monolith-row">
            {panels.map((panel) => {
              const isActive = activeId === panel.id;
              return (
                <div
                  key={panel.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`${panel.title}: ${panel.subtitle}`}
                  className={`vertium-monolith vertium-monolith--${panel.id}${
                    isActive ? ' is-active' : ''
                  }`}
                  onMouseEnter={() => setActiveId(panel.id)}
                  onMouseLeave={() => setActiveId(null)}
                  onFocus={() => setActiveId(panel.id)}
                  onBlur={() => setActiveId(null)}
                  onClick={() => handleSelect(panel)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect(panel);
                    }
                  }}
                >
                  <div className="vertium-monolith-back" aria-hidden="true" />
                  <div
                    className="vertium-monolith-edge-top"
                    aria-hidden="true"
                  />
                  <div
                    className="vertium-monolith-edge-right"
                    aria-hidden="true"
                  />

                  <div className="vertium-monolith-front">
                    <img
                      src={panel.image}
                      alt={panel.title}
                      className="vertium-monolith-img"
                      decoding="async"
                      draggable="false"
                    />
                    <div className="vertium-monolith-tint" aria-hidden="true" />
                    <div
                      className="vertium-monolith-glare"
                      aria-hidden="true"
                    />
                    <div
                      className="vertium-monolith-rim-glow"
                      aria-hidden="true"
                    />
                    <div className="vertium-monolith-caption">
                      {panel.title}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
