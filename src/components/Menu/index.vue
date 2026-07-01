<template>
  <div class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-wrap">
        <img :src="logo" class="logo-img" />
      </div>
      <h1 class="logo-text">Vertex Admin</h1>
    </div>
    <el-menu 
      router 
      :default-active="$route.path" 
      class="sidebar-menu"
      background-color="transparent"
      text-color="rgba(255,255,255,0.7)"
      active-text-color="#ffffff"
    >
      <template v-for="item in menus" :key="item.url">
        <menu-item :item="item"/>
      </template>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import useUserStore from '@/store/user';
import MenuItem from './MenuItem.vue'
import logo from '@/assets/img/logo.png'

const userStore = useUserStore();
const { menuList: menus } = storeToRefs(userStore)
</script>

<style lang="scss" scoped>
.sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 16px 12px;
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  margin-bottom: 12px;
}

.logo-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.logo-img {
  width: 100%;
  height: 100%;
}

.logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  letter-spacing: -0.5px;
  margin: 0;
  white-space: nowrap;
}

.sidebar-menu {
  border-right: none !important;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;

  :deep(.el-menu-item) {
    height: 44px;
    line-height: 44px;
    margin: 4px 0;
    border-radius: 10px;
    color: rgba(255, 255, 255, 0.7);
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      background: rgba(255, 255, 255, 0.08) !important;
      color: #fff;
    }

    &.is-active {
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.3) 100%) !important;
      color: #fff !important;
      position: relative;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 0 2px 2px 0;
      }
    }
  }

  :deep(.el-menu-item .el-icon) {
    margin-right: 12px;
    font-size: 18px;
  }

  :deep(.el-menu-item span) {
    font-size: 14px;
    font-weight: 500;
  }
}
</style>