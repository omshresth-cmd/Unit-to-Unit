# Unit Converter Web App

A fully functional, responsive unit converter built with vanilla HTML, CSS, and JavaScript. Features a modern calculator-style interface with dark/light mode support.

## Features

### Conversion Categories
- **Length**: m, km, cm, mm, mi, yd, ft, in
- **Weight**: g, kg, mg, lb, oz, tonne
- **Temperature**: °C, °F, K (with proper non-linear formulas)
- **Volume**: L, mL, m³, US gal, cup (US), tbsp (US), tsp (US)
- **Area**: m², km², ft², yd², acre, hectare

### UI/UX Features
- Calculator-style device appearance with rounded corners and subtle shadows
- Icon-based category tabs with smooth transitions
- Large numeric input field with read-only output display
- Unit dropdowns with descriptive labels
- Swap button (↔) with rotation animation
- Live conversion updates
- Responsive design (mobile-first approach)
- Dark mode by default with light mode toggle
- Quick math panel showing conversion formulas
- History panel with last 5 conversions

### Accessibility Features
- Semantic HTML structure
- ARIA labels and live regions
- Keyboard navigation support
- Focus management
- Screen reader announcements
- Sufficient color contrast
- Reduced motion support

### Keyboard Shortcuts
- `Ctrl/Cmd + L`: Focus input field
- `Tab`: Navigate between elements
- `Enter`: No action (prevents form submission)

## Usage

1. **Open** `index.html` in any modern web browser
2. **Select** a conversion category using the icon tabs
3. **Enter** a value in the input field
4. **Choose** units from the "From" and "To" dropdowns
5. **View** the converted result and formula
6. **Use** the swap button to reverse units
7. **Copy** results using the copy button
8. **Toggle** between dark and light themes
9. **Access** conversion history by clicking on previous conversions

## File Structure

```
Unit Converter/
├── index.html      # Main HTML structure
├── styles.css      # Complete styling with CSS variables
├── app.js          # JavaScript functionality
└── README.md       # This file
```

## Adding New Units

### 1. Add to CONVERSION_DATA

In `app.js`, add new units to the appropriate category:

```javascript
const CONVERSION_DATA = {
    length: {
        canonical: 'm', // Base unit for conversions
        units: {
            'm': { name: 'Meter', factor: 1 },
            'new_unit': { name: 'New Unit Name', factor: 0.001 }, // Factor relative to canonical unit
            // ... existing units
        }
    }
};
```

### 2. Update Default Units (Optional)

In the `getDefaultUnits` function, set preferred default units for the category:

```javascript
function getDefaultUnits(category) {
    const defaults = {
        length: { from: 'm', to: 'new_unit' },
        // ... other categories
    };
    return defaults[category] || { from: 'm', to: 'ft' };
}
```

### 3. Add Icons (Optional)

If adding a new category, add an appropriate SVG icon in `index.html`:

```html
<button class="tab" role="tab" data-category="new_category">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <!-- SVG path data -->
    </svg>
    <span>New Category</span>
</button>
```

## Technical Details

### Conversion Logic
- **Linear units**: Use conversion factors relative to canonical units
- **Temperature**: Special handling for non-linear °C/°F/K conversions
- **Precision**: Up to 6 significant digits with smart formatting
- **Large numbers**: Automatic scientific notation for values ≥ 1e6 or < 1e-3

### State Management
- Pure JavaScript with no external dependencies
- Local state object for app data
- DOM element caching for performance
- Event delegation for dynamic content

### CSS Architecture
- CSS custom properties for theming
- Mobile-first responsive design
- CSS Grid and Flexbox for layouts
- Smooth transitions and micro-interactions
- Dark/light theme support

### Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript features
- CSS Grid and Flexbox
- Local Storage API
- Clipboard API (with fallback)

## Customization

### Colors and Themes
Modify CSS variables in `styles.css`:

```css
:root {
    --accent-primary: #4f46e5;    /* Primary accent color */
    --bg-primary: #1a1a1a;        /* Primary background */
    --text-primary: #ffffff;      /* Primary text color */
    /* ... other variables */
}
```

### Styling
- Calculator appearance: Modify `.converter-device` styles
- Button animations: Adjust transition properties
- Responsive breakpoints: Update media queries
- Typography: Change font-family and sizes

## Performance Features

- DOM element caching
- Efficient event handling
- Minimal DOM manipulation
- Optimized number formatting
- Lazy history updates

## Browser Compatibility

| Feature | Support |
|---------|---------|
| ES6+ | Modern browsers |
| CSS Grid | IE11+ (with prefixes) |
| CSS Variables | IE11+ (with polyfill) |
| Local Storage | IE8+ |
| Clipboard API | Modern browsers |

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve the converter.

---

**Built with vanilla HTML, CSS & JavaScript** - No frameworks, no build tools, just pure web technologies.
