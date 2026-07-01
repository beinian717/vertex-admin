<template>
  <template v-if="item.children && item.children.length > 0">
    <el-sub-menu :index="item.url">
      <template #title>
        <el-icon>
          <component :is="item.icon"></component>
        </el-icon>
        <span>{{ item.name }}</span>
      </template>
      <MenuItem
        v-for="child in item.children"
        :key="child.url"
        :item="child"
      />
    </el-sub-menu>
  </template>
  <el-menu-item v-else :index="item.url">
    <el-icon>
      <component :is="item.icon"></component>
    </el-icon>
    <span>{{ item.name }}</span>
  </el-menu-item>
</template>

<script lang="ts" setup>
interface MenuItem {
  name: string
  icon: string
  url: string
  children?: MenuItem[]
}

defineProps<{
  item: MenuItem
}>()
</script>
