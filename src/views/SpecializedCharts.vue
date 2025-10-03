<script setup lang="ts">
// ============================================
// SPECIALIZED CHARTS - LEVEL 4
// ============================================
// Advanced and specialized chart types for unique use cases
// Includes Bubble charts and other complex visualizations

import { ref } from 'vue'
import { Bubble, Chart, Line, Bar } from 'vue-chartjs'

// Track which code panels are expanded
const expandedPanels = ref<Record<string, boolean>>({
  bubble: false,
  multiAxis: false,
  stacked100: false,
  stepped: false,
  waterfall: false,
  combo: false
})

const togglePanel = (panel: string) => {
  expandedPanels.value[panel] = !expandedPanels.value[panel]
}

// ============================================
// EXAMPLE 1: BUBBLE CHART
// ============================================
// Shows 3 dimensions: X, Y, and size (radius)
// USE CASE: Portfolio analysis, market positioning, resource allocation

const bubbleData = ref({
  datasets: [
    {
      label: 'Product A',
      // Each bubble: { x: horizontal position, y: vertical position, r: radius (size) }
      data: [
        { x: 20, y: 30, r: 15 },   // r = radius in pixels
        { x: 40, y: 50, r: 10 },
        { x: 25, y: 55, r: 20 }
      ],
      backgroundColor: 'rgba(59, 130, 246, 0.6)',  // Blue with transparency
      borderColor: '#3b82f6',
      borderWidth: 2
    },
    {
      label: 'Product B',
      data: [
        { x: 60, y: 40, r: 25 },
        { x: 70, y: 60, r: 15 },
        { x: 50, y: 45, r: 12 }
      ],
      backgroundColor: 'rgba(16, 185, 129, 0.6)',  // Green
      borderColor: '#10b981',
      borderWidth: 2
    },
    {
      label: 'Product C',
      data: [
        { x: 30, y: 70, r: 18 },
        { x: 55, y: 75, r: 22 },
        { x: 45, y: 65, r: 14 }
      ],
      backgroundColor: 'rgba(245, 158, 11, 0.6)',  // Orange
      borderColor: '#f59e0b',
      borderWidth: 2
    }
  ]
})

const bubbleOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '💎 Example 1: Bubble Chart - Product Performance Matrix',
      font: { size: 16, weight: 'bold' as const }
    },
    tooltip: {
      callbacks: {
        // Customize tooltip to show all 3 dimensions
        label: function(context: any) {
          const label = context.dataset.label || ''
          const point = context.raw
          return `${label}: Risk ${point.x}, Return ${point.y}%, Market Size: ${point.r}M`
        }
      }
    }
  },
  scales: {
    x: {
      title: {
        display: true,
        text: 'Risk Level (Lower is Better)'
      },
      min: 0,
      max: 100
    },
    y: {
      title: {
        display: true,
        text: 'Return on Investment (%)'
      },
      min: 0,
      max: 100
    }
  }
})

// ============================================
// EXAMPLE 2: MULTI-AXIS CHART
// ============================================
// Two different Y-axes for different data scales
// USE CASE: Compare metrics with different units ($ vs %, count vs rate)

const multiAxisData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      type: 'bar' as const,
      label: 'Revenue ($1000s)',
      data: [120, 150, 180, 220, 260, 300],
      backgroundColor: '#3b82f6',
      yAxisID: 'y',              // Use left Y-axis
      order: 2
    },
    {
      type: 'line' as const,
      label: 'Profit Margin (%)',
      data: [15, 18, 22, 25, 28, 32],
      borderColor: '#10b981',
      backgroundColor: '#10b981',
      yAxisID: 'y1',             // Use right Y-axis
      tension: 0.4,
      borderWidth: 3,
      order: 1
    }
  ]
})

const multiAxisOptions = ref({
  responsive: true,
  interaction: {
    mode: 'index' as const,
    intersect: false
  },
  plugins: {
    title: {
      display: true,
      text: '📊📈 Example 2: Multi-Axis Chart - Revenue & Profit Margin',
      font: { size: 16, weight: 'bold' as const }
    }
  },
  scales: {
    y: {
      type: 'linear' as const,
      display: true,
      position: 'left' as const,
      title: {
        display: true,
        text: 'Revenue ($1000s)'
      },
      beginAtZero: true
    },
    y1: {
      type: 'linear' as const,
      display: true,
      position: 'right' as const,
      title: {
        display: true,
        text: 'Profit Margin (%)'
      },
      beginAtZero: true,
      grid: {
        drawOnChartArea: false    // Don't draw grid lines for right axis
      }
    }
  }
})

// ============================================
// EXAMPLE 3: STACKED 100% CHART
// ============================================
// Show percentage distribution over time
// USE CASE: Market share evolution, category breakdown as %

const stacked100Data = ref({
  labels: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024', 'Q2 2024'],
  datasets: [
    {
      label: 'Mobile',
      data: [45, 48, 52, 55, 58, 62],
      backgroundColor: '#3b82f6'
    },
    {
      label: 'Desktop',
      data: [40, 37, 33, 30, 27, 24],
      backgroundColor: '#10b981'
    },
    {
      label: 'Tablet',
      data: [15, 15, 15, 15, 15, 14],
      backgroundColor: '#f59e0b'
    }
  ]
})

const stacked100Options = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📱 Example 3: 100% Stacked Bar - Device Usage Over Time',
      font: { size: 16, weight: 'bold' as const }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return `${context.dataset.label}: ${context.parsed.y}%`
        }
      }
    }
  },
  scales: {
    x: {
      stacked: true
    },
    y: {
      stacked: true,
      min: 0,
      max: 100,
      ticks: {
        callback: function(value: any) {
          return value + '%'
        }
      },
      title: {
        display: true,
        text: 'Percentage (%)'
      }
    }
  }
})

// ============================================
// EXAMPLE 4: STEPPED LINE CHART
// ============================================
// Line moves in steps instead of smoothly
// USE CASE: Pricing tiers, inventory levels, stage-based processes

const steppedLineData = ref({
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
  datasets: [
    {
      label: 'Inventory Level',
      data: [100, 100, 80, 80, 60, 60, 40, 40],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      stepped: 'before' as const,  // 'before' | 'after' | 'middle' | true
      borderWidth: 3,
      tension: 0
    },
    {
      label: 'Reorder Point',
      data: [50, 50, 50, 50, 50, 50, 50, 50],
      borderColor: '#ef4444',
      borderWidth: 2,
      borderDash: [10, 5],
      fill: false,
      pointRadius: 0
    }
  ]
})

const steppedLineOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📦 Example 4: Stepped Line Chart - Inventory Management',
      font: { size: 16, weight: 'bold' as const }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      title: {
        display: true,
        text: 'Units in Stock'
      }
    }
  }
})

// ============================================
// EXAMPLE 5: WATERFALL CHART (Using Stacked Bars)
// ============================================
// Show cumulative effect of sequential values
// USE CASE: Financial analysis, cause-and-effect, budget breakdown

const waterfallData = ref({
  labels: ['Starting Balance', 'Q1 Income', 'Q1 Expenses', 'Q2 Income', 'Q2 Expenses', 'Ending Balance'],
  datasets: [
    {
      label: 'Invisible Base',
      data: [0, 1000, 1500, 1300, 1800, 0],
      backgroundColor: 'rgba(0, 0, 0, 0)'  // Transparent
    },
    {
      label: 'Change',
      data: [1000, 500, -200, 500, -300, 1500],
      backgroundColor: [
        '#6b7280',  // Gray for start
        '#10b981',  // Green for income
        '#ef4444',  // Red for expense
        '#10b981',  // Green for income
        '#ef4444',  // Red for expense
        '#3b82f6'   // Blue for end
      ]
    }
  ]
})

const waterfallOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '💰 Example 5: Waterfall Chart - Cash Flow Analysis',
      font: { size: 16, weight: 'bold' as const }
    },
    legend: {
      display: false  // Hide legend for cleaner look
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const value = context.parsed.y - context.parsed._stacks.y[0]
          return `Change: $${value}`
        }
      }
    }
  },
  scales: {
    x: {
      stacked: true
    },
    y: {
      stacked: true,
      beginAtZero: true,
      title: {
        display: true,
        text: 'Amount ($)'
      },
      ticks: {
        callback: function(value: any) {
          return '$' + value
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 6: COMBO BUBBLE & LINE CHART
// ============================================
// Advanced: Combine bubble chart with trend line
// USE CASE: Show data points AND overall trend

const comboBubbleData = ref({
  datasets: [
    {
      type: 'bubble' as const,
      label: 'Campaign Performance',
      data: [
        { x: 1000, y: 5.2, r: 10 },
        { x: 1500, y: 7.8, r: 15 },
        { x: 2000, y: 9.5, r: 12 },
        { x: 2500, y: 11.2, r: 18 },
        { x: 3000, y: 13.5, r: 20 },
        { x: 3500, y: 15.8, r: 16 },
        { x: 4000, y: 18.2, r: 14 }
      ],
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: '#3b82f6',
      borderWidth: 2
    },
    {
      type: 'line' as const,
      label: 'Trend Line',
      data: [
        { x: 1000, y: 5 },
        { x: 4000, y: 18 }
      ],
      borderColor: '#ef4444',
      borderWidth: 3,
      borderDash: [10, 5],
      fill: false,
      pointRadius: 0,
      tension: 0
    }
  ]
})

const comboBubbleOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🎯 Example 6: Combo Chart - Ad Spend vs ROI with Trend',
      font: { size: 16, weight: 'bold' as const }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          if (context.dataset.type === 'bubble') {
            const point = context.raw
            return `Spend: $${point.x}, ROI: ${point.y}%, Conversions: ${point.r * 10}`
          }
          return 'Trend Line'
        }
      }
    }
  },
  scales: {
    x: {
      type: 'linear' as const,
      title: {
        display: true,
        text: 'Ad Spend ($)'
      },
      min: 0,
      max: 5000
    },
    y: {
      title: {
        display: true,
        text: 'Return on Investment (%)'
      },
      min: 0,
      max: 20
    }
  }
})
</script>

<template>
  <div class="page">
    <h1 class="page-title">🎯 Specialized Charts</h1>
    <p class="page-description">
      Advanced and specialized chart types for unique visualization needs.
      <strong>Master these to handle any data visualization challenge!</strong>
    </p>

    <div class="charts-grid">
      <!-- Example 1: Bubble Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Bubble :data="bubbleData" :options="bubbleOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>3 Dimensions:</strong> x (horizontal), y (vertical), r (radius/size)</li>
            <li><strong>Data format:</strong> { x: 20, y: 30, r: 15 }</li>
            <li><strong>Transparency:</strong> Use rgba() to prevent overlap issues</li>
            <li><strong>Use case:</strong> Portfolio analysis, market quadrants, resource allocation</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>data: [{ x: 20, y: 30, r: 15 }]</code> → 3D data points<br>
            <code>backgroundColor: 'rgba(59, 130, 246, 0.6)'</code> → Semi-transparent
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('bubble')">
              {{ expandedPanels.bubble ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.bubble" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bubble } from 'vue-chartjs'

const bubbleData = ref({
  datasets: [
    {
      label: 'Product A',
      data: [
        { x: 20, y: 30, r: 15 },  // x, y coordinates + radius
        { x: 40, y: 50, r: 10 },
        { x: 25, y: 55, r: 20 }
      ],
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: '#3b82f6',
      borderWidth: 2
    },
    {
      label: 'Product B',
      data: [
        { x: 60, y: 40, r: 25 },
        { x: 70, y: 60, r: 15 },
        { x: 50, y: 45, r: 12 }
      ],
      backgroundColor: 'rgba(16, 185, 129, 0.6)',
      borderColor: '#10b981',
      borderWidth: 2
    }
  ]
})

const bubbleOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Bubble Chart - 3D Data Visualization',
      font: { size: 16 }
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const point = context.raw
          return `Risk: ${point.x}, Return: ${point.y}%, Size: ${point.r}M`
        }
      }
    }
  },
  scales: {
    x: {
      title: { display: true, text: 'Risk Level' },
      min: 0,
      max: 100
    },
    y: {
      title: { display: true, text: 'ROI (%)' },
      min: 0,
      max: 100
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bubble :data="bubbleData" :options="bubbleOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 3D Data Format</h4>
              <pre><code>// Each point has 3 dimensions
data: [
  { x: 20, y: 30, r: 15 },  // x = horizontal
                             // y = vertical
                             // r = radius (size)
]

// Size scaling
r: 15  // Direct pixel radius
// OR calculate from data:
r: Math.sqrt(value) * 2

// Transparency prevents overlap confusion
backgroundColor: 'rgba(59, 130, 246, 0.6)'  // 60% opacity</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>💼 Portfolio analysis (risk vs return vs investment size)</li>
                <li>📊 Market positioning (price vs quality vs market share)</li>
                <li>🎯 Resource allocation (effort vs impact vs budget)</li>
                <li>🌍 Geographic data (lat vs long vs population)</li>
                <li>📈 Performance matrix (efficiency vs output vs cost)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 2: Multi-Axis Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Chart type="bar" :data="multiAxisData" :options="multiAxisOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Multiple Y-axes:</strong> Compare different units ($ vs %)</li>
            <li><strong>yAxisID:</strong> Assign dataset to specific axis</li>
            <li><strong>position:</strong> 'left' or 'right' for Y-axes</li>
            <li><strong>Use case:</strong> Revenue vs margin, volume vs price, count vs rate</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>yAxisID: 'y'</code> → Use left axis<br>
            <code>yAxisID: 'y1'</code> → Use right axis<br>
            <code>scales.y1.position: 'right'</code> → Position second axis
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('multiAxis')">
              {{ expandedPanels.multiAxis ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.multiAxis" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Chart } from 'vue-chartjs'

const multiAxisData = ref({
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  datasets: [
    {
      type: 'bar',
      label: 'Revenue ($)',
      data: [50000, 75000, 68000, 90000],
      backgroundColor: '#3b82f6',
      yAxisID: 'y'  // Left axis
    },
    {
      type: 'line',
      label: 'Profit Margin (%)',
      data: [15, 22, 18, 25],
      borderColor: '#10b981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      yAxisID: 'y1',  // Right axis
      tension: 0.4,
      fill: true
    }
  ]
})

const multiAxisOptions = ref({
  responsive: true,
  interaction: {
    mode: 'index',
    intersect: false
  },
  plugins: {
    title: {
      display: true,
      text: 'Multi-Axis Chart - Revenue vs Margin',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      type: 'linear',
      position: 'left',
      title: {
        display: true,
        text: 'Revenue ($)'
      },
      ticks: {
        callback: (val) => '$' + (val / 1000) + 'K'
      }
    },
    y1: {
      type: 'linear',
      position: 'right',
      title: {
        display: true,
        text: 'Profit Margin (%)'
      },
      grid: {
        drawOnChartArea: false  // Don't draw grid for right axis
      },
      ticks: {
        callback: (val) => val + '%'
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Chart type="bar" :data="multiAxisData" :options="multiAxisOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Multiple Y-Axes Configuration</h4>
              <pre><code>// Define multiple axes
scales: {
  y: {
    type: 'linear',
    position: 'left',  // Left side
    title: { display: true, text: 'Revenue' }
  },
  y1: {
    type: 'linear',
    position: 'right',  // Right side
    title: { display: true, text: 'Percentage' },
    grid: {
      drawOnChartArea: false  // Prevent grid overlap
    }
  }
}

// Assign datasets to axes
datasets: [
  { data: [...], yAxisID: 'y' },   // Use left axis
  { data: [...], yAxisID: 'y1' }   // Use right axis
]</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>💰 Revenue ($) vs Profit Margin (%)</li>
                <li>📈 Sales Volume (units) vs Price ($)</li>
                <li>👥 User Count vs Engagement Rate (%)</li>
                <li>📦 Inventory (units) vs Turnover Rate</li>
                <li>🎭 Performance (count) vs Quality Score</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 3: 100% Stacked Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="stacked100Data" :options="stacked100Options" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Percentage composition:</strong> Always totals to 100%</li>
            <li><strong>stacked: true:</strong> Stack bars on top of each other</li>
            <li><strong>min/max:</strong> Set Y-axis to 0-100 for percentages</li>
            <li><strong>Use case:</strong> Market share evolution, category distribution</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>scales.x.stacked: true</code> → Stack horizontally<br>
            <code>scales.y.stacked: true</code> → Stack vertically<br>
            <code>scales.y.max: 100</code> → Force 100% scale
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('stacked100')">
              {{ expandedPanels.stacked100 ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.stacked100" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

// Convert raw data to percentages
const stacked100Data = ref({
  labels: ['2021', '2022', '2023', '2024'],
  datasets: [
    {
      label: 'Desktop',
      data: [45, 40, 35, 30],  // Percentage values
      backgroundColor: '#3b82f6'
    },
    {
      label: 'Mobile',
      data: [35, 40, 45, 50],
      backgroundColor: '#10b981'
    },
    {
      label: 'Tablet',
      data: [20, 20, 20, 20],
      backgroundColor: '#f59e0b'
    }
  ]
})

const stacked100Options = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '100% Stacked Chart - Market Share',
      font: { size: 16 }
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          return context.dataset.label + ': ' + context.parsed.y + '%'
        }
      }
    }
  },
  scales: {
    x: {
      stacked: true
    },
    y: {
      stacked: true,
      min: 0,
      max: 100,
      ticks: {
        callback: (value) => value + '%'
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bar :data="stacked100Data" :options="stacked100Options" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 100% Stacking Logic</h4>
              <pre><code>// Enable stacking
scales: {
  x: { stacked: true },
  y: {
    stacked: true,
    min: 0,
    max: 100,  // Force 0-100 range
    ticks: {
      callback: (val) => val + '%'
    }
  }
}

// Data must be percentages that sum to 100
// Example for Q1:
Desktop: 45%
Mobile: 35%
Tablet: 20%
Total: 100% ✓

// Convert raw numbers to percentages:
const total = rawValues.reduce((sum, val) => sum + val, 0)
const percentages = rawValues.map(val => (val / total) * 100)</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Market share evolution over time</li>
                <li>📦 Product mix composition</li>
                <li>👥 Demographic distribution trends</li>
                <li>💰 Budget allocation changes</li>
                <li>🌍 Geographic revenue distribution</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 4: Stepped Line Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="steppedLineData" :options="steppedLineOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>stepped property:</strong> 'before', 'after', 'middle', or true</li>
            <li><strong>Step visualization:</strong> Shows discrete changes clearly</li>
            <li><strong>fill:</strong> Can fill under stepped line</li>
            <li><strong>Use case:</strong> Inventory levels, pricing tiers, stage transitions</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>stepped: 'before'</code> → Step before data point<br>
            <code>stepped: 'after'</code> → Step after data point<br>
            <code>stepped: 'middle'</code> → Step at midpoint
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('stepped')">
              {{ expandedPanels.stepped ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.stepped" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Line } from 'vue-chartjs'

const steppedLineData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  datasets: [
    {
      label: 'Price Tier (Before)',
      data: [100, 100, 150, 150, 200, 200],
      stepped: 'before',  // Step before point
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true,
      borderWidth: 2
    },
    {
      label: 'Price Tier (After)',
      data: [120, 120, 170, 170, 220, 220],
      stepped: 'after',  // Step after point
      borderColor: '#10b981',
      borderDash: [5, 5],
      fill: false,
      borderWidth: 2
    }
  ]
})

const steppedLineOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Stepped Line Chart - Pricing Tiers',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: (val) => '$' + val
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Line :data="steppedLineData" :options="steppedLineOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Stepped Line Options</h4>
              <pre><code>// Stepped options
stepped: false       // Normal smooth/straight line
stepped: true        // Stepped (same as 'before')
stepped: 'before'    // Step before data point
stepped: 'after'     // Step after data point
stepped: 'middle'    // Step at midpoint

// Visual comparison:
// 'before': _|---  (step, then flat)
// 'after':  ---|_  (flat, then step)
// 'middle': -|_-   (step in middle)

// Can combine with fill
fill: true
backgroundColor: 'rgba(59, 130, 246, 0.1)'</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>💰 Pricing tier changes</li>
                <li>📦 Inventory level tracking</li>
                <li>🎭 Stage/phase transitions</li>
                <li>📉 Discrete value changes</li>
                <li>🔊 Volume/level monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 5: Waterfall Chart -->
      <div class="chart-card">
        <div class="chart-content">
          <Chart type="bar" :data="waterfallData" :options="waterfallOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Cumulative visualization:</strong> Shows running total</li>
            <li><strong>Stacked technique:</strong> Use invisible base + visible change</li>
            <li><strong>Color coding:</strong> Green for positive, red for negative</li>
            <li><strong>Use case:</strong> Cash flow, budget breakdown, cause-and-effect</li>
          </ul>
          <div class="code-example">
            <strong>Key Technique:</strong>
            Stack transparent bars as base, then colored bars for changes<br>
            <code>backgroundColor: 'rgba(0, 0, 0, 0)'</code> → Invisible base<br>
            Different colors for positive/negative changes
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('waterfall')">
              {{ expandedPanels.waterfall ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.waterfall" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Chart } from 'vue-chartjs'

// Waterfall data: Start, changes, end
const changes = [1000, 500, -200, 300, -150]  // Changes
const bases = [0]  // Running total for base
for (let i = 0; i &lt; changes.length; i++) {
  bases.push(bases[i] + changes[i])
}

const waterfallData = ref({
  labels: ['Start', 'Revenue', 'Expenses', 'Profit', 'Tax', 'Net'],
  datasets: [
    {
      label: 'Base',
      data: bases.slice(0, -1),  // All but last
      backgroundColor: 'rgba(0, 0, 0, 0)',  // Invisible
      stack: 'Stack 0'
    },
    {
      label: 'Changes',
      data: changes,
      backgroundColor: changes.map(v => v &gt;= 0 ? '#10b981' : '#ef4444'),
      stack: 'Stack 0'
    }
  ]
})

const waterfallOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Waterfall Chart - Cash Flow Analysis',
      font: { size: 16 }
    },
    legend: {
      display: false
    }
  },
  scales: {
    x: {
      stacked: true
    },
    y: {
      stacked: true,
      beginAtZero: true,
      ticks: {
        callback: (val) => '$' + val
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Chart type="bar" :data="waterfallData" :options="waterfallOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Waterfall Technique</h4>
              <pre><code>// Two stacked datasets:
// 1. Invisible base (running total)
// 2. Visible change (positive/negative)

const changes = [100, -30, 50, -20]
const bases = [0]  // Start at 0

// Calculate cumulative bases
for (let i = 0; i &lt; changes.length; i++) {
  bases.push(bases[i] + changes[i])
}

datasets: [
  {
    data: bases.slice(0, -1),  // Base positions
    backgroundColor: 'transparent',
    stack: 'Stack 0'
  },
  {
    data: changes,  // Actual changes
    backgroundColor: changes.map(v => 
      v &gt;= 0 ? '#10b981' : '#ef4444'
    ),
    stack: 'Stack 0'
  }
]</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>💰 Cash flow analysis</li>
                <li>📉 Budget variance breakdown</li>
                <li>📈 P&L statement visualization</li>
                <li>📊 Cause-and-effect analysis</li>
                <li>💼 Investment return breakdown</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 6: Combo Bubble & Line -->
      <div class="chart-card">
        <div class="chart-content">
          <Chart type="bubble" :data="comboBubbleData" :options="comboBubbleOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Mixed chart types:</strong> Bubble + line in one chart</li>
            <li><strong>Trend analysis:</strong> Show data points AND overall trend</li>
            <li><strong>type per dataset:</strong> Each dataset can be different type</li>
            <li><strong>Use case:</strong> Performance with trend, correlation analysis</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>type: 'bubble'</code> → Bubble dataset<br>
            <code>type: 'line'</code> → Trend line dataset<br>
            <code>borderDash: [10, 5]</code> → Dashed trend line
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('combo')">
              {{ expandedPanels.combo ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.combo" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Chart } from 'vue-chartjs'

const comboBubbleData = ref({
  datasets: [
    {
      type: 'bubble',
      label: 'Ad Campaigns',
      data: [
        { x: 1000, y: 8, r: 12 },
        { x: 2000, y: 12, r: 18 },
        { x: 3000, y: 14, r: 15 },
        { x: 4000, y: 16, r: 20 }
      ],
      backgroundColor: 'rgba(59, 130, 246, 0.6)',
      borderColor: '#3b82f6'
    },
    {
      type: 'line',
      label: 'Trend Line',
      data: [
        { x: 1000, y: 5 },
        { x: 4000, y: 18 }
      ],
      borderColor: '#ef4444',
      borderWidth: 3,
      borderDash: [10, 5],
      fill: false,
      pointRadius: 0,
      tension: 0
    }
  ]
})

const comboBubbleOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Combo Chart - Ad Spend vs ROI with Trend',
      font: { size: 16 }
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          if (context.dataset.type === 'bubble') {
            const point = context.raw
            return `Spend: $${point.x}, ROI: ${point.y}%, Conv: ${point.r * 10}`
          }
          return 'Trend Line'
        }
      }
    }
  },
  scales: {
    x: {
      type: 'linear',
      title: { display: true, text: 'Ad Spend ($)' },
      min: 0,
      max: 5000
    },
    y: {
      title: { display: true, text: 'ROI (%)' },
      min: 0,
      max: 20
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Chart type="bubble" :data="comboBubbleData" :options="comboBubbleOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Mixed Chart Types</h4>
              <pre><code>// Each dataset can have different type
datasets: [
  {
    type: 'bubble',  // Scatter with size
    data: [{ x: 10, y: 20, r: 15 }]
  },
  {
    type: 'line',    // Trend line
    data: [{ x: 0, y: 5 }, { x: 100, y: 50 }],
    borderDash: [10, 5],  // Dashed
    pointRadius: 0,       // No points
    tension: 0            // Straight line
  }
]

// Perfect for showing:
// - Data points + overall trend
// - Actual vs target
// - Scatter + regression line</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Performance with trend analysis</li>
                <li>📈 Scatter plot with regression line</li>
                <li>🎯 Actual data + target/goal line</li>
                <li>💰 Investment returns with benchmark</li>
                <li>📉 Correlation with trend overlay</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Learning Summary -->
    <div class="summary-card">
      <h2>🎓 Specialized Techniques Mastered</h2>
      <div class="techniques-grid">
        <div class="technique-item">
          <div class="technique-icon">💎</div>
          <strong>Bubble Charts</strong>
          <p>Visualize 3 dimensions simultaneously</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📊</div>
          <strong>Multi-Axis</strong>
          <p>Compare metrics with different scales</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📱</div>
          <strong>100% Stacked</strong>
          <p>Show percentage composition over time</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📦</div>
          <strong>Stepped Lines</strong>
          <p>Visualize discrete changes clearly</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">💰</div>
          <strong>Waterfall</strong>
          <p>Track cumulative changes</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">🎯</div>
          <strong>Advanced Combos</strong>
          <p>Mix bubble, line, bar in creative ways</p>
        </div>
      </div>
      <p><strong>🎉 Congratulations!</strong> You now have the complete Chart.js toolkit. You can visualize ANY data with these techniques!</p>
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
  grid-template-columns: repeat(auto-fit, minmax(650px, 1fr));
  gap: 24px;
  margin-bottom: 32px;
}

.chart-card {
  background: white;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
}

.chart-content {
  height: 320px;
  margin-bottom: 20px;
}

.chart-doc h3 {
  font-size: 18px;
  margin-bottom: 12px;
  color: #1f2937;
}

.chart-doc ul {
  margin-bottom: 16px;
  padding-left: 20px;
}

.chart-doc li {
  margin-bottom: 8px;
  line-height: 1.5;
  color: #4b5563;
}

.chart-doc strong {
  color: #1f2937;
}

.code-example {
  background: #f9fafb;
  padding: 12px;
  border-radius: 6px;
  border-left: 3px solid #3b82f6;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.6;
}

.code-example code {
  background: #e5e7eb;
  padding: 2px 6px;
  border-radius: 3px;
  color: #1f2937;
}

.summary-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.summary-card h2 {
  font-size: 24px;
  margin-bottom: 24px;
  text-align: center;
}

.techniques-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.technique-item {
  background: rgba(255, 255, 255, 0.1);
  padding: 16px;
  border-radius: 8px;
  text-align: center;
  backdrop-filter: blur(10px);
}

.technique-icon {
  font-size: 32px;
  margin-bottom: 8px;
}

.technique-item strong {
  display: block;
  font-size: 16px;
  margin-bottom: 8px;
}

.technique-item p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.summary-card > p {
  text-align: center;
  font-size: 16px;
  margin: 0;
  opacity: 0.95;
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

@media (max-width: 768px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
  
  .techniques-grid {
    grid-template-columns: 1fr;
  }
}
</style>
