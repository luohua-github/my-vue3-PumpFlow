import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Products from '../views/Products.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Solutions from '../views/Solutions.vue'
import About from '../views/About.vue'
import Contact from '../views/Contact.vue'

const routes = [
  { path: '/', component: Home, name: 'Home' },
  { path: '/products', component: Products, name: 'Products' },
  { path: '/product/:slug', component: ProductDetail, name: 'ProductDetail', props: true },
  { path: '/solutions', component: Solutions, name: 'Solutions' },
  { path: '/about', component: About, name: 'About' },
  { path: '/contact', component: Contact, name: 'Contact' },
]

const router = createRouter({ history: createWebHistory(), routes })
export default router
