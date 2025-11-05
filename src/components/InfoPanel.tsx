import { useEffect, useRef, useState } from 'react';
import '../styles/InfoPanel.css';

interface LocationWithFigures {
  id?: string;
  city: string;
  country: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  significance?: string;
  figures: {
    name: string;
    id: string;
    color: string;
    event: string;
    year: number;
    description: string;
  }[];
}

interface InfoPanelProps {
  location: LocationWithFigures | null;
  onClose: () => void;
}

/**
 * InfoPanel component - displays detailed information about a selected location
 * Shows the location details and all associated literary figures' events
 */
const InfoPanel: React.FC<InfoPanelProps> = ({ location, onClose }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [hasScroll, setHasScroll] = useState(false);

  // Check if content is scrollable
  useEffect(() => {
    const checkScroll = () => {
      if (contentRef.current) {
        const isScrollable = contentRef.current.scrollHeight > contentRef.current.clientHeight;
        setHasScroll(isScrollable);
      }
    };

    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [location]);

  if (!location) return null;

  return (
    <div className={`info-panel ${hasScroll ? 'has-scroll' : ''}`} ref={panelRef}>
      <div className="info-panel-content" ref={contentRef}>
        {/* Header */}
        <div className="info-header">
          <div className="info-title-section">
            <h2 className="info-city">{location.city}</h2>
            <p className="info-country">{location.country}</p>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div className="decorative-line"></div>

        {/* Location significance if available */}
        {location.significance && (
          <div className="location-significance">
            <h3>Historical Significance</h3>
            <p>{location.significance}</p>
          </div>
        )}

        {/* Literary figures associated with this location */}
        <div className="figures-section">
          <h3 className="section-title">
            Literary Figures ({location.figures.length})
          </h3>

          <div className="figures-timeline">
            {location.figures
              .sort((a, b) => a.year - b.year)
              .map((figure, index) => (
                <div key={index} className="timeline-entry">
                  <div className="timeline-marker">
                    <div
                      className="timeline-dot"
                      style={{ backgroundColor: figure.color }}
                    ></div>
                    {index < location.figures.length - 1 && (
                      <div className="timeline-line"></div>
                    )}
                  </div>

                  <div className="timeline-content">
                    <div className="timeline-header">
                      <h4 className="figure-name">{figure.name}</h4>
                      <span className="year-badge">{figure.year}</span>
                    </div>

                    <div className="event-type">{figure.event}</div>

                    <p className="event-description">{figure.description}</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Footer with coordinates */}
        <div className="info-footer">
          <span className="coordinates">
            {location.coordinates.lat.toFixed(4)}°,{' '}
            {location.coordinates.lng.toFixed(4)}°
          </span>
        </div>
      </div>
    </div>
  );
};

export default InfoPanel;
