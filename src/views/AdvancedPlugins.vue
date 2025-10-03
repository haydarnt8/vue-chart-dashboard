<script setup lang="ts">
// ============================================
// ADVANCED PLUGINS - LEVEL 5
// ============================================
// Chart types that require external plugins
// These go beyond core Chart.js for specialized visualizations

import { ref, onMounted } from 'vue'
import { Chart as ChartJS } from 'chart.js'

// Track which code panels are expanded
const expandedPanels = ref<Record<string, boolean>>({
  heatmap: false,
  treemap: false,
  sankey: false,
  candlestick: false
})

const togglePanel = (panel: string) => {
  expandedPanels.value[panel] = !expandedPanels.value[panel]
}

// Import Chart.js plugins
import { MatrixController, MatrixElement } from 'chartjs-chart-matrix'
import { TreemapController, TreemapElement } from 'chartjs-chart-treemap'
import { SankeyController, Flow } from 'chartjs-chart-sankey'
import { CandlestickController, CandlestickElement, OhlcController, OhlcElement } from 'chartjs-chart-financial'

// Register all plugin components
ChartJS.register(
  MatrixController, MatrixElement,
  TreemapController, TreemapElement,
  SankeyController, Flow,
  CandlestickController, CandlestickElement,
  OhlcController, OhlcElement
)

// ============================================
// EXAMPLE 1: HEATMAP / MATRIX CHART
// ============================================
// Grid of colored cells showing relationships
// USE CASE: Correlation matrix, time-based patterns, game boards

const heatmapCanvas = ref<HTMLCanvasElement | null>(null)
const heatmapChart = ref<any>(null)

const createHeatmap = () => {
  if (!heatmapCanvas.value) return

  // Generate sample data: Days vs Hours heatmap
  const data: any[] = []
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const hours = Array.from({ length: 24 }, (_, i) => i)

  days.forEach((day, dayIndex) => {
    hours.forEach((hour) => {
      // Simulate activity data (higher during work hours on weekdays)
      let value = Math.random() * 50
      if (dayIndex < 5 && hour >= 9 && hour <= 17) {
        value = Math.random() * 100 + 50 // Higher during work hours
      }
      data.push({ x: hour, y: day, v: Math.round(value) })
    })
  })

  heatmapChart.value = new ChartJS(heatmapCanvas.value, {
    type: 'matrix',
    data: {
      datasets: [{
        label: 'Website Activity',
        data: data,
        backgroundColor(context: any) {
          const value = context.dataset.data[context.dataIndex].v
          const alpha = value / 150
          return `rgba(59, 130, 246, ${alpha})`
        },
        borderWidth: 1,
        borderColor: 'rgba(0, 0, 0, 0.1)',
        width: ({ chart }: any) => (chart.chartArea || {}).width / 24 - 1,
        height: ({ chart }: any) => (chart.chartArea || {}).height / 7 - 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: '🔥 Heatmap - Website Activity by Day & Hour',
          font: { size: 16, weight: 'bold' as const }
        },
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            title: () => '',
            label(context: any) {
              const v = context.dataset.data[context.dataIndex]
              return `${v.y} ${v.x}:00 - Activity: ${v.v}`
            }
          }
        }
      },
      scales: {
        x: {
          type: 'linear',
          position: 'bottom',
          title: { display: true, text: 'Hour of Day' },
          min: 0,
          max: 23,
          ticks: {
            stepSize: 1,
            callback: (value: any) => value + ':00'
          }
        },
        y: {
          type: 'category',
          labels: days,
          offset: true,
          title: { display: true, text: 'Day of Week' }
        }
      }
    }
  })
}

// ============================================
// EXAMPLE 2: TREEMAP CHART
// ============================================
// Hierarchical data shown as nested rectangles
// USE CASE: Disk usage, portfolio allocation, categorical budgets

const treemapCanvas = ref<HTMLCanvasElement | null>(null)
const treemapChart = ref<any>(null)

const createTreemap = () => {
  if (!treemapCanvas.value) return

  // Define budget data with all 10 departments
  const budgetData = [
    { category: 'Marketing', value: 450000, group: 'Operations' },
    { category: 'Sales', value: 380000, group: 'Operations' },
    { category: 'Engineering', value: 620000, group: 'Technology' },
    { category: 'Product', value: 280000, group: 'Technology' },
    { category: 'HR', value: 180000, group: 'Support' },
    { category: 'Finance', value: 220000, group: 'Support' },
    { category: 'Customer Support', value: 320000, group: 'Operations' },
    { category: 'Infrastructure', value: 150000, group: 'Technology' },
    { category: 'Legal', value: 120000, group: 'Support' },
    { category: 'R&D', value: 400000, group: 'Technology' }
  ]

  const total = budgetData.reduce((sum, item) => sum + item.value, 0)

  treemapChart.value = new ChartJS(treemapCanvas.value, {
    type: 'treemap',
    data: {
      datasets: [{
        label: 'Budget Allocation',
        tree: budgetData,
        key: 'value',
        groups: ['group', 'category'],
        spacing: 0.5,
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.8)',
        backgroundColor(context: any) {
          if (!context.raw) return 'transparent'
          const colorMap: any = {
            'Operations': 'rgba(59, 130, 246, 0.85)',    // Blue
            'Technology': 'rgba(16, 185, 129, 0.85)',    // Green
            'Support': 'rgba(245, 158, 11, 0.85)'        // Orange
          }
          const group = context.raw.g || context.raw.group
          return colorMap[group] || 'rgba(107, 114, 128, 0.85)'
        },
        hoverBackgroundColor(context: any) {
          if (!context.raw) return 'transparent'
          const colorMap: any = {
            'Operations': 'rgba(59, 130, 246, 1)',
            'Technology': 'rgba(16, 185, 129, 1)',
            'Support': 'rgba(245, 158, 11, 1)'
          }
          const group = context.raw.g || context.raw.group
          return colorMap[group] || 'rgba(107, 114, 128, 1)'
        },
        labels: {
          display: true,
          align: 'center' as any,
          position: 'top' as any,
          formatter: (ctx: any) => {
            const raw = ctx?.raw
            if (!raw) return ''
            
            // Get the actual category and value
            const category = raw.category || raw._data?.category || ''
            const value = raw.value || raw._data?.value || raw.v || 0
            
            if (!category || !value) return ''
            
            const pct = ((value / total) * 100).toFixed(1)
            return [
              category,
              '$' + (value / 1000).toFixed(0) + 'K',
              pct + '%'
            ]
          },
          color: 'white',
          font: {
            size: 11,
            weight: 'bold' as any,
            family: 'sans-serif'
          }
        }
      } as any]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: '📦 Treemap - Company Budget Allocation (All 10 Departments)',
          font: { size: 16, weight: 'bold' as const }
        },
        legend: {
          display: true,
          position: 'bottom' as const,
          labels: {
            generateLabels: () => {
              return [
                { text: 'Operations (Blue)', fillStyle: 'rgba(59, 130, 246, 0.85)', strokeStyle: '#fff', lineWidth: 1 },
                { text: 'Technology (Green)', fillStyle: 'rgba(16, 185, 129, 0.85)', strokeStyle: '#fff', lineWidth: 1 },
                { text: 'Support (Orange)', fillStyle: 'rgba(245, 158, 11, 0.85)', strokeStyle: '#fff', lineWidth: 1 }
              ]
            }
          }
        },
        tooltip: {
          callbacks: {
            title: (items: any) => {
              const raw = items?.[0]?.raw
              return raw?.category || raw?._data?.category || 'Department'
            },
            label: (item: any) => {
              const raw = item.raw
              const value = raw?.value || raw?._data?.value || raw?.v || 0
              const group = raw?.group || raw?._data?.group || raw?.g || 'Unknown'
              const pct = ((value / total) * 100).toFixed(1)
              return [
                `Group: ${group}`,
                `Budget: $${(value / 1000).toFixed(0)}K`,
                `Percentage: ${pct}% of total`,
                `Total Budget: $${(total / 1000).toFixed(0)}K`
              ]
            }
          }
        }
      }
    }
  })
}

// ============================================
// EXAMPLE 3: SANKEY DIAGRAM
// ============================================
// Flow diagram showing quantities moving between nodes
// USE CASE: Energy flow, user journey, money transfer

const sankeyCanvas = ref<HTMLCanvasElement | null>(null)
const sankeyChart = ref<any>(null)

const createSankey = () => {
  if (!sankeyCanvas.value) return

  sankeyChart.value = new ChartJS(sankeyCanvas.value, {
    type: 'sankey',
    data: {
      datasets: [{
        label: 'User Journey',
        data: [
          { from: 'Homepage', to: 'Product Page', flow: 1000 },
          { from: 'Homepage', to: 'Blog', flow: 500 },
          { from: 'Homepage', to: 'Exit', flow: 200 },
          { from: 'Product Page', to: 'Cart', flow: 600 },
          { from: 'Product Page', to: 'Exit', flow: 400 },
          { from: 'Blog', to: 'Product Page', flow: 200 },
          { from: 'Blog', to: 'Exit', flow: 300 },
          { from: 'Cart', to: 'Checkout', flow: 450 },
          { from: 'Cart', to: 'Exit', flow: 150 },
          { from: 'Checkout', to: 'Purchase', flow: 350 },
          { from: 'Checkout', to: 'Exit', flow: 100 }
        ],
        colorFrom: (c: any) => getColor(c.dataset?.data[c.dataIndex]?.from || ''),
        colorTo: (c: any) => getColor(c.dataset?.data[c.dataIndex]?.to || ''),
        colorMode: 'gradient' as any,
        size: 'max' as any
      } as any]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: '🌊 Sankey - User Journey Flow',
          font: { size: 16, weight: 'bold' as const }
        },
        tooltip: {
          callbacks: {
            label: (item: any) => {
              const d = item.raw
              return `${d.from} → ${d.to}: ${d.flow} users`
            }
          }
        }
      }
    }
  })
}

// Helper function for Sankey colors
const getColor = (node: string): string => {
  const colors: any = {
    'Homepage': '#3b82f6',
    'Product Page': '#10b981',
    'Blog': '#f59e0b',
    'Cart': '#8b5cf6',
    'Checkout': '#ec4899',
    'Purchase': '#14b8a6',
    'Exit': '#ef4444'
  }
  return colors[node] || '#6b7280'
}

// (Word Cloud removed per user request)

// ============================================
// EXAMPLE 5: CANDLESTICK CHART
// ============================================
// Financial OHLC (Open, High, Low, Close) data
// USE CASE: Stock prices, forex, crypto trading

const candlestickCanvas = ref<HTMLCanvasElement | null>(null)
const candlestickChart = ref<any>(null)

const createCandlestick = () => {
  if (!candlestickCanvas.value) return

  // Generate sample stock data
  const data = []
  let price = 100
  for (let i = 0; i < 30; i++) {
    const open = price + (Math.random() - 0.5) * 5
    const close = open + (Math.random() - 0.5) * 10
    const high = Math.max(open, close) + Math.random() * 5
    const low = Math.min(open, close) - Math.random() * 5
    
    data.push({
      x: new Date(2024, 0, i + 1).getTime(),
      o: parseFloat(open.toFixed(2)),
      h: parseFloat(high.toFixed(2)),
      l: parseFloat(low.toFixed(2)),
      c: parseFloat(close.toFixed(2))
    })
    price = close
  }

  candlestickChart.value = new ChartJS(candlestickCanvas.value, {
    type: 'candlestick',
    data: {
      datasets: [{
        label: 'Stock Price',
        data: data
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        title: {
          display: true,
          text: '📈 Candlestick - Stock Price Analysis',
          font: { size: 16, weight: 'bold' as const }
        },
        tooltip: {
          callbacks: {
            label: (item: any) => {
              const d = item.raw
              return [
                `Open: $${d.o}`,
                `High: $${d.h}`,
                `Low: $${d.l}`,
                `Close: $${d.c}`,
                `Change: $${(d.c - d.o).toFixed(2)}`
              ]
            }
          }
        }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            unit: 'day'
          }
        },
        y: {
          beginAtZero: false
        }
      }
    }
  })
}



// Initialize all charts on mount
onMounted(() => {
  createHeatmap()
  createTreemap()
  createSankey()
  createCandlestick()
})
</script>

<template>
  <div class="page">
    <h1 class="page-title">🔌 Advanced Plugins</h1>
    <p class="page-description">
      Chart types that require external plugins beyond core Chart.js.
      <strong>These cover specialized use cases for advanced applications!</strong>
    </p>

    <div class="alert-info">
      <strong>📦 Plugin Installation Required:</strong>
      These charts use external npm packages. Each plugin extends Chart.js with specialized chart types.
      All plugins are pre-installed in this project!
    </div>

    <div class="charts-grid">
      <!-- Example 1: Heatmap -->
      <div class="chart-card">
        <div class="chart-content">
          <canvas ref="heatmapCanvas"></canvas>
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Plugin:</strong> chartjs-chart-matrix</li>
            <li><strong>Matrix grid:</strong> 2D array of colored cells</li>
            <li><strong>Color intensity:</strong> Value determines opacity/color</li>
            <li><strong>Use case:</strong> Time patterns, correlations, game states</li>
          </ul>
          <div class="code-example">
            <strong>Installation:</strong>
            <code>pnpm add chartjs-chart-matrix</code><br>
            <strong>Register:</strong>
            <code>import { MatrixController, MatrixElement } from 'chartjs-chart-matrix'</code>
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('heatmap')">
              {{ expandedPanels.heatmap ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.heatmap" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Install the matrix/heatmap plugin
pnpm add chartjs-chart-matrix

# Or with npm
npm install chartjs-chart-matrix

# Or with yarn
yarn add chartjs-chart-matrix</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="heatmap-chart"&gt;
    &lt;canvas ref="heatmapCanvas"&gt;&lt;/canvas&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted, onUnmounted } from 'vue'
import { Chart as ChartJS, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'
import { MatrixController, MatrixElement } from 'chartjs-chart-matrix'

// Register Chart.js components and Matrix plugin
ChartJS.register(
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  MatrixController,
  MatrixElement
)

const heatmapCanvas = ref&lt;HTMLCanvasElement | null&gt;(null)
let chartInstance: ChartJS | null = null

// Matrix data - correlation or time-based patterns
const generateHeatmapData = () =&gt; {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  const hours = Array.from({ length: 24 }, (_, i) =&gt; \`\${i}:00\`)
  const data = []
  
  for (let day = 0; day &lt; days.length; day++) {
    for (let hour = 0; hour &lt; hours.length; hour++) {
      data.push({
        x: hours[hour],
        y: days[day],
        v: Math.random() * 100 // Value determines color intensity
      })
    }
  }
  return data
}

onMounted(() =&gt; {
  if (!heatmapCanvas.value) return
  
  const ctx = heatmapCanvas.value.getContext('2d')
  if (!ctx) return
  
  chartInstance = new ChartJS(ctx, {
    type: 'matrix',
    data: {
      datasets: [{
        label: 'Activity Heatmap',
        data: generateHeatmapData(),
        backgroundColor: (context) =&gt; {
          const value = context.dataset.data[context.dataIndex].v
          const alpha = value / 100
          return \`rgba(99, 102, 241, \${alpha})\` // Indigo with variable opacity
        },
        borderColor: 'rgba(255, 255, 255, 0.5)',
        borderWidth: 1,
        width: ({ chart }) =&gt; (chart.chartArea || {}).width / 24 - 1,
        height: ({ chart }) =&gt; (chart.chartArea || {}).height / 7 - 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            title: () =&gt; '',
            label: (context) =&gt; {
              const data = context.dataset.data[context.dataIndex]
              return \`\${data.y} \${data.x}: \${data.v.toFixed(1)}%\`
            }
          }
        }
      },
      scales: {
        x: {
          type: 'category',
          position: 'top',
          offset: true,
          ticks: {
            display: true,
            maxRotation: 90,
            minRotation: 90
          },
          grid: {
            display: false
          }
        },
        y: {
          type: 'category',
          offset: true,
          ticks: {
            display: true
          },
          grid: {
            display: false
          }
        }
      }
    }
  })
})

onUnmounted(() =&gt; {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.heatmap-chart {
  width: 100%;
  height: 400px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Key Configuration Options</h4>
              <pre><code>// Matrix-specific options
{
  data: {
    datasets: [{
      // Data format: array of {x, y, v} objects
      data: [{ x: 'col1', y: 'row1', v: 50 }],
      
      // Dynamic background based on value
      backgroundColor: (context) =&gt; {
        const value = context.dataset.data[context.dataIndex].v
        const alpha = value / 100 // Normalize 0-100 to 0-1
        return \`rgba(99, 102, 241, \${alpha})\`
      },
      
      // Cell dimensions
      width: ({ chart }) =&gt; (chart.chartArea.width / columns) - 1,
      height: ({ chart }) =&gt; (chart.chartArea.height / rows) - 1,
      
      // Border styling
      borderColor: 'white',
      borderWidth: 2
    }]
  },
  
  scales: {
    x: {
      type: 'category',
      position: 'top', // Labels on top
      offset: true,
      ticks: {
        maxRotation: 90,
        minRotation: 0
      }
    },
    y: {
      type: 'category',
      offset: true,
      reverse: false // true for bottom-to-top
    }
  }
}

// Alternative: Gradient color scale
const getColorFromValue = (value: number) =&gt; {
  if (value &lt; 25) return 'rgba(99, 102, 241, 0.2)'
  if (value &lt; 50) return 'rgba(99, 102, 241, 0.4)'
  if (value &lt; 75) return 'rgba(99, 102, 241, 0.7)'
  return 'rgba(99, 102, 241, 1)'
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Time-based Activity:</strong> User activity by day/hour, showing peak engagement times</li>
                <li><strong>Correlation Matrix:</strong> Feature correlations in data analysis, showing relationships between variables</li>
                <li><strong>Performance Grid:</strong> Test results across devices/browsers, identifying compatibility issues</li>
                <li><strong>Game States:</strong> 2D game boards (chess, tic-tac-toe), visualizing board positions</li>
                <li><strong>Resource Utilization:</strong> Server load by time period, capacity planning visualization</li>
                <li><strong>Geographic Grids:</strong> Regional data on a grid map, heatmap of service coverage</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 2: Treemap -->
      <div class="chart-card">
        <div class="chart-content">
          <canvas ref="treemapCanvas"></canvas>
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Plugin:</strong> chartjs-chart-treemap</li>
            <li><strong>Hierarchical data:</strong> Nested rectangles by size</li>
            <li><strong>Space-filling:</strong> Efficient use of canvas area</li>
            <li><strong>Use case:</strong> Disk usage, portfolio, budget breakdown</li>
          </ul>
          <div class="code-example">
            <strong>Installation:</strong>
            <code>pnpm add chartjs-chart-treemap</code><br>
            <strong>Data format:</strong>
            <code>tree: [{ category: 'A', value: 100 }]</code>
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('treemap')">
              {{ expandedPanels.treemap ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.treemap" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Install the treemap plugin
pnpm add chartjs-chart-treemap

# Or with npm
npm install chartjs-chart-treemap

# Or with yarn
yarn add chartjs-chart-treemap</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="treemap-chart"&gt;
    &lt;canvas ref="treemapCanvas"&gt;&lt;/canvas&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted, onUnmounted } from 'vue'
import { Chart as ChartJS, Tooltip } from 'chart.js'
import { TreemapController, TreemapElement } from 'chartjs-chart-treemap'

// Register Chart.js components and Treemap plugin
ChartJS.register(
  Tooltip,
  TreemapController,
  TreemapElement
)

const treemapCanvas = ref&lt;HTMLCanvasElement | null&gt;(null)
let chartInstance: ChartJS | null = null

// Hierarchical data structure
const treemapData = [
  { category: 'Frontend', subcategory: 'React', value: 450 },
  { category: 'Frontend', subcategory: 'Vue', value: 380 },
  { category: 'Frontend', subcategory: 'Angular', value: 280 },
  { category: 'Frontend', subcategory: 'Svelte', value: 150 },
  { category: 'Backend', subcategory: 'Node.js', value: 520 },
  { category: 'Backend', subcategory: 'Python', value: 490 },
  { category: 'Backend', subcategory: 'Java', value: 410 },
  { category: 'Backend', subcategory: 'Go', value: 320 },
  { category: 'Database', subcategory: 'PostgreSQL', value: 380 },
  { category: 'Database', subcategory: 'MongoDB', value: 340 },
  { category: 'Database', subcategory: 'Redis', value: 180 },
  { category: 'DevOps', subcategory: 'Docker', value: 290 },
  { category: 'DevOps', subcategory: 'Kubernetes', value: 250 },
  { category: 'DevOps', subcategory: 'CI/CD', value: 180 }
]

onMounted(() =&gt; {
  if (!treemapCanvas.value) return
  
  const ctx = treemapCanvas.value.getContext('2d')
  if (!ctx) return
  
  chartInstance = new ChartJS(ctx, {
    type: 'treemap',
    data: {
      datasets: [{
        label: 'Technology Stack',
        tree: treemapData,
        key: 'value',
        groups: ['category', 'subcategory'],
        spacing: 1,
        borderWidth: 2,
        borderColor: 'white',
        backgroundColor: (context) =&gt; {
          if (!context.raw) return 'transparent'
          const colors = {
            Frontend: 'rgba(99, 102, 241, 0.8)',
            Backend: 'rgba(16, 185, 129, 0.8)',
            Database: 'rgba(245, 158, 11, 0.8)',
            DevOps: 'rgba(239, 68, 68, 0.8)'
          }
          return colors[context.raw._data.category] || 'rgba(156, 163, 175, 0.8)'
        },
        labels: {
          display: true,
          align: 'center',
          position: 'top',
          color: 'white',
          font: {
            size: 14,
            weight: 'bold'
          },
          formatter: (context) =&gt; {
            if (!context.raw) return ''
            return context.raw._data.subcategory
          }
        }
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            title: (items) =&gt; {
              if (!items[0].raw) return ''
              const data = items[0].raw._data
              return \`\${data.category} - \${data.subcategory}\`
            },
            label: (item) =&gt; {
              if (!item.raw) return ''
              return \`Value: \${item.raw._data.value}\`
            }
          }
        },
        legend: {
          display: false
        }
      }
    }
  })
})

onUnmounted(() =&gt; {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.treemap-chart {
  width: 100%;
  height: 500px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Key Configuration Options</h4>
              <pre><code>// Treemap-specific options
{
  data: {
    datasets: [{
      // Hierarchical data array
      tree: [
        { category: 'Group1', item: 'A', value: 100 },
        { category: 'Group1', item: 'B', value: 80 },
        { category: 'Group2', item: 'C', value: 150 }
      ],
      
      // Key that determines rectangle size
      key: 'value',
      
      // Grouping levels (outer to inner)
      groups: ['category', 'item'],
      
      // Space between rectangles
      spacing: 0.5,
      
      // Border styling
      borderWidth: 2,
      borderColor: 'white',
      
      // Dynamic colors
      backgroundColor: (context) =&gt; {
        const category = context.raw._data.category
        const colorMap = {
          'Group1': 'rgba(99, 102, 241, 0.8)',
          'Group2': 'rgba(16, 185, 129, 0.8)'
        }
        return colorMap[category] || 'gray'
      },
      
      // Label configuration
      labels: {
        display: true,
        align: 'center', // 'left', 'center', 'right'
        position: 'top', // 'top', 'middle', 'bottom'
        color: 'white',
        font: {
          size: 12,
          weight: 'bold'
        },
        // Custom label text
        formatter: (context) =&gt; {
          return context.raw._data.item
        }
      }
    }]
  }
}

// Flat data structure (single level)
const flatData = [
  { name: 'Item A', size: 100 },
  { name: 'Item B', size: 80 },
  { name: 'Item C', size: 150 }
]

// Multi-level nested structure
const nestedData = [
  { level1: 'Region', level2: 'Country', level3: 'City', population: 1000000 }
]</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Disk Usage:</strong> File system visualization showing folder/file sizes, identifying space hogs</li>
                <li><strong>Portfolio Breakdown:</strong> Investment allocation by asset class and individual holdings</li>
                <li><strong>Budget Visualization:</strong> Expense categories with subcategories, hierarchical spending analysis</li>
                <li><strong>Market Share:</strong> Company/product distribution in competitive landscape</li>
                <li><strong>Website Analytics:</strong> Page views by section and individual pages, traffic distribution</li>
                <li><strong>Resource Allocation:</strong> Team capacity across projects and tasks, workload balancing</li>
                <li><strong>Product Categories:</strong> E-commerce inventory by category/subcategory/SKU</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 3: Sankey -->
      <div class="chart-card">
        <div class="chart-content">
          <canvas ref="sankeyCanvas"></canvas>
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Plugin:</strong> chartjs-chart-sankey</li>
            <li><strong>Flow visualization:</strong> Quantities between nodes</li>
            <li><strong>Width = volume:</strong> Thicker lines = more flow</li>
            <li><strong>Use case:</strong> User journey, energy flow, money transfer</li>
          </ul>
          <div class="code-example">
            <strong>Installation:</strong>
            <code>pnpm add chartjs-chart-sankey</code><br>
            <strong>Data format:</strong>
            <code>{ from: 'A', to: 'B', flow: 100 }</code>
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('sankey')">
              {{ expandedPanels.sankey ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.sankey" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Install the sankey diagram plugin
pnpm add chartjs-chart-sankey

# Or with npm
npm install chartjs-chart-sankey

# Or with yarn
yarn add chartjs-chart-sankey</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="sankey-chart"&gt;
    &lt;canvas ref="sankeyCanvas"&gt;&lt;/canvas&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted, onUnmounted } from 'vue'
import { Chart as ChartJS, Tooltip } from 'chart.js'
import { SankeyController, Flow } from 'chartjs-chart-sankey'

// Register Chart.js components and Sankey plugin
ChartJS.register(
  Tooltip,
  SankeyController,
  Flow
)

const sankeyCanvas = ref&lt;HTMLCanvasElement | null&gt;(null)
let chartInstance: ChartJS | null = null

// Flow data: from -&gt; to with flow value
const sankeyData = {
  datasets: [{
    label: 'User Journey',
    data: [
      // Entry points
      { from: 'Homepage', to: 'Product Page', flow: 500 },
      { from: 'Homepage', to: 'Search', flow: 300 },
      { from: 'Homepage', to: 'Blog', flow: 200 },
      
      // Product flow
      { from: 'Product Page', to: 'Cart', flow: 250 },
      { from: 'Product Page', to: 'Exit', flow: 150 },
      { from: 'Product Page', to: 'Reviews', flow: 100 },
      
      // Search flow
      { from: 'Search', to: 'Product Page', flow: 180 },
      { from: 'Search', to: 'Exit', flow: 120 },
      
      // Cart flow
      { from: 'Cart', to: 'Checkout', flow: 200 },
      { from: 'Cart', to: 'Exit', flow: 50 },
      
      // Reviews flow
      { from: 'Reviews', to: 'Cart', flow: 60 },
      { from: 'Reviews', to: 'Product Page', flow: 40 },
      
      // Final conversion
      { from: 'Checkout', to: 'Purchase', flow: 180 },
      { from: 'Checkout', to: 'Exit', flow: 20 }
    ],
    colorFrom: (c) =&gt; getColorForNode(c.dataset.data[c.dataIndex].from),
    colorTo: (c) =&gt; getColorForNode(c.dataset.data[c.dataIndex].to),
    colorMode: 'gradient', // 'gradient' or 'from' or 'to'
    size: 'max' // 'min', 'max', or specific field name
  }]
}

// Color mapping for different node types
const getColorForNode = (node: string) =&gt; {
  const colors = {
    'Homepage': 'rgba(99, 102, 241, 0.8)',
    'Product Page': 'rgba(16, 185, 129, 0.8)',
    'Search': 'rgba(245, 158, 11, 0.8)',
    'Cart': 'rgba(139, 92, 246, 0.8)',
    'Blog': 'rgba(236, 72, 153, 0.8)',
    'Checkout': 'rgba(34, 197, 94, 0.8)',
    'Purchase': 'rgba(20, 184, 166, 0.8)',
    'Reviews': 'rgba(251, 146, 60, 0.8)',
    'Exit': 'rgba(239, 68, 68, 0.8)'
  }
  return colors[node] || 'rgba(156, 163, 175, 0.8)'
}

onMounted(() =&gt; {
  if (!sankeyCanvas.value) return
  
  const ctx = sankeyCanvas.value.getContext('2d')
  if (!ctx) return
  
  chartInstance = new ChartJS(ctx, {
    type: 'sankey',
    data: sankeyData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) =&gt; {
              const item = context.dataset.data[context.dataIndex]
              return \`\${item.from} → \${item.to}: \${item.flow} users\`
            }
          }
        },
        legend: {
          display: false
        }
      }
    }
  })
})

onUnmounted(() =&gt; {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.sankey-chart {
  width: 100%;
  height: 500px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Key Configuration Options</h4>
              <pre><code>// Sankey-specific options
{
  data: {
    datasets: [{
      // Flow data format
      data: [
        { from: 'Source A', to: 'Target B', flow: 100 },
        { from: 'Source A', to: 'Target C', flow: 50 },
        { from: 'Target B', to: 'Final', flow: 80 }
      ],
      
      // Color modes
      colorMode: 'gradient', // Options: 'gradient', 'from', 'to'
      
      // Dynamic colors from source
      colorFrom: (context) =&gt; {
        const fromNode = context.dataset.data[context.dataIndex].from
        return getNodeColor(fromNode)
      },
      
      // Dynamic colors to target
      colorTo: (context) =&gt; {
        const toNode = context.dataset.data[context.dataIndex].to
        return getNodeColor(toNode)
      },
      
      // Node spacing and appearance
      nodeWidth: 10, // Width of node bars
      
      // Size calculation
      size: 'max', // 'min', 'max', or custom field name
      
      // Flow priority (for overlapping flows)
      priority: {
        'important-flow': 1,
        'secondary-flow': 2
      }
    }]
  },
  
  options: {
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) =&gt; {
            const data = context.dataset.data[context.dataIndex]
            const percentage = (data.flow / totalFlow * 100).toFixed(1)
            return \`\${data.from} → \${data.to}: \${data.flow} (\${percentage}%)\`
          }
        }
      }
    }
  }
}

// Helper: Calculate total flow for percentages
const calculateTotalFlow = (data) =&gt; {
  return data.reduce((sum, item) =&gt; sum + item.flow, 0)
}

// Multi-stage flow example
const multiStageFlow = [
  // Stage 1 → Stage 2
  { from: 'Visitors', to: 'Engaged', flow: 1000 },
  { from: 'Visitors', to: 'Bounced', flow: 500 },
  // Stage 2 → Stage 3
  { from: 'Engaged', to: 'Leads', flow: 400 },
  { from: 'Engaged', to: 'Lost', flow: 600 },
  // Stage 3 → Final
  { from: 'Leads', to: 'Customers', flow: 300 },
  { from: 'Leads', to: 'Lost', flow: 100 }
]</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>User Journey Mapping:</strong> Website navigation flow from entry to conversion or exit</li>
                <li><strong>Sales Funnel:</strong> Lead progression through qualification stages to closed deals</li>
                <li><strong>Energy Flow:</strong> Power distribution from sources through grid to consumers</li>
                <li><strong>Budget Allocation:</strong> Money flow from revenue sources to expense categories</li>
                <li><strong>Supply Chain:</strong> Product flow from suppliers through manufacturing to distribution</li>
                <li><strong>Traffic Analysis:</strong> Network data flow between nodes, bandwidth utilization</li>
                <li><strong>Workflow Processes:</strong> Task flow through team members or departments</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 4: Candlestick -->
      <div class="chart-card">
        <div class="chart-content">
          <canvas ref="candlestickCanvas"></canvas>
        </div>
        <div class="chart-doc">
          <h3>💡 What You Learn:</h3>
          <ul>
            <li><strong>Plugin:</strong> chartjs-chart-financial</li>
            <li><strong>OHLC data:</strong> Open, High, Low, Close prices</li>
            <li><strong>Color coding:</strong> Green = up, Red = down</li>
            <li><strong>Use case:</strong> Stock trading, forex, crypto analysis</li>
          </ul>
          <div class="code-example">
            <strong>Installation:</strong>
            <code>pnpm add chartjs-chart-financial</code><br>
            <strong>Data format:</strong>
            <code>{ x: date, o: 100, h: 105, l: 98, c: 103 }</code>
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('candlestick')">
              {{ expandedPanels.candlestick ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.candlestick" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Install the financial charts plugin
pnpm add chartjs-chart-financial

# Install date adapter for time-based x-axis
pnpm add chartjs-adapter-date-fns date-fns

# Or with npm
npm install chartjs-chart-financial chartjs-adapter-date-fns date-fns

# Or with yarn
yarn add chartjs-chart-financial chartjs-adapter-date-fns date-fns</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="candlestick-chart"&gt;
    &lt;canvas ref="candlestickCanvas"&gt;&lt;/canvas&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted, onUnmounted } from 'vue'
import { Chart as ChartJS, TimeScale, LinearScale, Tooltip, Legend } from 'chart.js'
import { CandlestickController, CandlestickElement, OhlcController, OhlcElement } from 'chartjs-chart-financial'
import 'chartjs-adapter-date-fns'

// Register Chart.js components and Financial plugin
ChartJS.register(
  TimeScale,
  LinearScale,
  Tooltip,
  Legend,
  CandlestickController,
  CandlestickElement,
  OhlcController,
  OhlcElement
)

const candlestickCanvas = ref&lt;HTMLCanvasElement | null&gt;(null)
let chartInstance: ChartJS | null = null

// Generate sample OHLC (Open, High, Low, Close) data
const generateOHLCData = () =&gt; {
  const data = []
  const startDate = new Date('2024-01-01')
  let basePrice = 100
  
  for (let i = 0; i &lt; 30; i++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + i)
    
    // Random daily price movement
    const change = (Math.random() - 0.5) * 10
    const open = basePrice
    const close = basePrice + change
    const high = Math.max(open, close) + Math.random() * 5
    const low = Math.min(open, close) - Math.random() * 5
    
    data.push({
      x: date.getTime(),
      o: open,
      h: high,
      l: low,
      c: close
    })
    
    basePrice = close
  }
  
  return data
}

onMounted(() =&gt; {
  if (!candlestickCanvas.value) return
  
  const ctx = candlestickCanvas.value.getContext('2d')
  if (!ctx) return
  
  chartInstance = new ChartJS(ctx, {
    type: 'candlestick',
    data: {
      datasets: [{
        label: 'Stock Price',
        data: generateOHLCData(),
        
        // Color configuration
        color: {
          up: 'rgba(34, 197, 94, 0.8)',   // Green for upward movement
          down: 'rgba(239, 68, 68, 0.8)', // Red for downward movement
          unchanged: 'rgba(156, 163, 175, 0.8)' // Gray for no change
        },
        
        // Border colors
        borderColor: {
          up: 'rgba(34, 197, 94, 1)',
          down: 'rgba(239, 68, 68, 1)',
          unchanged: 'rgba(156, 163, 175, 1)'
        }
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      parsing: false, // Data is already in correct format
      plugins: {
        tooltip: {
          callbacks: {
            label: (context) =&gt; {
              const data = context.raw
              return [
                \`Open: $\${data.o.toFixed(2)}\`,
                \`High: $\${data.h.toFixed(2)}\`,
                \`Low: $\${data.l.toFixed(2)}\`,
                \`Close: $\${data.c.toFixed(2)}\`,
                \`Change: $\${(data.c - data.o).toFixed(2)}\`
              ]
            }
          }
        },
        legend: {
          display: true
        }
      },
      scales: {
        x: {
          type: 'time',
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
            text: 'Price ($)'
          },
          ticks: {
            callback: (value) =&gt; \`$\${value}\`
          }
        }
      }
    }
  })
})

onUnmounted(() =&gt; {
  if (chartInstance) {
    chartInstance.destroy()
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.candlestick-chart {
  width: 100%;
  height: 500px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Key Configuration Options</h4>
              <pre><code>// Candlestick-specific options
{
  type: 'candlestick', // or 'ohlc' for OHLC bars
  
  data: {
    datasets: [{
      // OHLC data format
      data: [
        {
          x: timestamp,        // Date/time (number or Date object)
          o: 100,             // Open price
          h: 105,             // High price (must be max)
          l: 98,              // Low price (must be min)
          c: 103              // Close price
        }
      ],
      
      // Color configuration
      color: {
        up: '#22c55e',      // Close &gt; Open (bullish)
        down: '#ef4444',    // Close &lt; Open (bearish)
        unchanged: '#9ca3af' // Close === Open
      },
      
      // Border colors
      borderColor: {
        up: '#16a34a',
        down: '#dc2626',
        unchanged: '#6b7280'
      },
      
      // Border width
      borderWidth: 1
    }]
  },
  
  options: {
    parsing: false, // Data already in correct format
    
    scales: {
      x: {
        type: 'time',
        time: {
          unit: 'day',      // 'minute', 'hour', 'day', 'week', 'month'
          displayFormats: {
            day: 'MMM dd',
            hour: 'HH:mm'
          }
        }
      },
      y: {
        ticks: {
          callback: (value) =&gt; \`$\${value.toFixed(2)}\`
        }
      }
    }
  }
}

// Alternative: OHLC bars (thin lines instead of candles)
{
  type: 'ohlc',
  // ... same data format and options
}

// Real-time data update pattern
const updateCandlestickData = async () =&gt; {
  const response = await fetch('/api/stock-data')
  const newData = await response.json()
  
  chartInstance.data.datasets[0].data = newData.map(item =&gt; ({
    x: new Date(item.timestamp).getTime(),
    o: item.open,
    h: item.high,
    l: item.low,
    c: item.close
  }))
  
  chartInstance.update()
}

// Calculate technical indicators
const calculateSMA = (data: any[], period: number) =&gt; {
  return data.map((item, i, arr) =&gt; {
    if (i &lt; period - 1) return null
    const slice = arr.slice(i - period + 1, i + 1)
    const avg = slice.reduce((sum, d) =&gt; sum + d.c, 0) / period
    return { x: item.x, y: avg }
  }).filter(Boolean)
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Stock Trading:</strong> Visualize daily stock price movements with OHLC data from financial APIs</li>
                <li><strong>Forex Analysis:</strong> Currency pair trading patterns, identify support/resistance levels</li>
                <li><strong>Cryptocurrency:</strong> Crypto price tracking on exchanges, volatility analysis</li>
                <li><strong>Commodity Trading:</strong> Gold, oil, agricultural products price movements</li>
                <li><strong>Technical Analysis:</strong> Pattern recognition (doji, hammer, engulfing), trend identification</li>
                <li><strong>Algorithmic Trading:</strong> Backtesting strategies, visualizing trade signals</li>
                <li><strong>Market Sentiment:</strong> Combine with volume data to analyze market psychology</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>

    <!-- Plugin Summary -->
    <div class="summary-card">
      <h2>🎓 Advanced Plugin Ecosystem</h2>
      <div class="techniques-grid">
        <div class="technique-item">
          <div class="technique-icon">🔥</div>
          <strong>Heatmap/Matrix</strong>
          <p>2D correlation and time patterns</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📦</div>
          <strong>Treemap</strong>
          <p>Hierarchical space-filling visualization</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">🌊</div>
          <strong>Sankey</strong>
          <p>Flow and quantity movement</p>
        </div>
        <div class="technique-item">
          <div class="technique-icon">📈</div>
          <strong>Financial Charts</strong>
          <p>OHLC candlestick trading data</p>
        </div>
      </div>
      
      <div class="plugin-note">
        <h3>📚 Additional Plugins Not Shown:</h3>
        <ul>
          <li><strong>Gantt Chart:</strong> <code>chartjs-chart-gantt</code> - Project timelines</li>
          <li><strong>Sunburst:</strong> Requires custom implementation - Hierarchical radial tree</li>
          <li><strong>Network Graph:</strong> Custom plugin - Node relationships</li>
        </ul>
        <p><strong>💡 Pro Tip:</strong> Search "chartjs-chart-*" on npm for more specialized plugins!</p>
      </div>
    </div>

    <!-- Installation Guide -->
    <div class="install-card">
      <h2>🚀 How to Use Plugins in Your Project</h2>
      <div class="install-steps">
        <div class="step">
          <div class="step-number">1</div>
          <div class="step-content">
            <h4>Install the Plugin</h4>
            <code>pnpm add chartjs-chart-matrix</code>
          </div>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <div class="step-content">
            <h4>Import and Register</h4>
            <code>import { MatrixController, MatrixElement } from 'chartjs-chart-matrix'</code><br>
            <code>ChartJS.register(MatrixController, MatrixElement)</code>
          </div>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <div class="step-content">
            <h4>Use Like Any Chart</h4>
            <code>{ type: 'matrix', data: {...}, options: {...} }</code>
          </div>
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
  margin-bottom: 20px;
  line-height: 1.6;
}

.alert-info {
  background: #dbeafe;
  border-left: 4px solid #3b82f6;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 32px;
  color: #1e40af;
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
  border-left: 3px solid #8b5cf6;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.8;
}

.code-example code {
  background: #e5e7eb;
  padding: 2px 6px;
  border-radius: 3px;
  color: #1f2937;
}

.summary-card {
  background: linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 24px;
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

.plugin-note {
  background: rgba(255, 255, 255, 0.15);
  padding: 20px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.plugin-note h3 {
  margin-top: 0;
  margin-bottom: 12px;
}

.plugin-note ul {
  margin-bottom: 12px;
}

.plugin-note li {
  margin-bottom: 8px;
}

.plugin-note code {
  background: rgba(0, 0, 0, 0.2);
  padding: 2px 6px;
  border-radius: 3px;
}

.install-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  border: 1px solid #e5e7eb;
}

.install-card h2 {
  margin-top: 0;
  margin-bottom: 24px;
  color: #1f2937;
}

.install-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.step {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.step-number {
  background: #3b82f6;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  flex-shrink: 0;
}

.step-content {
  flex: 1;
}

.step-content h4 {
  margin: 0 0 8px 0;
  color: #1f2937;
}

.step-content code {
  background: #f3f4f6;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 13px;
  display: inline-block;
  margin-top: 4px;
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
