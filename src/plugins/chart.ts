// ============================================
// CHART.JS PLUGIN CONFIGURATION
// ============================================
// This file sets up Chart.js for use throughout the application.
// Chart.js is modular - you only import what you need to keep bundle size small.

// Import Chart.js core and all the components we'll use
import {
  Chart as ChartJS,         // Main Chart.js library
  
  // PLUGINS - Add functionality to charts
  Title,                    // Displays chart title at the top
  Tooltip,                  // Shows data values when hovering over chart elements
  Legend,                   // Shows color-coded labels for datasets
  
  // ELEMENTS - Visual components that make up the charts
  LineElement,              // Draws lines connecting points (for line charts)
  BarElement,               // Draws rectangular bars (for bar charts)
  PointElement,             // Draws individual data points on line charts
  ArcElement,               // Draws curved sections (for pie/doughnut charts)
  
  // SCALES - The x and y axes of the chart
  CategoryScale,            // X-axis with text labels (like months, categories)
  LinearScale,              // Y-axis with numeric values (0, 10, 20, etc.)
  RadialLinearScale,        // Radial scale for radar/polar area charts
  TimeScale,                // Time-based X-axis for time series data
  LogarithmicScale,         // Logarithmic scale for exponential data
  
  // OTHER
  Filler                    // Fills area under line charts with color
} from 'chart.js'

// Import Chart.js date adapter for time scales
import 'chartjs-adapter-date-fns'

// REGISTER components globally so all charts can use them
// Think of this like installing plugins - you must register before using
ChartJS.register(
  Title, Tooltip, Legend,                           // UI Plugins
  LineElement, BarElement, PointElement, ArcElement, // Chart Elements
  CategoryScale, LinearScale, RadialLinearScale, TimeScale, LogarithmicScale, // Axis Scales
  Filler                                             // Fill plugin
)

// Export so other files can import if needed
export { ChartJS }
