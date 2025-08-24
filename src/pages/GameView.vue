<!-- 页面入口：游戏界面 -->
<template>
    <div 
        class="game-view"
    >
        <img :src="`/story-bg-images/${currentBackground}`" alt="背景图" class="background-image" @click="nextFrame">
        <!-- 需要加视频播放，而且这里的game-view的图应该自适应才对 -->
        <div v-if="currentType === 'dialogue'" class="dialogue-box">
            <span class="character">{{ currentDialogue?.speaker }}：</span>
            <span class="text">{{ currentDialogue?.text }}</span>
        </div>

        <div class="choices" v-if="currentType === 'choice'">
            <button
                v-for="choice in choices"
                :key="choice.nextId"
                @click="chooseFrames(choice.nextId)"
            >
                {{ choice.text }}
            </button>
        </div>

    </div>
</template>

<script setup lang="ts">
import { computed } from "vue"
import { useStoryStore } from '@/store/story'

const storyStore = useStoryStore()

const currentType = computed(() => storyStore.currentType)
const currentDialogue = computed(() => storyStore.currentDialogue)
const choices = computed(() => storyStore.choices)
const currentBackground = computed(() => storyStore.currentBackground)

function nextFrame() {
    storyStore.nextFrame()
}

function chooseFrames(nextSceneId: string) {
    storyStore.choose(nextSceneId)
}


</script>

<style scoped lang="scss">
.game-view {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center;
    position: relative;
    padding: 20px;
    color: white;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    align-items: center;
}
.background-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.dialogue-box {
    position: absolute;
    bottom: 150px;
    left: 50%;
    transform: translateX(-50%);
    padding: 10px;
    font-size: 16px;
    color: black;
}

.choices {
    position: absolute;
    bottom: 150px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 100px;
}
</style>