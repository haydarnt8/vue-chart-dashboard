<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isMenuOpen = ref(false)

const navItems = [
  { path: '/', name: 'Home Dashboard', icon: '🏠', level: 'Demo' },
  { path: '/basic', name: 'Basic Charts', icon: '📚', level: 'Level 1' },
  { path: '/intermediate', name: 'Intermediate', icon: '🎓', level: 'Level 2' },
  { path: '/advanced', name: 'Advanced', icon: '🚀', level: 'Level 3' },
  { path: '/specialized', name: 'Specialized', icon: '🎯', level: 'Level 4' },
  { path: '/plugins', name: 'Advanced Plugins', icon: '🔌', level: 'Level 5' },
  { path: '/examples', name: 'Real Examples', icon: '🌎', level: 'Production' }
]
</script>

<template>
  <div class="navbar">
    <div class="container">
      <div class="brand">
        <span class="logo">📊</span>
        <span class="title">Chart.js Learning Hub</span>
      </div>

      <!-- Desktop Navigation -->
      <nav class="nav-desktop">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-link"
          :class="{ active: route.path === item.path }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <div class="nav-text">
            <span class="nav-name">{{ item.name }}</span>
            <span class="nav-level">{{ item.level }}</span>
          </div>
        </router-link>
      </nav>

      <!-- Mobile Menu Button -->
      <button class="mobile-menu-btn" @click="isMenuOpen = !isMenuOpen">
        <span v-if="!isMenuOpen">☰</span>
        <span v-else>✕</span>
      </button>
    </div>

    <!-- Mobile Navigation -->
    <nav v-if="isMenuOpen" class="nav-mobile">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="nav-link-mobile"
        :class="{ active: route.path === item.path }"
        @click="isMenuOpen = false"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <div class="nav-text">
          <span class="nav-name">{{ item.name }}</span>
          <span class="nav-level">{{ item.level }}</span>
        </div>
      </router-link>
    </nav>
  </div>
</template>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 2px 12px rgba(0,0,0,0.15);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 12px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
}

@media (min-width: 768px) {
  .container {
    padding: 16px 24px;
  }
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.logo {
  font-size: 28px;
  line-height: 1;
}

@media (min-width: 768px) {
  .logo {
    font-size: 32px;
  }
}

.title {
  font-size: 16px;
  font-weight: bold;
  white-space: nowrap;
}

@media (min-width: 768px) {
  .title {
    font-size: 20px;
  }
}

@media (max-width: 480px) {
  .title {
    display: none;
  }
}

.nav-desktop {
  display: none;
  gap: 6px;
  flex-wrap: wrap;
  justify-content: center;
  flex: 1;
  max-width: 900px;
}

@media (min-width: 768px) {
  .nav-desktop {
    display: flex;
  }
}

@media (min-width: 1024px) {
  .nav-desktop {
    gap: 8px;
  }
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  border-radius: 8px;
  text-decoration: none;
  color: white;
  transition: all 0.2s;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  font-size: 13px;
  white-space: nowrap;
}

@media (min-width: 1024px) {
  .nav-link {
    padding: 10px 14px;
    gap: 8px;
    font-size: 14px;
  }
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.nav-link.active {
  background: rgba(255, 255, 255, 0.3);
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  font-weight: 600;
}

.nav-icon {
  font-size: 20px;
  line-height: 1;
}

@media (min-width: 1024px) {
  .nav-icon {
    font-size: 22px;
  }
}

.nav-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
}

.nav-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

@media (min-width: 1024px) {
  .nav-name {
    font-size: 14px;
  }
}

.nav-level {
  font-size: 10px;
  opacity: 0.8;
  line-height: 1;
}

@media (min-width: 1024px) {
  .nav-level {
    font-size: 11px;
  }
}

.mobile-menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.2);
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;
}

@media (min-width: 768px) {
  .mobile-menu-btn {
    display: none;
  }
}

.mobile-menu-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.mobile-menu-btn:active {
  transform: scale(0.95);
}

.nav-mobile {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  max-width: 1400px;
  margin: 0 auto;
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.nav-link-mobile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  text-decoration: none;
  color: white;
  transition: all 0.2s;
  background: rgba(255, 255, 255, 0.1);
}

.nav-link-mobile:hover {
  background: rgba(255, 255, 255, 0.2);
}

.nav-link-mobile.active {
  background: rgba(255, 255, 255, 0.3);
  font-weight: 600;
}

.nav-link-mobile:active {
  transform: scale(0.98);
}
</style>
