import { defineStore } from "pinia";
// @ts-ignore
import storyData from "@/assets/story/story.json";

/**
 * 对话类型定义
 * 属性：
 * - speaker: 说话人
 * - text: 对话内容
 */
interface Dialogue {
    speaker: string // 说话人
    text: string // 对话内容
}

/**
 * 选项类型定义
 * 属性：
 * - text: 选项文本
 * - next: 跳转到的分支名
 */
interface Choice {
    text: string // 选项文本
    next: string // 跳转到的分支名
}

/**
 * 场景类型定义
 * Scene是场景，亦是分支，是剧情的最小单元
 * 属性：
 * - id: 分支的唯一标识符
 * - background: 背景图片的文件名
 * - dialogues: 对话内容，包含说话人和对话内容
 * - choices: 选项内容，包含选项文本和跳转到的分支
 */
interface Scene {
    id: string // 分支的唯一标识符
    background: string[] // 背景图片的文件名
    dialogues?: Dialogue[] // 对话内容，包含说话人和对话内容
    choices?: Choice[] // 选项内容，包含选项文本和跳转到的分支
}

/**
 * 故事状态类型定义
 * 属性:
 * - allScenes: 故事的所有分支
 * - currentSceneId: 当前分支的唯一标识符
 * - dialogueIndex: 当前对话的索引(目前处于第几条对话)
 */
interface StoryState {
    allScenes: Record<string, Scene> // Record<string, Scene> 表示一个对象，键是字符串，值是Scene类型 故事的所有分支
    currentSceneId: string  // 当前分支的唯一标识符
    dialogueIndex: number  // 当前对话的索引(目前处于第几条对话)
}

export const useStoryStore = defineStore('story', {
    state: (): StoryState => ({
        allScenes: storyData,
        currentSceneId: 'start',
        dialogueIndex: 0,
    }),
    
    getters: {
        // 当前分支
        currentScene(state): Scene {
            return state.allScenes[state.currentSceneId]
        },
        // 当前对话
        currentDialogue(state): Dialogue | null { 
            return this.currentScene.dialogues?.[state.dialogueIndex] || null
        },
        choices(): Choice[] | null {
            return this.currentScene.choices || null
        },
        isDialogueEnd(state): boolean {
            return state.dialogueIndex >= (this.currentScene.dialogues?.length || 0)
        },
        currentBackground(state): string {
            return this.currentScene.background[state.dialogueIndex]
        }
    },
    actions: {
        nextDialogue() { 
            if(this.currentScene.dialogues && this.dialogueIndex < this.currentScene.dialogues.length){
                this.dialogueIndex++
            }
        },
        choose(nextSceneId: string) { 
            if (this.allScenes[nextSceneId]) {
                this.currentSceneId = nextSceneId
                this.dialogueIndex = 0
            } else {
                console.warn('故事已经结束辣，没有这个分支了')
            }
        },
    }
})