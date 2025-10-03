import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '@/views/Dashboard.vue'
import BasicCharts from '@/views/BasicCharts.vue'
import IntermediateCharts from '@/views/IntermediateCharts.vue'
import AdvancedCharts from '@/views/AdvancedCharts.vue'
import SpecializedCharts from '@/views/SpecializedCharts.vue'
import AdvancedPlugins from '@/views/AdvancedPlugins.vue'
import RealWorldExamples from '@/views/RealWorldExamples.vue'

const routes = [
  { path: '/', name: 'dashboard', component: Dashboard },
  { path: '/basic', name: 'basic', component: BasicCharts },
  { path: '/intermediate', name: 'intermediate', component: IntermediateCharts },
  { path: '/advanced', name: 'advanced', component: AdvancedCharts },
  { path: '/specialized', name: 'specialized', component: SpecializedCharts },
  { path: '/plugins', name: 'plugins', component: AdvancedPlugins },
  { path: '/examples', name: 'examples', component: RealWorldExamples }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
