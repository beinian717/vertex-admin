<template>
  <div class="component-page">
    <div class="page-header">
      <h1 class="page-title">组件展示</h1>
      <p class="page-desc">这里展示常用的 UI 组件示例</p>
    </div>

    <div class="component-section">
      <div class="section-title">
        <h3>按钮组件</h3>
      </div>
      <div class="glass-card section-content">
        <div class="button-group">
          <el-button type="primary" class="demo-btn">主要按钮</el-button>
          <el-button class="demo-btn">默认按钮</el-button>
          <el-button type="success" class="demo-btn">成功按钮</el-button>
          <el-button type="warning" class="demo-btn">警告按钮</el-button>
          <el-button type="danger" class="demo-btn">危险按钮</el-button>
          <el-button type="info" class="demo-btn">信息按钮</el-button>
        </div>
        <div class="button-group">
          <el-button type="primary" round class="demo-btn">圆角按钮</el-button>
          <el-button type="primary" circle class="demo-btn">
            <el-icon><Check /></el-icon>
          </el-button>
          <el-button type="primary" plain class="demo-btn">朴素按钮</el-button>
          <el-button type="primary" disabled class="demo-btn">禁用按钮</el-button>
        </div>
      </div>
    </div>

    <div class="component-section">
      <div class="section-title">
        <h3>表单组件</h3>
      </div>
      <div class="glass-card section-content">
        <el-form :model="formData" label-width="80px" class="demo-form">
          <el-form-item label="用户名">
            <el-input v-model="formData.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="邮箱">
            <el-input v-model="formData.email" placeholder="请输入邮箱" />
          </el-form-item>
          <el-form-item label="角色">
            <el-select v-model="formData.role" placeholder="请选择角色" style="width: 200px">
              <el-option label="管理员" value="admin" />
              <el-option label="用户" value="user" />
              <el-option label="访客" value="guest" />
            </el-select>
          </el-form-item>
          <el-form-item label="状态">
            <el-switch v-model="formData.status" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary">提交</el-button>
            <el-button>重置</el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>

    <div class="component-section">
      <div class="section-title">
        <h3>标签与徽章</h3>
      </div>
      <div class="glass-card section-content">
        <div class="tag-group">
          <el-tag type="primary" effect="dark">主要</el-tag>
          <el-tag type="success" effect="dark">成功</el-tag>
          <el-tag type="warning" effect="dark">警告</el-tag>
          <el-tag type="danger" effect="dark">危险</el-tag>
          <el-tag type="info" effect="dark">信息</el-tag>
        </div>
        <div class="tag-group">
          <el-badge :value="12" class="item">
            <el-button>评论</el-button>
          </el-badge>
          <el-badge :value="3" class="item">
            <el-button>回复</el-button>
          </el-badge>
          <el-badge value="new" class="item">
            <el-button>消息</el-button>
          </el-badge>
          <el-badge is-dot class="item">
            <el-button>通知</el-button>
          </el-badge>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Check } from '@element-plus/icons-vue'

const formData = reactive({
  username: '',
  email: '',
  role: '',
  status: true,
})
</script>

<style scoped lang="scss">
.component-page {
  width: 100%;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.page-header {
  margin-bottom: 24px;
}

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

.component-section {
  margin-bottom: 24px;
}

.section-title {
  margin-bottom: 12px;

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.9);
    margin: 0;
  }
}

.glass-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 24px;
}

.section-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.demo-btn {
  margin: 0;
}

.demo-form {
  max-width: 500px;

  :deep(.el-form-item__label) {
    color: rgba(255, 255, 255, 0.7);
  }

  :deep(.el-input__wrapper) {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    box-shadow: none;

    &:hover {
      border-color: rgba(255, 255, 255, 0.2);
    }

    &.is-focus {
      border-color: #667eea;
      box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.2);
    }
  }

  :deep(.el-input__inner) {
    color: rgba(255, 255, 255, 0.9);

    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }
  }

  :deep(.el-select .el-input__wrapper) {
    background: rgba(255, 255, 255, 0.05);
  }

  :deep(.el-select-dropdown) {
    background: rgba(15, 12, 41, 0.95);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
  }

  :deep(.el-select-dropdown__item) {
    color: rgba(255, 255, 255, 0.8);

    &.hover,
    &:hover {
      background: rgba(102, 126, 234, 0.2);
      color: #fff;
    }

    &.selected {
      color: #667eea;
      font-weight: 500;
    }
  }
}

.tag-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.item {
  margin-right: 16px;
}
</style>