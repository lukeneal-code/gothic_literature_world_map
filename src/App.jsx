import { useState } from 'react';
import WorldMap from './components/WorldMap';
import FilterPanel from './components/FilterPanel';
import InfoPanel from './components/InfoPanel';
import Header from './components/Header';
import { literaryFigures } from './data/literaryFigures';
import './styles/App.css';

/**
 * Main application component
 * Manages state for figure selection, location selection, and displays the interactive map
 */
function App() {
  // State for which figures are currently selected (array of figure IDs)
  const [selectedFigures, setSelectedFigures] = useState(['all']);

  // State for currently selected location (to show info panel)
  const [selectedLocation, setSelectedLocation] = useState(null);

  // Handle figure filter changes
  const handleFilterChange = (figureIds) => {
    setSelectedFigures(figureIds);
    // Clear selected location when filter changes
    setSelectedLocation(null);
  };

  // Handle location marker click
  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  // Close info panel
  const handleCloseInfo = () => {
    setSelectedLocation(null);
  };

  // Get filtered figures based on selection
  const getFilteredFigures = () => {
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
