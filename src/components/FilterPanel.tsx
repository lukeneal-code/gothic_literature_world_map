import { useState } from 'react';
import { LiteraryFigure } from '../data/literaryFigures';
import '../styles/FilterPanel.css';

interface FilterPanelProps {
  figures: LiteraryFigure[];
  selectedFigures: string[];
  onFilterChange: (figureIds: string[]) => void;
}

/**
 * FilterPanel component - allows users to filter which literary figures to display
 * Supports "All" option and individual figure selection
 */
const FilterPanel: React.FC<FilterPanelProps> = ({ figures, selectedFigures, onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  // Handle "All" checkbox
  const handleAllChange = () => {
    if (selectedFigures.includes('all')) {
      onFilterChange([]);
    } else {
      onFilterChange(['all']);
    }
  };

  // Handle individual figure checkbox
  const handleFigureChange = (figureId) => {
    let newSelection = [...selectedFigures];

    // Remove 'all' if it's there
    newSelection = newSelection.filter(id => id !== 'all');

    if (newSelection.includes(figureId)) {
      // Remove the figure
      newSelection = newSelection.filter(id => id !== figureId);
    } else {
      // Add the figure
      newSelection.push(figureId);
    }

    // If all figures are selected, switch to 'all'
    if (newSelection.length === figures.length) {
      onFilterChange(['all']);
    } else if (newSelection.length === 0) {
      // If nothing selected, default to all
      onFilterChange(['all']);
    } else {
      onFilterChange(newSelection);
    }
  };

  const isAllSelected = selectedFigures.includes('all');

  return (
    <div className={`filter-panel ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="filter-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h2>Literary Figures</h2>
        <button className="toggle-btn">
          {isExpanded ? '◀' : '▶'}
        </button>
      </div>

      {isExpanded && (
        <div className="filter-content">
          <div className="filter-description">
            Select figures to display their journeys on the map
          </div>

          {/* All checkbox */}
          <div className="filter-option all-option">
            <label>
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={handleAllChange}
              />
              <span className="checkbox-label">
                <span className="figure-name">All Figures</span>
              </span>
            </label>
          </div>

          <div className="filter-divider"></div>

          {/* Individual figure checkboxes */}
          <div className="figures-list">
            {figures.map(figure => (
              <div key={figure.id} className="filter-option">
                <label>
                  <input
                    type="checkbox"
                    checked={isAllSelected || selectedFigures.includes(figure.id)}
                    onChange={() => handleFigureChange(figure.id)}
                    disabled={isAllSelected}
                  />
                  <span className="checkbox-label">
                    <span
                      className="color-indicator"
                      style={{ backgroundColor: figure.color }}
                    ></span>
                    <span className="figure-name">{figure.name}</span>
                    <span className="figure-dates">{figure.dates}</span>
                  </span>
                </label>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="filter-summary">
            {isAllSelected
              ? `Showing all ${figures.length} figures`
              : `Showing ${selectedFigures.length} of ${figures.length} figures`}
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterPanel;
