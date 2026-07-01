<template>
  <div class="chat-container">
    <div class="chat-header">
      <div class="header-content">
        <div class="avatar-wrap">
          <el-icon class="avatar-icon">
            <ChatDotRound />
          </el-icon>
        </div>
        <div class="header-info">
          <h2 class="header-title">AI 助手</h2>
          <span class="header-status">
            <span class="status-dot online"></span>
            在线
          </span>
        </div>
      </div>
      <div class="header-actions">
        <el-button
          class="action-btn"
          :icon="Refresh"
          @click="clearMessages"
          title="清空对话"
        />
        <el-button
          class="action-btn"
          :icon="Setting"
          @click="showSettings = true"
          title="设置"
        />
      </div>
    </div>

    <div ref="messagesContainer" class="messages-container">
      <div class="welcome-message">
        <div class="welcome-icon">
          <el-icon><Message /></el-icon>
        </div>
        <h3 class="welcome-title">欢迎使用 AI 助手</h3>
        <p class="welcome-desc">我可以帮您解答问题、生成内容、分析数据等。</p>
        <div class="quick-actions">
          <el-button
            v-for="action in quickActions"
            :key="action.text"
            class="quick-btn"
            @click="sendQuickAction(action.text)"
          >
            {{ action.text }}
          </el-button>
        </div>
      </div>

      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message-item"
        :class="{ 'is-user': msg.role === 'user' }"
      >
        <div class="message-avatar">
          <el-icon v-if="msg.role === 'user'">
            <User />
          </el-icon>
          <el-icon v-else>
            <Monitor />
          </el-icon>
        </div>
        <div class="message-content">
          <div class="message-bubble">
            <span class="message-text">{{ msg.content }}</span>
          </div>
          <span class="message-time">{{ formatTime(msg.time) }}</span>
        </div>
      </div>

      <div v-if="isLoading" class="loading-indicator">
        <div class="typing-dots">
          <span class="dot"></span>
          <span class="dot"></span>
          <span class="dot"></span>
        </div>
        <span class="typing-text">AI 正在思考中...</span>
      </div>
    </div>

    <div class="input-container">
      <el-input
        v-model="inputMessage"
        class="chat-input"
        placeholder="输入您的问题..."
        :disabled="isLoading"
        @keyup.enter="handleSend"
      >
        <template #append>
          <el-button
            class="send-btn"
            type="primary"
            :disabled="!inputMessage.trim() || isLoading"
            :icon="ArrowRight"
            @click="handleSend"
          />
        </template>
      </el-input>
    </div>

    <el-dialog
      v-model="showSettings"
      title="AI 助手设置"
      width="400px"
      class="settings-dialog"
    >
      <el-form :model="settings" label-width="100px">
        <el-form-item label="API Key">
          <el-input
            v-model="settings.apiKey"
            type="password"
            placeholder="请输入 DeepSeek API Key"
          />
        </el-form-item>
        <el-form-item label="模型">
          <el-select v-model="settings.model" class="w-full">
            <el-option label="deepseek-chat" value="deepseek-chat" />
            <el-option label="deepseek-coder" value="deepseek-coder" />
          </el-select>
        </el-form-item>
        <el-form-item label="温度">
          <el-slider
            v-model="settings.temperature"
            :min="0"
            :max="1"
            :step="0.1"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showSettings = false">取消</el-button>
        <el-button type="primary" @click="saveSettings">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { ElNotification } from 'element-plus'
import {
  ChatDotRound,
  Refresh,
  Setting,
  Message,
  User,
  Monitor,
  ArrowRight
} from '@element-plus/icons-vue'
import { chatWithDeepSeek, setApiKey, getApiKey, type ChatMessage } from '@/api/ai'

interface Message {
  role: 'user' | 'assistant'
  content: string
  time: Date
}

const messagesContainer = ref<HTMLElement | null>(null)
const messages = ref<Message[]>([])
const inputMessage = ref('')
const isLoading = ref(false)
const showSettings = ref(false)

const settings = ref({
  apiKey: '',
  model: 'deepseek-chat',
  temperature: 0.7
})

const quickActions = [
  { text: '帮我写一段 Python 代码' },
  { text: '解释一下什么是机器学习' },
  { text: '给我推荐一本技术书籍' },
  { text: '如何优化网站性能' }
]

const formatTime = (date: Date): string => {
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const handleSend = async () => {
  const text = inputMessage.value.trim()
  if (!text || isLoading.value) return

  messages.value.push({
    role: 'user',
    content: text,
    time: new Date()
  })
  inputMessage.value = ''
  await scrollToBottom()

  isLoading.value = true
  const userMessage: ChatMessage = { role: 'user', content: text }
  const systemMessage: ChatMessage = {
    role: 'system',
    content: '你是一个专业的AI助手，能够帮助用户解答问题、生成代码、分析数据等。请用中文回复，语气友好专业。'
  }

  const historyMessages = messages.value
    .slice(0, -1)
    .map((msg): ChatMessage => ({
      role: msg.role,
      content: msg.content
    }))

  const allMessages = [systemMessage, ...historyMessages, userMessage]

  const assistantMessageIndex = messages.value.length
  messages.value.push({
    role: 'assistant',
    content: '',
    time: new Date()
  })

  try {
    await chatWithDeepSeek(
      allMessages,
      (content) => {
        messages.value[assistantMessageIndex].content = content
        scrollToBottom()
      },
      (error) => {
        ElNotification.error({
          title: '错误',
          message: error.message
        })
        messages.value[assistantMessageIndex].content = `抱歉，发生了错误：${error.message}`
      }
    )
  } catch (error) {
    ElNotification.error({
      title: '错误',
      message: error instanceof Error ? error.message : '未知错误'
    })
    if (messages.value[assistantMessageIndex]) {
      messages.value[assistantMessageIndex].content =
        '抱歉，无法连接到 AI 服务，请检查网络连接或 API Key 是否正确配置。'
    }
  } finally {
    isLoading.value = false
    scrollToBottom()
  }
}

const sendQuickAction = (text: string) => {
  inputMessage.value = text
  handleSend()
}

const clearMessages = () => {
  messages.value = []
}

const saveSettings = () => {
  if (settings.value.apiKey) {
    setApiKey(settings.value.apiKey)
    ElNotification.success({
      title: '成功',
      message: '设置已保存'
    })
  }
  showSettings.value = false
}

onMounted(() => {
  if (!getApiKey()) {
    ElNotification.warning({
      title: '提示',
      message: '尚未配置 DeepSeek API Key，请在设置中配置以使用 AI 助手功能。'
    })
  }
})
</script>

<style lang="scss" scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--card-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: var(--radius-lg);
  border: 1px solid var(--border-color);
  overflow: hidden;
}

.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-wrap {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: var(--primary-gradient);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-primary);
}

.avatar-icon {
  font-size: 22px;
  color: #fff;
}

.header-info {
  display: flex;
  flex-direction: column;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.header-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: var(--text-secondary);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-tertiary);

  &.online {
    background: #10b981;
    box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
  }
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.action-btn {
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: var(--radius-sm);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  transition: var(--transition-fast);

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: var(--text-primary);
  }
}

.messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
}

.welcome-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 32px;
  text-align: center;
}

.welcome-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--primary-gradient);
  border-radius: 50%;
  margin-bottom: 16px;
  box-shadow: var(--shadow-lg);

  :deep(.el-icon) {
    font-size: 32px;
    color: #fff;
  }
}

.welcome-title {
  font-size: 22px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.welcome-desc {
  font-size: 14px;
  color: var(--text-secondary);
  margin: 0 0 24px;
}

.quick-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.quick-btn {
  padding: 10px 16px;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  font-size: 13px;
  transition: var(--transition-fast);

  &:hover {
    background: rgba(102, 126, 234, 0.2);
    border-color: var(--primary-color);
    color: var(--text-primary);
  }
}

.message-item {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;

  &.is-user {
    flex-direction: row-reverse;

    .message-content {
      align-items: flex-end;
    }

    .message-bubble {
      background: var(--primary-gradient);
      border-radius: var(--radius-lg) var(--radius-lg) 0 var(--radius-lg);

      .message-text {
        color: #fff;
      }
    }
  }
}

.message-avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  flex-shrink: 0;

  &:deep(.el-icon) {
    font-size: 20px;
    color: var(--text-secondary);
  }

  .is-user & {
    background: rgba(102, 126, 234, 0.2);

    :deep(.el-icon) {
      color: var(--primary-light);
    }
  }
}

.message-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 70%;
}

.message-bubble {
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-lg) var(--radius-lg) var(--radius-lg) 0;
  border: 1px solid var(--border-color);
}

.message-text {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-primary);
  white-space: pre-wrap;
  word-break: break-word;
}

.message-time {
  font-size: 11px;
  color: var(--text-tertiary);
}

.loading-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-lg) var(--radius-lg) var(--radius-lg) 0;
  border: 1px solid var(--border-color);
}

.typing-dots {
  display: flex;
  gap: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  background: var(--text-secondary);
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out both;

  &:nth-child(1) {
    animation-delay: -0.32s;
  }

  &:nth-child(2) {
    animation-delay: -0.16s;
  }
}

@keyframes typing {
  0%,
  80%,
  100% {
    transform: scale(0);
    opacity: 0.5;
  }

  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.typing-text {
  font-size: 13px;
  color: var(--text-secondary);
}

.input-container {
  padding: 16px 24px;
  background: rgba(255, 255, 255, 0.03);
  border-top: 1px solid var(--border-color);
  flex-shrink: 0;
}

.chat-input {
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--border-color);

  :deep(.el-input__wrapper) {
    background: transparent;
    box-shadow: none;
    border: none;
  }

  :deep(.el-input__inner) {
    color: var(--text-primary);
    placeholder-color: var(--text-placeholder);
  }
}

.send-btn {
  border-radius: var(--radius-md);
  background: var(--primary-gradient);
  border: none;
  box-shadow: var(--shadow-primary);
  padding: 8px 16px;

  &:hover {
    filter: brightness(1.05);
  }

  &:disabled {
    opacity: 0.5;
    filter: none;
  }
}

.settings-dialog {
  :deep(.el-dialog) {
    background: var(--card-bg);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
  }

  :deep(.el-dialog__header) {
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 12px;
  }

  :deep(.el-dialog__title) {
    color: var(--text-primary);
    font-size: 16px;
    font-weight: 600;
  }

  :deep(.el-dialog__body) {
    padding: 20px;
  }

  :deep(.el-dialog__footer) {
    border-top: 1px solid var(--border-color);
    padding-top: 12px;
  }

  :deep(.el-form-item__label) {
    color: var(--text-secondary);
  }

  :deep(.el-input__wrapper) {
    background: rgba(255, 255, 255, 0.05);
    border-color: var(--border-color);
  }

  :deep(.el-input__inner) {
    color: var(--text-primary);
  }

  :deep(.el-select .el-input__wrapper) {
    background: rgba(255, 255, 255, 0.05);
  }
}
</style>
