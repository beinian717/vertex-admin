# Vertex Admin - Code Wiki

## 1. 项目概述

**项目名称**: Vertex Admin
**项目类型**: Vue 3 后台管理前端解决方案
**技术栈**: Vue 3 + TypeScript + Vite + Element Plus + Pinia + Vue Router

Vertex Admin 是一款专注于用户体验和快速开发的开源后台管理解决方案，基于 Element Plus 设计规范进行视觉优化。

---

## 2. 项目架构

```
vertex-admin/
├── config/                      # Vite 配置文件
│   ├── vite.config.base.ts       # 基础配置
│   ├── vite.config.dev.ts        # 开发环境配置
│   └── vite.config.prod.ts       # 生产环境配置
├── public/                       # 静态资源
├── src/
│   ├── api/                      # API 接口层
│   ├── assets/                   # 静态资源（图片、图标）
│   ├── components/               # 公共组件
│   ├── hooks/                    # 组合式函数
│   ├── layout/                   # 布局组件
│   ├── mock/                     # Mock 数据
│   ├── router/                   # 路由配置
│   ├── store/                    # Pinia 状态管理
│   ├── types/                    # TypeScript 类型定义
│   ├── utils/                    # 工具函数
│   ├── views/                    # 页面组件
│   ├── App.vue                   # 根组件
│   ├── main.ts                   # 应用入口
│   └── style.css                 # 全局样式
├── index.html                    # HTML 入口
├── package.json                  # 项目依赖
├── tsconfig.json                 # TypeScript 配置
└── vite.config.ts               # Vite 主配置
```

---

## 3. 技术栈详情

| 类别 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue | ^3.5.13 |
| 语言 | TypeScript | ~5.8.3 |
| 构建工具 | Vite | ^6.3.5 |
| UI 库 | Element Plus | ^2.9.11 |
| 状态管理 | Pinia | ^3.0.2 |
| 路由 | Vue Router | ^4.5.1 |
| HTTP 客户端 | Axios | ^1.9.0 |
| Mock 数据 | MockJS | ^1.1.0 |
| 图标库 | @element-plus/icons-vue | ^2.3.1 |

---

## 4. 模块职责

### 4.1 API 层 (`src/api/`)

| 文件 | 职责 |
|------|------|
| `user.ts` | 用户相关 API 接口封装（登录等） |

**主要接口**:
- `loginApi(data: LoginData)` - 用户登录

### 4.2 组件层 (`src/components/`)

| 组件 | 路径 | 职责 |
|------|------|------|
| Header | `Header/index.vue` | 顶部导航栏（用户信息、退出登录） |
| Menu | `Menu/index.vue` | 侧边栏菜单（含 Logo） |
| MenuItem | `Menu/MenuItem.vue` | 菜单项组件 |

### 4.3 布局层 (`src/layout/`)

| 文件 | 职责 |
|------|------|
| `DefaultLayout.vue` | 默认布局（侧边栏 + 头部 + 主内容区） |
| `page-layout.vue` | 页面级布局（仅路由视图） |

### 4.4 状态管理层 (`src/store/`)

| 文件 | 职责 |
|------|------|
| `index.ts` | Pinia 实例导出 |
| `user.ts` | 用户状态管理（token、角色、菜单） |

**UserStore 核心内容**:
- **State**: `token`, `username`, `roles`, `menu`
- **Actions**: `login(loginForm)` - 用户登录

### 4.5 路由层 (`src/router/`)

| 文件 | 职责 |
|------|------|
| `index.ts` | 路由实例创建（Hash 模式） |
| `basicRoute.ts` | 基础路由配置 |
| `routes/index.ts` | 路由模块化配置 |
| `routes/types.ts` | 路由类型定义 |

**路由配置**:
```typescript
/           → DefaultLayout (重定向 /dashboard)
├── /login  → 登录页
├── /dashboard → 数据看板
└── /component → 组件中心
```

### 4.6 Mock 层 (`src/mock/`)

| 文件 | 职责 |
|------|------|
| `index.ts` | MockJS 配置及登录接口模拟 |
| `user.ts` | 用户信息接口模拟 |

**Mock 测试账号**:
| 用户名 | 密码 | 角色 | 菜单权限 |
|--------|------|------|----------|
| admin | admin123 | admin | 完整菜单 |
| user | user123 | user | 受限菜单 |

### 4.7 工具层 (`src/utils/`)

| 文件 | 职责 |
|------|------|
| `request.ts` | Axios 实例及拦截器配置 |
| `http.ts` | GET/POST 请求封装 |
| `auth.ts` | Token 管理（登录状态判断） |
| `setup-mock.ts` | Mock 响应包装函数 |

---

## 5. 关键类与函数说明

### 5.1 HTTP 请求模块

#### `request.ts` - Axios 实例配置
```typescript
const service: AxiosInstance = axios.create({
    baseURL: 'https://www.vertex.com',
    timeout: 5000
})
```
- **功能**: 创建 Axios 实例，配置基础 URL 和超时时间
- **请求拦截器**: 处理请求错误通知
- **响应拦截器**: 判断状态码，200 返回 data，其余报错

#### `http.ts` - 请求封装
```typescript
function get(url: string, params?: any): Promise<ResponseData>
function post(url: string, data?: any): Promise<ResponseData>
```

### 5.2 认证模块

#### `auth.ts` - Token 管理
```typescript
isLogin()      // 判断是否已登录
getToken()     // 获取 Token
setToken()     // 设置 Token
clearToken()   // 清除 Token
```

### 5.3 Mock 响应包装

#### `setup-mock.ts`
```typescript
successResponseWrap(data)   // 成功响应包装
failResponseWrap(data, msg, code)  // 失败响应包装
```

### 5.4 Loading Hook

#### `hooks/loading.ts`
```typescript
const { loading, setLoading, toggle } = useLoading(initValue)
```
- **功能**: 管理加载状态
- **返回值**:
  - `loading`: Ref<boolean> 加载状态
  - `setLoading(value)`: 设置加载状态
  - `toggle()`: 切换加载状态

---

## 6. 数据流

### 6.1 登录流程

```
用户输入 → LoginForm.submitForm()
         → useUserStore.login(params)
         → loginApi(data) → post('/login', data)
         → MockJS 拦截返回模拟数据
         → 存储 token/roles/menu 到 sessionStorage
         → 路由跳转 /
```

### 6.2 菜单渲染流程

```
DefaultLayout 挂载
→ Menu 组件获取 userStore.menu
→ 动态渲染 MenuItem 组件
→ 点击菜单触发 router.push(url)
```

---

## 7. 依赖关系图

```
main.ts
├── App.vue
│   └── RouterView
├── router
│   ├── /login → Login
│   └── / → DefaultLayout
│       ├── Header
│       ├── Menu → MenuItem
│       └── RouterView → Dashboard/Component
├── store (Pinia)
│   └── useUserStore
│       └── loginApi → HTTP → Mock
└── ElementPlus (全局注册图标组件)
```

---

## 8. 类型定义

### `types/user.ts`
```typescript
interface MenuItem {
    name: string
    url: string
    icon: string
    children?: MenuItem[]
}
```

### `store/user.ts`
```typescript
interface LoginData {
    username: string
    password: string
}
```

### `api/user.ts`
```typescript
interface LoginData {
    username: string
    password: string
}
```

---

## 9. 样式说明

- **全局样式**: `src/style.css` - 重置默认样式
- **组件样式**: 使用 `scoped` 限制作用域
- **布局样式**: `DefaultLayout.vue` - 固定侧边栏宽度 200px
- **图标**: Element Plus 内置图标 + iconfont 定制图标

---

## 10. 运行方式

### 环境要求
- Node.js >= 16
- pnpm >= 8

### 安装依赖
```bash
pnpm install
```

### 开发环境启动
```bash
pnpm dev
# 访问地址: http://localhost:5173
```

### 生产环境打包
```bash
pnpm build
```

### 预览打包结果
```bash
pnpm preview
```

---

## 11. 接口 Mock 说明

所有 API 请求在发送前都会被 MockJS 拦截处理：

| 接口 | 方法 | 模拟响应 |
|------|------|----------|
| `https://www.vertex.com/login` | POST | 登录验证返回 token 和菜单 |
| `/api/user/info` | GET | 用户信息 |
| `api/user/login` | POST | 登录（另一套 Mock） |

---

## 12. 路由鉴权

当前项目为前端基础架构，路由鉴权相关功能预留了扩展空间：

- `store/user.ts` 中已存储用户角色 `roles`
- 可基于 `router.beforeEach` 扩展路由守卫
- 菜单鉴权可基于 `userStore.menu` 动态渲染

---

## 13. 开发规范

- **路径别名**: `@` 指向 `src/`
- **组件引用**: 使用 `unplugin-vue-components` 自动导入
- **图标使用**: 全局注册 Element Plus 图标，直接使用组件名
- **状态持久化**: 用户信息存储在 `sessionStorage`
