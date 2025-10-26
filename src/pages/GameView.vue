<!-- 页面入口：游戏界面 -->
<template>
    <div 
        class="game-view"
    >
        <!-- <img :src="`/story-bg-images/${currentBackground}`" alt="背景图" class="background-image" @click="next"> -->

        <!-- 底部按钮区 -->
        <div class="button-container">
            <!-- 左侧 -->
            <div class="left-button">
                <div @click="home">Home</div>
            </div>
            <!-- 右侧 -->
            <div class="right-button">
                <!-- [ Auto ] [ Skip ] [ Save ] [ Load ] [ Config ] [ Hide ] [ Next ] -->
                <div @click="auto"> [ Auto ] </div>
                <div @click="skip"> [ Skip ] </div>
                <div @click="save"> [ Save ] </div>
                <div @click="load"> [ Load ] </div>
                <div @click="config"> [ Config ] </div>
                <div @click="hide"> [ Hide ] </div>
                <div @click="next"> [ Next ] </div>
                <div @click="prev"> [ Prev ] </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, onUnmounted } from "vue"
import { useStoryStore } from '@/store/story'
import { useRouter } from 'vue-router'

const storyStore = useStoryStore()
const router = useRouter()
// 当前帧
const currentFrame = computed(() => storyStore.allFrames[storyStore.currentFrameId])

// 是否显示底部操作栏
const isShowBottomButton = ref(false)
// 自动播放的定时器
let autoTimer: number | null = null

// #region function
function home() {
    router.push('/')
}
function auto() {
    // 如果已经在自动播放，则停止
    if (autoTimer) {
        clearInterval(autoTimer)
        autoTimer = null
        return
    }
    
    // 开始自动播放
    if (currentFrame.value.type !== 'choice') {
        autoTimer = setInterval(() => {
            if (currentFrame.value.type !== 'choice' && currentFrame.value.nextId) {
                next()
            } else {
                // 遇到选择帧或没有下一帧，停止自动播放
                clearInterval(autoTimer!)
                autoTimer = null
            }
        }, 1000)
    }
}
async function skip() {
    // 只要不是选择帧，一直执行跳转下一帧，直到遇到选择帧
    while (currentFrame.value.type !== 'choice' && currentFrame.value.nextId) {
        next()
        // 等待下一个 tick，确保响应式系统更新
        await nextTick()
    }
}
function save() {
    // 带着当前帧的id跳转
    router.push({
        name: 'SaveView',
        query: {
            frameId: currentFrame.value.id
        }
    })
}
function load() {
    // 带着当前帧的id跳转
    router.push({
        name: 'LoadView',
        query: {
            frameId: currentFrame.value.id
        }
    })
}
function config() {
    router.push('/config')
}
function hide() {
    isShowBottomButton.value = !isShowBottomButton.value
}
function next() {
    if(!currentFrame.value.nextId || currentFrame.value.type === 'choice') {
        return
    }
    storyStore.currentFrameId = currentFrame.value.nextId || ''
    storyStore.previousFrameId = currentFrame.value.id
    storyStore.idStack.push(currentFrame.value.id)
    console.log("currentFrame Id is", currentFrame.value.id)
}
function prev() {
    // 从栈中弹出当前ID
    storyStore.idStack.pop()
    if (storyStore.idStack.length > 0) {
        storyStore.currentFrameId = storyStore.previousFrameId
        storyStore.previousFrameId = storyStore.idStack[storyStore.idStack.length - 1]
    }
}
// #endregion

// 组件卸载时清理定时器
onUnmounted(() => {
    if (autoTimer) {
        clearInterval(autoTimer)
        autoTimer = null
    }
})

</script>

<style scoped lang="scss">
.game-view {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    position: relative;
    padding: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    .button-container {
        position: absolute;
        bottom: 20px;
        width: calc(100% - 40px);
        height: 18px;
        line-height: 18px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        .left-button {
            height: 100%;
            color: #753ca4;
        }
        .right-button {
            height: 100%;
            display: flex;
            color: #1a5dc3;
        }
    }
}
// .background-image {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
// }
</style>