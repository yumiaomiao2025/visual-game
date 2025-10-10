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
 * - next: 跳转到的帧名
 */
interface Choice {
    text: string // 选项文本
    nextId: string // 跳转到的帧名
}

/**
 * 帧类型定义
 * - dialogue: 对话帧
 * - voiceOver: 旁白帧
 * - choice: 选择帧
 * - image: 纯图片帧
 * - video: 纯视频帧
 * - audio: 纯音频帧
 * - end: 结束帧
 */
type FrameType = "dialogue" | "voiceOver" | "choice" | "image" | "video" | "audio" | "end"

/**
 * 帧类型定义
 * Frame是帧，是故事的最小单元
 * 属性：
 * - name: 帧的名称
 * - id: 帧的唯一标识符
 * - type: 帧的类型
 * - background: 背景图片的文件名（可选）
 * - video: 视频文件的路径（可选）
 * - audio: 音频文件的路径（可选）
 * - dialogue: 对话内容，包含说话人和对话内容（可选）
 * - choices: 选项内容，包含选项文本和跳转到的分支（可选）
 * - branchName: 分支名称（可选，可以作为故事线的标识）
 * - nextId: 下一个帧的唯一标识符（可选）
 */
interface Frame {
    name: string // 帧的名称
    id: string // 帧的唯一标识符
    type: string// 帧的类型
    background?: string // 背景图片的文件名
    video?: string // 视频文件的路径
    audio?: string // 音频文件的路径
    dialogue?: Dialogue // 对话内容，包含说话人和对话内容
    choices?: Choice[] // 选项内容，包含选项文本和跳转到的分支
    branchName?: string // 分支名称（可选，可以作为故事线的标识）
    nextId?: string // 下一个帧的唯一标识符（可选）
}

/**
 * 故事状态类型定义
 * 属性:
 * - allFrames: 故事的所有帧
 * - currentFrameId: 当前帧的唯一标识符
 */
interface StoryState {
    allFrames: Record<string, Frame> // 故事的所有帧
    currentFrameId: string  // 当前帧的唯一标识符
}

export const useStoryStore = defineStore('story', {
    state: (): StoryState => ({
        allFrames: storyData,
        currentFrameId: 'start_01',
    }),
    
    getters: {
        // 当前帧
        currentFrame(state): Frame {
            return state.allFrames[state.currentFrameId]
        },
        choices(): Choice[] | null {
            return this.currentFrame.choices || null
        },
        currentBackground(): string {
            return this.currentFrame.background || ''
        },
        currentType(): FrameType {
            return (this.currentFrame.type as FrameType) || 'dialogue'
        },
        currentDialogue(): Dialogue | null {
            return this.currentFrame.dialogue || null
        },
    },
    actions: {
        nextFrame() {
            if (this.currentFrame.type !== "end") {
                this.currentFrameId = this.currentFrame.nextId || ''
            }
        },
        choose(nextFrameId: string) {
            if (this.allFrames[nextFrameId]) {
                this.currentFrameId = nextFrameId
            } else {
                console.warn('故事已经结束辣，没有这个分支了')
            }
        },
    }
})