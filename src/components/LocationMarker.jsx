import { useState } from 'react';
import '../styles/LocationMarker.css';

/**
 * LocationMarker component - displays a clickable marker on the map
 * Shows a tooltip on hover with location information
 */
const LocationMarker = ({ location, x, y, onClick, isSelected }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Determine marker color based on figures present
  // If multiple figures, use a mixed indicator
  const getMarkerColor = () => {
    if (location.figures.length === 1) {
      return location.figures[0].color;
    }
    return '#b8860b'; // Gold for multiple figures
  };

  const markerColor = getMarkerColor();

  return (
    <g
      className={`location-marker ${isSelected ? 'selected' : ''} ${isHovered ? 'hovered' : ''}`}
      transform={`translate(${x}, ${y})`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{ cursor: 'pointer' }}
    >
      {/* Outer glow ring */}
      {(isSelected || isHovered) && (
        <circle
          r="8"
          fill="none"
          stroke={markerColor}
          strokeWidth="2"
          opacity="0.6"
          className="marker-glow"
        />
      )}

      {/* Main marker circle */}
      <circle
        r="5"
        fill={markerColor}
        stroke="#000"
        strokeWidth="1"
        className="marker-circle"
      />

      {/* Inner dot for contrast */}
      <circle
        r="2"
        fill="#fff"
        opacity="0.8"
      />

      {/* Tooltip on hover */}
      {isHovered && (
        <g className="marker-tooltip">
          <rect
            x="10"
            y="-30"
            width="150"
            height="50"
            fill="#1a1a1a"
            stroke={markerColor}
            strokeWidth="1"
            rx="4"
          />
          <text
            x="85"
            y="-15"
            textAnchor="middle"
            fill="#fff"
            fontSize="11"
            fontWeight="600"
          >
            {location.city}
          </text>
          <text
            x="85"
            y="-2"
            textAnchor="middle"
            fill="#aaa"
            fontSize="9"
          >
            {location.figures.length} {location.figures.length === 1 ? 'figure' : 'figures'}
          </text>
          <text
            x="85"
            y="12"
            textAnchor="middle"
            fill="#888"
            fontSize="8"
          >
            Click for details
          </text>
        </g>
      )}
    </g>
  );
};

export default LocationMarker;
