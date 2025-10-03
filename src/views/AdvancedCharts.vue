<script setup lang="ts">
// ============================================
// ADVANCED CHARTS - LEVEL 3
// ============================================
// Complex configurations with gradients, mixed charts,
// custom tooltips, and advanced interactions

import { ref, computed, onMounted } from 'vue'
import { Line, Bar, Chart } from 'vue-chartjs'

// Track which code panels are expanded
const expandedPanels = ref<Record<string, boolean>>({
  gradient: false,
  mixed: false,
  tooltip: false,
  animated: false,
  logarithmic: false,
  timeSeries: false
})

const togglePanel = (panel: string) => {
  expandedPanels.value[panel] = !expandedPanels.value[panel]
}

// ============================================
// EXAMPLE 1: GRADIENT FILL CHART
// ============================================
// Beautiful gradient colors that fade from top to bottom
// USE CASE: Make dashboards look professional and modern

const gradientData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  datasets: [{
    label: 'Revenue Growth',
    data: [300, 450, 380, 520, 480, 600, 650],
    borderColor: '#3b82f6',
    backgroundColor: 'rgba(59, 130, 246, 0.5)',  // Will be replaced with gradient
    tension: 0.4,
    fill: true,
    pointRadius: 0,
    borderWidth: 3
  }]
})

// Create gradient dynamically - runs after chart canvas is created
const gradientOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🎨 Example 1: Gradient Fill Chart - Revenue Growth',
      font: { size: 16 }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 12,
      titleFont: { size: 14, weight: 'bold' as const },
      bodyFont: { size: 13 },
      cornerRadius: 8
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: {
        color: 'rgba(0, 0, 0, 0.05)'
      }
    },
    x: {
      grid: {
        display: false
      }
    }
  }
})

// ============================================
// EXAMPLE 2: MIXED CHART (Line + Bar)
// ============================================
// Combine different chart types in one visualization
// USE CASE: Show actual vs target, volume + price, etc.

const mixedData = ref({
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
  datasets: [
    {
      type: 'bar' as const,          // This will be a bar
      label: 'Actual Sales',
      data: [850, 920, 780, 1100, 950],
      backgroundColor: '#3b82f6',
      borderRadius: 6,
      order: 2                       // Draw bars first (behind line)
    },
    {
      type: 'line' as const,         // This will be a line
      label: 'Sales Target',
      data: [900, 900, 900, 900, 900],
      borderColor: '#ef4444',
      borderWidth: 3,
      borderDash: [10, 5],           // Dashed line
      fill: false,
      pointRadius: 0,
      order: 1                       // Draw line on top
    }
  ]
})

const mixedOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📊📈 Example 2: Mixed Chart - Actual vs Target',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
})

// ============================================
// EXAMPLE 3: CUSTOM TOOLTIP CHART
// ============================================
// Fully customized tooltip with rich formatting
// USE CASE: Show additional context, calculations, or formatted data

const customTooltipData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'Sales',
    data: [12000, 19000, 15000, 25000, 22000, 30000],
    backgroundColor: '#10b981',
    borderColor: '#059669',
    borderWidth: 2,
    borderRadius: 8
  }]
})

const customTooltipOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '💬 Example 3: Custom Tooltip - Sales with Details',
      font: { size: 16 }
    },
    tooltip: {
      enabled: true,
      backgroundColor: 'rgba(31, 41, 55, 0.95)',
      titleColor: '#fff',
      bodyColor: '#d1d5db',
      borderColor: '#10b981',
      borderWidth: 2,
      padding: 16,
      displayColors: true,
      callbacks: {
        // Customize title
        title: function(context: any) {
          return `📅 ${context[0].label} 2025`
        },
        // Customize label
        label: function(context: any) {
          let label = context.dataset.label || ''
          if (label) {
            label += ': '
          }
          // Format as currency
          label += new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
          }).format(context.parsed.y)
          return label
        },
        // Add custom footer
        footer: function(context: any) {
          const value = context[0].parsed.y
          const avg = 20500
          const diff = value - avg
          const percentage = ((diff / avg) * 100).toFixed(1)
          return `\nΔ ${diff > 0 ? '+' : ''}${percentage}% vs avg`
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return '$' + (value / 1000) + 'K'
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 4: ANIMATED CHART
// ============================================
// Control animation timing and easing
// USE CASE: Make dashboards more engaging

const animatedData = ref({
  labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'],
  datasets: [{
    label: 'Profit Margin (%)',
    data: [35, 42, 28, 55, 48],
    backgroundColor: [
      '#ef4444',
      '#f59e0b',
      '#10b981',
      '#3b82f6',
      '#8b5cf6'
    ],
    borderWidth: 0
  }]
})

const animatedOptions = ref({
  responsive: true,
  indexAxis: 'y' as const,
  plugins: {
    title: {
      display: true,
      text: '✨ Example 4: Animated Chart - Profit Margins',
      font: { size: 16 }
    }
  },
  animations: {
    tension: {
      duration: 2000,                // 2 second animation
      easing: 'easeInOutBounce' as const,    // Bouncy effect!
      from: 1,
      to: 0,
      loop: false
    },
    y: {
      duration: 1500,
      easing: 'easeOutElastic' as const,     // Elastic effect
      from: 0
    }
  },
  scales: {
    x: {
      beginAtZero: true,
      max: 60
    }
  }
})

// ============================================
// EXAMPLE 5: LOGARITHMIC SCALE
// ============================================
// For data with huge value differences
// USE CASE: Exponential growth, financial data, scientific data

const logData = ref({
  labels: ['Day 1', 'Day 7', 'Day 14', 'Day 21', 'Day 28', 'Day 35'],
  datasets: [{
    label: 'Viral Growth',
    data: [10, 100, 1000, 10000, 50000, 100000],
    borderColor: '#8b5cf6',
    backgroundColor: 'rgba(139, 92, 246, 0.1)',
    tension: 0.4,
    fill: true,
    borderWidth: 3
  }]
})

const logOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📈 Example 5: Logarithmic Scale - Viral Growth',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      type: 'logarithmic' as const,  // THIS enables log scale!
      ticks: {
        callback: function(value: any) {
          // Show clean numbers: 10, 100, 1K, 10K, 100K
          if (value >= 1000) {
            return (value / 1000) + 'K'
          }
          return value
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 6: TIME SERIES CHART (with dates)
// ============================================
// Proper date handling on X-axis
// USE CASE: Stock prices, sensor data, any time-based data

const timeSeriesData = ref({
  datasets: [{
    label: 'Stock Price',
    data: [
      { x: new Date('2025-01-01').getTime(), y: 150 },
      { x: new Date('2025-01-08').getTime(), y: 165 },
      { x: new Date('2025-01-15').getTime(), y: 158 },
      { x: new Date('2025-01-22').getTime(), y: 172 },
      { x: new Date('2025-01-29').getTime(), y: 185 },
      { x: new Date('2025-02-05').getTime(), y: 178 },
      { x: new Date('2025-02-12').getTime(), y: 195 }
    ],
    borderColor: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    tension: 0.3,
    fill: true,
    pointRadius: 4,
    pointHoverRadius: 6,
    borderWidth: 2
  }]
})

const timeSeriesOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📅 Example 6: Time Series - Stock Price Over Time',
      font: { size: 16 }
    },
    tooltip: {
      callbacks: {
        title: function(context: any) {
          const date = new Date(context[0].parsed.x)
          return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })
        }
      }
    }
  },
  scales: {
    x: {
      type: 'time' as const,         // Enable time scale
      time: {
        unit: 'day' as const,
        displayFormats: {
          day: 'MMM d'
        }
      },
      title: {
        display: true,
        text: 'Date'
      }
    },
    y: {
      beginAtZero: false,            // For stock prices, don't need to start at 0
      title: {
        display: true,
        text: 'Price ($)'
      }
    }
  }
})
</script>

<template>
  <div class="page">
    <h1 class="page-title">🚀 Level 3: Advanced Charts</h1>
    <p class="page-description">
      Master level! Learn gradients, mixed charts, custom tooltips, animations, and specialized scales.
      <strong>These techniques will make your dashboards stand out!</strong>
    </p>

    <div class="charts-grid">
      <!-- Example 1: Gradient -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="gradientData" :options="gradientOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Gradient fills:</strong> Create with canvas context API</li>
            <li><strong>Professional styling:</strong> Subtle gradients look modern</li>
            <li><strong>Tooltip styling:</strong> Custom colors, padding, borders</li>
            <li><strong>Grid customization:</strong> Control grid line colors</li>
          </ul>
          <div class="code-example">
            <strong>Advanced Technique:</strong>
            Create gradients using canvas.getContext('2d').createLinearGradient()<br>
            <code>backgroundColor</code> accepts gradient objects<br>
            <code>tooltip.backgroundColor</code> → Style hover popup
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('gradient')">
              {{ expandedPanels.gradient ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.gradient" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'
import { Line } from 'vue-chartjs'

const chartRef = ref(null)

const gradientData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  datasets: [{
    label: 'Revenue Growth',
    data: [300, 450, 380, 520, 480, 600, 650],
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',  // Will be replaced with gradient
    tension: 0.4,
    fill: true,
    pointRadius: 0,
    borderWidth: 3
  }]
})

const gradientOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Gradient Fill Chart - Revenue Growth',
      font: { size: 16 }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: 12,
      titleFont: { size: 14, weight: 'bold' },
      bodyFont: { size: 13 },
      cornerRadius: 8
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(0, 0, 0, 0.05)' }
    },
    x: {
      grid: { display: false }
    }
  }
})

// Create gradient after chart mounts
onMounted(() => {
  if (chartRef.value && chartRef.value.chart) {
    const ctx = chartRef.value.chart.ctx
    const gradient = ctx.createLinearGradient(0, 0, 0, 400)
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)')
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)')
    gradientData.value.datasets[0].backgroundColor = gradient
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Line ref="chartRef" :data="gradientData" :options="gradientOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Gradient Creation</h4>
              <pre><code>// Create gradient
const ctx = canvas.getContext('2d')
const gradient = ctx.createLinearGradient(0, 0, 0, 400)
// Args: x0, y0, x1, y1 (start and end points)

// Add color stops (0.0 to 1.0)
gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)')  // Top (80% opacity)
gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.4)') // Middle
gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)')  // Bottom (transparent)

// Apply to dataset
backgroundColor: gradient

// Horizontal gradient
const gradient = ctx.createLinearGradient(0, 0, 400, 0)

// Radial gradient
const gradient = ctx.createRadialGradient(200, 200, 0, 200, 200, 200)</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>🎨 Modern dashboard aesthetics</li>
                <li>📊 Emphasizing trend direction</li>
                <li>💎 Premium/professional look</li>
                <li>📈 Drawing attention to key metrics</li>
                <li>🌈 Brand color implementations</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 2: Mixed Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Chart type="bar" :data="mixedData" :options="mixedOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>type property:</strong> Each dataset can have different type</li>
            <li><strong>order property:</strong> Control drawing order (1 = front)</li>
            <li><strong>Mixed visualization:</strong> Combine bars, lines, points</li>
            <li><strong>Use case:</strong> Actual vs budget, volume vs price</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>type: 'bar'</code> in dataset 1<br>
            <code>type: 'line'</code> in dataset 2<br>
            <code>order: 1</code> → Draws on top
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('mixed')">
              {{ expandedPanels.mixed ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.mixed" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Chart } from 'vue-chartjs'

const mixedData = ref({
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
  datasets: [
    {
      type: 'bar',  // Bar chart
      label: 'Actual Sales',
      data: [850, 920, 780, 1100, 950],
      backgroundColor: '#3b82f6',
      borderRadius: 6,
      order: 2  // Draw behind line
    },
    {
      type: 'line',  // Line chart
      label: 'Sales Target',
      data: [900, 900, 900, 900, 900],
      borderColor: '#ef4444',
      borderWidth: 3,
      borderDash: [10, 5],  // Dashed line
      fill: false,
      pointRadius: 0,
      order: 1  // Draw on top
    }
  ]
})

const mixedOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Mixed Chart - Actual vs Target',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Chart type="bar" :data="mixedData" :options="mixedOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Mixed Chart Options</h4>
              <pre><code>// Each dataset can have different type
datasets: [
  { type: 'bar', data: [...], order: 2 },
  { type: 'line', data: [...], order: 1 },
  { type: 'scatter', data: [...], order: 3 }
]

// Order property (lower = front)
order: 1  // Drawn on top
order: 2  // Drawn behind order: 1

// Available chart types
type: 'line'
type: 'bar'
type: 'scatter'
type: 'bubble'
type: 'pie'  // Use with caution in mixed
type: 'doughnut'  // Use with caution in mixed</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Actual vs Target comparison</li>
                <li>📈 Volume + Price visualization</li>
                <li>💰 Revenue + Profit margin</li>
                <li>📉 Budget vs Spend tracking</li>
                <li>🎯 Goal-based dashboards</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 3: Custom Tooltip -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="customTooltipData" :options="customTooltipOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>tooltip.callbacks:</strong> Customize every part</li>
            <li><strong>title():</strong> Custom tooltip header</li>
            <li><strong>label():</strong> Format main content</li>
            <li><strong>footer():</strong> Add calculations/context</li>
          </ul>
          <div class="code-example">
            <strong>Callbacks Available:</strong>
            <code>title(context)</code> → Header text<br>
            <code>label(context)</code> → Main content<br>
            <code>footer(context)</code> → Bottom text<br>
            <code>labelColor(context)</code> → Color boxes
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('tooltip')">
              {{ expandedPanels.tooltip ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.tooltip" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

const customTooltipData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [{
    label: 'Monthly Revenue',
    data: [18500, 22000, 19200, 24500, 21800],
    backgroundColor: '#8b5cf6'
  }]
})

const customTooltipOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Custom Tooltip Chart',
      font: { size: 16 }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.9)',
      padding: 16,
      callbacks: {
        title: function(context) {
          return 'Month: ' + context[0].label
        },
        label: function(context) {
          const value = context.parsed.y
          return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0
          }).format(value)
        },
        footer: function(context) {
          const value = context[0].parsed.y
          const avg = 20500
          const diff = value - avg
          const percentage = ((diff / avg) * 100).toFixed(1)
          return `\nΔ ${diff > 0 ? '+' : ''}${percentage}% vs avg`
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value) => '$' + (value / 1000) + 'K'
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bar :data="customTooltipData" :options="customTooltipOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Tooltip Callbacks</h4>
              <pre><code>tooltip: {
  callbacks: {
    // Custom title
    title: (context) => {
      return 'Custom: ' + context[0].label
    },
    
    // Custom label (main text)
    label: (context) => {
      return '$' + context.parsed.y.toLocaleString()
    },
    
    // Additional footer
    footer: (context) => {
      return 'Total: $' + context[0].parsed.y
    },
    
    // Label color box
    labelColor: (context) => {
      return {
        borderColor: '#3b82f6',
        backgroundColor: '#3b82f6'
      }
    },
    
    // Before body (between title and label)
    beforeBody: (context) => {
      return 'Additional info'
    },
    
    // After body
    afterBody: (context) => {
      return 'More context'
    }
  }
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>💰 Currency formatting ($1,234.56)</li>
                <li>📈 Percentage calculations</li>
                <li>🔢 Additional context/stats</li>
                <li>📊 Comparisons vs average/target</li>
                <li>🏆 Custom branding/styling</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 4: Animated -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="animatedData" :options="animatedOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>animations object:</strong> Control timing and effects</li>
            <li><strong>duration:</strong> Length in milliseconds</li>
            <li><strong>easing:</strong> Animation curve (bounce, elastic, etc.)</li>
            <li><strong>from/to:</strong> Start and end values</li>
          </ul>
          <div class="code-example">
            <strong>Easing Options:</strong>
            <code>easeInOutBounce</code> → Bouncy<br>
            <code>easeOutElastic</code> → Spring-like<br>
            <code>easeInOutQuad</code> → Smooth curve<br>
            <small>Refresh page to see animation!</small>
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('animated')">
              {{ expandedPanels.animated ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.animated" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

const animatedData = ref({
  labels: ['Product A', 'Product B', 'Product C', 'Product D', 'Product E'],
  datasets: [{
    label: 'Sales Performance',
    data: [85, 92, 78, 96, 88],
    backgroundColor: [
      '#ef4444',
      '#f59e0b',
      '#10b981',
      '#3b82f6',
      '#8b5cf6'
    ]
  }]
})

const animatedOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Animated Chart',
      font: { size: 16 }
    },
    legend: {
      display: false
    }
  },
  animations: {
    tension: {
      duration: 2000,
      easing: 'easeInOutBounce',
      from: 0,
      to: 0.4,
      loop: false
    },
    y: {
      duration: 1500,
      easing: 'easeOutElastic',
      from: 0
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bar :data="animatedData" :options="animatedOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Animation Options</h4>
              <pre><code>animations: {
  // Animate specific property
  y: {
    duration: 1500,      // Milliseconds
    easing: 'easeOutElastic',
    from: 0              // Start value
  },
  
  // Multiple animations
  x: {
    duration: 1000,
    easing: 'linear'
  },
  radius: {
    duration: 2000,
    easing: 'easeInOutBounce'
  }
}

// Easing functions
easing: 'linear'              // Constant speed
easing: 'easeInQuad'          // Accelerate
easing: 'easeOutQuad'         // Decelerate
easing: 'easeInOutQuad'       // Smooth S-curve
easing: 'easeInOutBounce'     // Bouncy
easing: 'easeOutElastic'      // Spring effect
easing: 'easeInOutBack'       // Overshoot

// Disable animation
animations: false</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>🎉 Dashboard initial load effect</li>
                <li>👀 Drawing user attention</li>
                <li>📊 Data reveal presentations</li>
                <li>🎮 Gamified interfaces</li>
                <li>⚠️ Use sparingly - can be distracting!</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 5: Logarithmic -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="logData" :options="logOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>type: 'logarithmic':</strong> For exponential data</li>
            <li><strong>Use case:</strong> When values span multiple magnitudes</li>
            <li><strong>Example:</strong> 10 to 100,000 on same chart</li>
            <li><strong>Benefit:</strong> See patterns in exponential growth</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>scales.y.type: 'logarithmic'</code><br>
            Perfect for: viral growth, compound interest, earthquakes
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('logarithmic')">
              {{ expandedPanels.logarithmic ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.logarithmic" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Line } from 'vue-chartjs'

const logData = ref({
  labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
  datasets: [{
    label: 'Exponential Growth',
    data: [10, 50, 250, 1200, 6000, 30000, 150000],
    borderColor: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    fill: true,
    tension: 0.4
  }]
})

const logOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Logarithmic Scale Chart - Viral Growth',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      type: 'logarithmic',  // KEY: Logarithmic scale
      ticks: {
        callback: (value) => {
          if (value === 10 || value === 100 || value === 1000 ||
              value === 10000 || value === 100000) {
            return value.toLocaleString()
          }
          return ''
        }
      }
    },
    x: {
      grid: { display: false }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Line :data="logData" :options="logOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Logarithmic Scale</h4>
              <pre><code>// Enable logarithmic scale
scales: {
  y: {
    type: 'logarithmic',  // Instead of 'linear'
    min: 1,               // Start at 1 (log of 0 = -∞)
    max: 1000000
  }
}

// When to use:
// - Data spans multiple orders of magnitude
// - Example: 10 to 100,000 (factor of 10,000)
// - Exponential growth patterns
// - Percentage changes are important

// Custom tick formatting
ticks: {
  callback: (value) => {
    // Only show major ticks (10, 100, 1000, etc.)
    const log = Math.log10(value)
    if (log === Math.floor(log)) {
      return value.toLocaleString()
    }
    return ''
  }
}

// Common mistakes:
// ❌ Don't use with zero or negative values
// ❌ Don't use for linear data (looks confusing)
// ✅ Perfect for: viral growth, compound interest, earthquakes</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📈 Viral/exponential growth (user signups)</li>
                <li>💰 Compound interest calculations</li>
                <li>🌍 Earthquake magnitude (Richter scale)</li>
                <li>🔊 Sound levels (decibels)</li>
                <li>🐦 Population growth models</li>
                <li>📊 Stock market long-term trends</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 6: Time Series -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="timeSeriesData" :options="timeSeriesOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>type: 'time':</strong> Proper date handling</li>
            <li><strong>Date objects:</strong> Use timestamps or Date objects</li>
            <li><strong>time.unit:</strong> 'day', 'week', 'month', 'year'</li>
            <li><strong>displayFormats:</strong> How to show dates</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>scales.x.type: 'time'</code><br>
            <code>time.unit: 'day'</code> → Group by day<br>
            <code>data: [{x: Date, y: value}, ...]</code>
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('timeSeries')">
              {{ expandedPanels.timeSeries ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.timeSeries" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs chartjs-adapter-date-fns date-fns
# or
pnpm add chart.js vue-chartjs chartjs-adapter-date-fns date-fns

# Note: chartjs-adapter-date-fns is REQUIRED for time scales</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Line } from 'vue-chartjs'
import 'chartjs-adapter-date-fns'  // REQUIRED for time scale

const timeSeriesData = ref({
  datasets: [{
    label: 'Daily Temperature',
    data: [
      { x: new Date('2024-01-01'), y: 18 },
      { x: new Date('2024-01-02'), y: 22 },
      { x: new Date('2024-01-03'), y: 20 },
      { x: new Date('2024-01-04'), y: 25 },
      { x: new Date('2024-01-05'), y: 23 },
      { x: new Date('2024-01-06'), y: 27 },
      { x: new Date('2024-01-07'), y: 24 }
    ],
    borderColor: '#ef4444',
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    fill: true,
    tension: 0.4
  }]
})

const timeSeriesOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Time Series Chart - Temperature Tracking',
      font: { size: 16 }
    }
  },
  scales: {
    x: {
      type: 'time',  // KEY: Time scale
      time: {
        unit: 'day',
        displayFormats: {
          day: 'MMM dd'
        }
      },
      title: {
        display: true,
        text: 'Date'
      }
    },
    y: {
      title: {
        display: true,
        text: 'Temperature (°C)'
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Line :data="timeSeriesData" :options="timeSeriesOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Time Scale Configuration</h4>
              <pre><code>// REQUIRED: Install date adapter
import 'chartjs-adapter-date-fns'

// Data format (Date objects)
data: [
  { x: new Date('2024-01-01'), y: 100 },
  { x: new Date('2024-01-02'), y: 120 }
]

// Or timestamps
data: [
  { x: 1704067200000, y: 100 },
  { x: 1704153600000, y: 120 }
]

// Time scale configuration
scales: {
  x: {
    type: 'time',
    time: {
      unit: 'day',        // day, week, month, quarter, year
      stepSize: 1,        // Show every day
      displayFormats: {
        day: 'MMM dd',    // Jan 01
        week: 'MMM dd',
        month: 'MMM yyyy', // Jan 2024
        year: 'yyyy'       // 2024
      }
    },
    min: new Date('2024-01-01'),  // Start date
    max: new Date('2024-12-31')   // End date
  }
}

// Available time units:
unit: 'millisecond'
unit: 'second'
unit: 'minute'
unit: 'hour'
unit: 'day'
unit: 'week'
unit: 'month'
unit: 'quarter'
unit: 'year'</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📅 Time-based analytics dashboards</li>
                <li>📈 Stock price tracking</li>
                <li>🌡️ Temperature/weather data</li>
                <li>📊 Sales trends over time</li>
                <li>💙 Health metrics (heart rate, steps)</li>
                <li>💻 Server performance monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pro Tips -->
    <div class="reference-card">
      <h2>🎓 Pro Tips for Advanced Charts</h2>
      <div class="tips-grid">
        <div class="tip-item">
          <div class="tip-number">1</div>
          <strong>Use Gradients Sparingly</strong>
          <p>Too many gradients can look busy. Use for emphasis on key metrics.</p>
        </div>
        <div class="tip-item">
          <div class="tip-number">2</div>
          <strong>Mix Chart Types Wisely</strong>
          <p>Ensure different types make sense together (e.g., actual bars + target line).</p>
        </div>
        <div class="tip-item">
          <div class="tip-number">3</div>
          <strong>Custom Tooltips Add Value</strong>
          <p>Show calculations, comparisons, or context users can't see from chart alone.</p>
        </div>
        <div class="tip-item">
          <div class="tip-number">4</div>
          <strong>Animations on Load Only</strong>
          <p>Don't animate on every data update - it's distracting. Animate once on mount.</p>
        </div>
        <div class="tip-item">
          <div class="tip-number">5</div>
          <strong>Log Scale for Huge Ranges</strong>
          <p>If max value is 1000x min value, use logarithmic scale.</p>
        </div>
        <div class="tip-item">
          <div class="tip-number">6</div>
          <strong>Time Series Need Timezones</strong>
          <p>Be careful with UTC vs local time. Use consistent timezone throughout.</p>
        </div>
      </div>
    </div>

    <!-- Next Level -->
    <div class="next-level-card">
      <h2>🎯 You've Mastered the Advanced Level!</h2>
      <p>You now know how to create professional, interactive charts with:</p>
      <ul>
        <li>✅ Beautiful gradients and modern styling</li>
        <li>✅ Mixed chart types for complex data</li>
        <li>✅ Rich, informative custom tooltips</li>
        <li>✅ Engaging animations and transitions</li>
        <li>✅ Specialized scales for any data type</li>
        <li>✅ Proper time series handling</li>
      </ul>
      <p><strong>Next:</strong> Apply these to real-world scenarios in the Examples section!</p>
    </div>
  </div>
</template>

<style scoped>
.page {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}

.page-title {
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 12px;
  color: #1f2937;
}

.page-description {
  font-size: 16px;
  color: #6b7280;
  margin-bottom: 32px;
  line-height: 1.6;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(600px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.chart-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  border: 1px solid #e5e7eb;
}

.chart-content {
  height: 350px;
  margin-bottom: 20px;
}

.chart-doc {
  border-top: 2px solid #e5e7eb;
  padding-top: 16px;
}

.chart-doc h3 {
  font-size: 18px;
  margin-bottom: 12px;
  color: #8b5cf6;
}

.chart-doc ul {
  margin: 0 0 16px 20px;
  line-height: 1.8;
}

.chart-doc li {
  margin-bottom: 8px;
  color: #4b5563;
}

.code-example {
  background: #f3f4f6;
  padding: 12px;
  border-radius: 6px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.8;
}

.code-example code {
  background: #ede9fe;
  padding: 2px 6px;
  border-radius: 3px;
  color: #6b21a8;
  font-weight: 600;
}

.reference-card {
  background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.reference-card h2 {
  margin-bottom: 24px;
  font-size: 24px;
  text-align: center;
}

.tips-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.tip-item {
  background: rgba(255,255,255,0.15);
  padding: 20px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.tip-number {
  width: 40px;
  height: 40px;
  background: rgba(255,255,255,0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 12px;
}

.tip-item strong {
  display: block;
  font-size: 16px;
  margin-bottom: 8px;
}

.tip-item p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;
}

.next-level-card {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  text-align: center;
}

.next-level-card h2 {
  font-size: 28px;
  margin-bottom: 16px;
}

.next-level-card p {
  font-size: 16px;
  margin-bottom: 16px;
  line-height: 1.6;
}

.next-level-card ul {
  list-style: none;
  padding: 0;
  margin: 20px 0;
  display: inline-block;
  text-align: left;
}

.next-level-card li {
  font-size: 16px;
  margin-bottom: 8px;
  line-height: 1.6;
}

/* Code Panel Styles */
.code-panel {
  margin-top: 20px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}

.code-toggle {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  text-align: left;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;
}

.code-toggle:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.code-content {
  padding: 24px;
  background: #f9fafb;
  animation: slideDown 0.3s ease;
  max-height: 600px;
  overflow-y: auto;
}

@keyframes slideDown {
  from {
    opacity: 0;
    max-height: 0;
  }
  to {
    opacity: 1;
    max-height: 600px;
  }
}

.code-content h4 {
  color: #1f2937;
  margin-top: 24px;
  margin-bottom: 12px;
  font-size: 18px;
  font-weight: 700;
  border-bottom: 2px solid #667eea;
  padding-bottom: 8px;
}

.code-content h4:first-child {
  margin-top: 0;
}

.code-content pre {
  background: #1f2937;
  color: #f3f4f6;
  padding: 16px;
  border-radius: 6px;
  overflow-x: auto;
  margin: 12px 0;
  border-left: 4px solid #667eea;
}

.code-content code {
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 14px;
  line-height: 1.6;
}

.code-content ul {
  list-style: none;
  padding-left: 0;
  margin: 12px 0;
}

.code-content ul li {
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
  line-height: 1.6;
  color: #374151;
}

.code-content ul li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #10b981;
  font-weight: bold;
}
</style>
