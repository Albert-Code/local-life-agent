# 本地生活攻略 Agent

一个基于 React + Vite 的本地生活攻略生成器，用于展示 Agent/AI 驱动的城市出行、探店和生活服务规划能力。

## 功能亮点

- 城市、主题、预算、同行人、交通方式和雨天模式可配置
- 自动生成一日路线、时间轴、预算拆解和风险提醒
- 展示“偏好识别 Agent、地点筛选 Agent、路线规划 Agent、预算风控 Agent、文案生成 Agent”的协作流程
- 内置一段可用于项目申报的成果文案
- 纯前端运行，不需要后端服务或 API Key

## 本地运行

```bash
npm install
npm run dev
```

打开终端显示的本地地址即可预览，通常是：

```bash
http://127.0.0.1:5173
```

## 打包构建

```bash
npm run build
```

构建产物会生成在 `dist` 目录。

## 上传 GitHub

建议上传源码文件，不要上传 `node_modules` 和 `dist`。首次 clone 后执行：

```bash
npm install
npm run dev
```
