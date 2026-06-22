<template>
  <el-menu-item :index="item.url" @click="add(item.name, item.url, item.icon)">
    <el-icon>
      <component :is="item.icon" />
    </el-icon>
    <template #title>
      <span>{{ item.name }}</span>
    </template>
  </el-menu-item>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'MenuItem',
  props: {
    item: {
      type: Object as () => { name: string; url: string; icon: string },
      default: () => ({}),
    },
  },
  methods: {
    add(name: string, url: string, icon: string) {
      // tab logic placeholder
      // eslint-disable-next-line no-console
      console.log('navigate', name, url, icon);
    },
  },
});
</script>
