import { createRouter, createWebHistory } from 'vue-router'
import MainMenu from '../pages/MainMenu.vue'
import GameView from '../pages/GameView.vue'

const routes = [
    { path: '/', name: 'MainMenu', component: MainMenu },
    { path: '/game', name: 'GameView', component: GameView }
]

export const router = createRouter({
    history: createWebHistory(),
    routes
})
