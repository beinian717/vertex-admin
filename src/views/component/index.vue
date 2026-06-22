<template>
  <div class="page">
    <!-- ─── Header ──────────────────────────────────────────────── -->
    <header class="page-head">
      <div>
        <p class="eyebrow">Section 02 · Catalog</p>
        <h1 class="page-title font-display">
          A small <em>vocabulary</em><br />
          of the elements we use.
        </h1>
        <p class="page-sub">
          Buttons, tags, inputs, dialogs — the building blocks of a quiet interface.
        </p>
      </div>
    </header>

    <!-- ─── Section 01: Buttons ─────────────────────────────────── -->
    <section class="card section">
      <div class="section-head">
        <span class="font-mono section-num">01</span>
        <h2 class="section-title font-display">Buttons</h2>
        <p class="section-desc">Affordances that earn their presence.</p>
      </div>

      <div class="block">
        <span class="block-label font-mono">Primary</span>
        <div class="block-row">
          <el-button type="primary">Confirm order</el-button>
          <el-button type="primary" disabled>Disabled</el-button>
          <el-button type="primary" loading>Processing</el-button>
        </div>
      </div>

      <div class="block">
        <span class="block-label font-mono">Secondary</span>
        <div class="block-row">
          <el-button>Default</el-button>
          <el-button plain>Plain</el-button>
          <el-button round>Round</el-button>
          <el-button text>Text link →</el-button>
        </div>
      </div>

      <div class="block">
        <span class="block-label font-mono">Sizes</span>
        <div class="block-row">
          <el-button type="primary" size="small">Small</el-button>
          <el-button type="primary">Default</el-button>
          <el-button type="primary" size="large">Large</el-button>
        </div>
      </div>
    </section>

    <!-- ─── Section 02: Tags & Badges ───────────────────────────── -->
    <section class="card section">
      <div class="section-head">
        <span class="font-mono section-num">02</span>
        <h2 class="section-title font-display">Tags &amp; <em>badges</em></h2>
        <p class="section-desc">Small signals, calmly delivered.</p>
      </div>

      <div class="block">
        <span class="block-label font-mono">Solid</span>
        <div class="block-row">
          <el-tag>Default</el-tag>
          <el-tag type="success">Success</el-tag>
          <el-tag type="warning">Warning</el-tag>
          <el-tag type="danger">Danger</el-tag>
          <el-tag type="info">Info</el-tag>
        </div>
      </div>

      <div class="block">
        <span class="block-label font-mono">Pills</span>
        <div class="block-row">
          <span class="pill pill-c">Atelier</span>
          <span class="pill pill-s">Studio</span>
          <span class="pill pill-a">Azure</span>
          <span class="pill pill-p">Plum</span>
          <span class="pill pill-r">Rose</span>
        </div>
      </div>
    </section>

    <!-- ─── Section 03: Inputs ──────────────────────────────────── -->
    <section class="card section">
      <div class="section-head">
        <span class="font-mono section-num">03</span>
        <h2 class="section-title font-display">Inputs &amp; <em>forms</em></h2>
        <p class="section-desc">The doorway between thought and action.</p>
      </div>

      <el-form :model="form" label-position="top" class="form-grid">
        <el-form-item label="Title">
          <el-input v-model="form.title" placeholder="e.g. Spring 2026 collection" />
        </el-form-item>
        <el-form-item label="Category">
          <el-select v-model="form.category" placeholder="Choose one" style="width: 100%">
            <el-option label="Atelier" value="atelier" />
            <el-option label="Studio" value="studio" />
            <el-option label="Workshop" value="workshop" />
          </el-select>
        </el-form-item>
        <el-form-item label="Description">
          <el-input
            v-model="form.desc"
            type="textarea"
            :rows="3"
            placeholder="A few words about this work…"
          />
        </el-form-item>
        <el-form-item label="Date">
          <el-date-picker v-model="form.date" type="date" style="width: 100%" />
        </el-form-item>
      </el-form>
    </section>

    <!-- ─── Section 04: Cards / Media ───────────────────────────── -->
    <section class="card section">
      <div class="section-head">
        <span class="font-mono section-num">04</span>
        <h2 class="section-title font-display">Cards &amp; <em>media</em></h2>
        <p class="section-desc">A glimpse of what might inhabit the page.</p>
      </div>

      <div class="media-grid">
        <article v-for="(m, i) in media" :key="i" class="media">
          <div class="media-cover" :style="{ background: m.bg }">
            <span class="media-tag font-mono">{{ m.tag }}</span>
            <div class="media-orb"></div>
          </div>
          <div class="media-body">
            <p class="media-eyebrow font-mono">{{ m.eyebrow }}</p>
            <h3 class="media-title font-display">{{ m.title }}</h3>
            <p class="media-meta font-mono">{{ m.meta }}</p>
          </div>
        </article>
      </div>
    </section>

    <!-- ─── Section 05: Dialog trigger ──────────────────────────── -->
    <section class="card section">
      <div class="section-head">
        <span class="font-mono section-num">05</span>
        <h2 class="section-title font-display">Dialogs &amp; <em>feedback</em></h2>
        <p class="section-desc">Moments that ask for attention.</p>
      </div>
      <div class="block-row">
        <el-button @click="openMsg">Plain message</el-button>
        <el-button @click="openNotify">Notification</el-button>
        <el-button @click="openAlert">Confirm dialog</el-button>
      </div>
    </section>

    <footer class="page-foot font-mono">
      <span>— end of catalog</span>
      <span>06 sections</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { ElMessage, ElNotification, ElMessageBox } from 'element-plus';

const form = reactive({
  title: 'Spring 2026 — Linen & Cedar',
  category: 'atelier',
  desc: '',
  date: '',
});

const media = [
  { eyebrow: 'Atelier · 04', title: 'Linen in low light', meta: '04 / 24 · 02:14', tag: 'IMG', bg: 'linear-gradient(135deg, #2a2218, #4a3826)' },
  { eyebrow: 'Field · 09', title: 'Cedar, on a slow morning', meta: '09 / 24 · 06:48', tag: 'IMG', bg: 'linear-gradient(135deg, #1d2a26, #2e3f38)' },
  { eyebrow: 'Studio · 12', title: 'A study of paper', meta: '12 / 24 · 11:22', tag: 'IMG', bg: 'linear-gradient(135deg, #28202e, #3d2f4a)' },
];

const openMsg = () => ElMessage({ message: 'Saved — quietly done.', type: 'success' });
const openNotify = () =>
  ElNotification({
    title: 'Heads up',
    message: 'A small reminder from the atelier.',
    type: 'info',
  });
const openAlert = () =>
  ElMessageBox.confirm('Discard the current draft?', 'A small question', {
    confirmButtonText: 'Discard',
    cancelButtonText: 'Keep',
  }).catch(() => {});
</script>

<style scoped lang="scss">
.page {
  padding: 36px 40px 60px;
  max-width: 1240px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* ─── Header ─────────────────────────────────────────────────── */
.page-head {
  padding-bottom: 28px;
  border-bottom: 1px solid var(--line-soft);
}
.eyebrow {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 16px;
}
.page-title {
  font-family: var(--font-display);
  font-size: clamp(32px, 3.4vw, 44px);
  font-weight: 300;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: var(--ink-100);
  em {
    font-style: italic;
    color: var(--accent);
    font-weight: 400;
  }
}
.page-sub {
  margin-top: 14px;
  color: var(--ink-400);
  font-size: 14px;
  max-width: 540px;
}

/* ─── Section card ───────────────────────────────────────────── */
.section { padding: 28px 32px 32px; }
.section-head {
  display: grid;
  grid-template-columns: 48px 1fr;
  grid-template-rows: auto auto;
  gap: 4px 16px;
  padding-bottom: 22px;
  margin-bottom: 22px;
  border-bottom: 1px solid var(--line-faint);
  align-items: baseline;
}
.section-num {
  grid-row: 1 / span 2;
  font-size: 11px;
  letter-spacing: 0.18em;
  color: var(--accent);
  align-self: start;
  padding-top: 6px;
}
.section-title {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 400;
  color: var(--ink-100);
  letter-spacing: -0.01em;
  em {
    font-style: italic;
    color: var(--accent);
  }
}
.section-desc {
  font-size: 13px;
  color: var(--ink-400);
}

/* ─── Block ──────────────────────────────────────────────────── */
.block {
  padding: 16px 0;
  display: grid;
  grid-template-columns: 110px 1fr;
  gap: 24px;
  align-items: center;
  border-bottom: 1px solid var(--line-faint);
  &:last-child { border-bottom: 0; }
}
.block-label {
  font-size: 10px;
  letter-spacing: 0.18em;
  color: var(--ink-500);
  text-transform: uppercase;
}
.block-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

/* ─── Pills ──────────────────────────────────────────────────── */
.pill {
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 10px;
  border-radius: 999px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-weight: 500;
}
.pill-c { background: var(--accent-soft); color: var(--accent); }
.pill-s { background: rgba(138, 171, 126, 0.14); color: var(--sage); }
.pill-a { background: rgba(124, 158, 192, 0.14); color: var(--azure); }
.pill-p { background: rgba(155, 126, 181, 0.14); color: var(--plum); }
.pill-r { background: rgba(196, 134, 142, 0.14); color: var(--rose); }

/* ─── Form ───────────────────────────────────────────────────── */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 24px;
}
:deep(.el-form-item) { margin-bottom: 0; }

/* ─── Media grid ─────────────────────────────────────────────── */
.media-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}
.media {
  background: var(--bg-elev-2);
  border: 1px solid var(--line-soft);
  border-radius: var(--r-md);
  overflow: hidden;
  transition: all var(--dur-base) var(--ease-out);
  &:hover {
    transform: translateY(-2px);
    border-color: var(--line-default);
  }
}
.media-cover {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  display: flex;
  align-items: flex-end;
  padding: 12px;
}
.media-tag {
  position: absolute;
  top: 12px;
  left: 12px;
  font-size: 9px;
  letter-spacing: 0.2em;
  padding: 3px 7px;
  background: rgba(0, 0, 0, 0.4);
  color: var(--ink-100);
  border-radius: 3px;
  text-transform: uppercase;
  backdrop-filter: blur(4px);
}
.media-orb {
  position: absolute;
  right: -40px;
  bottom: -40px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.2), transparent 60%);
  filter: blur(8px);
}
.media-body { padding: 14px 16px 16px; }
.media-eyebrow {
  font-size: 10px;
  letter-spacing: 0.18em;
  color: var(--ink-500);
  text-transform: uppercase;
  margin-bottom: 6px;
}
.media-title {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 400;
  color: var(--ink-100);
  font-style: italic;
  letter-spacing: -0.005em;
}
.media-meta {
  margin-top: 6px;
  font-size: 11px;
  color: var(--ink-500);
  letter-spacing: 0.06em;
}

/* ─── Page footer ────────────────────────────────────────────── */
.page-foot {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  letter-spacing: 0.14em;
  color: var(--ink-500);
  text-transform: uppercase;
  padding-top: 16px;
  border-top: 1px solid var(--line-soft);
}

@media (max-width: 900px) {
  .form-grid { grid-template-columns: 1fr; }
  .media-grid { grid-template-columns: 1fr; }
  .block { grid-template-columns: 1fr; gap: 10px; }
}
</style>
