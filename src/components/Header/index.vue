<template>
  <div class="header">
    <div class="header-left">
      <div class="breadcrumb">
        <span class="page-title">{{ currentPageTitle }}</span>
      </div>
    </div>
    <div class="header-right">
      <div class="header-icon-btn" title="通知">
        <el-badge is-dot>
          <el-icon class="icon">
            <Bell />
          </el-icon>
        </el-badge>
      </div>
      <div class="header-icon-btn" title="全屏">
        <el-icon class="icon">
          <FullScreen />
        </el-icon>
      </div>
      <div class="user-info">
        <el-avatar :size="36" class="user-avatar">
          <img src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" />
        </el-avatar>
        <el-dropdown @command="handleCommand" trigger="click">
          <span class="user-dropdown">
            <span class="user-name">{{ username }}</span>
            <el-icon class="arrow-icon">
              <ArrowDown />
            </el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu class="user-dropdown-menu">
              <el-dropdown-item icon="User" command="user">
                <span class="menu-item-text">个人中心</span>
              </el-dropdown-item>
              <el-dropdown-item icon="Setting" command="setting">
                <span class="menu-item-text">系统设置</span>
              </el-dropdown-item>
              <el-dropdown-item divided icon="SwitchButton" command="logout">
                <span class="menu-item-text">退出登录</span>
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import useUserStore from '@/store/user'
import { storeToRefs } from 'pinia'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const { username } = storeToRefs(userStore)

const currentPageTitle = computed(() => {
  return route.meta?.title || '首页'
})

const handleCommand = (command: string) => {
  console.log(command)
  if (command === 'user') {
    router.push('/personal')
  } else if (command === 'logout') {
    userStore.logout()
    router.push('/login')
  }
}
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  height: 100%;
}

.header-left {
  display: flex;
  align-items: center;
}

.breadcrumb {
  .page-title {
    font-size: 18px;
    font-weight: 600;
    color: #fff;
    letter-spacing: -0.3px;
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-icon-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #fff;
  }

  .icon {
    font-size: 20px;
  }
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: 8px;
  padding-left: 16px;
  border-left: 1px solid rgba(255, 255, 255, 0.08);
  cursor: pointer;
}

.user-avatar {
  border: 2px solid rgba(255, 255, 255, 0.2);
}

.user-dropdown {
  display: flex;
  align-items: center;
  gap: 6px;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
}

.arrow-icon {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  transition: transform 0.2s ease;
}

.user-dropdown:hover .arrow-icon {
  transform: translateY(2px);
}

:deep(.user-dropdown-menu) {
  margin-top: 8px;
  padding: 8px;
  background: rgba(15, 12, 41, 0.95);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

:deep(.el-dropdown-menu__item) {
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  transition: all 0.2s ease;

  &:hover {
    background: rgba(102, 126, 234, 0.2);
    color: #fff;
  }

  &[divided] {
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .el-icon {
    color: rgba(255, 255, 255, 0.6);
  }

  &:hover .el-icon {
    color: #667eea;
  }
}

.menu-item-text {
  margin-left: 8px;
}
</style>