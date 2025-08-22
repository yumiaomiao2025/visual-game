<!-- 页面入口：主菜单 -->
<template>
    <div class="menu">
        <h1>视觉小说演示</h1>
        <button @click="startGame">开始游戏</button>
    </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const startGame = () => {
    router.push('/game')
}
</script>

<style scoped>
.menu {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 100px;
}
button {
    padding: 10px 20px;
    margin-top: 20px;
    font-size: 16px;
}
</style>