<template>
  <div class="login-page">
    <!-- ─── Left editorial panel ────────────────────────────────────── -->
    <aside class="login-aside grain">
      <div class="aside-grid"></div>

      <header class="aside-head">
        <div class="brand">
          <div class="brand-mark">
            <span class="mark-dot"></span>
            <span class="mark-dot"></span>
            <span class="mark-dot"></span>
            <span class="mark-dot"></span>
          </div>
          <span class="brand-name">Vertex</span>
        </div>
        <div class="aside-meta">
          <span class="font-mono">N° 04 / Ed. Nocturne</span>
        </div>
      </header>

      <div class="aside-content">
        <p class="eyebrow">Issue 04 · Spring 2026</p>
        <h1 class="aside-title font-display">
          A quiet <em>atelier</em><br />
          for the work<br />
          that <span class="title-accent">matters</span>.
        </h1>
        <p class="aside-lede">
          Vertex 是一套为长期思考者打造的管理界面。<br />
          删繁就简，把秩序还给屏幕，让每一处操作都掷地有声。
        </p>

        <dl class="aside-stats">
          <div>
            <dt>Founded</dt>
            <dd class="font-mono">MMXXIV</dd>
          </div>
          <div>
            <dt>Studies</dt>
            <dd class="font-mono">12,840</dd>
          </div>
          <div>
            <dt>Latency</dt>
            <dd class="font-mono">28<small>ms</small></dd>
          </div>
        </dl>
      </div>

      <footer class="aside-foot">
        <span class="font-mono">— Lat 39.9042° N · Lon 116.4074° E</span>
        <span class="font-mono">© Vertex Atelier</span>
      </footer>

      <!-- decorative orbit -->
      <div class="orbit">
        <div class="orbit-ring r1"></div>
        <div class="orbit-ring r2"></div>
        <div class="orbit-ring r3"></div>
        <div class="orbit-core"></div>
      </div>
    </aside>

    <!-- ─── Right form panel ───────────────────────────────────────── -->
    <main class="login-main">
      <div class="login-card">
        <div class="login-card-head">
          <p class="eyebrow">Sign in / 登入</p>
          <h2 class="login-h2 font-display">
            Welcome <em>back</em>.
          </h2>
          <p class="login-sub">请使用您的凭据继续。</p>
        </div>

        <el-form
          :model="params"
          :rules="rules"
          ref="login"
          size="large"
          class="login-form"
          @keyup.enter="submitForm(login)"
        >
          <el-form-item prop="username">
            <label class="field-label">
              <span>01</span><span>Username</span>
            </label>
            <el-input
              v-model="params.username"
              placeholder="admin"
              autocomplete="username"
            >
              <template #prefix>
                <el-icon><User /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <el-form-item prop="password">
            <label class="field-label">
              <span>02</span><span>Password</span>
              <a class="field-forgot" @click.prevent>忘记？</a>
            </label>
            <el-input
              type="password"
              placeholder="••••••••"
              v-model="params.password"
              show-password
              autocomplete="current-password"
            >
              <template #prefix>
                <el-icon><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>

          <div class="login-options">
            <el-checkbox v-model="remember">记住此设备</el-checkbox>
          </div>

          <button
            class="login-submit"
            type="button"
            :disabled="loading"
            @click="submitForm(login)"
          >
            <span class="submit-bg"></span>
            <span class="submit-content">
              <span class="submit-label">
                {{ loading ? 'Authenticating…' : 'Enter the atelier' }}
              </span>
              <span class="submit-arrow">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M5 12h14M13 5l7 7-7 7" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </span>
          </button>

          <p class="login-foot">
            <span class="font-mono">No.0042</span>
            <span>— 还没有账户？</span>
            <a class="login-link" @click.prevent>立即注册</a>
          </p>
        </el-form>
      </div>

      <div class="login-page-foot font-mono">
        <span>Vertex Atelier</span>
        <span class="dot">·</span>
        <span>v0.4.0</span>
        <span class="dot">·</span>
        <span>EN / 中</span>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElNotification } from 'element-plus';
import type { FormInstance, FormRules } from 'element-plus';
import useLoading from '@/hooks/loading';
import { useUserStore } from '@/store';

interface LoginInfo {
  username: string;
  password: string;
}

const { loading, setLoading } = useLoading();
const router = useRouter();
const userStore = useUserStore();
const remember = ref(true);

const params = reactive<LoginInfo>({
  username: 'admin',
  password: 'admin123',
});
const login = ref<FormInstance>();
const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
};

const submitForm = async (formEl: FormInstance | undefined) => {
  if (loading.value) return;
  if (!formEl) return;
  await formEl.validate(async valid => {
    if (valid) {
      setLoading(true);
      try {
        await userStore.login(params);
        ElNotification.success({
          title: '登录成功',
          message: '欢迎回到 Vertex',
          type: 'success',
        });
        router.push('/');
      } catch (err) {
        console.log('err', err);
      } finally {
        setLoading(false);
      }
    }
  });
};
</script>

<style scoped lang="scss">
.login-page {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  width: 100%;
  height: 100%;
  background: var(--bg-canvas);
  overflow: hidden;
  position: relative;
  isolation: isolate;
}

/* ════════════════════════════════════════════════════════════════
   LEFT — Editorial panel
   ════════════════════════════════════════════════════════════════ */
.login-aside {
  position: relative;
  background:
    radial-gradient(ellipse 80% 60% at 75% 20%, rgba(212, 165, 116, 0.16), transparent 60%),
    radial-gradient(ellipse 60% 50% at 20% 90%, rgba(124, 158, 192, 0.10), transparent 60%),
    linear-gradient(180deg, #0e1119 0%, #0b0d14 100%);
  color: var(--ink-100);
  padding: 44px 56px 36px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.aside-grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(232, 230, 220, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(232, 230, 220, 0.04) 1px, transparent 1px);
  background-size: 64px 64px;
  background-position: -1px -1px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 50%, #000 30%, transparent 90%);
  pointer-events: none;
}

.aside-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  z-index: 2;
}

.brand {
  display: flex;
  align-items: center;
  gap: 14px;
}
.brand-mark {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3px;
  width: 22px;
  height: 22px;
  position: relative;
}
.brand-mark::before {
  content: '';
  position: absolute;
  inset: -3px;
  border: 1px solid var(--accent);
  border-radius: 2px;
  opacity: 0.6;
}
.mark-dot {
  background: var(--accent);
  border-radius: 1px;
}
.mark-dot:nth-child(2),
.mark-dot:nth-child(3) {
  background: var(--ink-200);
  opacity: 0.7;
}
.brand-name {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 500;
  letter-spacing: 0.02em;
  font-style: italic;
}
.aside-meta {
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--ink-400);
  text-transform: uppercase;
}

.aside-content {
  position: relative;
  z-index: 2;
  max-width: 540px;
}
.eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 28px;
}
.aside-title {
  font-family: var(--font-display);
  font-size: clamp(40px, 4.6vw, 64px);
  line-height: 1.02;
  font-weight: 300;
  letter-spacing: -0.02em;
  color: var(--ink-100);
  margin-bottom: 28px;

  em {
    font-style: italic;
    color: var(--accent);
    font-weight: 400;
  }
  .title-accent {
    position: relative;
    font-style: italic;
    font-weight: 400;
    color: var(--ink-100);
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0.08em;
      height: 1px;
      background: var(--accent);
      transform-origin: left;
      animation: title-underline 1.2s var(--ease-out) 0.6s both;
    }
  }
}
.aside-lede {
  font-size: 15px;
  line-height: 1.7;
  color: var(--ink-300);
  max-width: 440px;
  margin-bottom: 56px;
}

.aside-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
  padding-top: 28px;
  border-top: 1px solid var(--line-soft);

  div { display: flex; flex-direction: column; gap: 6px; }
  dt {
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-400);
  }
  dd {
    font-family: var(--font-display);
    font-size: 26px;
    font-weight: 400;
    color: var(--ink-100);
    line-height: 1;
    small {
      font-size: 12px;
      color: var(--ink-400);
      margin-left: 2px;
      font-family: var(--font-mono);
    }
  }
}

.aside-foot {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-400);
  position: relative;
  z-index: 2;
}

/* decorative orbits */
.orbit {
  position: absolute;
  right: -200px;
  top: 50%;
  transform: translateY(-50%);
  width: 600px;
  height: 600px;
  pointer-events: none;
  z-index: 1;
  opacity: 0.5;
}
.orbit-ring {
  position: absolute;
  inset: 0;
  border: 1px solid var(--line-default);
  border-radius: 50%;
}
.orbit-ring.r2 {
  inset: 60px;
  border-color: var(--line-soft);
  border-style: dashed;
}
.orbit-ring.r3 {
  inset: 140px;
  border-color: var(--accent);
  border-style: solid;
  opacity: 0.3;
  animation: spin 60s linear infinite;
}
.orbit-core {
  position: absolute;
  inset: 0;
  margin: auto;
  width: 8px;
  height: 8px;
  background: var(--accent);
  border-radius: 50%;
  box-shadow: 0 0 24px var(--accent-glow);
}

/* ════════════════════════════════════════════════════════════════
   RIGHT — Form panel
   ════════════════════════════════════════════════════════════════ */
.login-main {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 60px 80px;
  background:
    radial-gradient(ellipse 50% 50% at 70% 30%, rgba(212, 165, 116, 0.05), transparent 70%),
    var(--bg-canvas);
}

.login-card {
  width: 100%;
  max-width: 420px;
  animation: card-rise 0.9s var(--ease-out) both;
}

.login-card-head {
  margin-bottom: 44px;
}
.login-h2 {
  font-family: var(--font-display);
  font-size: 44px;
  line-height: 1.05;
  font-weight: 300;
  letter-spacing: -0.02em;
  color: var(--ink-100);
  margin: 14px 0 12px;
  em {
    font-style: italic;
    color: var(--accent);
  }
}
.login-sub {
  font-size: 14px;
  color: var(--ink-400);
}

.login-form :deep(.el-form-item) {
  margin-bottom: 24px;
}
.login-form :deep(.el-input__wrapper) {
  background: var(--bg-elev-1);
  box-shadow: 0 0 0 1px var(--line-soft) inset !important;
  padding: 4px 12px;
  height: 48px;
  border-radius: var(--r-sm);
}
.login-form :deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px var(--line-strong) inset !important;
}
.login-form :deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 1px var(--accent) inset !important;
  background: var(--bg-elev-2);
}
.login-form :deep(.el-input__inner) {
  height: 40px;
  font-size: 15px;
}
.login-form :deep(.el-input__prefix-inner) {
  color: var(--ink-400);
}
.login-form :deep(.el-input.is-focus .el-input__prefix-inner) {
  color: var(--accent);
}

.field-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-400);
  margin-bottom: 10px;
  font-weight: 500;

  > span:first-child {
    color: var(--accent);
    font-weight: 600;
  }
}
.field-forgot {
  margin-left: auto;
  color: var(--ink-400);
  cursor: pointer;
  transition: color var(--dur-fast);
  font-family: var(--font-sans);
  text-transform: none;
  letter-spacing: 0.02em;
  font-size: 12px;
  &:hover { color: var(--accent); }
}

.login-options {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: -8px 0 28px;
  font-size: 13px;
  color: var(--ink-300);
}
.login-options :deep(.el-checkbox) {
  --el-checkbox-text-color: var(--ink-300);
  --el-checkbox-checked-input-border-color: var(--accent);
  --el-checkbox-checked-input-fill-color: var(--accent);
  --el-checkbox-checked-input-border: var(--accent);
}
.login-options :deep(.el-checkbox__label) {
  font-size: 13px;
}

.login-submit {
  position: relative;
  width: 100%;
  height: 52px;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: var(--font-sans);
  color: var(--bg-canvas);
  font-weight: 500;
  letter-spacing: 0.02em;
  border-radius: var(--r-sm);
  overflow: hidden;
  isolation: isolate;
  transition: transform var(--dur-fast) var(--ease-out);

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0); }
  &:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
}
.submit-bg {
  position: absolute;
  inset: 0;
  background: var(--accent);
  z-index: -2;
  transition: background var(--dur-base) var(--ease-out);
}
.login-submit::after {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--ink-100);
  z-index: -1;
  transform: translateY(101%);
  transition: transform var(--dur-base) var(--ease-out);
}
.login-submit:hover::after { transform: translateY(0); }
.login-submit:hover .submit-bg { opacity: 0; }
.submit-content {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  height: 100%;
}
.submit-label {
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--bg-canvas);
  transition: color var(--dur-base);
}
.login-submit:hover .submit-label { color: var(--bg-canvas); }
.submit-arrow {
  display: flex;
  align-items: center;
  width: 22px;
  height: 22px;
  transition: transform var(--dur-base) var(--ease-out);
  svg { width: 100%; height: 100%; }
}
.login-submit:hover .submit-arrow {
  transform: translateX(6px);
}

.login-foot {
  margin-top: 28px;
  text-align: center;
  font-size: 13px;
  color: var(--ink-400);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  .font-mono {
    color: var(--ink-500);
    font-size: 11px;
  }
}
.login-link {
  color: var(--accent);
  cursor: pointer;
  font-weight: 500;
  transition: color var(--dur-fast);
  &:hover { color: var(--accent-bright); }
}

.login-page-foot {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-500);
  .dot { color: var(--accent); }
}

/* ════════════════════════════════════════════════════════════════
   Animations
   ════════════════════════════════════════════════════════════════ */
@keyframes title-underline {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes spin {
  to { transform: rotate(360deg); }
}
@keyframes card-rise {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* ════════════════════════════════════════════════════════════════
   Responsive
   ════════════════════════════════════════════════════════════════ */
@media (max-width: 960px) {
  .login-page {
    grid-template-columns: 1fr;
    grid-template-rows: 280px 1fr;
  }
  .login-aside {
    padding: 28px 32px;
  }
  .aside-content { display: none; }
  .login-main { padding: 40px 28px; }
  .aside-foot { display: none; }
}
</style>
