<script setup lang="ts">
// Chart.js Learning Hub - Welcome Page
</script>

<template>
  <div class="welcome-page">
    <div class="hero-section">
      <div class="hero-content">
        <div class="hero-icon">📊</div>
        <h1 class="hero-title">Chart.js Learning Hub</h1>
        <p class="hero-subtitle">Master data visualization with Vue and Chart.js</p>
        <div class="hero-badges">
          <span class="badge">34 Examples</span>
          <span class="badge">5 Levels</span>
          <span class="badge">8 Core Types</span>
          <span class="badge">4 Plugins</span>
        </div>
      </div>
    </div>

    <div class="content-section">
      <div class="section-container">
        <h2 class="section-title">🚀 What You'll Learn</h2>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">📚</div>
            <h3>Core Chart Types</h3>
            <p>Master all 8 fundamental Chart.js types: Line, Bar, Pie, Doughnut, Radar, Scatter, Polar Area, and Bubble charts.</p>
            <ul>
              <li>Line &amp; Area charts</li>
              <li>Bar &amp; Horizontal bars</li>
              <li>Pie &amp; Doughnut slices</li>
              <li>Radar &amp; Polar visualizations</li>
            </ul>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🎓</div>
            <h3>Progressive Learning</h3>
            <p>Follow a structured 5-level curriculum from basics to advanced plugin integration.</p>
            <ul>
              <li>Level 1: Basic fundamentals</li>
              <li>Level 2: Multiple datasets</li>
              <li>Level 3: Advanced features</li>
              <li>Level 4: Specialized types</li>
              <li>Level 5: Plugin ecosystem</li>
            </ul>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔌</div>
            <h3>Advanced Plugins</h3>
            <p>Explore powerful Chart.js plugins for specialized visualizations.</p>
            <ul>
              <li>Heatmaps &amp; Matrix grids</li>
              <li>Treemap hierarchies</li>
              <li>Sankey flow diagrams</li>
              <li>Financial candlesticks</li>
            </ul>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🌎</div>
            <h3>Real-World Examples</h3>
            <p>Production-ready implementations you can use in your projects.</p>
            <ul>
              <li>Dashboard layouts</li>
              <li>Interactive controls</li>
              <li>Responsive designs</li>
              <li>Best practices</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="path-section">
      <div class="section-container">
        <h2 class="section-title">🗺️ Your Learning Path</h2>
        <div class="path-grid">
          <router-link to="/basic" class="path-card">
            <div class="path-number">1</div>
            <div class="path-content">
              <h3>📚 Basic Charts</h3>
              <p>Start here! Learn the 6 fundamental chart types with simple examples.</p>
              <span class="path-count">6 charts</span>
            </div>
          </router-link>
          <router-link to="/intermediate" class="path-card">
            <div class="path-number">2</div>
            <div class="path-content">
              <h3>🎓 Intermediate</h3>
              <p>Multiple datasets, custom colors, and advanced configurations.</p>
              <span class="path-count">6 charts</span>
            </div>
          </router-link>
          <router-link to="/advanced" class="path-card">
            <div class="path-number">3</div>
            <div class="path-content">
              <h3>🚀 Advanced</h3>
              <p>Gradients, animations, logarithmic scales, and special effects.</p>
              <span class="path-count">6 charts</span>
            </div>
          </router-link>
          <router-link to="/specialized" class="path-card">
            <div class="path-number">4</div>
            <div class="path-content">
              <h3>🎯 Specialized</h3>
              <p>Bubble charts, multi-axis, 100% stacked, stepped lines, waterfall.</p>
              <span class="path-count">6 charts</span>
            </div>
          </router-link>
          <router-link to="/plugins" class="path-card">
            <div class="path-number">5</div>
            <div class="path-content">
              <h3>🔌 Advanced Plugins</h3>
              <p>Heatmaps, treemaps, sankey diagrams, and financial charts.</p>
              <span class="path-count">4 charts</span>
            </div>
          </router-link>
          <router-link to="/examples" class="path-card">
            <div class="path-number">⭐</div>
            <div class="path-content">
              <h3>🌎 Real Examples</h3>
              <p>Production-ready implementations for real-world applications.</p>
              <span class="path-count">6 charts</span>
            </div>
          </router-link>
        </div>
      </div>
    </div>

    <div class="info-section">
      <div class="section-container">
        <div class="info-grid">
          <div class="info-card">
            <h3>💡 What's Included</h3>
            <ul>
              <li><strong>34 Chart Examples</strong> - Fully documented and interactive</li>
              <li><strong>Inline Comments</strong> - Every line explained for learning</li>
              <li><strong>Live Updates</strong> - See reactive data in action</li>
              <li><strong>Responsive Design</strong> - Works on all devices</li>
              <li><strong>Copy &amp; Paste</strong> - Use code in your projects</li>
            </ul>
          </div>
          <div class="info-card">
            <h3>��️ Technologies</h3>
            <ul>
              <li><strong>Vue 3</strong> - Composition API with TypeScript</li>
              <li><strong>Chart.js 4</strong> - Latest version with all features</li>
              <li><strong>vue-chartjs</strong> - Vue wrapper for Chart.js</li>
              <li><strong>Vite</strong> - Fast build tool and dev server</li>
              <li><strong>TypeScript</strong> - Type-safe code examples</li>
            </ul>
          </div>
          <div class="info-card">
            <h3>🎯 Best For</h3>
            <ul>
              <li><strong>Beginners</strong> - Start from zero, learn progressively</li>
              <li><strong>Vue Developers</strong> - Add charts to your apps</li>
              <li><strong>Data Viz</strong> - Create beautiful dashboards</li>
              <li><strong>Students</strong> - Comprehensive learning resource</li>
              <li><strong>Teams</strong> - Share knowledge and patterns</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <div class="cta-section">
      <div class="cta-content">
        <h2>Ready to Start Learning?</h2>
        <p>Begin your journey with Level 1 - Basic Charts</p>
        <router-link to="/basic" class="cta-button">Start Learning 🚀</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.welcome-page {
  min-height: 100vh;
  background: linear-gradient(to bottom, #f8f9fa 0%, #e9ecef 100%);
}

.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 24px;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-icon {
  font-size: 80px;
  margin-bottom: 24px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.hero-title {
  font-size: 48px;
  font-weight: bold;
  margin: 0 0 16px 0;
}

.hero-subtitle {
  font-size: 20px;
  margin: 0 0 32px 0;
  opacity: 0.95;
}

.hero-badges {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}

.badge {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  padding: 8px 20px;
  border-radius: 20px;
  font-weight: 600;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.content-section,
.path-section,
.info-section {
  padding: 64px 24px;
}

.section-container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 36px;
  font-weight: bold;
  text-align: center;
  margin: 0 0 48px 0;
  color: #2d3748;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}

.feature-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.feature-card h3 {
  font-size: 24px;
  margin: 0 0 12px 0;
  color: #2d3748;
}

.feature-card p {
  margin: 0 0 16px 0;
  color: #4a5568;
  line-height: 1.6;
}

.feature-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.feature-card li {
  padding: 6px 0;
  color: #718096;
  position: relative;
  padding-left: 20px;
}

.feature-card li:before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #667eea;
  font-weight: bold;
}

.path-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.path-card {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  gap: 20px;
  align-items: flex-start;
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.path-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  border-color: #667eea;
}

.path-number {
  font-size: 32px;
  font-weight: bold;
  color: #667eea;
  min-width: 50px;
  text-align: center;
}

.path-content {
  flex: 1;
}

.path-content h3 {
  font-size: 20px;
  margin: 0 0 8px 0;
  color: #2d3748;
}

.path-content p {
  margin: 0 0 12px 0;
  color: #4a5568;
  line-height: 1.5;
}

.path-count {
  display: inline-block;
  background: #e6fffa;
  color: #234e52;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
}

.info-section {
  background: white;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.info-card {
  padding: 24px;
  border-radius: 12px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.info-card h3 {
  font-size: 24px;
  margin: 0 0 16px 0;
  color: #2d3748;
}

.info-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.info-card li {
  padding: 8px 0;
  color: #4a5568;
  line-height: 1.6;
}

.cta-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 24px;
  text-align: center;
}

.cta-content h2 {
  font-size: 36px;
  font-weight: bold;
  margin: 0 0 16px 0;
}

.cta-content p {
  font-size: 18px;
  margin: 0 0 32px 0;
  opacity: 0.95;
}

.cta-button {
  display: inline-block;
  background: white;
  color: #667eea;
  padding: 16px 48px;
  border-radius: 30px;
  font-size: 18px;
  font-weight: bold;
  text-decoration: none;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.cta-button:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  .hero-subtitle {
    font-size: 16px;
  }
  .hero-icon {
    font-size: 60px;
  }
  .section-title {
    font-size: 28px;
  }
  .features-grid,
  .path-grid,
  .info-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .hero-section,
  .cta-section {
    padding: 48px 16px;
  }
  .content-section,
  .path-section,
  .info-section {
    padding: 48px 16px;
  }
  .hero-badges {
    font-size: 14px;
  }
}
</style>
