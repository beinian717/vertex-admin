<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="bg-blob blob-1"></div>
      <div class="bg-blob blob-2"></div>
      <div class="bg-blob blob-3"></div>
      <div class="bg-grid"></div>
    </div>
    <div class="login-wrapper">
      <div class="login-card">
        <div class="login-header">
          <div class="logo-wrap">
            <img class="logo" src="../../assets/img/logo.png" alt="" />
          </div>
          <h1 class="login-title">Vertex-admin</h1>
          <p class="login-subtitle">欢迎回来，请登录您的账户</p>
        </div>
        <el-form :model="params" :rules="rules" ref="login" class="login-form">
          <el-form-item prop="username">
            <el-input v-model="params.username" placeholder="请输入用户名">
              <template #prefix>
                <el-icon class="input-icon">
                  <User />
                </el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              placeholder="请输入密码"
              v-model="params.password"
              show-password
              @keyup.enter="handleLogin"
            >
              <template #prefix>
                <el-icon class="input-icon">
                  <Lock />
                </el-icon>
              </template>
            </el-input>
          </el-form-item>
          <div class="form-options">
            <el-checkbox v-model="rememberMe">记住我</el-checkbox>
            <el-link
              type="primary"
              :underline="false"
              @click="$router.push('/reset-pwd')"
              >忘记密码？</el-link
            >
          </div>
          <el-button
            class="login-btn"
            type="primary"
            size="large"
            @click="handleLogin"
            :loading="loading"
          >
            <span v-if="!loading">登 录</span>
          </el-button>
          <div class="role-selector">
            <div class="role-buttons">
              <div
                class="role-btn"
                :class="{ active: selectedRole === 'superAdmin' }"
                @click="selectRole('superAdmin')"
              >
                <div class="role-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                    />
                  </svg>
                </div>
                <span class="role-name">超级管理员</span>
              </div>
              <div
                class="role-btn"
                :class="{ active: selectedRole === 'admin' }"
                @click="selectRole('admin')"
              >
                <div class="role-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16" />
                    <rect x="3" y="21" width="18" height="2" />
                    <path d="M9 9h1M9 13h1M9 17h1" />
                    <path d="M14 9h3M14 13h3" />
                  </svg>
                </div>
                <span class="role-name">管理员</span>
              </div>
              <div
                class="role-btn"
                :class="{ active: selectedRole === 'user' }"
                @click="selectRole('user')"
              >
                <div class="role-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <span class="role-name">普通用户</span>
              </div>
            </div>
          </div>
        </el-form>
        <p class="login-footer">
          没有账号？<el-link
            type="primary"
            :underline="false"
            @click="$router.push('/register')"
            >立即注册</el-link
          >
        </p>
      </div>
    </div>
    <div class="top-right-wrap">
      <div class="btn theme-btn" title="切换主题">
        <i class="iconfont-sys"> &#xe725; </i>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import type { FormInstance, FormRules } from "element-plus";
import { ElNotification } from "element-plus";
import useLoading from "@/hooks/loading";
import { useUserStore } from "@/store";

interface LoginInfo {
  username: string;
  password: string;
}

const { loading, setLoading } = useLoading();
const router = useRouter();
const userStore = useUserStore();

const rememberMe = ref(false);
const selectedRole = ref("");
const roleAccounts: Record<string, LoginInfo> = {
  superAdmin: { username: "superAdmin", password: "superAdmin123" },
  admin: { username: "admin", password: "admin123" },
  user: { username: "user", password: "user123" },
};
const params = reactive<LoginInfo>({
  username: "admin",
  password: "admin123",
});

const selectRole = (role: string) => {
  selectedRole.value = role;
  const account = roleAccounts[role];
  if (account) {
    params.username = account.username;
    params.password = account.password;
  }
};
const login = ref<FormInstance>();
const rules: FormRules = {
  username: [
    {
      required: true,
      message: "请输入用户名",
      trigger: "blur",
    },
  ],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
};

const handleLogin = async () => {
  if (loading.value) return;
  if (!login.value) return;
  await login.value.validate(async (valid) => {
    if (valid) {
      setLoading(true);
      try {
        await userStore.login(params);
        ElNotification.success({
          title: "登录成功",
          message: "欢迎回来",
          type: "success",
        });
        router.push("/");
      } catch (err) {
        console.log("err", err);
      } finally {
        setLoading(false);
      }
    }
  });
};
</script>

<style scoped lang="scss">
.login-page {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  overflow: hidden;
}

.bg-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.6;
  animation: float 20s ease-in-out infinite;

  &.blob-1 {
    width: 600px;
    height: 600px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    top: -200px;
    left: -100px;
    animation-delay: 0s;
  }

  &.blob-2 {
    width: 500px;
    height: 500px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    bottom: -150px;
    right: -100px;
    animation-delay: -7s;
  }

  &.blob-3 {
    width: 400px;
    height: 400px;
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation-delay: -14s;
    opacity: 0.4;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  33% {
    transform: translate(30px, -30px) scale(1.05);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.95);
  }
}

.bg-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
}

.login-wrapper {
  position: relative;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  padding: 20px;
}

.login-card {
  width: 100%;
  max-width: 420px;
  padding: 48px 40px 40px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  animation: cardEnter 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes cardEnter {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.logo-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
  animation: logoBounce 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
}

@keyframes logoBounce {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  60% {
    transform: scale(1.1);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.logo {
  width: 100%;
  height: 100%;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
  letter-spacing: -0.5px;
  animation: fadeInUp 0.6s ease 0.3s both;
}

.login-subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
  margin: 0;
  animation: fadeInUp 0.6s ease 0.4s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.login-form {
  animation: fadeInUp 0.6s ease 0.5s both;

  :deep(.el-form-item) {
    margin-bottom: 20px;
  }

  :deep(.el-input__wrapper) {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 12px;
    padding: 8px 16px;
    box-shadow: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: rgba(255, 255, 255, 0.25);
    }

    &.is-focus {
      background: rgba(255, 255, 255, 0.12);
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
    }
  }

  :deep(.el-input__inner) {
    color: #fff;
    font-size: 15px;
    height: 40px;

    &::placeholder {
      color: rgba(255, 255, 255, 0.4);
    }
  }

  :deep(.el-input__prefix) {
    color: rgba(255, 255, 255, 0.5);
  }

  :deep(.el-input__suffix) {
    color: rgba(255, 255, 255, 0.5);
  }

  .input-icon {
    font-size: 18px;
  }
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: -8px 0 24px 0;
  font-size: 13px;

  :deep(.el-checkbox__label) {
    color: rgba(255, 255, 255, 0.7);
  }

  :deep(.el-checkbox__inner) {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.3);
  }

  :deep(.el-link) {
    font-size: 13px;
  }
}

.login-btn {
  width: 100%;
  height: 48px;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.4);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.5);
    filter: brightness(1.05);
  }

  &:active {
    transform: translateY(0);
  }
}

.role-selector {
  animation: fadeInUp 0.6s ease 0.7s both;
  margin: 25px 0;
  .role-buttons {
    display: flex;
    gap: 10px;
  }

  .role-btn {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    padding: 14px 8px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

    .role-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.08);
      color: rgba(255, 255, 255, 0.6);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

      svg {
        width: 18px;
        height: 18px;
      }
    }

    .role-name {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }

    &:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.2);
      transform: translateY(-2px);

      .role-icon {
        background: rgba(102, 126, 234, 0.2);
        color: #fff;
      }

      .role-name {
        color: #fff;
      }
    }

    &.active {
      background: linear-gradient(
        135deg,
        rgba(102, 126, 234, 0.2) 0%,
        rgba(118, 75, 162, 0.2) 100%
      );
      border-color: rgba(102, 126, 234, 0.5);
      box-shadow: 0 4px 16px rgba(102, 126, 234, 0.2);

      .role-icon {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: #fff;
        box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
      }

      .role-name {
        color: #fff;
        font-weight: 500;
      }
    }
  }
}

.login-footer {
  text-align: center;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);

  :deep(.el-link) {
    font-weight: 500;
  }
}

.top-right-wrap {
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 8px;

  .btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: rgba(255, 255, 255, 0.7);
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);

    i {
      font-size: 18px;
    }

    &:hover {
      background: rgba(255, 255, 255, 0.15);
      border-color: rgba(255, 255, 255, 0.3);
      color: #fff;
      transform: scale(1.05);
    }
  }
}

@media (max-width: 480px) {
  .login-card {
    padding: 32px 24px 28px;
    border-radius: 20px;
  }

  .login-title {
    font-size: 22px;
  }

  .logo-wrap {
    width: 52px;
    height: 52px;
  }

  .role-buttons {
    gap: 8px;
  }

  .role-btn {
    padding: 12px 6px;

    .role-icon {
      width: 32px;
      height: 32px;

      svg {
        width: 16px;
        height: 16px;
      }
    }

    .role-name {
      font-size: 11px;
    }
  }
}
</style>
