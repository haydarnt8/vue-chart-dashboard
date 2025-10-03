<script setup lang="ts">
// ============================================
// REAL-WORLD EXAMPLES
// ============================================
// Practical, production-ready chart implementations
// that you can use in actual projects

import { ref, onMounted, onUnmounted } from 'vue'
import { Line, Bar, Doughnut, Pie, Chart, Radar } from 'vue-chartjs'

// Expansion panel state
const expandedPanels = ref<Record<string, boolean>>({
  salesFunnel: false,
  financial: false,
  engagement: false,
  demographics: false,
  satisfaction: false,
  realtime: false
})

const togglePanel = (panel: string) => {
  expandedPanels.value[panel] = !expandedPanels.value[panel]
}

// ============================================
// EXAMPLE 1: E-COMMERCE DASHBOARD
// ============================================
// Sales funnel with conversion rates

const salesFunnelData = ref({
  labels: ['Visitors', 'Added to Cart', 'Checkout', 'Purchased'],
  datasets: [{
    label: 'Conversion Funnel',
    data: [10000, 3500, 2100, 1850],
    backgroundColor: [
      '#3b82f6',
      '#10b981',
      '#f59e0b',
      '#8b5cf6'
    ],
    borderWidth: 0
  }]
})

const salesFunnelOptions = ref({
  indexAxis: 'y' as const,
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🛒 E-Commerce Sales Funnel',
      font: { size: 18, weight: 'bold' as const }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const value = context.parsed.x
          const total = 10000
          const percentage = ((value / total) * 100).toFixed(1)
          return `${value.toLocaleString()} visitors (${percentage}% of total)`
        }
      }
    }
  },
  scales: {
    x: {
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return (value / 1000) + 'K'
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 2: FINANCIAL DASHBOARD
// ============================================
// Monthly revenue and expenses with profit

const financialData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Revenue',
      data: [45000, 52000, 48000, 61000, 58000, 63000, 71000, 68000, 75000, 82000, 79000, 88000],
      backgroundColor: '#10b981',
      borderColor: '#059669',
      borderWidth: 2
    },
    {
      label: 'Expenses',
      data: [32000, 35000, 34000, 38000, 36000, 39000, 42000, 41000, 43000, 46000, 45000, 48000],
      backgroundColor: '#ef4444',
      borderColor: '#dc2626',
      borderWidth: 2
    },
    {
      type: 'line' as const,
      label: 'Profit',
      data: [13000, 17000, 14000, 23000, 22000, 24000, 29000, 27000, 32000, 36000, 34000, 40000],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderWidth: 3,
      fill: false,
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 6,
      yAxisID: 'y1'
    }
  ]
})

const financialOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '💰 Financial Overview 2025',
      font: { size: 18, weight: 'bold' as const }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return context.dataset.label + ': $' + context.parsed.y.toLocaleString()
        }
      }
    }
  },
  scales: {
    y: {
      type: 'linear' as const,
      display: true,
      position: 'left' as const,
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return '$' + (value / 1000) + 'K'
        }
      },
      title: {
        display: true,
        text: 'Revenue & Expenses'
      }
    },
    y1: {
      type: 'linear' as const,
      display: true,
      position: 'right' as const,
      beginAtZero: true,
      grid: {
        drawOnChartArea: false
      },
      ticks: {
        callback: function(value: any) {
          return '$' + (value / 1000) + 'K'
        }
      },
      title: {
        display: true,
        text: 'Profit'
      }
    }
  }
})

// ============================================
// EXAMPLE 3: ANALYTICS DASHBOARD
// ============================================
// User engagement metrics over time

const engagementData = ref({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Active Users',
    data: [4200, 5100, 4800, 6200, 7500, 8900, 7200],
    fill: true,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderColor: '#3b82f6',
    tension: 0.4,
    pointRadius: 5,
    pointBackgroundColor: '#3b82f6',
    pointBorderColor: '#fff',
    pointBorderWidth: 2,
    pointHoverRadius: 7
  }]
})

const engagementOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📊 Weekly User Engagement',
      font: { size: 18, weight: 'bold' as const }
    },
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return (value / 1000) + 'K'
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 4: CUSTOMER DEMOGRAPHICS
// ============================================
// Age distribution pie chart

const demographicsData = ref({
  labels: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'],
  datasets: [{
    label: 'Customer Age Groups',
    data: [15, 32, 28, 15, 7, 3],
    backgroundColor: [
      '#ef4444',
      '#f59e0b',
      '#10b981',
      '#3b82f6',
      '#8b5cf6',
      '#ec4899'
    ],
    borderWidth: 2,
    borderColor: '#fff'
  }]
})

const demographicsOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '👥 Customer Demographics by Age',
      font: { size: 18, weight: 'bold' as const }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const label = context.label || ''
          const value = context.parsed
          return `${label}: ${value}%`
        }
      }
    },
    legend: {
      position: 'right' as const
    }
  }
})

// ============================================
// EXAMPLE 5: CUSTOMER SATISFACTION RADAR
// ============================================
// Multi-dimensional satisfaction scores

const satisfactionData = ref({
  labels: ['Product Quality', 'Customer Service', 'Delivery Speed', 'Value for Money', 'Website UX', 'Return Policy'],
  datasets: [{
    label: 'Current Quarter',
    data: [88, 92, 78, 85, 90, 82],
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderColor: '#3b82f6',
    borderWidth: 2,
    pointBackgroundColor: '#3b82f6',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: '#3b82f6'
  }]
})

const satisfactionOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '⭐ Customer Satisfaction Scores',
      font: { size: 18, weight: 'bold' as const }
    }
  },
  scales: {
    r: {
      min: 0,
      max: 100,
      ticks: {
        stepSize: 20,
        callback: function(value: any) {
          return value + '%'
        }
      }
    }
  }
})

// ============================================
// EXAMPLE 6: REAL-TIME MONITORING
// ============================================
// Server response times with live updates

const serverData = ref({
  labels: Array.from({ length: 20 }, (_, i) => `-${20 - i}s`),
  datasets: [{
    label: 'Response Time (ms)',
    data: Array.from({ length: 20 }, () => Math.random() * 100 + 50),
    borderColor: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    tension: 0.4,
    fill: true,
    pointRadius: 0,
    borderWidth: 2
  }]
})

const serverOptions = ref({
  responsive: true,
  animation: {
    duration: 0  // No animation for real-time data
  },
  plugins: {
    title: {
      display: true,
      text: '⚡ Real-Time Server Response Time',
      font: { size: 18, weight: 'bold' as const }
    },
    legend: {
      display: false
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 200,
      title: {
        display: true,
        text: 'Response Time (ms)'
      }
    },
    x: {
      title: {
        display: true,
        text: 'Time (seconds ago)'
      }
    }
  }
})

// Simulate real-time updates
// LEARNING NOTE: When updating chart data in real-time, we need to be careful with Vue's reactivity
// We create a deep clone to avoid circular reference issues with reactive proxies
// Also, we store the interval ID so we can clear it when component unmounts (prevent memory leaks)
let updateInterval: number

onMounted(() => {
  updateInterval = setInterval(() => {
    // Create a new array without the first element, then add new data
    // This avoids mutating the reactive array directly which can cause stack overflow
    const currentData = [...serverData.value.datasets[0].data]
    currentData.shift()
    currentData.push(Math.random() * 100 + 50)
    
    // Update with completely new object structure to trigger Chart.js update
    serverData.value = {
      labels: Array.from({ length: 20 }, (_, i) => `-${20 - i}s`),
      datasets: [{
        ...serverData.value.datasets[0],
        data: currentData
      }]
    }
  }, 1000)
})

// Clean up interval when component unmounts to prevent memory leaks
onUnmounted(() => {
  if (updateInterval) {
    clearInterval(updateInterval)
  }
})
</script>

<template>
  <div class="page">
    <h1 class="page-title">🌎 Real-World Examples</h1>
    <p class="page-description">
      Production-ready chart implementations you can use in actual projects.
      <strong>Copy, customize, and deploy!</strong>
    </p>

    <div class="charts-grid">
      <!-- Example 1: Sales Funnel -->
      <div class="chart-card">
        <div class="chart-content">
          <Bar :data="salesFunnelData" :options="salesFunnelOptions" />
        </div>
        <div class="chart-doc">
          <h3>💼 Use Case: E-Commerce</h3>
          <ul>
            <li><strong>What it shows:</strong> Conversion funnel from visitors to purchase</li>
            <li><strong>Key insight:</strong> Identify drop-off points in sales process</li>
            <li><strong>Action:</strong> Improve checkout if big drop between cart & purchase</li>
          </ul>
          <div class="code-tip">
            <strong>💡 Pro Tip:</strong> Add conversion rate % in tooltip to quickly spot issues
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('salesFunnel')">
              {{ expandedPanels.salesFunnel ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.salesFunnel" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Vue 3 with Chart.js and vue-chartjs
pnpm add chart.js vue-chartjs

# Or with npm
npm install chart.js vue-chartjs

# Or with yarn
yarn add chart.js vue-chartjs</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="sales-funnel"&gt;
    &lt;Bar :data="salesFunnelData" :options="salesFunnelOptions" /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'
import { Bar } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const salesFunnelData = ref({
  labels: ['Visitors', 'Added to Cart', 'Checkout', 'Purchased'],
  datasets: [{
    label: 'Conversion Funnel',
    data: [10000, 3500, 2100, 1850],
    backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
    borderWidth: 0
  }]
})

const salesFunnelOptions = ref({
  indexAxis: 'y', // Horizontal bars
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '🛒 E-Commerce Sales Funnel',
      font: { size: 18, weight: 'bold' }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const value = context.parsed.x
          const total = 10000
          const percentage = ((value / total) * 100).toFixed(1)
          return \`\${value.toLocaleString()} visitors (\${percentage}% of total)\`
        }
      }
    }
  },
  scales: {
    x: {
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return (value / 1000) + 'K'
        }
      }
    }
  }
})

// Optional: Fetch data from API
onMounted(async () => {
  try {
    const response = await fetch('/api/sales-funnel')
    const data = await response.json()
    salesFunnelData.value = {
      labels: data.labels,
      datasets: [{
        label: 'Conversion Funnel',
        data: data.values,
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'],
        borderWidth: 0
      }]
    }
  } catch (error) {
    console.error('Failed to fetch sales funnel data:', error)
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.sales-funnel {
  width: 100%;
  height: 400px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Calculate and display conversion rates
tooltip: {
  callbacks: {
    afterLabel: function(context: any) {
      const index = context.dataIndex
      if (index === 0) return ''
      
      const current = context.parsed.x
      const previous = context.dataset.data[index - 1]
      const conversionRate = ((current / previous) * 100).toFixed(1)
      return \`Conversion: \${conversionRate}% from previous step\`
    }
  }
}

// Add data labels on bars
plugins: {
  datalabels: {
    anchor: 'end',
    align: 'right',
    formatter: (value: number) =&gt; value.toLocaleString(),
    color: '#fff',
    font: { weight: 'bold' }
  }
}

// Color based on drop-off severity
backgroundColor: (context: any) =&gt; {
  const index = context.dataIndex
  if (index === 0) return '#10b981' // Green for entry
  
  const current = context.dataset.data[index]
  const previous = context.dataset.data[index - 1]
  const rate = (current / previous) * 100
  
  if (rate &gt; 80) return '#10b981' // Good conversion
  if (rate &gt; 50) return '#f59e0b' // Medium conversion
  return '#ef4444' // Poor conversion
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>E-Commerce Checkout:</strong> Track visitors → cart → checkout → purchase flow</li>
                <li><strong>SaaS Sign-up:</strong> Landing page → trial → subscription → paid customer</li>
                <li><strong>Lead Generation:</strong> Website visit → form fill → qualified lead → sales call</li>
                <li><strong>Content Marketing:</strong> Article view → email signup → download → customer</li>
                <li><strong>App Onboarding:</strong> Install → account creation → feature usage → retention</li>
                <li><strong>Sales Pipeline:</strong> Prospect → qualified → proposal → negotiation → closed</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 2: Financial -->
      <div class="chart-card">
        <div class="chart-content">
          <Chart type="bar" :data="financialData" :options="financialOptions" />
        </div>
        <div class="chart-doc">
          <h3>💰 Use Case: Business Finance</h3>
          <ul>
            <li><strong>What it shows:</strong> Revenue, expenses, and profit trends</li>
            <li><strong>Key insight:</strong> Profit margin trends over time</li>
            <li><strong>Technique:</strong> Dual Y-axes for different scales</li>
            <li><strong>Action:</strong> Spot months where expenses grew faster than revenue</li>
          </ul>
          <div class="code-tip">
            <strong>💡 Pro Tip:</strong> Use bars for absolute values, line for derived metrics
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('financial')">
              {{ expandedPanels.financial ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.financial" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Vue 3 with Chart.js and vue-chartjs
pnpm add chart.js vue-chartjs

# Or with npm
npm install chart.js vue-chartjs

# Or with yarn
yarn add chart.js vue-chartjs</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="financial-dashboard"&gt;
    &lt;Chart type="bar" :data="financialData" :options="financialOptions" /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'
import { Chart } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend } from 'chart.js'

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend)

const financialData = ref({
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Revenue',
      data: [45000, 52000, 48000, 61000, 58000, 63000, 71000, 68000, 75000, 82000, 79000, 88000],
      backgroundColor: '#10b981',
      borderColor: '#059669',
      borderWidth: 2
    },
    {
      label: 'Expenses',
      data: [32000, 35000, 34000, 38000, 36000, 39000, 42000, 41000, 43000, 46000, 45000, 48000],
      backgroundColor: '#ef4444',
      borderColor: '#dc2626',
      borderWidth: 2
    },
    {
      type: 'line',
      label: 'Profit',
      data: [13000, 17000, 14000, 23000, 22000, 24000, 29000, 27000, 32000, 36000, 34000, 40000],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      borderWidth: 3,
      fill: false,
      tension: 0.4,
      pointRadius: 4,
      pointHoverRadius: 6,
      yAxisID: 'y1' // Use secondary Y-axis
    }
  ]
})

const financialOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '💰 Financial Overview 2025',
      font: { size: 18, weight: 'bold' }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return context.dataset.label + ': $' + context.parsed.y.toLocaleString()
        }
      }
    }
  },
  scales: {
    y: {
      type: 'linear',
      display: true,
      position: 'left',
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return '$' + (value / 1000) + 'K'
        }
      },
      title: {
        display: true,
        text: 'Revenue & Expenses'
      }
    },
    y1: {
      type: 'linear',
      display: true,
      position: 'right',
      beginAtZero: true,
      grid: {
        drawOnChartArea: false // Don't draw grid lines for this axis
      },
      ticks: {
        callback: function(value: any) {
          return '$' + (value / 1000) + 'K'
        }
      },
      title: {
        display: true,
        text: 'Profit'
      }
    }
  }
})

// API integration example
onMounted(async () => {
  try {
    const response = await fetch('/api/financial-data')
    const data = await response.json()
    
    // Calculate profit from revenue and expenses
    const profit = data.revenue.map((rev: number, i: number) =&gt; rev - data.expenses[i])
    
    financialData.value = {
      labels: data.months,
      datasets: [
        {
          label: 'Revenue',
          data: data.revenue,
          backgroundColor: '#10b981',
          borderColor: '#059669',
          borderWidth: 2
        },
        {
          label: 'Expenses',
          data: data.expenses,
          backgroundColor: '#ef4444',
          borderColor: '#dc2626',
          borderWidth: 2
        },
        {
          type: 'line',
          label: 'Profit',
          data: profit,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 3,
          fill: false,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 6,
          yAxisID: 'y1'
        }
      ]
    }
  } catch (error) {
    console.error('Failed to fetch financial data:', error)
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.financial-dashboard {
  width: 100%;
  height: 500px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Add profit margin percentage calculation
tooltip: {
  callbacks: {
    afterBody: function(context: any[]) {
      if (context[0].datasetIndex === 2) { // Profit line
        const profit = context[0].parsed.y
        const revenue = context[0].chart.data.datasets[0].data[context[0].dataIndex]
        const margin = ((profit / revenue) * 100).toFixed(1)
        return \`Profit Margin: \${margin}%\`
      }
    }
  }
}

// Highlight negative profit months
backgroundColor: (context: any) =&gt; {
  const value = context.dataset.data[context.dataIndex]
  return value &lt; 0 ? '#ef4444' : '#10b981'
}

// Add trend arrows
plugins: {
  annotation: {
    annotations: {
      trend: {
        type: 'line',
        yMin: 13000,
        yMax: 40000,
        borderColor: 'rgba(59, 130, 246, 0.3)',
        borderWidth: 2,
        borderDash: [5, 5],
        label: {
          content: 'Growth Trend',
          enabled: true
        }
      }
    }
  }
}

// Currency formatting helper
const formatCurrency = (value: number) =&gt; {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Monthly P&L Statement:</strong> Track revenue, expenses, and profit margin trends</li>
                <li><strong>Budget vs Actual:</strong> Compare projected expenses against actual spending</li>
                <li><strong>Departmental Spending:</strong> Break down expenses by department or category</li>
                <li><strong>Cash Flow Analysis:</strong> Monitor inflows and outflows to predict liquidity</li>
                <li><strong>Quarterly Performance:</strong> Compare financial metrics across fiscal quarters</li>
                <li><strong>Break-even Analysis:</strong> Identify when revenue exceeds fixed and variable costs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 3: Engagement -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="engagementData" :options="engagementOptions" />
        </div>
        <div class="chart-doc">
          <h3>📊 Use Case: Product Analytics</h3>
          <ul>
            <li><strong>What it shows:</strong> Daily active user patterns</li>
            <li><strong>Key insight:</strong> Weekend spike shows leisure usage</li>
            <li><strong>Action:</strong> Schedule marketing campaigns for Friday</li>
            <li><strong>Technique:</strong> Area fill emphasizes magnitude</li>
          </ul>
          <div class="code-tip">
            <strong>💡 Pro Tip:</strong> Compare week-over-week to spot growth trends
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('engagement')">
              {{ expandedPanels.engagement ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.engagement" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Vue 3 with Chart.js and vue-chartjs
pnpm add chart.js vue-chartjs

# Or with npm
npm install chart.js vue-chartjs

# Or with yarn
yarn add chart.js vue-chartjs</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="engagement-chart"&gt;
    &lt;Line :data="engagementData" :options="engagementOptions" /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js'

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const engagementData = ref({
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [{
    label: 'Active Users',
    data: [4200, 5100, 4800, 6200, 7500, 8900, 7200],
    fill: true,
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderColor: '#3b82f6',
    tension: 0.4,
    pointRadius: 5,
    pointBackgroundColor: '#3b82f6',
    pointBorderColor: '#fff',
    pointBorderWidth: 2,
    pointHoverRadius: 7
  }]
})

const engagementOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '📊 Weekly User Engagement',
      font: { size: 18, weight: 'bold' }
    },
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return \`Active Users: \${context.parsed.y.toLocaleString()}\`
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        callback: function(value: any) {
          return (value / 1000) + 'K'
        }
      }
    }
  }
})

// Fetch engagement data from analytics API
onMounted(async () => {
  try {
    const response = await fetch('/api/user-engagement')
    const data = await response.json()
    
    engagementData.value = {
      labels: data.days,
      datasets: [{
        label: 'Active Users',
        data: data.activeUsers,
        fill: true,
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        tension: 0.4,
        pointRadius: 5,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointHoverRadius: 7
      }]
    }
  } catch (error) {
    console.error('Failed to fetch engagement data:', error)
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.engagement-chart {
  width: 100%;
  height: 400px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Add week-over-week comparison
datasets: [
  {
    label: 'This Week',
    data: [4200, 5100, 4800, 6200, 7500, 8900, 7200],
    borderColor: '#3b82f6',
    backgroundColor: 'rgba(59, 130, 246, 0.2)'
  },
  {
    label: 'Last Week',
    data: [3800, 4700, 4200, 5800, 6900, 8200, 6800],
    borderColor: '#9ca3af',
    backgroundColor: 'rgba(156, 163, 175, 0.1)',
    borderDash: [5, 5]
  }
]

// Show percentage change in tooltip
tooltip: {
  callbacks: {
    afterLabel: function(context: any) {
      const currentWeek = context.dataset.data[context.dataIndex]
      const lastWeek = context.chart.data.datasets[1].data[context.dataIndex]
      const change = ((currentWeek - lastWeek) / lastWeek * 100).toFixed(1)
      const arrow = change &gt; 0 ? '↑' : '↓'
      return \`\${arrow} \${Math.abs(change)}% vs last week\`
    }
  }
}

// Highlight peak day
plugins: {
  annotation: {
    annotations: {
      peakDay: {
        type: 'point',
        xValue: 'Sat', // Peak day
        yValue: 8900,
        backgroundColor: '#10b981',
        borderColor: '#059669',
        borderWidth: 2,
        radius: 8,
        label: {
          content: 'Peak',
          enabled: true,
          position: 'top'
        }
      }
    }
  }
}

// Auto-refresh every 5 minutes
setInterval(async () => {
  const response = await fetch('/api/user-engagement')
  const data = await response.json()
  engagementData.value.datasets[0].data = data.activeUsers
}, 300000) // 5 minutes</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Daily Active Users (DAU):</strong> Track user engagement patterns throughout the week</li>
                <li><strong>Session Duration Trends:</strong> Monitor average time users spend in your app</li>
                <li><strong>Feature Usage:</strong> Measure adoption of new features over time</li>
                <li><strong>Content Engagement:</strong> Track article views, video plays, or downloads by day</li>
                <li><strong>Email Campaign Performance:</strong> Monitor open and click rates day-by-day</li>
                <li><strong>Social Media Analytics:</strong> Track likes, shares, comments, or follower growth</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 4: Demographics -->
      <div class="chart-card">
        <div class="chart-content">
          <Pie :data="demographicsData" :options="demographicsOptions" />
        </div>
        <div class="chart-doc">
          <h3>👥 Use Case: Marketing</h3>
          <ul>
            <li><strong>What it shows:</strong> Customer base composition by age</li>
            <li><strong>Key insight:</strong> 60% are 25-44 (prime demographic)</li>
            <li><strong>Action:</strong> Target ads to underrepresented 18-24 group</li>
            <li><strong>Technique:</strong> Pie for percentage composition</li>
          </ul>
          <div class="code-tip">
            <strong>💡 Pro Tip:</strong> Show % in tooltip for easy interpretation
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('demographics')">
              {{ expandedPanels.demographics ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.demographics" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Vue 3 with Chart.js and vue-chartjs
pnpm add chart.js vue-chartjs

# Or with npm
npm install chart.js vue-chartjs

# Or with yarn
yarn add chart.js vue-chartjs</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="demographics-chart"&gt;
    &lt;Pie :data="demographicsData" :options="demographicsOptions" /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'
import { Pie } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

// Register Chart.js components
ChartJS.register(ArcElement, Tooltip, Legend)

const demographicsData = ref({
  labels: ['18-24', '25-34', '35-44', '45-54', '55-64', '65+'],
  datasets: [{
    label: 'Customer Age Groups',
    data: [15, 32, 28, 15, 7, 3],
    backgroundColor: [
      '#ef4444',
      '#f59e0b',
      '#10b981',
      '#3b82f6',
      '#8b5cf6',
      '#ec4899'
    ],
    borderWidth: 2,
    borderColor: '#fff'
  }]
})

const demographicsOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '👥 Customer Demographics by Age',
      font: { size: 18, weight: 'bold' }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          const label = context.label || ''
          const value = context.parsed
          return \`\${label}: \${value}%\`
        }
      }
    },
    legend: {
      position: 'right'
    }
  }
})

// Fetch demographic data from CRM API
onMounted(async () => {
  try {
    const response = await fetch('/api/customer-demographics')
    const data = await response.json()
    
    // Calculate percentages
    const total = data.ageCounts.reduce((sum: number, count: number) =&gt; sum + count, 0)
    const percentages = data.ageCounts.map((count: number) =&gt; 
      Math.round((count / total) * 100)
    )
    
    demographicsData.value = {
      labels: data.ageGroups,
      datasets: [{
        label: 'Customer Age Groups',
        data: percentages,
        backgroundColor: [
          '#ef4444',
          '#f59e0b',
          '#10b981',
          '#3b82f6',
          '#8b5cf6',
          '#ec4899'
        ],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    }
  } catch (error) {
    console.error('Failed to fetch demographics data:', error)
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.demographics-chart {
  width: 100%;
  height: 400px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Show actual counts alongside percentages
tooltip: {
  callbacks: {
    label: function(context: any) {
      const label = context.label || ''
      const percentage = context.parsed
      // Store total count in dataset metadata
      const count = context.dataset.metadata[context.dataIndex]
      return [
        \`\${label}: \${percentage}%\`,
        \`(\${count.toLocaleString()} customers)\`
      ]
    }
  }
}

// Add doughnut-style center hole
type: 'doughnut',
options: {
  cutout: '50%' // Size of center hole (0-100%)
}

// Explode a slice (pull it out)
datasets: [{
  offset: [0, 10, 0, 0, 0, 0] // Pull out second slice by 10px
}]

// Custom color scheme based on target demographics
backgroundColor: (context: any) => {
  const targetAge = '25-34' // Your target demographic
  return context.label === targetAge 
    ? '#10b981' // Highlight target in green
    : '#9ca3af'  // Others in gray
}

// Add data labels on slices
plugins: {
  datalabels: {
    color: '#fff',
    font: {
      weight: 'bold',
      size: 14
    },
    formatter: (value: number, context: any) => {
      return value + '%'
    }
  }
}

// Gender breakdown as nested pie
datasets: [
  {
    label: 'Age',
    data: [15, 32, 28, 15, 7, 3],
    backgroundColor: [...],
    weight: 1
  },
  {
    label: 'Gender',
    data: [52, 48], // Male, Female
    backgroundColor: ['#3b82f6', '#ec4899'],
    weight: 0.5 // Inner ring
  }
]</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Customer Segmentation:</strong> Visualize customer base by age, gender, location, or income</li>
                <li><strong>Market Research:</strong> Show survey responses or market composition by demographic</li>
                <li><strong>Ad Campaign Targeting:</strong> Identify underrepresented segments for focused marketing</li>
                <li><strong>Product-Market Fit:</strong> Compare actual user demographics vs target audience</li>
                <li><strong>Diversity Reporting:</strong> Track workforce demographics for HR reporting</li>
                <li><strong>User Persona Distribution:</strong> Visualize how real users map to defined personas</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 5: Satisfaction -->
      <div class="chart-card">
        <div class="chart-content">
          <div style="height: 400px;">
            <Radar :data="satisfactionData" :options="satisfactionOptions" />
          </div>
        </div>
        <div class="chart-doc">
          <h3>⭐ Use Case: Customer Experience</h3>
          <ul>
            <li><strong>What it shows:</strong> Multi-dimensional satisfaction ratings</li>
            <li><strong>Key insight:</strong> Delivery speed is weakest (78%)</li>
            <li><strong>Action:</strong> Invest in logistics to improve delivery</li>
            <li><strong>Technique:</strong> Radar shows all dimensions at once</li>
          </ul>
          <div class="code-tip">
            <strong>💡 Pro Tip:</strong> Compare quarters by adding multiple datasets
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('satisfaction')">
              {{ expandedPanels.satisfaction ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.satisfaction" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Vue 3 with Chart.js and vue-chartjs
pnpm add chart.js vue-chartjs

# Or with npm
npm install chart.js vue-chartjs

# Or with yarn
yarn add chart.js vue-chartjs</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="satisfaction-chart"&gt;
    &lt;Radar :data="satisfactionData" :options="satisfactionOptions" /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted } from 'vue'
import { Radar } from 'vue-chartjs'
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js'

// Register Chart.js components
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend)

const satisfactionData = ref({
  labels: ['Product Quality', 'Customer Service', 'Delivery Speed', 'Value for Money', 'Website UX', 'Return Policy'],
  datasets: [{
    label: 'Current Quarter',
    data: [88, 92, 78, 85, 90, 82],
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderColor: '#3b82f6',
    borderWidth: 2,
    pointBackgroundColor: '#3b82f6',
    pointBorderColor: '#fff',
    pointHoverBackgroundColor: '#fff',
    pointHoverBorderColor: '#3b82f6'
  }]
})

const satisfactionOptions = ref({
  responsive: true,
  plugins: {
    title: {
      display: true,
      text: '⭐ Customer Satisfaction Scores',
      font: { size: 18, weight: 'bold' }
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return \`\${context.dataset.label}: \${context.parsed.r}%\`
        }
      }
    }
  },
  scales: {
    r: {
      min: 0,
      max: 100,
      ticks: {
        stepSize: 20,
        callback: function(value: any) {
          return value + '%'
        }
      }
    }
  }
})

// Fetch satisfaction data from survey API
onMounted(async () => {
  try {
    const response = await fetch('/api/customer-satisfaction')
    const data = await response.json()
    
    satisfactionData.value = {
      labels: data.categories,
      datasets: [{
        label: 'Current Quarter',
        data: data.scores,
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        borderWidth: 2,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#3b82f6'
      }]
    }
  } catch (error) {
    console.error('Failed to fetch satisfaction data:', error)
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.satisfaction-chart {
  width: 100%;
  height: 500px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Compare quarters (multi-dataset)
datasets: [
  {
    label: 'Q4 2024',
    data: [88, 92, 78, 85, 90, 82],
    backgroundColor: 'rgba(59, 130, 246, 0.2)',
    borderColor: '#3b82f6'
  },
  {
    label: 'Q3 2024',
    data: [85, 88, 75, 82, 87, 80],
    backgroundColor: 'rgba(156, 163, 175, 0.1)',
    borderColor: '#9ca3af',
    borderDash: [5, 5]
  }
]

// Highlight areas below threshold
scales: {
  r: {
    min: 0,
    max: 100,
    ticks: {
      stepSize: 20,
      callback: function(value: any) {
        if (value &lt; 80) {
          return value + '% ⚠️' // Warning emoji for low scores
        }
        return value + '%'
      },
      color: function(context: any) {
        return context.tick.value &lt; 80 ? '#ef4444' : '#6b7280'
      }
    }
  }
}

// Show improvement/decline in tooltip
tooltip: {
  callbacks: {
    afterLabel: function(context: any) {
      if (context.datasetIndex === 0 && context.chart.data.datasets[1]) {
        const current = context.parsed.r
        const previous = context.chart.data.datasets[1].data[context.dataIndex]
        const change = current - previous
        const arrow = change &gt; 0 ? '↑' : '↓'
        const color = change &gt; 0 ? 'green' : 'red'
        return \`\${arrow} \${Math.abs(change).toFixed(1)}% vs last quarter\`
      }
    }
  }
}

// Custom scale range (e.g., 1-5 stars)
scales: {
  r: {
    min: 1,
    max: 5,
    ticks: {
      stepSize: 1,
      callback: function(value: any) {
        return '⭐'.repeat(value)
      }
    }
  }
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Customer Satisfaction (CSAT):</strong> Multi-dimensional feedback on product/service aspects</li>
                <li><strong>Employee Performance Reviews:</strong> Visualize ratings across skill categories</li>
                <li><strong>Product Comparison:</strong> Compare competitors across multiple features</li>
                <li><strong>Skills Assessment:</strong> Show proficiency levels across different competencies</li>
                <li><strong>Quality Metrics:</strong> Track multiple quality indicators simultaneously</li>
                <li><strong>Health & Wellness:</strong> Visualize scores across wellness dimensions (sleep, exercise, nutrition)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Example 6: Real-Time -->
      <div class="chart-card">
        <div class="chart-content">
          <Line :data="serverData" :options="serverOptions" />
        </div>
        <div class="chart-doc">
          <h3>⚡ Use Case: DevOps Monitoring</h3>
          <ul>
            <li><strong>What it shows:</strong> Live server performance metrics</li>
            <li><strong>Key insight:</strong> Real-time updates every second</li>
            <li><strong>Action:</strong> Alert if response time exceeds threshold</li>
            <li><strong>Technique:</strong> Rolling window (keep last 20 data points)</li>
          </ul>
          <div class="code-tip">
            <strong>💡 Pro Tip:</strong> Set animation duration to 0 for smooth real-time updates
          </div>
          
          <!-- Expansion Panel for Complete Code -->
          <div class="code-panel">
            <button class="code-toggle" @click="togglePanel('realtime')">
              {{ expandedPanels.realtime ? '▼' : '▶' }} Complete Implementation Guide
            </button>
            <div v-if="expandedPanels.realtime" class="code-content">
              <h4>📦 Installation</h4>
              <pre><code># Vue 3 with Chart.js and vue-chartjs
pnpm add chart.js vue-chartjs

# Or with npm
npm install chart.js vue-chartjs

# Or with yarn
yarn add chart.js vue-chartjs</code></pre>

              <h4>📝 Complete Vue Component Code</h4>
              <pre><code>&lt;template&gt;
  &lt;div class="realtime-chart"&gt;
    &lt;Line :data="serverData" :options="serverOptions" /&gt;
  &lt;/div&gt;
&lt;/template&gt;

&lt;script setup lang="ts"&gt;
import { ref, onMounted, onUnmounted } from 'vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js'

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const serverData = ref({
  labels: Array.from({ length: 20 }, (_, i) =&gt; \`-\${20 - i}s\`),
  datasets: [{
    label: 'Response Time (ms)',
    data: Array.from({ length: 20 }, () =&gt; Math.random() * 100 + 50),
    borderColor: '#10b981',
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    tension: 0.4,
    fill: true,
    pointRadius: 0,
    borderWidth: 2
  }]
})

const serverOptions = ref({
  responsive: true,
  animation: {
    duration: 0  // No animation for real-time data
  },
  plugins: {
    title: {
      display: true,
      text: '⚡ Real-Time Server Response Time',
      font: { size: 18, weight: 'bold' }
    },
    legend: {
      display: false
    },
    tooltip: {
      callbacks: {
        label: function(context: any) {
          return \`Response Time: \${context.parsed.y.toFixed(0)}ms\`
        }
      }
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      max: 200,
      title: {
        display: true,
        text: 'Response Time (ms)'
      }
    },
    x: {
      title: {
        display: true,
        text: 'Time (seconds ago)'
      }
    }
  }
})

let updateInterval: number

onMounted(() => {
  // Simulate real-time updates every second
  updateInterval = setInterval(() => {
    // Remove oldest data point
    const newData = [...serverData.value.datasets[0].data.slice(1)]
    
    // Add new data point
    const newValue = Math.random() * 100 + 50
    newData.push(newValue)
    
    // Update reactively
    serverData.value = {
      labels: serverData.value.labels,
      datasets: [{
        ...serverData.value.datasets[0],
        data: newData
      }]
    }
  }, 1000) // Update every second
})

// IMPORTANT: Clean up interval to prevent memory leaks
onUnmounted(() => {
  if (updateInterval) {
    clearInterval(updateInterval)
  }
})
&lt;/script&gt;

&lt;style scoped&gt;
.realtime-chart {
  width: 100%;
  height: 400px;
}
&lt;/style&gt;</code></pre>

              <h4>🎨 Customization Options</h4>
              <pre><code>// Fetch real data from monitoring API
const fetchMetrics = async () =&gt; {
  try {
    const response = await fetch('/api/server-metrics')
    const data = await response.json()
    
    // Update with new value
    const newData = [...serverData.value.datasets[0].data.slice(1), data.responseTime]
    serverData.value.datasets[0].data = newData
  } catch (error) {
    console.error('Failed to fetch metrics:', error)
  }
}

// Alert on threshold breach
const checkThreshold = (value: number) =&gt; {
  const THRESHOLD = 150 // ms
  if (value &gt; THRESHOLD) {
    // Trigger alert
    console.warn(\`Response time exceeded threshold: \${value}ms\`)
    // Could send notification, email, Slack message, etc.
  }
}

// Dynamic color based on performance
backgroundColor: (context: any) =&gt; {
  const value = context.dataset.data[context.dataIndex]
  if (value &lt; 100) return 'rgba(16, 185, 129, 0.1)' // Green - Good
  if (value &lt; 150) return 'rgba(245, 158, 11, 0.1)' // Orange - Warning
  return 'rgba(239, 68, 68, 0.1)' // Red - Critical
}

// Multiple metrics simultaneously
datasets: [
  {
    label: 'Response Time',
    data: responseTimeData,
    borderColor: '#10b981',
    yAxisID: 'y'
  },
  {
    label: 'CPU Usage',
    data: cpuData,
    borderColor: '#3b82f6',
    yAxisID: 'y1'
  },
  {
    label: 'Memory Usage',
    data: memoryData,
    borderColor: '#f59e0b',
    yAxisID: 'y1'
  }
]

// Adaptive update frequency based on load
const getUpdateInterval = () =&gt; {
  const avgResponseTime = calculateAverage(serverData.value.datasets[0].data)
  if (avgResponseTime &gt; 150) return 500  // Update faster when slow
  return 1000 // Normal frequency
}

// Store historical data for analysis
const historicalData: number[] = []
const storeMetric = (value: number) =&gt; {
  historicalData.push(value)
  if (historicalData.length &gt; 1000) {
    historicalData.shift() // Keep last 1000 points
  }
}</code></pre>

              <h4>💡 Common Use Cases</h4>
              <ul>
                <li><strong>Server Monitoring:</strong> Track response time, CPU, memory, disk I/O in real-time</li>
                <li><strong>Live Trading Dashboard:</strong> Display stock prices, crypto values updating every second</li>
                <li><strong>IoT Sensor Data:</strong> Show temperature, humidity, pressure from connected devices</li>
                <li><strong>Network Traffic:</strong> Visualize bandwidth usage, packet loss, latency continuously</li>
                <li><strong>Live User Activity:</strong> Current active users, concurrent sessions on your platform</li>
                <li><strong>Manufacturing Metrics:</strong> Production rate, defect count, machine status in real-time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Implementation Guide -->
    <div class="implementation-guide">
      <h2>🛠️ How to Implement These in Your Project</h2>
      <div class="steps-grid">
        <div class="step">
          <div class="step-number">1</div>
          <h3>Identify Your Data</h3>
          <p>What metrics matter to your business? Users? Revenue? Performance?</p>
        </div>
        <div class="step">
          <div class="step-number">2</div>
          <h3>Choose Chart Type</h3>
          <p>Line for trends, Bar for comparison, Pie for composition, Radar for multi-dimensional</p>
        </div>
        <div class="step">
          <div class="step-number">3</div>
          <h3>Connect to API</h3>
          <p>Replace hardcoded data with fetch() or axios calls to your backend</p>
        </div>
        <div class="step">
          <div class="step-number">4</div>
          <h3>Add Interactivity</h3>
          <p>Custom tooltips, click handlers, drill-down navigation</p>
        </div>
        <div class="step">
          <div class="step-number">5</div>
          <h3>Style for Brand</h3>
          <p>Match colors, fonts, and design to your brand guidelines</p>
        </div>
        <div class="step">
          <div class="step-number">6</div>
          <h3>Test & Optimize</h3>
          <p>Test with edge cases (zero values, huge numbers, missing data)</p>
        </div>
      </div>
    </div>

    <!-- Quick Copy Templates -->
    <div class="templates-card">
      <h2>📋 Quick Copy Templates</h2>
      <p>Common patterns you can copy-paste and customize:</p>
      
      <div class="template">
        <h3>🔄 API Integration Pattern</h3>
        <pre><code>import { ref, onMounted } from 'vue'

const chartData = ref({ labels: [], datasets: [] })

async function fetchData() {
  const response = await fetch('/api/metrics')
  const data = await response.json()
  
  chartData.value = {
    labels: data.labels,
    datasets: [{
      label: 'Metric',
      data: data.values,
      backgroundColor: '#3b82f6'
    }]
  }
}

onMounted(() => {
  fetchData()
  setInterval(fetchData, 60000) // Update every minute
})</code></pre>
      </div>

      <div class="template">
        <h3>📊 Currency Formatting Pattern</h3>
        <pre><code>const options = {
  plugins: {
    tooltip: {
      callbacks: {
        label: function(context) {
          return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
          }).format(context.parsed.y)
        }
      }
    }
  },
  scales: {
    y: {
      ticks: {
        callback: value => '$' + (value / 1000) + 'K'
      }
    }
  }
}</code></pre>
      </div>

      <div class="template">
        <h3>⏱️ Real-Time Update Pattern</h3>
        <pre><code>onMounted(() => {
  setInterval(() => {
    // Remove oldest data point
    chartData.value.datasets[0].data.shift()
    
    // Add new data point
    chartData.value.datasets[0].data.push(getNewValue())
    
    // Trigger reactivity
    chartData.value = { ...chartData.value }
  }, 1000)
})</code></pre>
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
  color: #059669;
}

.chart-doc ul {
  margin: 0 0 16px 20px;
  line-height: 1.8;
}

.chart-doc li {
  margin-bottom: 8px;
  color: #4b5563;
}

.code-tip {
  background: #ecfdf5;
  border-left: 4px solid #10b981;
  padding: 12px;
  border-radius: 4px;
  font-size: 14px;
  color: #065f46;
}

.implementation-guide {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  padding: 32px;
  border-radius: 12px;
  margin-bottom: 24px;
}

.implementation-guide h2 {
  font-size: 24px;
  margin-bottom: 24px;
  text-align: center;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.step {
  background: rgba(255,255,255,0.15);
  padding: 20px;
  border-radius: 8px;
  backdrop-filter: blur(10px);
}

.step-number {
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

.step h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.step p {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
  line-height: 1.5;
}

.templates-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.templates-card h2 {
  font-size: 24px;
  margin-bottom: 12px;
  color: #1f2937;
}

.templates-card > p {
  color: #6b7280;
  margin-bottom: 24px;
}

.template {
  margin-bottom: 24px;
}

.template h3 {
  font-size: 18px;
  margin-bottom: 12px;
  color: #3b82f6;
}

.template pre {
  background: #f3f4f6;
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
  border: 1px solid #e5e7eb;
}

.template code {
  font-family: 'Courier New', monospace;
  font-size: 13px;
  line-height: 1.6;
  color: #1f2937;
}

/* Expansion Panel Styles */
.code-panel {
  margin-top: 20px;
  border-radius: 8px;
  overflow: hidden;
  border: 2px solid #e5e7eb;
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
  max-height: 600px;
  overflow-y: auto;
  animation: slideDown 0.3s ease;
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
  font-size: 18px;
  font-weight: 700;
  margin-top: 24px;
  margin-bottom: 12px;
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
  font-size: 14px;
  line-height: 1.6;
  margin: 12px 0;
  border-left: 4px solid #667eea;
}

.code-content pre code {
  font-family: 'Monaco', 'Menlo', 'Courier New', monospace;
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
  .code-toggle {
    font-size: 14px;
    padding: 12px 16px;
  }
  
  .code-content {
    padding: 16px;
  }
  
  .code-content pre {
    font-size: 12px;
    padding: 12px;
  }
}
</style>
