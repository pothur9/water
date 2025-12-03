'use client';

import { useState, useEffect, useRef } from 'react';
import India from '@react-map/india';

// Hardcoded data for each state
const stateData: Record<string, { bottlesSold: number; womenHelped: number }> = {
  'Andhra Pradesh': { bottlesSold: 8542, womenHelped: 256 },
  'Arunachal Pradesh': { bottlesSold: 1234, womenHelped: 45 },
  'Assam': { bottlesSold: 6789, womenHelped: 203 },
  'Bihar': { bottlesSold: 12456, womenHelped: 374 },
  'Chhattisgarh': { bottlesSold: 5678, womenHelped: 170 },
  'Goa': { bottlesSold: 2345, womenHelped: 70 },
  'Gujarat': { bottlesSold: 9876, womenHelped: 296 },
  'Haryana': { bottlesSold: 7654, womenHelped: 230 },
  'Himachal Pradesh': { bottlesSold: 3456, womenHelped: 104 },
  'Jharkhand': { bottlesSold: 6543, womenHelped: 196 },
  'Karnataka': { bottlesSold: 15234, womenHelped: 457 },
  'Kerala': { bottlesSold: 8765, womenHelped: 263 },
  'Madhya Pradesh': { bottlesSold: 11234, womenHelped: 337 },
  'Maharashtra': { bottlesSold: 18765, womenHelped: 563 },
  'Manipur': { bottlesSold: 1876, womenHelped: 56 },
  'Meghalaya': { bottlesSold: 1543, womenHelped: 46 },
  'Mizoram': { bottlesSold: 1234, womenHelped: 37 },
  'Nagaland': { bottlesSold: 1456, womenHelped: 44 },
  'Odisha': { bottlesSold: 7890, womenHelped: 237 },
  'Punjab': { bottlesSold: 6789, womenHelped: 204 },
  'Rajasthan': { bottlesSold: 10234, womenHelped: 307 },
  'Sikkim': { bottlesSold: 987, womenHelped: 30 },
  'Tamil Nadu': { bottlesSold: 16543, womenHelped: 496 },
  'Telangana': { bottlesSold: 9234, womenHelped: 277 },
  'Tripura': { bottlesSold: 2345, womenHelped: 70 },
  'Uttar Pradesh': { bottlesSold: 22456, womenHelped: 674 },
  'Uttarakhand': { bottlesSold: 4567, womenHelped: 137 },
  'West Bengal': { bottlesSold: 13456, womenHelped: 404 },
  'Andaman and Nicobar Islands': { bottlesSold: 876, womenHelped: 26 },
  'Chandigarh': { bottlesSold: 1234, womenHelped: 37 },
  'Dadra and Nagar Haveli and Daman and Diu': { bottlesSold: 765, womenHelped: 23 },
  'Delhi': { bottlesSold: 8765, womenHelped: 263 },
  'Jammu and Kashmir': { bottlesSold: 5432, womenHelped: 163 },
  'Ladakh': { bottlesSold: 654, womenHelped: 20 },
  'Lakshadweep': { bottlesSold: 234, womenHelped: 7 },
  'Puducherry': { bottlesSold: 1876, womenHelped: 56 },
};

export default function IndiaMap() {
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Highlight all of India after component mounts
    const timer = setTimeout(() => {
      if (mapContainerRef.current) {
        // Find all state paths in the SVG and apply green color
        const svg = mapContainerRef.current.querySelector('svg');
        if (svg) {
          const paths = svg.querySelectorAll('path');
          paths.forEach((path) => {
            // Apply green color to all states to show India-wide service
            if (path.getAttribute('fill')) {
              path.setAttribute('fill', '#10b981');
              path.setAttribute('opacity', '0.7');
            }
          });
        }
      }
    }, 100); // Small delay to ensure SVG is rendered

    return () => clearTimeout(timer);
  }, []);

  const handleStateClick = (state: string | null) => {
    setSelectedState(state);
    if (state) {
      console.log(`${state} clicked - Part of our India-wide service!`);
    }
  };

  const getStateStats = () => {
    if (!selectedState || !stateData[selectedState]) {
      return null;
    }
    return stateData[selectedState];
  };

  const stats = getStateStats();

  return (
    <div className="india-map-container">
      <div className="map-wrapper" ref={mapContainerRef}>
        <India
          type="select-single"
          size={600}
          mapColor="#e2e8f0"
          strokeColor="#cbd5e1"
          strokeWidth={1.5}
          hoverColor="#34d399"
          selectColor="#10b981"
          onSelect={handleStateClick}
        />
      </div>

      <div className="map-info">
        <div className="info-card">
          <div className="state-badge">
            <span className="badge-dot"></span>
            <span className="badge-text">
              {selectedState || 'All India'}
            </span>
          </div>
          <p className="info-text">Our Service Area</p>
          <p className="info-subtext">
            {selectedState 
              ? `Providing free medical support to pregnant women in ${selectedState}`
              : 'Providing free medical support to pregnant women across India'}
          </p>
        </div>
      </div>

      {/* State Statistics Display */}
      {stats && (
        <div className="stats-container">
          <div className="stats-grid">
            <div className="stat-card bottles-card">
              <div className="stat-icon">💧</div>
              <div className="stat-content">
                <p className="stat-label">Bottles Sold</p>
                <p className="stat-value">{stats.bottlesSold.toLocaleString()}</p>
              </div>
            </div>
            <div className="stat-card women-card">
              <div className="stat-icon">👩‍⚕️</div>
              <div className="stat-content">
                <p className="stat-label">Women Helped</p>
                <p className="stat-value">{stats.womenHelped.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .india-map-container {
          width: 100%;
          max-width: 700px;
          margin: 0 auto;
          padding: 2rem 1rem;
        }

        .map-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 2rem;
          background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
          border-radius: 2rem;
          box-shadow: 0 10px 40px rgba(16, 185, 129, 0.1);
          margin-bottom: 2rem;
          transition: all 0.4s ease;
        }

        .map-wrapper:hover {
          box-shadow: 0 15px 50px rgba(16, 185, 129, 0.15);
          transform: translateY(-4px);
        }

        .map-wrapper :global(svg) {
          filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.05));
        }

        .map-wrapper :global(path[fill="#10b981"]) {
          fill: url(#karnatakaGradient) !important;
          filter: drop-shadow(0 2px 8px rgba(16, 185, 129, 0.4));
          animation: pulse-glow 3s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% {
            filter: drop-shadow(0 2px 8px rgba(16, 185, 129, 0.4));
          }
          50% {
            filter: drop-shadow(0 4px 12px rgba(16, 185, 129, 0.6));
          }
        }

        .map-info {
          display: flex;
          justify-content: center;
          margin-top: 1.5rem;
        }

        .info-card {
          background: white;
          padding: 1.5rem 2rem;
          border-radius: 1.25rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          text-align: center;
          border: 2px solid #d1fae5;
          transition: all 0.3s ease;
        }

        .info-card:hover {
          box-shadow: 0 8px 30px rgba(16, 185, 129, 0.15);
          transform: translateY(-2px);
        }

        .state-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #10b981 0%, #22c55e 100%);
          color: white;
          padding: 0.5rem 1.25rem;
          border-radius: 9999px;
          font-weight: 600;
          font-size: 1rem;
          margin-bottom: 1rem;
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3);
        }

        .badge-dot {
          width: 8px;
          height: 8px;
          background: white;
          border-radius: 50%;
          animation: badge-pulse 2s ease-in-out infinite;
        }

        @keyframes badge-pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.2);
          }
        }

        .badge-text {
          font-size: 1rem;
        }

        .info-text {
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--foreground);
          margin-bottom: 0.5rem;
        }

        .info-subtext {
          font-size: 0.95rem;
          color: var(--text-secondary);
          max-width: 400px;
          margin: 0 auto;
        }

        /* Statistics Container */
        .stats-container {
          margin-top: 2rem;
          animation: slide-up 0.5s ease-out;
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .stat-card {
          background: white;
          padding: 2rem 1.5rem;
          border-radius: 1.5rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          display: flex;
          align-items: center;
          gap: 1.5rem;
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        }

        .bottles-card {
          border-color: #dbeafe;
        }

        .bottles-card:hover {
          border-color: #3b82f6;
          box-shadow: 0 8px 30px rgba(59, 130, 246, 0.2);
        }

        .women-card {
          border-color: #fce7f3;
        }

        .women-card:hover {
          border-color: #ec4899;
          box-shadow: 0 8px 30px rgba(236, 72, 153, 0.2);
        }

        .stat-icon {
          font-size: 3rem;
          line-height: 1;
          flex-shrink: 0;
        }

        .stat-content {
          flex: 1;
          text-align: left;
        }

        .stat-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .stat-value {
          font-size: 2rem;
          font-weight: 900;
          background: linear-gradient(135deg, #10b981 0%, #22c55e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
        }

        @media (max-width: 768px) {
          .india-map-container {
            padding: 1rem 0.5rem;
          }

          .map-wrapper {
            padding: 1.5rem;
            border-radius: 1.5rem;
          }

          .info-card {
            padding: 1.25rem 1.5rem;
          }

          .state-badge {
            font-size: 0.9rem;
            padding: 0.4rem 1rem;
          }

          .info-text {
            font-size: 1rem;
          }

          .info-subtext {
            font-size: 0.875rem;
          }

          .stats-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .stat-card {
            padding: 1.5rem 1.25rem;
          }

          .stat-icon {
            font-size: 2.5rem;
          }

          .stat-value {
            font-size: 1.75rem;
          }
        }

        @media (max-width: 480px) {
          .map-wrapper {
            padding: 1rem;
          }

          .stat-card {
            flex-direction: column;
            text-align: center;
            gap: 1rem;
          }

          .stat-content {
            text-align: center;
          }
        }
      `}</style>

      {/* SVG gradient definition for Karnataka */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="karnatakaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.95 }} />
            <stop offset="50%" style={{ stopColor: '#22c55e', stopOpacity: 1 }} />
            <stop offset="100%" style={{ stopColor: '#34d399', stopOpacity: 0.95 }} />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
