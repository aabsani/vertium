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
    title: 'Vertium Tech',
    subtitle: 'Surveillance, Tracking & Asset Security Systems',
    image: '/images/services-hero/service-tech.jpg',
  },
];

const TRAJECTORY_MAIN =
  'M -30 305 C 135 235, 255 395, 445 312 C 605 242, 715 162, 935 215';
const TRAJECTORY_UPPER =
  'M -30 293 C 140 222, 262 380, 448 298 C 608 228, 720 150, 935 204';
const TRAJECTORY_LOWER =
  'M -30 318 C 130 248, 248 410, 442 326 C 602 256, 710 176, 935 228';

/**
 * 3D Angled Smoked-Glass Monoliths + Animated Luminous Trajectory for Vertium's Services Overview Hero.
 * Pass `visualOnly` if you only want the 3D monoliths + trajectory stage inside your own hero grid.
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

          {/* Back Soft Ambient Trajectory Glow */}
          <svg
            className="vertium-trajectory-svg vertium-trajectory-svg--back"
            viewBox="0 0 900 480"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d={TRAJECTORY_MAIN}
              stroke="#34d399"
              strokeOpacity="0.48"
              strokeWidth="18"
              strokeLinecap="round"
            />
          </svg>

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

          {/* Foreground Animated Luminous Trajectory Ribbon */}
          <svg
            className="vertium-trajectory-svg vertium-trajectory-svg--front"
            viewBox="0 0 900 480"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id="vertiumRibbonBase"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#34d399" stopOpacity="0" />
                <stop offset="16%" stopColor="#a7f3d0" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#ecfdf5" stopOpacity="0.72" />
                <stop offset="84%" stopColor="#34d399" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
              </linearGradient>

              <linearGradient
                id="vertiumRibbonPulse"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#34d399" stopOpacity="0.1" />
                <stop offset="45%" stopColor="#6ee7b7" stopOpacity="0.92" />
                <stop offset="75%" stopColor="#ffffff" stopOpacity="1" />
                <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0.2" />
              </linearGradient>

              <filter
                id="vertiumTrajectoryGlow"
                x="-20%"
                y="-40%"
                width="140%"
                height="180%"
              >
                <feGaussianBlur stdDeviation="4.5" result="blur1" />
                <feGaussianBlur stdDeviation="11" result="blur2" />
                <feMerge>
                  <feMergeNode in="blur2" />
                  <feMergeNode in="blur1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Continuous Base Silk Strands */}
            <path
              d={TRAJECTORY_UPPER}
              stroke="url(#vertiumRibbonBase)"
              strokeWidth="1.2"
              opacity="0.55"
              className="vertium-traj-harmonic"
            />
            <path
              d={TRAJECTORY_MAIN}
              stroke="url(#vertiumRibbonBase)"
              strokeWidth="2.6"
              filter="url(#vertiumTrajectoryGlow)"
            />
            <path
              d={TRAJECTORY_LOWER}
              stroke="url(#vertiumRibbonBase)"
              strokeWidth="1.2"
              opacity="0.5"
              className="vertium-traj-harmonic"
            />

            {/* Animated High-Luminance Comet Streams */}
            <path
              d={TRAJECTORY_MAIN}
              stroke="url(#vertiumRibbonPulse)"
              strokeWidth="4.2"
              strokeLinecap="round"
              filter="url(#vertiumTrajectoryGlow)"
              className="vertium-traj-pulse-primary"
            />
            <path
              d={TRAJECTORY_UPPER}
              stroke="#ecfdf5"
              strokeWidth="1.8"
              strokeLinecap="round"
              filter="url(#vertiumTrajectoryGlow)"
              className="vertium-traj-pulse-secondary"
            />
            <path
              d={TRAJECTORY_LOWER}
              stroke="#6ee7b7"
              strokeWidth="1.6"
              strokeLinecap="round"
              filter="url(#vertiumTrajectoryGlow)"
              className="vertium-traj-pulse-tertiary"
            />

            {/* Traveling Photon Nodes Gliding Along the Trajectory */}
            <g filter="url(#vertiumTrajectoryGlow)">
              <circle r="3.6" fill="#ffffff">
                <animateMotion
                  dur="4.2s"
                  repeatCount="indefinite"
                  path={TRAJECTORY_MAIN}
                />
              </circle>
              <circle r="2.6" fill="#a7f3d0">
                <animateMotion
                  dur="4.2s"
                  begin="-2.1s"
                  repeatCount="indefinite"
                  path={TRAJECTORY_UPPER}
                />
              </circle>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
