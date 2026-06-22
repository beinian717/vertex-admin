<template>
  <div class="dashboard">
    <div class="page-header">
      <div class="header-content">
        <h1 class="page-title">欢迎回来，{{ username }} 👋</h1>
        <p class="page-desc">这是您的管理后台概览，今天也要加油哦！</p>
      </div>
      <div class="header-actions">
        <el-button class="action-btn">
          <el-icon><Refresh /></el-icon>
          <span>刷新数据</span>
        </el-button>
        <el-button type="primary" class="action-btn primary-btn">
          <el-icon><Plus /></el-icon>
          <span>新建项目</span>
        </el-button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card" v-for="(stat, index) in stats" :key="index">
        <div class="stat-icon" :style="{ background: stat.gradient }">
          <el-icon><component :is="stat.icon" /></el-icon>
        </div>
        <div class="stat-info">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
          <div class="stat-change" :class="stat.trend">
            <el-icon><component :is="stat.trend === 'up' ? 'Top' : 'Bottom'" /></el-icon>
            <span>{{ stat.change }}</span>
          </div>
        </div>
      </div>
    </div>

    <div class="content-grid">
      <div class="main-panel glass-card">
        <div class="panel-header">
          <h3 class="panel-title">数据趋势</h3>
          <div class="panel-tabs">
            <span class="tab active">周</span>
            <span class="tab">月</span>
            <span class="tab">年</span>
          </div>
        </div>
        <div class="chart-placeholder">
          <div class="chart-bars">
            <div class="bar" v-for="n in 7" :key="n" :style="{ height: Math.random() * 60 + 40 + '%' }"></div>
          </div>
          <div class="chart-labels">
            <span v-for="day in ['周一', '周二', '周三', '周四', '周五', '周六', '周日']" :key="day">{{ day }}</span>
          </div>
        </div>
      </div>

      <div class="side-panel glass-card">
        <div class="panel-header">
          <h3 class="panel-title">最近活动</h3>
          <el-link type="primary" :underline="false">查看全部</el-link>
        </div>
        <div class="activity-list">
          <div class="activity-item" v-for="(item, index) in activities" :key="index">
            <div class="activity-dot"></div>
            <div class="activity-content">
              <p class="activity-text">{{ item.text }}</p>
              <span class="activity-time">{{ item.time }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="bottom-panel glass-card">
      <div class="panel-header">
        <h3 class="panel-title">项目列表</h3>
        <div class="panel-actions">
          <el-input class="search-input" placeholder="搜索项目..." size="default">
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
        </div>
      </div>
      <el-table :data="projects" class="project-table" :header-cell-style="headerCellStyle" :cell-style="cellStyle">
        <el-table-column prop="name" label="项目名称" min-width="200">
          <template #default="{ row }">
            <div class="project-name">
              <div class="project-avatar" :style="{ background: row.color }">
                {{ row.name.charAt(0) }}
              </div>
              <span>{{ row.name }}</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="row.status === '进行中' ? 'primary' : row.status === '已完成' ? 'success' : 'warning'" effect="dark" size="small">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="progress" label="进度" width="200">
          <template #default="{ row }">
            <div class="progress-wrapper">
              <el-progress :percentage="row.progress" :show-text="false" :stroke-width="6" />
              <span class="progress-text">{{ row.progress }}%</span>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="member" label="成员" width="150">
          <template #default="{ row }">
            <div class="member-avatars">
              <el-avatar v-for="(m, i) in row.members" :key="i" :size="24" :src="m" class="member-avatar" />
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="date" label="更新时间" width="150" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import useUserStore from '@/store/user'
import { storeToRefs } from 'pinia'
import {
  User,
  ShoppingCart,
  TrendCharts,
  Money,
  Refresh,
  Plus,
  Search,
  Top,
  Bottom
} from '@element-plus/icons-vue'

const userStore = useUserStore()
const { username } = storeToRefs(userStore)

const stats = ref([
  { label: '总用户数', value: '12,846', change: '+12.5%', trend: 'up', icon: 'User', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { label: '订单总数', value: '3,428', change: '+8.2%', trend: 'up', icon: 'ShoppingCart', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { label: '访问量', value: '45.2K', change: '-2.4%', trend: 'down', icon: 'TrendCharts', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { label: '总收入', value: '¥89,420', change: '+23.1%', trend: 'up', icon: 'Money', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
])

const activities = ref([
  { text: '张三 提交了新的订单 #12345', time: '5分钟前' },
  { text: '李四 更新了项目进度', time: '20分钟前' },
  { text: '王五 注册了新账号', time: '1小时前' },
  { text: '系统完成了每日备份', time: '3小时前' },
  { text: '管理员发布了新版本 v2.1.0', time: '昨天' },
])

const projects = ref([
  { name: 'Vertex Admin', status: '进行中', progress: 75, members: ['https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'], date: '2024-01-15', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { name: '电商平台', status: '已完成', progress: 100, members: ['https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png', 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'], date: '2024-01-10', color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { name: '移动端 APP', status: '进行中', progress: 45, members: ['https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'], date: '2024-01-12', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { name: '数据中台', status: '暂停', progress: 30, members: ['https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png', 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png', 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'], date: '2024-01-08', color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
])

const headerCellStyle = () => {
  return {
    background: 'rgba(255, 255, 255, 0.03)',
    color: 'rgba(255, 255, 255, 0.7)',
    fontWeight: 500,
    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
  }
}

const cellStyle = () => {
  return {
    color: 'rgba(255, 255, 255, 0.8)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
  }
}
</script>

<style scoped lang="scss">
.dashboard {
  width: 100%;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 24px;
}

.header-content {
  .page-title {
    font-size: 26px;
    font-weight: 700;
    color: #fff;
    margin: 0 0 6px 0;
    letter-spacing: -0.5px;
  }

  .page-desc {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    margin: 0;
  }
}

.header-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 40px;
  padding: 0 18px;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.2);
    color: #fff;
  }
}

.primary-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border: none;
  color: #fff;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
    filter: brightness(1.05);
  }
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.15);
    transform: translateY(-3px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  }
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  font-size: 24px;
  color: #fff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.5);
  margin-bottom: 6px;
}

.stat-change {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  font-weight: 500;

  &.up {
    color: #67c23a;
  }

  &.down {
    color: #f56c6c;
  }

  .el-icon {
    font-size: 12px;
  }
}

.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;
  margin-bottom: 24px;
}

.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 20px;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.panel-title {
  font-size: 16px;
  font-weight: 600;
  color: #fff;
  margin: 0;
}

.panel-tabs {
  display: flex;
  gap: 4px;
  padding: 4px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;

  .tab {
    padding: 6px 14px;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
    border-radius: 6px;
    cursor: pointer;
    transition: all 0.2s ease;

    &.active {
      background: rgba(102, 126, 234, 0.3);
      color: #fff;
    }

    &:hover:not(.active) {
      color: rgba(255, 255, 255, 0.8);
    }
  }
}

.chart-placeholder {
  padding: 20px 0;
}

.chart-bars {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  height: 200px;
  margin-bottom: 12px;

  .bar {
    flex: 1;
    background: linear-gradient(180deg, #667eea 0%, rgba(102, 126, 234, 0.3) 100%);
    border-radius: 6px 6px 0 0;
    min-height: 20px;
    transition: height 0.5s ease;
  }
}

.chart-labels {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);

  span {
    flex: 1;
    text-align: center;
  }
}

.activity-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.activity-item {
  display: flex;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }
}

.activity-dot {
  width: 8px;
  height: 8px;
  margin-top: 6px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  flex-shrink: 0;
  box-shadow: 0 0 8px rgba(102, 126, 234, 0.6);
}

.activity-content {
  flex: 1;
}

.activity-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 4px 0;
  line-height: 1.4;
}

.activity-time {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.4);
}

.bottom-panel {
  padding: 0;
  overflow: hidden;
}

.bottom-panel .panel-header {
  padding: 20px 20px 0;
  margin-bottom: 16px;
}

.search-input {
  width: 240px;

  :deep(.el-input__wrapper) {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 10px;
    box-shadow: none;

    &:hover {
      border-color: rgba(255, 255, 255, 0.15);
    }

    &.is-focus {
      border-color: #667eea;
      box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
    }
  }

  :deep(.el-input__inner) {
    color: rgba(255, 255, 255, 0.8);
    font-size: 13px;

    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }
  }

  :deep(.el-input__prefix) {
    color: rgba(255, 255, 255, 0.4);
  }
}

.project-table {
  background: transparent;

  :deep(.el-table) {
    background: transparent;
  }

  :deep(.el-table__inner-wrapper::before) {
    display: none;
  }

  :deep(.el-table tr:hover > td) {
    background: rgba(255, 255, 255, 0.04) !important;
  }
}

.project-name {
  display: flex;
  align-items: center;
  gap: 12px;
}

.project-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  color: #fff;
  font-weight: 600;
  font-size: 14px;
}

.progress-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;

  :deep(.el-progress-bar__outer) {
    background: rgba(255, 255, 255, 0.1);
  }
}

.progress-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.6);
  min-width: 36px;
}

.member-avatars {
  display: flex;

  .member-avatar {
    border: 2px solid rgba(15, 12, 41, 0.8);
    margin-left: -8px;

    &:first-child {
      margin-left: 0;
    }
  }
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .content-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 16px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .header-actions {
    width: 100%;
  }

  .action-btn {
    flex: 1;
    justify-content: center;
  }
}
</style>