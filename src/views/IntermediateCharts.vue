<script setup lang="ts">
// ============================================
// INTERMEDIATE CHARTS - LEVEL 2
// ============================================
// More complex configurations with multiple datasets,
// stacked charts, and advanced styling options

import { ref } from 'vue'
import { Line, Bar, Radar, Bubble, Scatter } from 'vue-chartjs'

// Track which code panels are expanded
const expandedPanels = ref<Record<string, boolean>>({
  multiLine: false,
  stackedBar: false,
  area: false,
  groupedBar: false,
  radar: false,
  scatter: false
})

const togglePanel = (panel: string) => {
  expandedPanels.value[panel] = !expandedPanels.value[panel]
}

// ============================================
// EXAMPLE 1: MULTI-DATASET LINE CHART
// ============================================
// Compare multiple data series on one chart
// USE CASE: Compare sales across years, multiple products, etc.

const multiLineData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: '2024 Revenue',
      data: [300, 350, 320, 380, 420, 450],
      borderColor: '#3b82f6',        // Blue line
      backgroundColor: '#3b82f6',
      tension: 0.4,                   // Smooth curve
      fill: false                     // Don't fill under line
    },
    {
      label: '2025 Revenue',
      data: [320, 380, 360, 420, 480, 520],
      borderColor: '#10b981',        // Green line
      backgroundColor: '#10b981',
      tension: 0.4,
      fill: false
    },
    {
      label: '2023 Revenue',
      data: [280, 310, 290, 340, 380, 400],
      borderColor: '#f59e0b',        // Orange line
      backgroundColor: '#f59e0b',
      tension: 0.4,
      fill: false,
      borderDash: [5, 5]             // Dashed line (5px dash, 5px gap)
    }
  ]
})

const multiLineOptions = ref({
  responsive: true,
  interaction: {
    mode: 'index' as const,          // Show all datasets when hovering
    intersect: false
  },
  plugins: {
    title: {
      display: true,
      text: '📈 Example 1: Multi-Dataset Line Chart - Revenue Comparison',
      font: { size: 16 }
    },
    legend: {
      display: true,
      position: 'top' as const
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return '$' + value + 'K'   // Format as currency
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 2: STACKED BAR CHART
// ============================================
// Bars stacked on top of each other to show composition
// USE CASE: Show part-to-whole over multiple categories

const stackedBarData = ref({
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  datasets: [
    {
      label: 'Product A',
      data: [50, 60, 70, 65],
      backgroundColor: '#3b82f6',
      stack: 'Stack 0'               // All datasets with same stack name will stack
    },
    {
      label: 'Product B',
      data: [40, 45, 50, 55],
      backgroundColor: '#10b981',
      stack: 'Stack 0'
    },
    {
      label: 'Product C',
      data: [30, 35, 40, 45],
      backgroundColor: '#f59e0b',
      stack: 'Stack 0'
    }
  ]
})

const stackedBarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📊 Example 2: Stacked Bar Chart - Quarterly Product Sales',
      font: { size: 16 }
    },
    tooltip: {
      mode: 'index' as const         // Show all products at once
    }
  },
  scales: {
    x: {
      stacked: true                  // Enable stacking on X-axis
    },
    y: {
      stacked: true,                 // Enable stacking on Y-axis
      beginAtZero: true
    }
  }
})

// ============================================
// EXAMPLE 3: AREA CHART (Filled Line)
// ============================================
// Line chart with filled area underneath
// USE CASE: Show volume/magnitude over time

const areaData = ref({
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
  datasets: [
    {
      label: 'Website Traffic',
      data: [1200, 1900, 1500, 2100, 2400, 2200],
      fill: true,                    // Fill area under line
      backgroundColor: 'rgba(59, 130, 246, 0.2)',  // Transparent blue
      borderColor: '#3b82f6',
      tension: 0.4,
      pointRadius: 5,                // Show data points
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#fff',
      pointBorderWidth: 2,
      pointHoverRadius: 7            // Bigger on hover
    }
  ]
})

const areaOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📉 Example 3: Area Chart - Website Traffic',
      font: { size: 16 }
    },
    filler: {
      propagate: false               // How the fill propagates
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
})

// ============================================
// EXAMPLE 4: GROUPED BAR CHART
// ============================================
// Multiple bars side-by-side for easy comparison
// USE CASE: Compare multiple metrics across categories

const groupedBarData = ref({
  labels: ['Store A', 'Store B', 'Store C', 'Store D'],
  datasets: [
    {
      label: 'Morning Sales',
      data: [45, 52, 48, 55],
      backgroundColor: '#f59e0b',
      borderRadius: 4
    },
    {
      label: 'Afternoon Sales',
      data: [68, 75, 71, 78],
      backgroundColor: '#3b82f6',
      borderRadius: 4
    },
    {
      label: 'Evening Sales',
      data: [82, 88, 85, 92],
      backgroundColor: '#8b5cf6',
      borderRadius: 4
    }
  ]
})

const groupedBarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📊 Example 4: Grouped Bar Chart - Sales by Time Period',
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
// EXAMPLE 5: RADAR CHART
// ============================================
// Compare multiple variables on a spider web
// USE CASE: Skills assessment, product comparison, performance metrics

const radarData = ref({
  labels: ['Speed', 'Reliability', 'Comfort', 'Safety', 'Efficiency', 'Design'],
  datasets: [
    {
      label: 'Car Model A',
      data: [85, 90, 75, 95, 70, 88],
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: '#3b82f6',
      borderWidth: 2,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#3b82f6'
    },
    {
      label: 'Car Model B',
      data: [75, 85, 90, 80, 85, 92],
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
      borderColor: '#10b981',
      borderWidth: 2,
      pointBackgroundColor: '#10b981',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#10b981'
    }
  ]
})

const radarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🕸️ Example 5: Radar Chart - Product Comparison',
      font: { size: 16 }
    }
  },
  scales: {
    r: {
      min: 0,
      max: 100,
      ticks: {
        stepSize: 20                 // 0, 20, 40, 60, 80, 100
      }
    }
  }
})

// ============================================
// EXAMPLE 6: SCATTER PLOT
// ============================================
// Show relationship between two variables
// USE CASE: Correlation analysis, distribution patterns

const scatterData = ref({
  datasets: [
    {
      label: 'Product Category A',
      data: [
        { x: 10, y: 20 },
        { x: 15, y: 25 },
        { x: 20, y: 30 },
        { x: 25, y: 35 },
        { x: 30, y: 42 },
        { x: 35, y: 48 },
        { x: 40, y: 55 }
      ],
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
      pointRadius: 6
    },
    {
      label: 'Product Category B',
      data: [
        { x: 12, y: 30 },
        { x: 18, y: 35 },
        { x: 22, y: 32 },
        { x: 28, y: 38 },
        { x: 32, y: 45 },
        { x: 38, y: 52 }
      ],
      backgroundColor: '#10b981',
      borderColor: '#10b981',
      pointRadius: 6
    }
  ]
})

const scatterOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📍 Example 6: Scatter Plot - Price vs Sales Correlation',
      font: { size: 16 }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return `Price: $${context.parsed.x}, Sales: ${context.parsed.y}`
        }
      }
    }
  },
  scales: {
    x: {
      title: {
        display: true,
        text: 'Price ($)'
      }
    },
    y: {
      title: {
        display: true,
        text: 'Units Sold'
      }
    }
  }
})
</script>

<template>
  <div class="page">
    <h1 class="page-title">🎓 Level 2: Intermediate Charts</h1>
    <p class="page-description">
      Ready to level up? These charts use multiple datasets, stacking, and advanced configurations.
      <strong>Great for real-world data visualization!</strong>
    </p>

    <div class="charts-grid">
      <!-- Example 1: Multi-Dataset Line -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="multiLineData" :options="multiLineOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Multiple datasets:</strong> Compare 2+ data series</li>
            <li><strong>borderDash:</strong> Create dashed/dotted lines [dash, gap]</li>
            <li><strong>interaction.mode: 'index':</strong> Show all at once</li>
            <li><strong>Custom tick formatting:</strong> Add $ or % symbols</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>borderDash: [5, 5]</code> → Dashed line<br>
            <code>interaction.mode: 'index'</code> → Hover shows all datasets<br>
            <code>ticks.callback</code> → Format Y-axis labels
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('multiLine')">
              {{ expandedPanels.multiLine ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.multiLine" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Line } from 'vue-chartjs'

const multiLineData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: '2024 Revenue',
      data: [50, 75, 60, 90, 110, 130],
      borderColor: '#3b82f6',
      backgroundColor: '#3b82f6',
      tension: 0.4,
      borderDash: [5, 5]  // Dashed line
    },
    {
      label: '2025 Revenue',
      data: [60, 85, 75, 105, 125, 145],
      borderColor: '#10b981',
      backgroundColor: '#10b981',
      tension: 0.4
    },
    {
      label: '2023 Revenue',
      data: [40, 65, 55, 80, 95, 115],
      borderColor: '#f59e0b',
      backgroundColor: '#f59e0b',
      tension: 0.4
    }
  ]
})

const multiLineOptions = ref({
  responsive: true,
  interaction: {
    mode: 'index',  // Show all datasets at X position
    intersect: false
  },
  plugins: {
    title: {
      display: true,
      text: 'Multi-Dataset Line Chart',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (value) => '$' + value + 'K'
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Line :data="multiLineData" :options="multiLineOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Multi-Dataset Tips</h4>
              <pre><code>// Different line styles
borderDash: [5, 5]        // Dashed
borderDash: [10, 5, 2, 5] // Complex pattern
borderWidth: 3            // Thicker lines

// Fill between lines
fill: '+1'                // Fill to next dataset
fill: 'origin'            // Fill to axis

// Interaction modes
mode: 'index'             // All datasets at X
mode: 'nearest'           // Closest point
mode: 'point'             // Exact point only

// Custom tick formatting
ticks: {
  callback: (val) => '$' + val + 'K'
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Year-over-year comparisons</li>
                <li>📈 Multiple product performance</li>
                <li>🌍 Regional data comparison</li>
                <li>💰 Budget vs Actual vs Forecast</li>
                <li>📉 A/B test results over time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 2: Stacked Bar -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="stackedBarData" :options="stackedBarOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>stack property:</strong> Group datasets to stack together</li>
            <li><strong>scales.x.stacked:</strong> Enable X-axis stacking</li>
            <li><strong>scales.y.stacked:</strong> Enable Y-axis stacking</li>
            <li><strong>Use case:</strong> Show composition over time/categories</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>stack: 'Stack 0'</code> → Groups datasets<br>
            <code>scales.x.stacked: true</code> → Enable stacking<br>
            <code>scales.y.stacked: true</code> → Stack Y values
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('stackedBar')">
              {{ expandedPanels.stackedBar ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.stackedBar" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

const stackedBarData = ref({
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  datasets: [
    {
      label: 'Online Sales',
      data: [150, 200, 180, 220],
      backgroundColor: '#3b82f6',
      stack: 'Stack 0'
    },
    {
      label: 'In-Store Sales',
      data: [100, 120, 110, 140],
      backgroundColor: '#10b981',
      stack: 'Stack 0'
    },
    {
      label: 'Wholesale',
      data: [80, 90, 85, 100],
      backgroundColor: '#f59e0b',
      stack: 'Stack 0'
    }
  ]
})

const stackedBarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Stacked Bar Chart - Sales Channels',
      font: { size: 16 }
    }
  },
  scales: {
    x: {
      stacked: true  // Enable X-axis stacking
    },
    y: {
      stacked: true,  // Enable Y-axis stacking
      beginAtZero: true
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bar :data="stackedBarData" :options="stackedBarOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Stacking Options</h4>
              <pre><code>// Enable stacking
scales: {
  x: { stacked: true },
  y: { stacked: true }
}

// 100% stacked (percentage)
scales: {
  y: {
    stacked: true,
    max: 100,
    ticks: {
      callback: (value) => value + '%'
    }
  }
}

// Mixed stacking groups
datasets: [
  { stack: 'stack1', ... },  // Group 1
  { stack: 'stack1', ... },  // Group 1
  { stack: 'stack2', ... }   // Group 2 (separate)
]</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Revenue breakdown by channel</li>
                <li>📈 Market share over time</li>
                <li>💼 Budget allocation tracking</li>
                <li>🌍 Regional contribution</li>
                <li>👥 Team performance comparison</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 3: Area Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="areaData" :options="areaOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>fill: true:</strong> Creates area chart from line</li>
            <li><strong>rgba() colors:</strong> Transparent fills (0.0-1.0 alpha)</li>
            <li><strong>Point styling:</strong> Customize dots on data points</li>
            <li><strong>pointHoverRadius:</strong> Interactive hover effects</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>fill: true</code> → Fill area under line<br>
            <code>backgroundColor: 'rgba(59,130,246,0.2)'</code> → Transparent<br>
            <code>pointRadius: 5</code> → Show data points
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('area')">
              {{ expandedPanels.area ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.area" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Line } from 'vue-chartjs'

const areaData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [{
    label: 'Website Traffic',
    data: [1200, 1900, 1500, 2100, 2500, 2800],
    fill: true,  // Fill area under line
    backgroundColor: 'rgba(59, 130, 246, 0.2)',  // Transparent blue
    borderColor: '#3b82f6',
    borderWidth: 2,
    tension: 0.4,
    pointRadius: 5,
    pointHoverRadius: 8,
    pointBackgroundColor: '#3b82f6',
    pointBorderColor: '#fff',
    pointBorderWidth: 2
  }]
})

const areaOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Area Chart - Website Traffic',
      font: { size: 16 }
    },
    legend: {
      display: true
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
  &lt;Line :data="areaData" :options="areaOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Area Chart Styling</h4>
              <pre><code>// Fill configuration
fill: true              // Fill to origin
fill: 'origin'          // Same as true
fill: '+1'              // Fill to next dataset
fill: '-1'              // Fill to previous dataset

// Transparency with rgba
backgroundColor: 'rgba(59, 130, 246, 0.2)'
// Format: rgba(red, green, blue, alpha)
// Alpha: 0.0 (transparent) to 1.0 (opaque)

// Point styling
pointRadius: 5                    // Normal size
pointHoverRadius: 8               // Hover size
pointBackgroundColor: '#3b82f6'   // Fill color
pointBorderColor: '#fff'          // Border color
pointBorderWidth: 2               // Border width

// Gradient fill (advanced)
const gradient = ctx.createLinearGradient(0, 0, 0, 400)
gradient.addColorStop(0, 'rgba(59, 130, 246, 0.4)')
gradient.addColorStop(1, 'rgba(59, 130, 246, 0.0)')
backgroundColor: gradient</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Website traffic trends</li>
                <li>📈 Stock price movements</li>
                <li>💰 Revenue growth visualization</li>
                <li>📉 Resource utilization over time</li>
                <li>🌡️ Temperature/weather data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 4: Grouped Bar -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="groupedBarData" :options="groupedBarOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Default behavior:</strong> Multiple datasets = grouped bars</li>
            <li><strong>borderRadius:</strong> Round bar corners for modern look</li>
            <li><strong>Color coordination:</strong> Use distinct colors per dataset</li>
            <li><strong>Use case:</strong> Compare metrics side-by-side</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>Multiple datasets without stack</code> → Grouped bars<br>
            <code>borderRadius: 4</code> → Rounded corners
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('groupedBar')">
              {{ expandedPanels.groupedBar ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.groupedBar" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

const groupedBarData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [
    {
      label: 'Product A',
      data: [65, 78, 90, 81, 95],
      backgroundColor: '#3b82f6',
      borderRadius: 4
    },
    {
      label: 'Product B',
      data: [55, 68, 75, 71, 85],
      backgroundColor: '#10b981',
      borderRadius: 4
    },
    {
      label: 'Product C',
      data: [45, 58, 60, 61, 70],
      backgroundColor: '#f59e0b',
      borderRadius: 4
    }
  ]
})

const groupedBarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Grouped Bar Chart - Product Comparison',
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
  &lt;Bar :data="groupedBarData" :options="groupedBarOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Grouped Bar Styling</h4>
              <pre><code>// Grouped (default when NOT stacked)
// Multiple datasets automatically group side-by-side

// Bar appearance
borderRadius: 4              // Rounded corners
borderWidth: 2               // Bar border thickness
borderColor: '#fff'          // Bar border color

// Spacing between bars
barPercentage: 0.8          // Bar width (0-1)
categoryPercentage: 0.9     // Category width (0-1)

// Individual bar colors
backgroundColor: [
  '#3b82f6',  // Bar 1 color
  '#10b981',  // Bar 2 color
  '#f59e0b'   // Bar 3 color
]

// Modern glass effect
backgroundColor: 'rgba(59, 130, 246, 0.8)'
borderWidth: 2
borderColor: '#3b82f6'</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Product sales comparison</li>
                <li>📈 Department performance</li>
                <li>💰 Monthly revenue by product</li>
                <li>🌍 Regional metrics side-by-side</li>
                <li>👥 Team productivity comparison</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 5: Radar Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Radar :data="radarData" :options="radarOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Radar/Spider chart:</strong> Compare multiple dimensions</li>
            <li><strong>scales.r:</strong> Radial scale configuration</li>
            <li><strong>min/max:</strong> Set scale boundaries</li>
            <li><strong>Use case:</strong> Skills, features, performance metrics</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>scales.r.min: 0</code> → Minimum value<br>
            <code>scales.r.max: 100</code> → Maximum value<br>
            <code>scales.r.ticks.stepSize: 20</code> → Grid spacing
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('radar')">
              {{ expandedPanels.radar ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.radar" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Radar } from 'vue-chartjs'

const radarData = ref({
  labels: ['Speed', 'Reliability', 'Comfort', 'Safety', 'Efficiency', 'Style'],
  datasets: [
    {
      label: 'Product A',
      data: [90, 85, 70, 95, 80, 88],
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      borderColor: '#3b82f6',
      borderWidth: 2,
      pointBackgroundColor: '#3b82f6',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#3b82f6'
    },
    {
      label: 'Product B',
      data: [75, 90, 85, 80, 90, 75],
      backgroundColor: 'rgba(16, 185, 129, 0.2)',
      borderColor: '#10b981',
      borderWidth: 2,
      pointBackgroundColor: '#10b981',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#10b981'
    }
  ]
})

const radarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Radar Chart - Product Comparison',
      font: { size: 16 }
    }
  },
  scales: {
    r: {
      min: 0,
      max: 100,
      beginAtZero: true,
      ticks: {
        stepSize: 20
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Radar :data="radarData" :options="radarOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Radar Styling</h4>
              <pre><code>// Fill and transparency
backgroundColor: 'rgba(59, 130, 246, 0.2)'
fill: true

// Line styling
borderWidth: 3
borderDash: [5, 5]  // Dashed border

// Point styling
pointRadius: 5
pointHoverRadius: 8
pointBackgroundColor: '#3b82f6'
pointBorderColor: '#fff'
pointBorderWidth: 2

// Scale configuration
scales: {
  r: {
    min: 0,
    max: 100,
    beginAtZero: true,
    ticks: {
      stepSize: 20,
      backdropColor: 'transparent'
    },
    grid: {
      color: '#e5e7eb'
    },
    angleLines: {
      color: '#e5e7eb'
    }
  }
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Product feature comparison</li>
                <li>🎮 Game character stats</li>
                <li>👤 Skills assessment/360 reviews</li>
                <li>🏆 Sports player analysis</li>
                <li>📈 Multi-dimensional performance</li>
                <li>🔬 Scientific multi-variable data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 6: Scatter Plot -->
      <div class="chart-card">
        <div class="chart-content">
          <Scatter :data="scatterData" :options="scatterOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>X-Y coordinate data:</strong> {x: value, y: value} format</li>
            <li><strong>scales.x/y.title:</strong> Add axis labels</li>
            <li><strong>Custom tooltips:</strong> Format hover information</li>
            <li><strong>Use case:</strong> Correlations, distributions, outliers</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>data: [{x: 10, y: 20}, ...]</code> → Coordinate pairs<br>
            <code>scales.x.title.text</code> → X-axis label<br>
            <code>tooltip.callbacks.label</code> → Custom tooltip
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('scatter')">
              {{ expandedPanels.scatter ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.scatter" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Scatter } from 'vue-chartjs'

const scatterData = ref({
  datasets: [
    {
      label: 'Product Category A',
      data: [
        { x: 10, y: 20 },
        { x: 15, y: 25 },
        { x: 20, y: 30 },
        { x: 25, y: 35 },
        { x: 30, y: 42 },
        { x: 35, y: 48 },
        { x: 40, y: 55 }
      ],
      backgroundColor: '#3b82f6',
      borderColor: '#3b82f6',
      pointRadius: 6,
      pointHoverRadius: 8
    },
    {
      label: 'Product Category B',
      data: [
        { x: 12, y: 30 },
        { x: 18, y: 35 },
        { x: 22, y: 32 },
        { x: 28, y: 38 },
        { x: 32, y: 45 },
        { x: 38, y: 52 }
      ],
      backgroundColor: '#10b981',
      borderColor: '#10b981',
      pointRadius: 6,
      pointHoverRadius: 8
    }
  ]
})

const scatterOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Scatter Plot - Price vs Sales Correlation',
      font: { size: 16 }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return `Price: $${context.parsed.x}, Sales: ${context.parsed.y}`
        }
      }
    }
  },
  scales: {
    x: {
      type: 'linear',
      position: 'bottom',
      title: {
        display: true,
        text: 'Price ($)'
      }
    },
    y: {
      title: {
        display: true,
        text: 'Sales (Units)'
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Scatter :data="scatterData" :options="scatterOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Scatter Options</h4>
              <pre><code>// Data format (X-Y pairs)
data: [
  { x: 10, y: 20 },
  { x: 15, y: 25 }
]

// Point styling
pointRadius: 6                    // Point size
pointStyle: 'circle'              // circle, triangle, rect, etc.
pointBackgroundColor: '#3b82f6'   // Fill color
pointBorderWidth: 2               // Border thickness

// Show trend line (optional)
showLine: true                    // Connect points
tension: 0                        // Straight line

// Scale types
scales: {
  x: {
    type: 'linear',         // or 'logarithmic'
    min: 0,
    max: 100
  }
}

// Custom tooltips
tooltip: {
  callbacks: {
    label: (context) => {
      return `X: ${context.parsed.x}, Y: ${context.parsed.y}`
    }
  }
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Correlation analysis</li>
                <li>🔬 Scientific data plotting</li>
                <li>📈 Regression analysis</li>
                <li>💰 Price vs Sales relationships</li>
                <li>🎯 Distribution patterns</li>
                <li>📉 Outlier detection</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Key Techniques Summary -->
    <div class="reference-card">
      <h2>🔑 Key Techniques at This Level</h2>
      <div class="techniques-grid">
        <div class="technique-item">
          <div class="technique-icon">📊</div>
          <strong>Multiple Datasets</strong>
          <p>Compare 2+ series on same chart for side-by-side analysis</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📚</div>
          <strong>Stacking</strong>
          <p>Show composition and total in one visualization</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">🎨</div>
          <strong>Transparency</strong>
          <p>Use rgba() for overlapping elements without hiding data</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">✏️</div>
          <strong>Custom Formatting</strong>
          <p>Add $ % or other symbols to axis labels</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">🕸️</div>
          <strong>Radial Charts</strong>
          <p>Compare multiple dimensions in circular layout</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📍</div>
          <strong>Coordinate Data</strong>
          <p>Plot X-Y pairs to show relationships</p>
        </div>
      </div>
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
  color: #10b981;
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
  background: #dcfce7;
  padding: 2px 6px;
  border-radius: 3px;
  color: #166534;
  font-weight: 600;
}

.reference-card {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  margin-top: 32px;
}

.reference-card h2 {
  margin-bottom: 24px;
  font-size: 24px;
  text-align: center;
}

.techniques-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.technique-item {
  background: rgba(255,255,255,0.15);
  padding: 20px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
  text-align: center;
}

.technique-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.technique-item strong {
  display: block;
  font-size: 18px;
  margin-bottom: 8px;
}

.technique-item p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;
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

