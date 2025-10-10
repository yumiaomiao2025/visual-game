## JSON 数据格式说明

每个对象的数据格式如下：

-   **name**：帧的名称（自定义，作为拓展作用，建议具有意义且唯一）
-   **id**：帧的唯一标识符（具备唯一性）
-   **type**：帧的类型（例如：对话帧、选择帧、图片帧、结束帧等）
-   **background**：背景图片的文件名（数组，可选）
-   **video**：视频文件的路径（可选）
-   **audio**：音频文件的路径（可选）
-   **dialogue**：对话内容，包含说话人和对话内容（建议每条对话不超过 60 字）
-   **choices**：选项内容，包含选项文本和跳转到的帧
-   **branchName**：分支名称（可选，可以作为故事线的标识）
-   **nextId**：下一个帧的唯一标识符（可选）

### 注意事项

-   每一次画面作为一帧。
-   结构整体为链式结构，如果故事未结束，应始终有下一个帧的名字。

---

### 示例

```json
{
    "start_01": {
        "id": "start_01",
        "type": "dialogue",
        "background": "start_01.jpg",
        "dialogue": { "speaker": "小雨", "text": "你终于来了……" },
        "next": "start_02"
    },
    "start_02": {
        "id": "start_02",
        "type": "dialogue",
        "background": "start_02.jpg",
        "dialogue": { "speaker": "你", "text": "嗯，我一直都在等你。" },
        "next": "start_03"
    },
    "start_03": {
        "id": "start_03",
        "type": "choice",
        "background": "start_03.jpg",
        "choices": [
            { "text": "握住她的手", "next": "hold_hand_01" },
            { "text": "什么也不做", "next": "do_nothing_01" }
        ]
    },
    "hold_hand_01": {
        "id": "hold_hand_01",
        "type": "end",
        "background": ["hold_hand_01.jpg"],
        "dialogues": [{ "speaker": "小雨", "text": "......谢谢你。" }]
    },
    "do_nothing_01": {
        "id": "do_nothing_01",
        "type": "end",
        "background": ["do_nothing_01.jpg"],
        "dialogues": [{ "speaker": "小雨", "text": "你果然还是不信任我。" }]
    }
}
```

### 目前存在的问题

-   背景图的切换
-   视频的播放
-   对话框的样式优化
    -   对话框的显示位置
    -   对话框的文字大小，颜色
-   选项的样式优化
    -   选项的显示位置
    -   选项的文字大小，颜色
    -   选项的背景颜色
    -   选项的边框颜色
    -   选项的边框宽度
    -   选项的边框圆角
-   开始界面
    -   功能
-   结束界面
    -   显示逻辑：跳转逻辑，json 格式设置补充
-   游戏界面
    -   前进按钮，后退按钮，自动播放，保存，回到主菜单
