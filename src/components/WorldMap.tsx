import { MapContainer, TileLayer, Marker, Polyline, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { LiteraryFigure } from '../data/literaryFigures';
import 'leaflet/dist/leaflet.css';
import '../styles/WorldMap.css';

// Fix for default marker icons in Leaflet with React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapLocation {
  id?: string;
  city: string;
  country: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  figures: {
    name: string;
    id: string;
    color: string;
    event: string;
    year: number;
    description: string;
  }[];
}

interface WorldMapProps {
  figures: LiteraryFigure[];
  onLocationClick: (location: MapLocation) => void;
  selectedLocation: MapLocation | null;
}

interface TravelPath {
  figureId: string;
  figureName: string;
  color: string;
  coordinates: [number, number][];
}

/**
 * WorldMap component - displays an interactive world map using Leaflet/React-Leaflet
 * Shows location markers and travel paths for significant places in literary figures' lives
 */
const WorldMap: React.FC<WorldMapProps> = ({ figures, onLocationClick, selectedLocation }) => {
  // Collect all locations from filtered figures
  const getMapLocations = (): MapLocation[] => {
    const locationMap = new Map<string, MapLocation>();

    figures.forEach(figure => {
      figure.locations.forEach(location => {
        const key = `${location.coordinates.lat},${location.coordinates.lng}`;
        if (!locationMap.has(key)) {
          locationMap.set(key, {
            ...location,
            figures: []
          });
        }
        locationMap.get(key)!.figures.push({
          name: figure.name,
          id: figure.id,
          color: figure.color,
          event: location.event,
          year: location.year,
          description: location.description
        });
      });
    });

    return Array.from(locationMap.values());
  };

  // Get travel paths for each figure (chronological connections)
  const getTravelPaths = (): TravelPath[] => {
    return figures.map(figure => {
      // Sort locations by year
      const sortedLocations = [...figure.locations].sort((a, b) => a.year - b.year);

      // Create array of coordinates
      const coordinates: [number, number][] = sortedLocations.map(location => [
        location.coordinates.lat,
        location.coordinates.lng
      ]);

      return {
        figureId: figure.id,
        figureName: figure.name,
        color: figure.color,
        coordinates: coordinates
      };
    });
  };

  const locations = getMapLocations();
  const travelPaths = getTravelPaths();

  // Create custom icon based on figure color
  const createCustomIcon = (location) => {
    const color = location.figures.length === 1
      ? location.figures[0].color
      : '#b8860b'; // Gold for multiple figures

    const svgIcon = `
      <svg width="30" height="40" viewBox="0 0 30 40" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <g filter="url(#glow)">
          <path d="M15 0 C7 0 0 7 0 15 C0 21 15 40 15 40 C15 40 30 21 30 15 C30 7 23 0 15 0 Z"
                fill="${color}"
                stroke="#000"
                stroke-width="2"/>
          <circle cx="15" cy="15" r="6" fill="#fff" opacity="0.8"/>
        </g>
      </svg>
    `;

    return L.divIcon({
      html: svgIcon,
      className: 'custom-marker-icon',
      iconSize: [30, 40],
      iconAnchor: [15, 40],
      popupAnchor: [0, -40]
    });
  };

  return (
    <div className="world-map">
      <MapContainer
        center={[30, 0]}
        zoom={2}
        minZoom={2}
        maxZoom={18}
        style={{ height: '100%', width: '100%' }}
        worldCopyJump={true}
      >
        {/* Dark-themed tile layer for Gothic aesthetic */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
          maxZoom={20}
        />

        {/* Travel path lines for each figure */}
        {travelPaths.map((path, index) => (
          <Polyline
            key={`path-${path.figureId}`}
            positions={path.coordinates}
            pathOptions={{
              color: path.color,
              weight: 3,
              opacity: 0.6,
              dashArray: '5, 10',
              lineCap: 'round',
              lineJoin: 'round'
            }}
            eventHandlers={{
              mouseover: (e) => {
                e.target.setStyle({
                  weight: 5,
                  opacity: 0.9
                });
              },
              mouseout: (e) => {
                e.target.setStyle({
                  weight: 3,
                  opacity: 0.6
                });
              }
            }}
          >
            <Tooltip
              className="gothic-tooltip"
              permanent={false}
              sticky={true}
            >
              <div className="tooltip-content">
                <strong>{path.figureName}</strong>
                <div style={{ fontSize: '0.8rem', color: '#b0b0b0', marginTop: '2px' }}>
                  Life Journey Path
                </div>
              </div>
            </Tooltip>
          </Polyline>
        ))}

        {/* Location markers */}
        {locations.map((location, index) => (
          <Marker
            key={`${location.id || index}`}
            position={[location.coordinates.lat, location.coordinates.lng]}
            icon={createCustomIcon(location)}
            eventHandlers={{
              click: () => onLocationClick(location)
            }}
          >
            {/* Tooltip for hover */}
            <Tooltip
              direction="top"
              offset={[0, -20]}
              className="gothic-tooltip"
              permanent={false}
            >
              <div className="tooltip-content">
                <strong>{location.city}</strong>
                <div style={{ fontSize: '0.85rem', color: '#b0b0b0', marginTop: '2px' }}>
                  {location.figures.length} {location.figures.length === 1 ? 'figure' : 'figures'}
                </div>
              </div>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default WorldMap;
