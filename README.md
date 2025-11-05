# Gothic Literary Journeys

An immersive, interactive web application that maps the life journeys of famous Gothic and Romantic literary figures. Explore the places where literary legends like Edgar Allan Poe, Lord Byron, Mary Shelley, and others lived, traveled, and created their masterpieces.

## Features

### Interactive World Map
- **Clickable Location Markers**: Discover significant places in each literary figure's life
- **Travel Path Lines**: Dashed lines connect each figure's locations in chronological order, visualizing their life journeys
- **Interactive Paths**: Hover over travel lines to highlight them and click to see journey details
- **Detailed Timeline Information**: View specific life events that occurred at each location
- **Location Context**: Learn about the historical significance of each place

### Filter System
- **"All" View**: Display all 10+ literary figures simultaneously
- **Individual Selection**: Focus on specific authors' journeys
- **Multi-Select**: Compare multiple figures' life paths
- **Visual Distinction**: Each figure has a unique color for easy identification

### Gothic Aesthetic
- **Dark Theme**: Deep greys, browns, and blacks with gold accents
- **Vintage Typography**: Cinzel and EB Garamond fonts reminiscent of 18th-19th century literature
- **Ornate Design**: Decorative borders and elegant transitions
- **Atmospheric**: Scholarly and historically evocative presentation

### Featured Literary Figures

1. **Edgar Allan Poe** (1809-1849) - Master of Gothic horror
2. **Lord Byron** (1788-1824) - Iconic Romantic poet and rebel
3. **Mary Shelley** (1797-1851) - Creator of Frankenstein
4. **Percy Bysshe Shelley** (1792-1822) - Revolutionary Romantic poet
5. **Samuel Taylor Coleridge** (1772-1834) - Visionary poet and philosopher
6. **John Keats** (1795-1821) - Greatest of Romantic poets
7. **William Blake** (1757-1827) - Mystic poet and artist
8. **Bram Stoker** (1847-1912) - Author of Dracula
9. **Washington Irving** (1783-1859) - American Gothic storyteller
10. **Ann Radcliffe** (1764-1823) - Pioneer of Gothic fiction
11. **H.P. Lovecraft** (1890-1937) - Creator of cosmic horror and the Cthulhu Mythos

## Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Navigate to the project directory**:
   ```bash
   cd gothic-literary-map
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   The application will automatically open at `http://localhost:3003`

### Build for Production

To create a production-ready build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
gothic-literary-map/
├── src/
│   ├── components/          # React components
│   │   ├── Header.jsx       # Application header
│   │   ├── WorldMap.jsx     # Main map component with Leaflet integration
│   │   ├── FilterPanel.jsx  # Figure filter controls
│   │   └── InfoPanel.jsx    # Location detail panel
│   ├── data/
│   │   └── literaryFigures.js # Biographical data
│   ├── styles/              # CSS styling files
│   │   ├── index.css        # Global styles & theme
│   │   ├── App.css          # App layout
│   │   ├── Header.css       # Header styles
│   │   ├── WorldMap.css     # Map & Leaflet styles
│   │   ├── FilterPanel.css  # Filter panel styles
│   │   └── InfoPanel.css    # Info panel styles
│   ├── App.jsx              # Main application component
│   └── main.jsx             # Application entry point
├── public/                  # Static assets
├── index.html              # HTML template (includes Leaflet CSS)
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies and scripts
└── README.md              # Documentation

```

## Usage Guide

### Exploring the Map

1. **View All Figures**: By default, all literary figures are displayed on the map
2. **Filter by Figure**: Use the left sidebar to select specific authors
3. **Follow Travel Paths**: Dashed lines show each figure's chronological journey through life
4. **Click Markers**: Click any location marker to view detailed information
5. **Read Timelines**: The info panel shows chronological events for all figures associated with a location

### Understanding the Markers & Paths

- **Single Color Markers**: Only one literary figure visited this location
- **Gold Markers**: Multiple figures visited this location
- **Hover for Preview**: Hover over markers to see quick location info
- **Selected State**: Clicked markers glow and pulse
- **Travel Lines**: Color-coded dashed lines connect locations chronologically
- **Interactive Paths**: Hover over path lines to highlight and brighten them
- **Path Details**: Click on travel paths to see information about that figure's journey

### Filter Controls

- **All Checkbox**: Toggle all figures on/off
- **Individual Checkboxes**: Select specific figures to display
- **Color Indicators**: Each figure has a unique color shown in the legend
- **Collapse Panel**: Click the arrow button to hide/show filters

## Customization

### Adding New Literary Figures

Edit `src/data/literaryFigures.js` and add a new figure object:

```javascript
{
  id: 'unique-id',
  name: 'Author Name',
  dates: 'YYYY-YYYY',
  color: '#HEX_COLOR',
  summary: 'Brief description',
  locations: [
    {
      id: 'location-id',
      city: 'City Name',
      country: 'Country',
      coordinates: { lat: 0.0000, lng: 0.0000 },
      year: YYYY,
      event: 'Event Type',
      description: 'Detailed description',
      significance: 'Why this matters'
    }
  ]
}
```

### Customizing the Theme

Edit `src/styles/index.css` and modify the CSS variables:

```css
:root {
  --color-bg-primary: #0f0f0f;
  --color-accent-gold: #b8860b;
  --font-serif: 'Cinzel', serif;
  /* ... modify other variables */
}
```

### Changing Fonts

1. Update the Google Fonts link in `index.html`
2. Modify the font variables in `src/styles/index.css`

## Technical Details

### Built With

- **React 18.2**: Modern React with hooks
- **Vite 5.0**: Fast build tool and dev server
- **React-Leaflet 4.2**: Interactive map integration with Leaflet.js
- **Leaflet 1.9**: Open-source JavaScript library for interactive maps
- **CSS3**: Custom styling with CSS variables
- **Dark Map Tiles**: CARTO Dark Matter theme for Gothic aesthetic

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Modern mobile browsers

### Performance

- Component-based architecture for optimal re-rendering
- CSS transitions for smooth animations
- Efficient state management
- Responsive design for various screen sizes

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- High contrast text for readability
- Focus indicators on interactive elements

## Historical Accuracy

All biographical data has been researched for accuracy, including:
- Birth and death dates
- Significant life events
- Geographical locations
- Historical context
- Literary achievements

Sources include historical biographies, academic texts, and verified historical records.

## Future Enhancements

Potential features for future versions:
- More detailed world map with actual geographical features
- Additional literary figures (Gothic, Victorian, etc.)
- Journey path visualization connecting locations
- Timeline slider to filter by date range
- Search functionality for specific locations or events
- Export/share functionality
- Mobile app version

## Contributing

To contribute to this project:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

ISC License - Feel free to use and modify for educational purposes.

## Acknowledgments

- Historical data compiled from various biographical sources
- Google Fonts for Cinzel and EB Garamond typefaces
- Inspired by the Gothic and Romantic literary traditions

## Support

For issues or questions:
- Check the project documentation
- Review the code comments
- Inspect browser console for errors

---

*"The boundaries which divide Life from Death are at best shadowy and vague. Who shall say where the one ends, and where the other begins?"* - Edgar Allan Poe
# gothic_literature_world_map
