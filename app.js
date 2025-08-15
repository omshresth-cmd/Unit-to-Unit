// Unit Converter App - Main JavaScript File

// Conversion data maps for each category
const CONVERSION_DATA = {
    length: {
        canonical: 'm',
        units: {
            'm': { name: 'Meter', factor: 1 },
            'km': { name: 'Kilometer', factor: 1000 },
            'cm': { name: 'Centimeter', factor: 0.01 },
            'mm': { name: 'Millimeter', factor: 0.001 },
            'mi': { name: 'Mile', factor: 1609.344 },
            'yd': { name: 'Yard', factor: 0.9144 },
            'ft': { name: 'Foot', factor: 0.3048 },
            'in': { name: 'Inch', factor: 0.0254 }
        }
    },
    weight: {
        canonical: 'g',
        units: {
            'g': { name: 'Gram', factor: 1 },
            'kg': { name: 'Kilogram', factor: 1000 },
            'mg': { name: 'Milligram', factor: 0.001 },
            'lb': { name: 'Pound', factor: 453.59237 },
            'oz': { name: 'Ounce', factor: 28.349523125 },
            'tonne': { name: 'Tonne', factor: 1000000 }
        }
    },
    temperature: {
        canonical: '°C',
        units: {
            '°C': { name: 'Celsius', factor: 1 },
            '°F': { name: 'Fahrenheit', factor: 1 },
            'K': { name: 'Kelvin', factor: 1 }
        }
    },
    volume: {
        canonical: 'L',
        units: {
            'L': { name: 'Liter', factor: 1 },
            'mL': { name: 'Milliliter', factor: 0.001 },
            'm³': { name: 'Cubic Meter', factor: 1000 },
            'US gal': { name: 'US Gallon', factor: 3.785411784 },
            'cup (US)': { name: 'US Cup', factor: 0.2365882365 },
            'tbsp (US)': { name: 'US Tablespoon', factor: 0.0147867648 },
            'tsp (US)': { name: 'US Teaspoon', factor: 0.00492892159 }
        }
    },
    area: {
        canonical: 'm²',
        units: {
            'm²': { name: 'Square Meter', factor: 1 },
            'km²': { name: 'Square Kilometer', factor: 1000000 },
            'ft²': { name: 'Square Foot', factor: 0.09290304 },
            'yd²': { name: 'Square Yard', factor: 0.83612736 },
            'acre': { name: 'Acre', factor: 4046.8564224 },
            'hectare': { name: 'Hectare', factor: 10000 }
        }
    }
};

// App state
const state = {
    currentCategory: 'length',
    fromUnit: 'm',
    toUnit: 'ft',
    inputValue: '',
    history: []
};

// DOM elements
const elements = {
    themeToggle: null,
    categoryTabs: null,
    inputField: null,
    fromUnitSelect: null,
    toUnitSelect: null,
    swapBtn: null,
    outputField: null,
    copyBtn: null,
    formulaDisplay: null,
    historyList: null
};

// Initialize the app
function init() {
    cacheElements();
    setupEventListeners();
    populateUnitSelects();
    setTheme();
    updateDisplay();
}

// Cache DOM elements
function cacheElements() {
    elements.themeToggle = document.querySelector('.theme-toggle');
    elements.categoryTabs = document.querySelectorAll('.tab');
    elements.inputField = document.getElementById('input-value');
    elements.fromUnitSelect = document.getElementById('from-unit');
    elements.toUnitSelect = document.getElementById('to-unit');
    elements.swapBtn = document.querySelector('.swap-btn');
    elements.outputField = document.getElementById('output-value');
    elements.copyBtn = document.querySelector('.copy-btn');
    elements.formulaDisplay = document.getElementById('formula-display');
    elements.historyList = document.getElementById('history-list');
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Category tabs
    elements.categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => switchCategory(tab.dataset.category));
    });
    
    // Input field
    elements.inputField.addEventListener('input', handleInputChange);
    elements.inputField.addEventListener('keydown', handleKeyDown);
    
    // Unit selects
    elements.fromUnitSelect.addEventListener('change', handleUnitChange);
    elements.toUnitSelect.addEventListener('change', handleUnitChange);
    
    // Swap button
    elements.swapBtn.addEventListener('click', swapUnits);
    
    // Copy button
    elements.copyBtn.addEventListener('click', copyToClipboard);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', handleGlobalKeyDown);
}

// Handle input field changes
function handleInputChange(event) {
    const value = event.target.value;
    state.inputValue = value;
    updateDisplay();
}

// Handle key presses in input field
function handleKeyDown(event) {
    // Allow: backspace, delete, tab, escape, enter, and numbers
    if ([8, 9, 27, 13, 46].indexOf(event.keyCode) !== -1 ||
        // Allow Ctrl+A, Ctrl+C, Ctrl+V, Ctrl+X
        (event.keyCode === 65 && event.ctrlKey === true) ||
        (event.keyCode === 67 && event.ctrlKey === true) ||
        (event.keyCode === 86 && event.ctrlKey === true) ||
        (event.keyCode === 88 && event.ctrlKey === true) ||
        // Allow numbers, decimal point, minus sign
        (event.keyCode >= 35 && event.keyCode <= 40) ||
        (event.keyCode >= 48 && event.keyCode <= 57) ||
        (event.keyCode === 190) || // decimal point
        (event.keyCode === 189)) { // minus sign
        return;
    }
    
    // Prevent other keys
    event.preventDefault();
}

// Handle global keyboard shortcuts
function handleGlobalKeyDown(event) {
    // Ctrl/Cmd + L to focus input
    if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
        event.preventDefault();
        elements.inputField.focus();
        elements.inputField.select();
    }
}

// Handle unit selection changes
function handleUnitChange() {
    state.fromUnit = elements.fromUnitSelect.value;
    state.toUnit = elements.toUnitSelect.value;
    updateDisplay();
}

// Switch between conversion categories
function switchCategory(category) {
    if (category === state.currentCategory) return;
    
    // Update active tab
    elements.categoryTabs.forEach(tab => {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
        if (tab.dataset.category === category) {
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
        }
    });
    
    // Update state
    state.currentCategory = category;
    
    // Update unit selects
    populateUnitSelects();
    
    // Preserve input value but update display
    updateDisplay();
}

// Populate unit select dropdowns
function populateUnitSelects() {
    const units = CONVERSION_DATA[state.currentCategory].units;
    const unitOptions = Object.entries(units).map(([unit, data]) => 
        `<option value="${unit}">${unit} - ${data.name}</option>`
    );
    
    // Set default units for the category
    const defaultUnits = getDefaultUnits(state.currentCategory);
    state.fromUnit = defaultUnits.from;
    state.toUnit = defaultUnits.to;
    
    // Populate dropdowns
    elements.fromUnitSelect.innerHTML = unitOptions.join('');
    elements.toUnitSelect.innerHTML = unitOptions.join('');
    
    // Set selected values
    elements.fromUnitSelect.value = state.fromUnit;
    elements.toUnitSelect.value = state.toUnit;
}

// Get default units for each category
function getDefaultUnits(category) {
    const defaults = {
        length: { from: 'm', to: 'ft' },
        weight: { from: 'kg', to: 'lb' },
        temperature: { from: '°C', to: '°F' },
        volume: { from: 'L', to: 'US gal' },
        area: { from: 'm²', to: 'ft²' }
    };
    return defaults[category] || { from: 'm', to: 'ft' };
}

// Swap units
function swapUnits() {
    const temp = state.fromUnit;
    state.fromUnit = state.toUnit;
    state.toUnit = temp;
    
    elements.fromUnitSelect.value = state.fromUnit;
    elements.toUnitSelect.value = state.toUnit;
    
    // Add rotation animation
    elements.swapBtn.style.transform = 'rotate(180deg)';
    setTimeout(() => {
        elements.swapBtn.style.transform = '';
    }, 300);
    
    updateDisplay();
}

// Toggle theme
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
}

// Set theme from localStorage or system preference
function setTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
}

// Update the display with current conversion
function updateDisplay() {
    const result = convert(state.inputValue, state.fromUnit, state.toUnit, state.currentCategory);
    
    // Update output field
    elements.outputField.textContent = result.value;
    elements.outputField.setAttribute('aria-label', `Converted value: ${result.value}`);
    
    // Update formula display
    elements.formulaDisplay.textContent = result.formula;
    
    // Add to history if we have a valid result
    if (result.value !== '—' && state.inputValue.trim() !== '') {
        addToHistory(state.inputValue, state.fromUnit, result.value, state.toUnit, state.currentCategory);
    }
}

// Main conversion function
function convert(value, fromUnit, toUnit, category) {
    if (!value || value.trim() === '') {
        return { value: '—', formula: 'Enter a value to see the conversion formula' };
    }
    
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
        return { value: '—', formula: 'Invalid input value' };
    }
    
    // Handle temperature conversions (non-linear)
    if (category === 'temperature') {
        return convertTemperature(numValue, fromUnit, toUnit);
    }
    
    // Handle other conversions (linear with factors)
    return convertLinear(numValue, fromUnit, toUnit, category);
}

// Convert temperature (non-linear conversions)
function convertTemperature(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) {
        return { 
            value: formatNumber(value), 
            formula: `${value} ${fromUnit} = ${formatNumber(value)} ${toUnit}` 
        };
    }
    
    let result, formula;
    
    // Convert to Celsius first, then to target unit
    let celsius;
    
    switch (fromUnit) {
        case '°C':
            celsius = value;
            break;
        case '°F':
            celsius = (value - 32) * 5/9;
            break;
        case 'K':
            celsius = value - 273.15;
            break;
    }
    
    switch (toUnit) {
        case '°C':
            result = celsius;
            formula = `${value} ${fromUnit} = ${formatNumber(result)} ${toUnit}`;
            break;
        case '°F':
            result = celsius * 9/5 + 32;
            formula = `${value} ${fromUnit} → (${formatNumber(celsius)} × 9/5) + 32 = ${formatNumber(result)} ${toUnit}`;
            break;
        case 'K':
            result = celsius + 273.15;
            formula = `${value} ${fromUnit} → ${formatNumber(celsius)} + 273.15 = ${formatNumber(result)} ${toUnit}`;
            break;
    }
    
    return { value: formatNumber(result), formula };
}

// Convert linear units (using conversion factors)
function convertLinear(value, fromUnit, toUnit, category) {
    if (fromUnit === toUnit) {
        return { 
            value: formatNumber(value), 
            formula: `${value} ${fromUnit} = ${formatNumber(value)} ${toUnit}` 
        };
    }
    
    const units = CONVERSION_DATA[category].units;
    const canonicalUnit = CONVERSION_DATA[category].canonical;
    
    // Convert to canonical unit first
    const canonicalValue = value * units[fromUnit].factor;
    
    // Convert from canonical unit to target unit
    const result = canonicalValue / units[toUnit].factor;
    
    // Build formula
    let formula;
    if (fromUnit === canonicalUnit) {
        formula = `${value} ${fromUnit} ÷ ${units[toUnit].factor} = ${formatNumber(result)} ${toUnit}`;
    } else if (toUnit === canonicalUnit) {
        formula = `${value} ${fromUnit} × ${units[fromUnit].factor} = ${formatNumber(result)} ${toUnit}`;
    } else {
        formula = `${value} ${fromUnit} × ${units[fromUnit].factor} ÷ ${units[toUnit].factor} = ${formatNumber(result)} ${toUnit}`;
    }
    
    return { value: formatNumber(result), formula };
}

// Format number with appropriate precision and commas
function formatNumber(num) {
    if (num === 0) return '0';
    
    // Handle very large or very small numbers
    if (Math.abs(num) >= 1e6 || (Math.abs(num) < 1e-3 && Math.abs(num) > 0)) {
        return num.toExponential(3);
    }
    
    // For regular numbers, use up to 6 significant digits
    const precision = Math.max(0, 6 - Math.floor(Math.log10(Math.abs(num))) - 1);
    const rounded = Math.round(num * Math.pow(10, precision)) / Math.pow(10, precision);
    
    // Add commas for thousands
    return rounded.toLocaleString('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: precision
    });
}

// Add conversion to history
function addToHistory(inputValue, fromUnit, outputValue, toUnit, category) {
    const historyItem = {
        inputValue,
        fromUnit,
        outputValue,
        toUnit,
        category,
        timestamp: Date.now()
    };
    
    // Add to beginning of array
    state.history.unshift(historyItem);
    
    // Keep only last 5 items
    if (state.history.length > 5) {
        state.history = state.history.slice(0, 5);
    }
    
    updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
    if (state.history.length === 0) {
        elements.historyList.innerHTML = '<div class="history-empty">No conversions yet</div>';
        return;
    }
    
    const historyHTML = state.history.map(item => `
        <div class="history-item" data-index="${state.history.indexOf(item)}">
            <span class="history-conversion">${item.inputValue} ${item.fromUnit} → ${item.outputValue} ${item.toUnit}</span>
            <span class="history-result">${item.outputValue}</span>
        </div>
    `).join('');
    
    elements.historyList.innerHTML = historyHTML;
    
    // Add click listeners to history items
    elements.historyList.querySelectorAll('.history-item').forEach((item, index) => {
        item.addEventListener('click', () => restoreFromHistory(index));
    });
}

// Restore conversion from history
function restoreFromHistory(index) {
    const historyItem = state.history[index];
    
    // Switch to the correct category
    if (historyItem.category !== state.currentCategory) {
        switchCategory(historyItem.category);
    }
    
    // Restore values
    state.inputValue = historyItem.inputValue;
    state.fromUnit = historyItem.fromUnit;
    state.toUnit = historyItem.toUnit;
    
    // Update UI
    elements.inputField.value = state.inputValue;
    elements.fromUnitSelect.value = state.fromUnit;
    elements.toUnitSelect.value = state.toUnit;
    
    // Update display
    updateDisplay();
    
    // Focus input field
    elements.inputField.focus();
}

// Copy result to clipboard
async function copyToClipboard() {
    const textToCopy = elements.outputField.textContent;
    
    if (textToCopy === '—') return;
    
    try {
        await navigator.clipboard.writeText(textToCopy);
        
        // Visual feedback
        const originalText = elements.copyBtn.innerHTML;
        elements.copyBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20,6 9,17 4,12"></polyline>
            </svg>
        `;
        elements.copyBtn.style.background = 'var(--success-color)';
        elements.copyBtn.style.borderColor = 'var(--success-color)';
        elements.copyBtn.style.color = 'white';
        
        setTimeout(() => {
            elements.copyBtn.innerHTML = originalText;
            elements.copyBtn.style.background = '';
            elements.copyBtn.style.borderColor = '';
            elements.copyBtn.style.color = '';
        }, 2000);
        
    } catch (err) {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', init);
