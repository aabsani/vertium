import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faCompass,
  faHeartPulse,
  faMicrochip,
  faPlane,
} from '@fortawesome/free-solid-svg-icons';
import { BRAND_LOGO_SRC } from '../data/brandData.js';
import './VertiumOrbit.css';

export const DEFAULT_SERVICES = [
  {
    id: 'health',
    title: 'International Health',
    subtitle: 'Medical Tourism, Concierge & Air Ambulance',
    icon: faHeartPulse,
    angle: -135,
  },
  {
    id: 'aviation',
    title: 'Private Aviation',
    subtitle: 'Private Jet Charter & 24/7 Medevac',
    icon: faPlane,
    angle: -45,
  },
  {
    id: 'travel',
    title: 'Travel Coordination',
    subtitle: 'Visas, Flights, Hotels, Hajj & Umrah',
    icon: faCompass,
    angle: 45,
  },
  {
    id: 'tech',
    title: 'Vertium Tech',
    subtitle: 'Surveillance, Tracking & Security Systems',
    icon: faMicrochip,
    angle: 135,
  },
];

/**
 * Animated orbital showcase of Vertium's four service pillars around the V emblem.
 */
export default function VertiumOrbit({
  services = DEFAULT_SERVICES,
  onSelectService,
  transparentBg = false,
  orbitDuration = 34,
  showStatusPill = true,
}) {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const isPaused = hoveredId !== null;
  const activeService =
    services.find((service) => service.id === (hoveredId || selectedId)) || null;

  const handleSelect = (service) => {
    setSelectedId((prev) => (prev === service.id ? null : service.id));
    if (onSelectService) {
      onSelectService(service);
    }
  };

  return (
    <div
      className={`vertium-orbit-stage${
        transparentBg ? ' vertium-orbit-stage--transparent' : ''
      }`}
    >
      <div
        className={`vertium-orbit-scene${isPaused ? ' is-paused' : ''}`}
        style={{ '--orbit-duration': `${orbitDuration}s` }}
        aria-label="The World of Vertium service divisions"
      >
        <div className="vertium-orbit-ambient" aria-hidden="true" />

        <svg
          className="vertium-orbit-rings"
          viewBox="0 0 520 520"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="vertiumRingGlow"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#a7f3d0" stopOpacity="0.48" />
              <stop offset="50%" stopColor="#34d399" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#a7f3d0" stopOpacity="0.42" />
            </linearGradient>
          </defs>

          {/* Outer subtle solid orbital track */}
          <circle
            cx="260"
            cy="260"
            r="203"
            stroke="url(#vertiumRingGlow)"
            strokeWidth="1.2"
          />

          {/* Counter-rotating precision dashed telemetry ring */}
          <circle
            className="vertium-orbit-ring-dashed"
            cx="260"
            cy="260"
            r="164"
            stroke="#a7f3d0"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="4 10"
          />

          {/* Tilted elliptical planetary orbit 1 */}
          <g transform="rotate(-28 260 260)">
            <ellipse
              cx="260"
              cy="260"
              rx="236"
              ry="104"
              stroke="#a7f3d0"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <circle cx="496" cy="260" r="3" fill="#34d399" fillOpacity="0.85" />
            <circle cx="24" cy="260" r="2.2" fill="#a7f3d0" fillOpacity="0.6" />
          </g>

          {/* Tilted elliptical planetary orbit 2 */}
          <g transform="rotate(28 260 260)">
            <ellipse
              cx="260"
              cy="260"
              rx="236"
              ry="104"
              stroke="#34d399"
              strokeOpacity="0.18"
              strokeWidth="1"
            />
            <circle cx="260" cy="156" r="2.6" fill="#34d399" fillOpacity="0.8" />
            <circle cx="260" cy="364" r="2.2" fill="#a7f3d0" fillOpacity="0.6" />
          </g>
        </svg>

        {/* Central Vertium Hub */}
        <div className="vertium-orbit-hub">
          <div className="vertium-orbit-hub-aura" aria-hidden="true" />
          <div className="vertium-orbit-hub-core">
            <img
              src={BRAND_LOGO_SRC}
              alt="Vertium logo"
              className="vertium-orbit-logo"
              draggable="false"
            />
          </div>
        </div>

        {/* Rotating Orbit Track */}
        <div className="vertium-orbit-track">
          {services.map((service) => {
            const isActive =
              hoveredId === service.id || selectedId === service.id;

            return (
              <div
                key={service.id}
                className="vertium-orbit-arm"
                style={{ '--start-angle': `${service.angle}deg` }}
              >
                <div className="vertium-orbit-counter">
                  <button
                    type="button"
                    className={`vertium-orbit-node${
                      isActive ? ' is-active' : ''
                    }`}
                    aria-label={`${service.title}: ${service.subtitle}`}
                    aria-pressed={selectedId === service.id}
                    onMouseEnter={() => setHoveredId(service.id)}
                    onMouseLeave={() =>
                      setHoveredId((prev) =>
                        prev === service.id ? null : prev
                      )
                    }
                    onFocus={() => setHoveredId(service.id)}
                    onBlur={() =>
                      setHoveredId((prev) =>
                        prev === service.id ? null : prev
                      )
                    }
                    onClick={() => handleSelect(service)}
                  >
                    <FontAwesomeIcon
                      icon={service.icon}
                      className="vertium-orbit-icon"
                    />
                    <span className="vertium-orbit-tooltip" role="tooltip">
                      <strong>{service.title}</strong>
                      <span>{service.subtitle}</span>
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
{/* 
      {showStatusPill && (
        <div className="vertium-orbit-status" aria-live="polite">
          <span className="vertium-orbit-status-dot" aria-hidden="true" />
          {activeService ? (
            <span className="vertium-orbit-status-text">
              <strong>{activeService.title}</strong>
              <span className="vertium-orbit-status-sep">—</span>
              <span>{activeService.subtitle}</span>
            </span>
          ) : (
            <span className="vertium-orbit-status-text">
              <strong>The World of Vertium</strong>
              <span className="vertium-orbit-status-sep">—</span>
              <span>Hover or select a division</span>
            </span>
          )}
        </div>
      )} */}
    </div>
  );
}
