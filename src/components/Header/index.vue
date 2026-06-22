<template>
  <div class="header">
    <!-- ─── Left: breadcrumb ────────────────────────────────────── -->
    <div class="header-left">
      <div class="crumb">
        <span class="crumb-root font-mono">VERTEX</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-current font-display">{{ currentTitle }}</span>
      </div>
      <div class="header-meta font-mono">
        <span>{{ today }}</span>
        <span class="dot"></span>
        <span>{{ time }}</span>
      </div>
    </div>

    <!-- ─── Right: actions + user ───────────────────────────────── -->
    <div class="header-right">
      <div class="search">
        <el-icon class="search-icon"><Search /></el-icon>
        <input class="search-input font-mono" placeholder="Search…  ⌘K" />
        <span class="search-kbd font-mono">⌘K</span>
      </div>

      <button class="icon-btn" title="通知">
        <el-icon><Bell /></el-icon>
        <span class="icon-dot"></span>
      </button>

      <button class="icon-btn" title="主题">
        <el-icon><Sunny /></el-icon>
      </button>

      <div class="divider-v"></div>

      <el-dropdown @command="handleCommand" trigger="click">
        <div class="user">
          <div class="avatar">
            <span class="avatar-letter font-display">{{ initial }}</span>
          </div>
          <div class="user-meta">
            <p class="user-name">{{ username }}</p>
            <p class="user-role font-mono">Administrator</p>
          </div>
          <el-icon class="user-caret"><ArrowDown /></el-icon>
        </div>
        <template #dropdown>
          <el-dropdown-menu class="user-menu">
            <el-dropdown-item icon="User" command="user">个人中心</el-dropdown-item>
            <el-dropdown-item icon="Setting" command="settings">偏好设置</el-dropdown-item>
            <el-dropdown-item divided icon="SwitchButton" command="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import useUserStore from '@/store/user';
import { storeToRefs } from 'pinia';

const userStore = useUserStore();
const { username } = storeToRefs(userStore);
const route = useRoute();
const router = useRouter();

const initial = computed(() => (username.value || 'U').charAt(0).toUpperCase());

const titleMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/component': 'Components',
};
const currentTitle = computed(() => titleMap[route.path] || 'Workspace');

const today = computed(() => {
  const d = new Date();
  return d.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
});

const time = ref('');
let timer: number | undefined;
const updateTime = () => {
  const d = new Date();
  time.value = d.toLocaleTimeString('en-US', { hour12: false });
};
onMounted(() => {
  updateTime();
  timer = window.setInterval(updateTime, 1000);
});
onUnmounted(() => {
  if (timer) window.clearInterval(timer);
});

const handleCommand = (command: string) => {
  if (command === 'user') {
    router.push('/personal');
  } else if (command === 'settings') {
    router.push('/settings');
  } else {
    userStore.logout();
    router.push('/login');
  }
};
</script>

<style lang="scss" scoped>
.header {
  height: 64px;
  padding: 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

/* ─── Left: breadcrumb ───────────────────────────────────────── */
.header-left {
  display: flex;
  align-items: center;
  gap: 24px;
  min-width: 0;
}
.crumb {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.crumb-root {
  font-size: 11px;
  letter-spacing: 0.2em;
  color: var(--ink-500);
  text-transform: uppercase;
}
.crumb-sep {
  color: var(--ink-500);
  font-size: 14px;
  transform: translateY(-1px);
}
.crumb-current {
  font-size: 18px;
  font-weight: 400;
  color: var(--ink-100);
  font-style: italic;
  letter-spacing: 0.01em;
}
.header-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 11px;
  color: var(--ink-400);
  letter-spacing: 0.12em;
  padding-left: 24px;
  border-left: 1px solid var(--line-soft);
  text-transform: uppercase;

  .dot {
    width: 3px;
    height: 3px;
    background: var(--accent);
    border-radius: 50%;
  }
}

/* ─── Right ──────────────────────────────────────────────────── */
.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

/* search */
.search {
  display: flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-elev-2);
  border: 1px solid var(--line-soft);
  border-radius: var(--r-sm);
  padding: 0 12px;
  height: 36px;
  width: 240px;
  transition: all var(--dur-fast) var(--ease-out);
  &:hover, &:focus-within {
    border-color: var(--line-strong);
    background: var(--bg-elev-3);
  }
}
.search-icon { color: var(--ink-400); font-size: 14px; }
.search-input {
  flex: 1;
  background: transparent;
  border: 0;
  outline: 0;
  color: var(--ink-200);
  font-size: 12px;
  letter-spacing: 0.04em;
  &::placeholder { color: var(--ink-500); }
}
.search-kbd {
  font-size: 10px;
  color: var(--ink-500);
  padding: 2px 6px;
  border: 1px solid var(--line-soft);
  border-radius: 3px;
  background: var(--bg-elev-1);
}

/* icon button */
.icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--line-soft);
  background: var(--bg-elev-2);
  color: var(--ink-300);
  border-radius: var(--r-sm);
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-out);
  font-size: 14px;
  &:hover {
    background: var(--bg-elev-3);
    color: var(--ink-100);
    border-color: var(--line-strong);
  }
}
.icon-dot {
  position: absolute;
  top: 7px;
  right: 7px;
  width: 6px;
  height: 6px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--bg-elev-2);
}

.divider-v {
  width: 1px;
  height: 24px;
  background: var(--line-soft);
  margin: 0 4px;
}

/* user */
.user {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 10px 4px 4px;
  border: 1px solid var(--line-soft);
  background: var(--bg-elev-2);
  border-radius: 999px;
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-out);
  &:hover {
    border-color: var(--line-strong);
    background: var(--bg-elev-3);
  }
}
.avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), var(--accent-deep));
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--bg-canvas);
  font-weight: 500;
  font-size: 14px;
  font-style: italic;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
}
.user-meta {
  line-height: 1.1;
  display: flex;
  flex-direction: column;
}
.user-name {
  font-size: 13px;
  color: var(--ink-100);
  font-weight: 500;
  letter-spacing: 0.01em;
}
.user-role {
  font-size: 9px;
  letter-spacing: 0.18em;
  color: var(--ink-500);
  text-transform: uppercase;
  margin-top: 2px;
}
.user-caret {
  color: var(--ink-400);
  font-size: 12px;
}

/* dropdown */
:deep(.user-menu) {
  background: var(--bg-elev-2) !important;
  border: 1px solid var(--line-default) !important;
  box-shadow: var(--shadow-3) !important;
  padding: 6px !important;
  border-radius: var(--r-md) !important;
  min-width: 180px;
}
:deep(.user-menu .el-dropdown-menu__item) {
  border-radius: var(--r-xs);
  color: var(--ink-200);
  font-size: 13px;
  padding: 8px 12px;
  &:hover {
    background: var(--bg-elev-3) !important;
    color: var(--ink-100);
  }
}
</style>
