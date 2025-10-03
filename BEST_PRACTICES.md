# 🎯 Chart.js Best Practices & Tips

## 📋 Table of Contents

1. [Design Principles](#design-principles)
2. [Performance Optimization](#performance-optimization)
3. [Accessibility](#accessibility)
4. [Common Mistakes](#common-mistakes)
5. [Production Checklist](#production-checklist)

---

## Design Principles

### 1. Choose the Right Chart Type

| Data Type           | Best Chart   | Why                        |
| ------------------- | ------------ | -------------------------- |
| Trend over time     | Line         | Shows continuous change    |
| Compare categories  | Bar          | Easy to compare heights    |
| Parts of whole      | Pie/Doughnut | Shows proportions visually |
| Multiple dimensions | Radar        | Compare across dimensions  |
| Correlation         | Scatter      | Shows relationships        |
| Distribution        | Histogram    | Shows data spread          |

### 2. Color Guidelines

#### Use Consistent Color Schemes

```javascript
// ✅ Good - Consistent palette
const brandColors = {
  primary: "#3b82f6",
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
};

// ❌ Bad - Random colors
backgroundColor: ["#ff0000", "#00ff00", "#0000ff", "#ffff00"];
```

#### Ensure Sufficient Contrast

```javascript
// ✅ Good - Readable
borderColor: "#1e40af"; // Dark blue
backgroundColor: "#dbeafe"; // Light blue

// ❌ Bad - Low contrast
borderColor: "#93c5fd";
backgroundColor: "#bfdbfe";
```

#### Use Color-Blind Friendly Palettes

```javascript
// ✅ Color-blind safe palette
const accessibleColors = [
  "#0173b2", // Blue
  "#de8f05", // Orange
  "#029e73", // Green
  "#cc78bc", // Purple
  "#ca9161", // Brown
  "#ece133", // Yellow
];
```

### 3. Typography

```javascript
plugins: {
  title: {
    font: {
      size: 18,              // Readable size
      weight: 'bold',        // Clear hierarchy
      family: 'Inter, sans-serif'
    }
  },
  legend: {
    labels: {
      font: {
        size: 14,            // Slightly smaller than title
        family: 'Inter, sans-serif'
      }
    }
  }
}
```

### 4. Spacing & Padding

```javascript
// Give charts room to breathe
options: {
  layout: {
    padding: {
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }
  }
}
```

---

## Performance Optimization

### 1. Reduce Data Points

```javascript
// ❌ Bad - 1000 data points
data: Array.from({ length: 1000 }, (_, i) => i);

// ✅ Good - Aggregate to reasonable amount
data: [10, 20, 30, 40, 50]; // ~20-50 points ideal for line charts
```

### 2. Disable Animations for Real-Time Data

```javascript
// For live updating charts
options: {
  animation: {
    duration: 0; // No animation = smoother updates
  }
}
```

### 3. Use Point Radius 0 for Large Datasets

```javascript
datasets: [
  {
    pointRadius: 0, // Don't draw points
    borderWidth: 2, // Keep line visible
    data: largeDataset,
  },
];
```

### 4. Implement Data Decimation

```javascript
// Only show every nth point when zoomed out
scales: {
  x: {
    ticks: {
      maxTicksLimit: 20; // Limit number of labels
    }
  }
}
```

### 5. Debounce Updates

```javascript
import { debounce } from "lodash";

const updateChart = debounce(() => {
  chartData.value = newData;
}, 300); // Wait 300ms after last update
```

---

## Accessibility

### 1. Add Descriptive Titles

```javascript
plugins: {
  title: {
    display: true,
    text: 'Monthly Revenue for 2025'  // Clear, descriptive
  }
}
```

### 2. Use Aria Labels

```vue
<div
  role="img"
  aria-label="Line chart showing monthly revenue increasing from $10K to $50K"
>
  <Line :data="data" :options="options" />
</div>
```

### 3. Provide Data Table Alternative

```vue
<div class="chart-container">
  <Line :data="data" :options="options" />
  
  <!-- Hidden table for screen readers -->
  <table class="sr-only">
    <caption>Monthly Revenue Data</caption>
    <thead>
      <tr>
        <th>Month</th>
        <th>Revenue</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="(value, index) in data.datasets[0].data" :key="index">
        <td>{{ data.labels[index] }}</td>
        <td>${{ value }}</td>
      </tr>
    </tbody>
  </table>
</div>

<style>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}
</style>
```

### 4. Keyboard Navigation

```javascript
// Enable keyboard interaction for tooltips
options: {
  plugins: {
    tooltip: {
      enabled: true,
      // Tooltips work with keyboard focus
    }
  }
}
```

---

## Common Mistakes

### ❌ Mistake 1: Bar Chart Not Starting at Zero

```javascript
// ❌ WRONG - Misleading!
scales: {
  y: {
    min: 80,  // Makes differences look bigger than they are
    max: 100
  }
}

// ✅ CORRECT
scales: {
  y: {
    beginAtZero: true  // Honest comparison
  }
}
```

### ❌ Mistake 2: Too Many Pie Slices

```javascript
// ❌ WRONG - Hard to read
labels: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"]; // 10 slices!

// ✅ CORRECT - Group small values
labels: ["A", "B", "C", "D", "Other"]; // 5-7 slices max
data: [30, 25, 20, 15, 10]; // Combine small slices into "Other"
```

### ❌ Mistake 3: Dual Y-Axes with Different Scales

```javascript
// ❌ WRONG - Misleading correlation
// One axis 0-100, other 0-1000000
// Lines cross but values unrelated

// ✅ CORRECT - Use normalized data or separate charts
// Or clearly label what each axis represents
```

### ❌ Mistake 4: 3D Charts (Avoid!)

```javascript
// ❌ NEVER USE 3D CHARTS
// They distort perception and are hard to read

// ✅ USE 2D charts with good design
```

### ❌ Mistake 5: Not Sorting Bar Charts

```javascript
// ❌ WRONG - Random order
labels: ["Product B", "Product A", "Product D", "Product C"];
data: [20, 50, 30, 40];

// ✅ CORRECT - Sorted by value
labels: ["Product A", "Product D", "Product C", "Product B"];
data: [50, 40, 30, 20]; // Descending order
```

---

## Production Checklist

### Before Deploying

- [ ] **Responsive Design**

  - [ ] Works on mobile (320px width)
  - [ ] Works on tablet (768px width)
  - [ ] Works on desktop (1920px width)

- [ ] **Data Handling**

  - [ ] Loading states shown
  - [ ] Error states handled
  - [ ] Empty states handled (no data)
  - [ ] Edge cases tested (0 values, negative numbers, huge numbers)

- [ ] **Performance**

  - [ ] Less than 100 data points per chart (or decimated)
  - [ ] Animations disabled for real-time updates
  - [ ] No memory leaks (intervals cleared on unmount)

- [ ] **Accessibility**

  - [ ] Descriptive titles
  - [ ] ARIA labels
  - [ ] Color contrast ratio > 4.5:1
  - [ ] Works with keyboard navigation

- [ ] **Browser Support**

  - [ ] Tested in Chrome
  - [ ] Tested in Firefox
  - [ ] Tested in Safari
  - [ ] Tested in Edge

- [ ] **Code Quality**
  - [ ] No console errors
  - [ ] TypeScript types correct
  - [ ] No hardcoded data (unless demo)
  - [ ] Comments for complex logic

### Security

```javascript
// ✅ Sanitize user input before displaying
const sanitize = (text) => {
  return text.replace(/[<>]/g, "");
};

plugins: {
  title: {
    text: sanitize(userProvidedTitle);
  }
}
```

### Error Handling

```javascript
async function fetchChartData() {
  try {
    const response = await fetch("/api/data");
    if (!response.ok) throw new Error("Failed to fetch");

    const data = await response.json();
    chartData.value = data;
  } catch (error) {
    console.error("Chart error:", error);
    // Show error state to user
    showError.value = true;
  }
}
```

---

## Advanced Tips

### 1. Custom Plugins

```javascript
const customPlugin = {
  id: "customCanvasBackgroundColor",
  beforeDraw: (chart) => {
    const ctx = chart.canvas.getContext("2d");
    ctx.save();
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#f9fafb";
    ctx.fillRect(0, 0, chart.width, chart.height);
    ctx.restore();
  },
};

// Register it
ChartJS.register(customPlugin);
```

### 2. Export Chart as Image

```javascript
function exportChart() {
  const chart = chartRef.value.chart;
  const url = chart.toBase64Image();

  // Download
  const link = document.createElement("a");
  link.download = "chart.png";
  link.href = url;
  link.click();
}
```

### 3. Click Events

```javascript
options: {
  onClick: (event, elements) => {
    if (elements.length > 0) {
      const element = elements[0];
      const datasetIndex = element.datasetIndex;
      const index = element.index;
      const value = data.datasets[datasetIndex].data[index];

      console.log("Clicked:", value);
      // Handle click (e.g., drill down, show modal)
    }
  };
}
```

### 4. Dynamic Updates

```javascript
// Smooth transitions when data changes
watch(apiData, (newData) => {
  // Update gradually
  chartData.value = {
    ...chartData.value,
    datasets: [
      {
        ...chartData.value.datasets[0],
        data: newData,
      },
    ],
  };
});
```

---

## Resources

- 📖 [Chart.js Official Docs](https://www.chartjs.org/docs/)
- 🎨 [ColorBrewer (Color Schemes)](https://colorbrewer2.org/)
- ♿ [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- 📊 [Data Visualization Catalogue](https://datavizcatalogue.com/)
- 💡 [Chart.js Examples](https://www.chartjs.org/docs/latest/samples/)

---

## Quick Wins

### Make Any Chart Better in 5 Minutes

1. **Add meaningful title**

   ```javascript
   title: { display: true, text: 'What this shows' }
   ```

2. **Format numbers nicely**

   ```javascript
   ticks: {
     callback: (v) => v.toLocaleString();
   }
   ```

3. **Round bar corners**

   ```javascript
   borderRadius: 6;
   ```

4. **Add transparency**

   ```javascript
   backgroundColor: "rgba(59, 130, 246, 0.5)"; // 50% opacity
   ```

5. **Smooth line curves**
   ```javascript
   tension: 0.4;
   ```

---

Remember: **The best chart is the one that clearly communicates your data to your audience!** 📊✨
