<template>
  <div class="layout">
    <!-- ─── Sidebar ─────────────────────────────────────────────── -->
    <aside class="sidebar">
      <Menu />
    </aside>

    <!-- ─── Main column ─────────────────────────────────────────── -->
    <div class="layout-main">
      <header class="layout-header">
        <TopHeader />
      </header>

      <main class="layout-content">
        <router-view v-slot="{ Component, route }">
          <transition name="page" mode="out-in">
            <component :is="Component" :key="route.fullPath" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import Menu from '@/components/Menu/index.vue';
import TopHeader from '@/components/Header/index.vue';
</script>

<style scoped lang="scss">
.layout {
  display: grid;
  grid-template-columns: 248px 1fr;
  width: 100%;
  height: 100%;
  background: var(--bg-canvas);
  overflow: hidden;
}

.sidebar {
  position: relative;
  height: 100vh;
  background: var(--bg-base);
  border-right: 1px solid var(--line-soft);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.layout-main {
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100vh;
  background: var(--bg-canvas);
}

.layout-header {
  flex: 0 0 auto;
  height: 64px;
  border-bottom: 1px solid var(--line-soft);
  background: var(--bg-base);
}

.layout-content {
  flex: 1 1 auto;
  overflow: auto;
  position: relative;
}

/* ─── Page transition ────────────────────────────────────────── */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.32s var(--ease-out), transform 0.32s var(--ease-out);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
