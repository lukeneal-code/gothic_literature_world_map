import { useState } from 'react';
import WorldMap from './components/WorldMap';
import FilterPanel from './components/FilterPanel';
import InfoPanel from './components/InfoPanel';
import Header from './components/Header';
import { literaryFigures, LiteraryFigure } from './data/literaryFigures';
import './styles/App.css';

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

/**
 * Main application component
 * Manages state for figure selection, location selection, and displays the interactive map
 */
function App() {
  // State for which figures are currently selected (array of figure IDs)
  const [selectedFigures, setSelectedFigures] = useState<string[]>(['all']);

  // State for currently selected location (to show info panel)
  const [selectedLocation, setSelectedLocation] = useState<LocationWithFigures | null>(null);

  // Handle figure filter changes
  const handleFilterChange = (figureIds: string[]) => {
    setSelectedFigures(figureIds);
    // Clear selected location when filter changes
    setSelectedLocation(null);
  };

  // Handle location marker click
  const handleLocationClick = (location: LocationWithFigures) => {
    setSelectedLocation(location);
  };

  // Close info panel
  const handleCloseInfo = () => {
    setSelectedLocation(null);
  };

  // Get filtered figures based on selection
  const getFilteredFigures = (): LiteraryFigure[] => {
    if (selectedFigures.includes('all')) {
      return literaryFigures;
    }
    return literaryFigures.filter(figure => selectedFigures.includes(figure.id));
  };

  return (
    <div className="app">
      <Header />

      <div className="main-content">
        <FilterPanel
          figures={literaryFigures}
          selectedFigures={selectedFigures}
          onFilterChange={handleFilterChange}
        />

        <div className="map-container">
          <WorldMap
            figures={getFilteredFigures()}
            onLocationClick={handleLocationClick}
            selectedLocation={selectedLocation}
          />
        </div>

        {selectedLocation && (
          <InfoPanel
            location={selectedLocation}
            onClose={handleCloseInfo}
          />
        )}
      </div>
    </div>
  );
}

export default App;
