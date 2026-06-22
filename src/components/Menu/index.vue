<template>
  <div class="menu-wrap">
    <!-- ─── Brand block ────────────────────────────────────────── -->
    <div class="brand">
      <div class="brand-mark">
        <span></span><span></span><span></span><span></span>
      </div>
      <div class="brand-text">
        <span class="brand-name font-display">Vertex</span>
        <span class="brand-sub font-mono">ADMIN · v0.4</span>
      </div>
    </div>

    <div class="menu-divider"></div>

    <!-- ─── Menu ────────────────────────────────────────────────── -->
    <el-menu
      router
      :default-active="$route.path"
      class="vertex-menu"
    >
      <div class="menu-section">
        <span class="menu-eyebrow font-mono">— Workspace</span>
      </div>
      <template v-for="item in menus" :key="item.url">
        <menu-item :item="item" />
      </template>

      <div class="menu-section">
        <span class="menu-eyebrow font-mono">— Atelier</span>
      </div>
      <el-menu-item index="/component">
        <el-icon><Grid /></el-icon>
        <span>Components</span>
        <span class="menu-badge font-mono">24</span>
      </el-menu-item>
    </el-menu>

    <!-- ─── Footer / status ─────────────────────────────────────── -->
    <div class="menu-foot">
      <div class="status">
        <span class="status-dot"></span>
        <div>
          <p class="status-label font-mono">SYS · OK</p>
          <p class="status-meta">All services operational</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import useUserStore from '@/store/user';
import MenuItem from './MenuItem.vue';

const userStore = useUserStore();
const menus = userStore.menu;
</script>

<style scoped lang="scss">
.menu-wrap {
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
}

/* ─── Brand ──────────────────────────────────────────────────── */
.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 24px 20px;
}
.brand-mark {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  width: 26px;
  height: 26px;
  position: relative;
  flex-shrink: 0;
}
.brand-mark::before {
  content: '';
  position: absolute;
  inset: -4px;
  border: 1px solid var(--accent);
  border-radius: 3px;
  opacity: 0.7;
}
.brand-mark span {
  background: var(--accent);
  border-radius: 1px;
}
.brand-mark span:nth-child(2),
.brand-mark span:nth-child(3) {
  background: var(--ink-200);
  opacity: 0.8;
}
.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
}
.brand-name {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 500;
  font-style: italic;
  color: var(--ink-100);
  letter-spacing: 0.01em;
}
.brand-sub {
  font-size: 9px;
  letter-spacing: 0.18em;
  color: var(--ink-500);
  margin-top: 4px;
  text-transform: uppercase;
}

.menu-divider {
  height: 1px;
  margin: 4px 24px 16px;
  background: linear-gradient(90deg, var(--line-default), transparent);
}

/* ─── Menu sections ─────────────────────────────────────────── */
.menu-section {
  padding: 16px 28px 8px;
}
.menu-eyebrow {
  font-size: 10px;
  letter-spacing: 0.22em;
  color: var(--ink-500);
  text-transform: uppercase;
}

/* ─── Element Plus Menu overrides ───────────────────────────── */
:deep(.vertex-menu) {
  background: transparent;
  border-right: 0;
  flex: 1;
  padding: 0 14px;
  overflow-y: auto;
  overflow-x: hidden;
}
:deep(.el-menu-item) {
  height: 42px;
  line-height: 42px;
  margin: 2px 0;
  padding: 0 14px !important;
  border-radius: var(--r-sm);
  color: var(--ink-300);
  font-family: var(--font-sans);
  font-size: 13.5px;
  font-weight: 400;
  letter-spacing: 0.01em;
  position: relative;
  transition: all var(--dur-fast) var(--ease-out);

  .el-icon {
    color: var(--ink-400);
    font-size: 16px;
    margin-right: 12px;
    transition: color var(--dur-fast) var(--ease-out);
  }
  &:hover {
    background: var(--bg-elev-1);
    color: var(--ink-100);
    .el-icon { color: var(--ink-200); }
  }
  &.is-active {
    background: var(--accent-soft);
    color: var(--accent);
    font-weight: 500;
    .el-icon { color: var(--accent); }
  }
  &.is-active::before {
    content: '';
    position: absolute;
    left: -14px;
    top: 50%;
    transform: translateY(-50%);
    width: 3px;
    height: 18px;
    background: var(--accent);
    border-radius: 0 2px 2px 0;
    box-shadow: 0 0 12px var(--accent-glow);
  }
}

.menu-badge {
  margin-left: auto;
  font-size: 10px;
  padding: 2px 6px;
  background: var(--bg-elev-2);
  color: var(--ink-400);
  border-radius: 999px;
  letter-spacing: 0.04em;
  height: 18px;
  line-height: 14px;
  display: inline-flex;
  align-items: center;
}

/* ─── Footer status ─────────────────────────────────────────── */
.menu-foot {
  padding: 18px 22px;
  border-top: 1px solid var(--line-soft);
  background: linear-gradient(180deg, transparent, var(--bg-elev-1));
}
.status {
  display: flex;
  align-items: center;
  gap: 10px;
}
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ok);
  box-shadow: 0 0 0 0 var(--ok);
  animation: pulse 2.2s var(--ease-in-out) infinite;
  flex-shrink: 0;
}
.status-label {
  font-size: 10px;
  letter-spacing: 0.18em;
  color: var(--ink-200);
  text-transform: uppercase;
  font-weight: 500;
}
.status-meta {
  font-size: 11px;
  color: var(--ink-500);
  margin-top: 2px;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(138, 171, 126, 0.5); }
  50% { box-shadow: 0 0 0 6px rgba(138, 171, 126, 0); }
}
</style>
