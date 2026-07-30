# ✨ 温柔祝福 - Blessing Web

一个浪漫治愈的互动祝福网页，打开链接即可进入一个充满温柔祝福、漂浮文字和互动星光的小世界。

## 🌸 在线体验

部署后访问：`https://你的用户名.github.io/Blessing-Web/`

## 🎀 功能特色

- **漂浮祝福文字**：多语言祝福语从屏幕底部缓缓升起
- **点击粒子爆炸**：点击任意祝福文字触发星光散开效果
- **鼠标/触摸轨迹**：移动鼠标或手指产生星光轨迹
- **随机祝福弹窗**：点击按钮领取今日专属祝福
- **梦幻背景粒子**：柔和的星空光点缓缓飘动
- **开场动画**：进入时显示"正在收集今天的好运"
- **背景音乐支持**：可添加自定义轻柔音乐
- **完美适配**：手机、平板、电脑均可完美显示

## 📁 项目结构

```
Blessing-Web/
├── index.html          # 主页面
├── style.css           # 样式文件
├── script.js           # 交互逻辑
├── assets/
│   ├── music/          # 背景音乐（可选）
│   │   └── bgm.mp3     # 放入你的音乐文件
│   └── images/         # 图片资源（可选）
└── README.md           # 说明文档
```

## 🚀 部署到 GitHub Pages（零成本）

### 第一步：创建 GitHub 仓库

1. 打开 [GitHub](https://github.com) 并登录
2. 点击右上角 **"+"** → **"New repository"**
3. 填写信息：
   - **Repository name**: `Blessing-Web`（或你喜欢的名字）
   - **Public** ✅（必须选 Public）
   - 勾选 **"Add a README file"**
4. 点击 **"Create repository"**

### 第二步：上传项目文件

**方法 A：网页直接上传（推荐新手）**

1. 在仓库页面点击 **"Add file"** → **"Upload files"**
2. 将以下文件拖入上传区域：
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. 创建 `assets/music/` 和 `assets/images/` 文件夹（可选）
4. 点击 **"Commit changes"**

**方法 B：使用 Git 命令行**

```bash
git clone https://github.com/你的用户名/Blessing-Web.git
cd Blessing-Web
# 将项目文件复制到该目录
git add .
git commit -m "✨ 初始化祝福网页"
git push origin main
```

### 第三步：开启 GitHub Pages

1. 进入仓库页面，点击 **"Settings"**（设置）
2. 左侧菜单找到 **"Pages"**
3. 在 **"Source"** 下拉菜单中选择：
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. 点击 **"Save"**
5. 等待 1-2 分钟，页面顶部会出现你的网站链接：

```
https://你的用户名.github.io/Blessing-Web/
```

### 第四步：分享链接

将上面的链接发给任何人，对方点击即可进入祝福世界 🌸

## 🎵 添加背景音乐（可选）

1. 准备一个 MP3 格式的音乐文件（建议 1-3 分钟，文件小于 2MB）
2. 将文件重命名为 `bgm.mp3`
3. 放入 `assets/music/` 文件夹
4. 重新上传到 GitHub 仓库

> 💡 推荐无版权音乐来源：Pixabay Music、Free Music Archive

## 🎨 自定义祝福文字

编辑 `script.js` 文件中的 `BLESSINGS` 数组，添加你想要的祝福语：

```javascript
const BLESSINGS = [
  '你的祝福1',
  '你的祝福2',
  'Your blessing in English',
  // ... 更多祝福
];
```

编辑 `SPECIAL_BLESSINGS` 数组可以自定义弹窗祝福内容。

## 📱 兼容性

| 设备 | 浏览器 | 状态 |
|------|--------|------|
| 电脑 | Chrome / Edge / Firefox | ✅ 完美 |
| iPhone | Safari | ✅ 完美 |
| Android | Chrome | ✅ 完美 |
| 平板 | 任意现代浏览器 | ✅ 完美 |

## ⚡ 性能说明

- 零外部依赖，纯原生代码
- 粒子数量自动适配屏幕大小
- 动画使用 CSS + requestAnimationFrame，流畅省电
- 页面总大小 < 20KB（不含音乐）
- 适合移动网络快速加载

## 📝 License

MIT - 自由使用、修改、分享

---

> 愿每一个打开这个页面的人，都能感受到一份温柔 ✨
