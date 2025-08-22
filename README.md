## JSON 数据格式说明

每个对象的数据格式如下：

- **分支名**：分支的唯一标识符（作为 key）
- **id**：分支的唯一标识符（与分支名一致）
- **background**：背景图片的文件名（数组，长度为对话数+1）
- **dialogues**：对话内容，包含说话人和对话内容（建议每条对话不超过 60 字）
- **choices**：选项内容，包含选项文本和跳转到的分支

### 注意事项

- 每一次做选择都视为一个新的分支。
- 结构整体为链式结构，如果故事未结束，分支应始终有下一个分支的名字。
- 选择应在所有对话结束后出现。
- `background` 的长度应为 `dialogues` 的长度加 1，因为对话结束后会显示选择时的背景图。
- 空白对话需填充为：`{"speaker": "", "text": ""}`。

---

### 示例
```json
{
     "start": {
         "id": "start",
         "background": ["start_01.jpg", "start_02.jpg", "start_03.jpg"],
         "dialogues": [
             { "speaker": "小雨", "text": "你终于来了……" },
             { "speaker": "你", "text": "嗯，我一直都在等你。" }
         ],
         "choices": [
             { "text": "握住她的手", "next": "hold_hand" },
             { "text": "什么也不做", "next": "do_nothing" }
         ]
     },
     "hold_hand": {
         "id": "hold_hand",
         "background": ["hold_hand_01.jpg"],
         "dialogues": [
             { "speaker": "小雨", "text": "......谢谢你。" }
         ]
     },
     "do_nothing": {
         "id": "do_nothing",
         "background": ["do_nothing_01.jpg"],
         "dialogues": [
             { "speaker": "小雨", "text": "你果然还是不信任我。" }
         ]
     }
 }
 ```

 ### 目前存在的问题
 - 背景图的切换
 - 视频的播放
 - 对话框的样式优化
   - 对话框的显示位置
   - 对话框的文字大小，颜色
- 选项的样式优化
   - 选项的显示位置
   - 选项的文字大小，颜色
   - 选项的背景颜色
   - 选项的边框颜色
   - 选项的边框宽度
   - 选项的边框圆角
- 开始界面
    - 功能
- 结束界面
    - 显示逻辑：跳转逻辑，json格式设置补充
- 游戏界面
    - 前进按钮，后退按钮，自动播放，保存，回到主菜单