<script setup lang="ts">
// ============================================
// BASIC CHARTS - LEVEL 1 (BEGINNER)
// ============================================
// This page demonstrates the simplest chart configurations.
// Perfect for understanding the fundamentals!

import { ref } from 'vue'
import { Line, Bar, Pie, Doughnut, PolarArea } from 'vue-chartjs'

// Track which code panels are expanded
const expandedPanels = ref<Record<string, boolean>>({
  line: false,
  bar: false,
  pie: false,
  horizontal: false,
  doughnut: false,
  polar: false
})

const togglePanel = (panel: string) => {
  expandedPanels.value[panel] = !expandedPanels.value[panel]
}

// ============================================
// EXAMPLE 1: SIMPLE LINE CHART
// ============================================
// The most basic line chart with minimal configuration
// USE CASE: Show any data that changes over time

const simpleLineData = ref({
  // Labels appear on the X-axis (horizontal)
  labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  
  datasets: [{
    label: 'Sales ($)',           // Name shown in legend
    data: [120, 150, 180, 170, 200], // Y-axis values
    borderColor: '#3b82f6',       // Line color (blue)
    backgroundColor: '#3b82f6',   // Point fill color
    tension: 0                    // 0 = straight lines, 0.4 = curved
  }]
})

const simpleLineOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📈 Example 1: Basic Line Chart - Weekly Sales',
      font: { size: 16 }
    }
  }
})

// ============================================
// EXAMPLE 2: SIMPLE BAR CHART
// ============================================
// Basic vertical bars for comparing categories
// USE CASE: Compare quantities across different groups

const simpleBarData = ref({
  labels: ['Product A', 'Product B', 'Product C', 'Product D'],
  datasets: [{
    label: 'Units Sold',
    data: [65, 89, 42, 73],
    backgroundColor: '#10b981',    // Green bars
    borderColor: '#059669',
    borderWidth: 2
  }]
})

const simpleBarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📊 Example 2: Basic Bar Chart - Product Sales',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      beginAtZero: true,           // IMPORTANT: Always start at 0 for accurate comparison
      ticks: {
        stepSize: 20               // Show 0, 20, 40, 60, etc.
      }
    }
  }
})

// ============================================
// EXAMPLE 3: SIMPLE PIE CHART
// ============================================
// Shows parts of a whole (100%)
// USE CASE: Market share, budget allocation, demographics

const simplePieData = ref({
  labels: ['Chrome', 'Firefox', 'Safari', 'Edge'],
  datasets: [{
    label: 'Browser Usage',
    data: [48, 22, 18, 12],        // Percentages or raw numbers
    backgroundColor: [
      '#3b82f6',  // Blue
      '#f59e0b',  // Orange
      '#8b5cf6',  // Purple
      '#10b981'   // Green
    ]
  }]
})

const simplePieOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🥧 Example 3: Basic Pie Chart - Browser Market Share',
      font: { size: 16 }
    },
    legend: {
      position: 'right' as const    // Legend on the right side
    }
  }
})

// ============================================
// EXAMPLE 4: HORIZONTAL BAR CHART
// ============================================
// Bars go left to right instead of bottom to top
// USE CASE: Rankings, long category names, progress bars

const horizontalBarData = ref({
  labels: ['Customer Satisfaction', 'Product Quality', 'Delivery Speed', 'Price', 'Support'],
  datasets: [{
    label: 'Rating (out of 100)',
    data: [92, 88, 75, 85, 90],
    backgroundColor: '#f59e0b',
    borderRadius: 5,               // Rounded corners on bars
    borderSkipped: false           // Round all corners
  }]
})

const horizontalBarOptions = ref({
  indexAxis: 'y' as const,         // THIS makes it horizontal! ('x' = vertical, 'y' = horizontal)
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '↔️ Example 4: Horizontal Bar Chart - Customer Ratings',
      font: { size: 16 }
    }
  },
  scales: {
    x: {
      beginAtZero: true,
      max: 100
    }
  }
})

// ============================================
// EXAMPLE 5: DOUGHNUT WITH DIFFERENT CUTOUT
// ============================================
// Like pie chart but with a hole in the middle
// USE CASE: Same as pie but looks more modern

const doughnutData = ref({
  labels: ['Completed', 'In Progress', 'Pending', 'Cancelled'],
  datasets: [{
    label: 'Tasks',
    data: [45, 25, 20, 10],
    backgroundColor: [
      '#10b981',  // Green
      '#3b82f6',  // Blue
      '#f59e0b',  // Orange
      '#ef4444'   // Red
    ],
    borderWidth: 0               // No border between slices
  }]
})

const doughnutOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🍩 Example 5: Doughnut Chart - Task Status',
      font: { size: 16 }
    },
    legend: {
      position: 'bottom' as const
    }
  },
  cutout: '70%'                  // Size of hole: '0%' = pie, '50%' = medium, '80%' = thin ring
})

// ============================================
// EXAMPLE 6: POLAR AREA CHART
// ============================================
// Like pie chart but slices have different radiuses based on value
// USE CASE: Show both proportion AND magnitude

const polarData = ref({
  labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple'],
  datasets: [{
    label: 'Color Votes',
    data: [11, 16, 7, 14, 9],
    backgroundColor: [
      'rgba(239, 68, 68, 0.6)',
      'rgba(59, 130, 246, 0.6)',
      'rgba(245, 158, 11, 0.6)',
      'rgba(16, 185, 129, 0.6)',
      'rgba(139, 92, 246, 0.6)'
    ]
  }]
})

const polarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '⭕ Example 6: Polar Area Chart - Voting Results',
      font: { size: 16 }
    },
    legend: {
      position: 'bottom' as const
    }
  },
  scales: {
    r: {                           // 'r' is for radial scale (circular axis)
      beginAtZero: true
    }
  }
})
</script>

<template>
  <div class="page">
    <h1 class="page-title">📚 Level 1: Basic Charts</h1>
    <p class="page-description">
      Start here! These are the simplest chart configurations. 
      Each example shows a different chart type with minimal options.
      <strong>Perfect for beginners!</strong>
    </p>

    <div class="charts-grid">
      <!-- Example 1: Simple Line -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="simpleLineData" :options="simpleLineOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Basic structure:</strong> labels + datasets + data</li>
            <li><strong>tension:</strong> Controls line curvature (0 = straight)</li>
            <li><strong>borderColor:</strong> Line color</li>
            <li><strong>Use case:</strong> Time series data, trends over time</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>tension: 0</code> → Straight lines<br>
            <code>tension: 0.4</code> → Smooth curves
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('line')">
              {{ expandedPanels.line ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.line" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Line } from 'vue-chartjs'

const simpleLineData = ref({
  labels: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  datasets: [{
    label: 'Sales ($)',
    data: [120, 150, 180, 170, 200],
    borderColor: '#3b82f6',
    backgroundColor: '#3b82f6',
    tension: 0  // 0 = straight, 0.4 = curved
  }]
})

const simpleLineOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Basic Line Chart - Weekly Sales',
      font: { size: 16 }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Line :data="simpleLineData" :options="simpleLineOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Line styles
borderColor: '#3b82f6'      // Line color
borderWidth: 2              // Line thickness
tension: 0.4                // Curve smoothness (0-1)
fill: true                  // Fill area under line

// Point styles
pointRadius: 4              // Point size
pointBackgroundColor: '#fff' // Point fill
pointBorderWidth: 2         // Point border

// Advanced
stepped: false              // Stepped line effect
spanGaps: true              // Connect gaps in data</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📈 Sales trends over time</li>
                <li>📊 Website traffic analytics</li>
                <li>💰 Revenue tracking</li>
                <li>📉 Stock price history</li>
                <li>🌡️ Temperature monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 2: Simple Bar -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="simpleBarData" :options="simpleBarOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>beginAtZero:</strong> CRITICAL for fair comparison</li>
            <li><strong>stepSize:</strong> Space between Y-axis labels</li>
            <li><strong>backgroundColor:</strong> Bar fill color</li>
            <li><strong>Use case:</strong> Comparing quantities across categories</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>scales.y.beginAtZero: true</code> → Accurate comparison
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('bar')">
              {{ expandedPanels.bar ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.bar" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

const simpleBarData = ref({
  labels: ['Product A', 'Product B', 'Product C', 'Product D'],
  datasets: [{
    label: 'Units Sold',
    data: [65, 89, 42, 73],
    backgroundColor: '#10b981',
    borderColor: '#059669',
    borderWidth: 2
  }]
})

const simpleBarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Basic Bar Chart - Product Sales',
      font: { size: 16 }
    }
  },
  scales: {
    y: {
      beginAtZero: true,  // IMPORTANT!
      ticks: {
        stepSize: 20
      }
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bar :data="simpleBarData" :options="simpleBarOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Bar appearance
backgroundColor: '#10b981'   // Bar fill color
borderColor: '#059669'       // Bar border color
borderWidth: 2               // Border thickness
borderRadius: 4              // Rounded corners

// Bar spacing
barPercentage: 0.9          // Bar width (0-1)
categoryPercentage: 0.8     // Category spacing

// Horizontal bars
indexAxis: 'y'              // Make bars horizontal</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Product comparison</li>
                <li>🏆 Rankings and leaderboards</li>
                <li>📈 Monthly/Quarterly sales</li>
                <li>👥 Survey results</li>
                <li>💰 Budget vs Actual</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 3: Simple Pie -->
      <div class="chart-card">
        <div class="chart-content">
          <Pie :data="simplePieData" :options="simplePieOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>backgroundColor array:</strong> Different color per slice</li>
            <li><strong>legend.position:</strong> Where to place legend</li>
            <li><strong>Auto-percentage:</strong> Chart.js calculates % for you</li>
            <li><strong>Use case:</strong> Parts of a whole, market share</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>legend.position: 'right'</code> → Legend placement
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('pie')">
              {{ expandedPanels.pie ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.pie" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Pie } from 'vue-chartjs'

const simplePieData = ref({
  labels: ['Chrome', 'Firefox', 'Safari', 'Edge'],
  datasets: [{
    label: 'Browser Usage',
    data: [48, 22, 18, 12],
    backgroundColor: [
      '#3b82f6',  // Blue
      '#f59e0b',  // Orange
      '#8b5cf6',  // Purple
      '#10b981'   // Green
    ]
  }]
})

const simplePieOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Browser Market Share',
      font: { size: 16 }
    },
    legend: {
      position: 'right'
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Pie :data="simplePieData" :options="simplePieOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Legend position
legend.position: 'top'    // top, bottom, left, right

// Slice styling
borderWidth: 2            // Border thickness
borderColor: '#fff'       // Border color
hoverOffset: 20           // Hover pop-out effect

// Rotation
rotation: 0               // Starting angle (radians)
circumference: Math.PI    // Partial circle

// Labels
datalabels: {             // Requires plugin
  formatter: (value, ctx) => value + '%'
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Market share distribution</li>
                <li>💰 Budget allocation</li>
                <li>👥 Demographics breakdown</li>
                <li>🗳️ Poll/Survey results</li>
                <li>📈 Portfolio composition</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 4: Horizontal Bar -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="horizontalBarData" :options="horizontalBarOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>indexAxis: 'y':</strong> Makes bars horizontal</li>
            <li><strong>borderRadius:</strong> Rounded corners on bars</li>
            <li><strong>borderSkipped:</strong> Which corners to round</li>
            <li><strong>Use case:</strong> Rankings, long labels, progress</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>indexAxis: 'y'</code> → Horizontal bars<br>
            <code>borderRadius: 5</code> → Rounded corners
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('horizontal')">
              {{ expandedPanels.horizontal ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.horizontal" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Bar } from 'vue-chartjs'

const horizontalBarData = ref({
  labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
  datasets: [{
    label: 'Revenue ($K)',
    data: [450, 520, 380, 610],
    backgroundColor: '#f59e0b',
    borderRadius: 5
  }]
})

const horizontalBarOptions = ref({
  indexAxis: 'y',  // THIS makes it horizontal
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Quarterly Revenue',
      font: { size: 16 }
    }
  },
  scales: {
    x: {
      beginAtZero: true
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Bar :data="horizontalBarData" :options="horizontalBarOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Make horizontal
indexAxis: 'y'              // 'x' for vertical, 'y' for horizontal

// Rounded corners
borderRadius: 5             // All corners
borderRadius: {             // Individual corners
  topLeft: 10,
  topRight: 10
}

// Bar styling
borderSkipped: false        // Round all corners
barThickness: 20            // Fixed bar height</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>🏆 Rankings and top 10 lists</li>
                <li>📊 Category comparisons</li>
                <li>📈 Progress bars</li>
                <li>🌐 Country/Region data</li>
                <li>📋 Long label names</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 5: Doughnut -->
      <div class="chart-card">
        <div class="chart-content">
          <Doughnut :data="doughnutData" :options="doughnutOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>cutout:</strong> Size of center hole (% of radius)</li>
            <li><strong>'0%' = Pie chart</strong> (no hole)</li>
            <li><strong>'50%' = Medium hole</strong></li>
            <li><strong>'70%' = Large hole</strong> (modern look)</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>cutout: '70%'</code> → Large center hole<br>
            <code>cutout: '0%'</code> → Becomes pie chart
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('doughnut')">
              {{ expandedPanels.doughnut ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.doughnut" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { Doughnut } from 'vue-chartjs'

const doughnutData = ref({
  labels: ['Desktop', 'Mobile', 'Tablet'],
  datasets: [{
    label: 'Device Usage',
    data: [55, 35, 10],
    backgroundColor: [
      '#3b82f6',
      '#10b981',
      '#f59e0b'
    ]
  }]
})

const doughnutOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Device Distribution',
      font: { size: 16 }
    }
  },
  cutout: '70%'  // Controls hole size
})
&lt;/script&gt;

&lt;template&gt;
  &lt;Doughnut :data="doughnutData" :options="doughnutOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Hole size
cutout: '0%'    // Pie chart (no hole)
cutout: '50%'   // Medium doughnut
cutout: '70%'   // Large modern doughnut
cutout: '90%'   // Thin ring

// Slice spacing
spacing: 2      // Gap between slices

// Rotation & Arc
rotation: 0     // Starting angle
circumference: 360  // Full or partial</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📱 Device/Platform distribution</li>
                <li>💼 Resource allocation</li>
                <li>🎯 Goal progress indicators</li>
                <li>📊 Modern alternative to pie</li>
                <li>✅ Task completion status</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 6: Polar Area -->
      <div class="chart-card">
        <div class="chart-content">
          <PolarArea :data="polarData" :options="polarOptions" />
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Radial chart:</strong> Circular axis (not X/Y)</li>
            <li><strong>scales.r:</strong> Configure radial scale</li>
            <li><strong>Shows magnitude:</strong> Bigger value = longer slice</li>
            <li><strong>Use case:</strong> Comparing both proportion AND size</li>
          </ul>
          <div class="code-example">
            <strong>Key Config:</strong>
            <code>scales.r.beginAtZero: true</code> → Radial axis starts at 0
          </div>
          
          <!-- Code Expansion Panel -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('polar')">
              {{ expandedPanels.polar ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.polar" class="code-content">
              <h4>📦 Installation & Setup</h4>
              <pre><code>npm install chart.js vue-chartjs
# or
pnpm add chart.js vue-chartjs</code></pre>

              <h4>📝 Component Code</h4>
              <pre><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue'
import { PolarArea } from 'vue-chartjs'

const polarData = ref({
  labels: ['Red', 'Green', 'Yellow', 'Grey', 'Blue'],
  datasets: [{
    label: 'Color Popularity',
    data: [11, 16, 7, 3, 14],
    backgroundColor: [
      'rgba(255, 99, 132, 0.6)',
      'rgba(75, 192, 192, 0.6)',
      'rgba(255, 205, 86, 0.6)',
      'rgba(201, 203, 207, 0.6)',
      'rgba(54, 162, 235, 0.6)'
    ]
  }]
})

const polarOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: 'Polar Area Chart',
      font: { size: 16 }
    }
  },
  scales: {
    r: {
      beginAtZero: true
    }
  }
})
&lt;/script&gt;

&lt;template&gt;
  &lt;PolarArea :data="polarData" :options="polarOptions" /&gt;
&lt;/template&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Radial scale
scales: {
  r: {
    beginAtZero: true,
    ticks: {
      backdropColor: '#fff'   // Label background
    },
    grid: {
      color: '#ddd'           // Grid lines
    }
  }
}

// Slice appearance
borderWidth: 2
borderColor: '#fff'
hoverBorderWidth: 3</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li>📊 Comparing magnitude AND proportion</li>
                <li>🎨 Survey results with scale</li>
                <li>⭐ Rating distributions</li>
                <li>📈 Performance metrics</li>
                <li>🌐 Geographic data visualization</li>
              </ul>

              <h4>🔍 Polar vs Pie/Doughnut</h4>
              <ul>
                <li><strong>Pie/Doughnut:</strong> Only shows proportion (percentages)</li>
                <li><strong>Polar Area:</strong> Shows both proportion AND magnitude (actual values matter)</li>
                <li><strong>Example:</strong> In polar, a slice with value 100 is visibly larger than a slice with value 10</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Reference -->
    <div class="reference-card">
      <h2>🎯 Quick Reference - When to Use Each Chart</h2>
      <div class="reference-grid">
        <div class="ref-item">
          <strong>📈 Line Chart</strong>
          <p>Trends over time, continuous data</p>
        </div>
        <div class="ref-item">
          <strong>📊 Bar Chart</strong>
          <p>Compare discrete categories</p>
        </div>
        <div class="ref-item">
          <strong>🥧 Pie Chart</strong>
          <p>Parts of a whole (percentages)</p>
        </div>
        <div class="ref-item">
          <strong>↔️ Horizontal Bar</strong>
          <p>Rankings, long labels</p>
        </div>
        <div class="ref-item">
          <strong>🍩 Doughnut</strong>
          <p>Modern pie chart alternative</p>
        </div>
        <div class="ref-item">
          <strong>⭕ Polar Area</strong>
          <p>Show magnitude AND proportion</p>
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
  height: 300px;
  margin-bottom: 20px;
}

.chart-doc {
  border-top: 2px solid #e5e7eb;
  padding-top: 16px;
}

.chart-doc h3 {
  font-size: 18px;
  margin-bottom: 12px;
  color: #3b82f6;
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
  background: #dbeafe;
  padding: 2px 6px;
  border-radius: 3px;
  color: #1e40af;
  font-weight: 600;
}

.reference-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px;
  border-radius: 12px;
  margin-top: 32px;
}

.reference-card h2 {
  margin-bottom: 20px;
  font-size: 24px;
}

.reference-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.ref-item {
  background: rgba(255,255,255,0.1);
  padding: 16px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.ref-item strong {
  display: block;
  font-size: 18px;
  margin-bottom: 8px;
}

.ref-item p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

/* Code Expansion Panels */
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
  display: flex;
  align-items: center;
  gap: 8px;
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
