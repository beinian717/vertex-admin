<template>
  <div class="page">
    <!-- ─── Page header (editorial) ──────────────────────────────── -->
    <header class="page-head">
      <div>
        <p class="eyebrow">Section 01 · Overview</p>
        <h1 class="page-title font-display">
          Good <em>evening</em>.<br />
          Here's the state of your atelier.
        </h1>
      </div>
      <div class="page-head-actions">
        <div class="tab-switch font-mono">
          <button class="ts-tab" :class="{ active: range === '7d' }" @click="range = '7d'">7D</button>
          <button class="ts-tab" :class="{ active: range === '30d' }" @click="range = '30d'">30D</button>
          <button class="ts-tab" :class="{ active: range === 'ytd' }" @click="range = 'ytd'">YTD</button>
        </div>
        <button class="btn-ghost">
          <el-icon><Download /></el-icon>
          <span>Export</span>
        </button>
      </div>
    </header>

    <!-- ─── Stat grid ─────────────────────────────────────────────── -->
    <section class="stat-grid">
      <article v-for="(s, i) in stats" :key="i" class="stat-card" :style="{ animationDelay: i * 70 + 'ms' }">
        <div class="stat-head">
          <span class="stat-eyebrow font-mono">{{ s.eyebrow }}</span>
          <el-icon class="stat-ico"><component :is="s.icon" /></el-icon>
        </div>
        <div class="stat-value font-display">{{ s.value }}</div>
        <div class="stat-foot">
          <span class="stat-delta" :class="s.trend">
            <el-icon><component :is="s.trend === 'up' ? 'CaretTop' : 'CaretBottom'" /></el-icon>
            {{ s.delta }}
          </span>
          <span class="stat-label">vs. previous</span>
        </div>
        <!-- mini sparkline -->
        <svg class="stat-spark" viewBox="0 0 100 30" preserveAspectRatio="none">
          <polyline
            :points="s.spark.map((v, idx) => `${idx * (100 / (s.spark.length - 1))},${30 - v * 28}`).join(' ')"
            fill="none"
            stroke="currentColor"
            stroke-width="1.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </article>
    </section>

    <!-- ─── Main two-column block ─────────────────────────────────── -->
    <section class="grid-2">
      <!-- Chart card -->
      <article class="card chart-card">
        <header class="card-head">
          <div>
            <p class="eyebrow">Performance</p>
            <h3 class="card-title font-display">Revenue <em>trajectory</em></h3>
          </div>
          <div class="legend font-mono">
            <span><i class="dot-c"></i> Current</span>
            <span><i class="dot-d"></i> Target</span>
          </div>
        </header>
        <div class="chart">
          <svg viewBox="0 0 600 220" preserveAspectRatio="none" class="chart-svg">
            <!-- grid -->
            <g class="grid">
              <line v-for="y in [0, 1, 2, 3, 4]" :key="y" :y1="y * 50 + 10" :y2="y * 50 + 10" x1="0" x2="600" />
            </g>
            <!-- area -->
            <defs>
              <linearGradient id="areaG" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="var(--accent)" stop-opacity="0.35" />
                <stop offset="100%" stop-color="var(--accent)" stop-opacity="0" />
              </linearGradient>
            </defs>
            <path :d="areaPath" fill="url(#areaG)" />
            <path :d="linePath" fill="none" stroke="var(--accent)" stroke-width="1.6" />
            <path :d="targetPath" fill="none" stroke="var(--ink-400)" stroke-width="1" stroke-dasharray="3 4" />
            <!-- points -->
            <g>
              <circle
                v-for="(p, i) in points"
                :key="i"
                :cx="p.x"
                :cy="p.y"
                r="3"
                fill="var(--bg-elev-1)"
                stroke="var(--accent)"
                stroke-width="1.5"
              />
            </g>
          </svg>
          <div class="chart-axis font-mono">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>
      </article>

      <!-- Activity card -->
      <article class="card activity-card">
        <header class="card-head">
          <div>
            <p class="eyebrow">Activity</p>
            <h3 class="card-title font-display">Today's <em>pulse</em></h3>
          </div>
          <a class="card-link font-mono">View all →</a>
        </header>
        <ul class="activity">
          <li v-for="(a, i) in activity" :key="i" :style="{ animationDelay: 200 + i * 50 + 'ms' }">
            <div class="act-mark" :style="{ background: a.color }"></div>
            <div class="act-body">
              <p class="act-title">{{ a.title }}</p>
              <p class="act-desc">{{ a.desc }}</p>
            </div>
            <span class="act-time font-mono">{{ a.time }}</span>
          </li>
        </ul>
      </article>
    </section>

    <!-- ─── Table card ────────────────────────────────────────────── -->
    <section class="card table-card">
      <header class="card-head">
        <div>
          <p class="eyebrow">Recent · Transactions</p>
          <h3 class="card-title font-display">Order <em>ledger</em></h3>
        </div>
        <div class="table-tools">
          <span class="font-mono count">24 of 1,284</span>
          <button class="btn-mini">All</button>
        </div>
      </header>

      <el-table :data="orders" class="orders">
        <el-table-column prop="id" label="REF" width="120">
          <template #default="{ row }">
            <span class="font-mono">#{{ row.id }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="client" label="Client" min-width="200">
          <template #default="{ row }">
            <div class="client">
              <span class="client-avatar font-display">{{ row.client.charAt(0) }}</span>
              <div>
                <p class="client-name">{{ row.client }}</p>
                <p class="client-mail font-mono">{{ row.mail }}</p>
              </div>
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="item" label="Service" min-width="180" />
        <el-table-column prop="amount" label="Amount" width="140">
          <template #default="{ row }">
            <span class="font-display amount">¥ {{ row.amount.toLocaleString() }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="status" label="Status" width="120">
          <template #default="{ row }">
            <span class="status-pill" :data-s="row.status">{{ row.status }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="date" label="Date" width="140">
          <template #default="{ row }">
            <span class="font-mono date">{{ row.date }}</span>
          </template>
        </el-table-column>
      </el-table>
    </section>

    <!-- ─── Footer note ───────────────────────────────────────────── -->
    <footer class="page-foot font-mono">
      <span>— end of report · auto-generated</span>
      <span>v0.4.0 · {{ time }}</span>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';

const range = ref<'7d' | '30d' | 'ytd'>('30d');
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

const stats = [
  {
    eyebrow: 'Revenue · 30D',
    value: '¥ 482,930',
    delta: '+12.4%',
    trend: 'up',
    icon: 'Wallet',
    spark: [0.3, 0.4, 0.35, 0.55, 0.5, 0.7, 0.6, 0.8, 0.75, 0.9],
  },
  {
    eyebrow: 'New orders',
    value: '1,284',
    delta: '+8.1%',
    trend: 'up',
    icon: 'Box',
    spark: [0.4, 0.5, 0.45, 0.55, 0.6, 0.5, 0.65, 0.7, 0.75, 0.8],
  },
  {
    eyebrow: 'Active members',
    value: '9,402',
    delta: '−2.3%',
    trend: 'down',
    icon: 'User',
    spark: [0.6, 0.55, 0.6, 0.5, 0.55, 0.45, 0.4, 0.35, 0.3, 0.25],
  },
  {
    eyebrow: 'Conversion',
    value: '4.82%',
    delta: '+0.6 pt',
    trend: 'up',
    icon: 'TrendCharts',
    spark: [0.3, 0.4, 0.4, 0.5, 0.5, 0.6, 0.7, 0.65, 0.75, 0.85],
  },
];

const activity = [
  { title: 'New order placed', desc: 'Linen Atelier · Production set', time: '02m', color: 'var(--accent)' },
  { title: 'Member upgraded', desc: 'Vivienne · Studio tier', time: '14m', color: 'var(--sage)' },
  { title: 'Inventory low', desc: 'Forest Cedar — 4 units left', time: '38m', color: 'var(--rose)' },
  { title: 'Payment received', desc: '¥ 12,400 from Eda & Co.', time: '1h', color: 'var(--azure)' },
  { title: 'New review', desc: '5★ — The workshop journal', time: '2h', color: 'var(--plum)' },
];

const orders = [
  { id: 'VX-0421', client: 'Vivienne Mao', mail: 'vivienne@atelier.cn', item: 'Annual · Studio plan', amount: 12800, status: 'Paid', date: '2026-06-21' },
  { id: 'VX-0420', client: 'Eda Wen', mail: 'eda@wen.studio', item: 'Production · Bespoke', amount: 46200, status: 'Pending', date: '2026-06-21' },
  { id: 'VX-0419', client: 'Han Luo', mail: 'han@paperlane.io', item: 'Subscription · Atelier', amount: 6800, status: 'Paid', date: '2026-06-20' },
  { id: 'VX-0418', client: 'Mori K.', mail: 'mori@kanji.tokyo', item: 'Workshop · Spring 26', amount: 19200, status: 'Refunded', date: '2026-06-20' },
  { id: 'VX-0417', client: 'Aria Sun', mail: 'aria@sunlight.fm', item: 'Subscription · Atelier', amount: 6800, status: 'Paid', date: '2026-06-19' },
];

// chart data
const series = [0.25, 0.40, 0.32, 0.55, 0.50, 0.68, 0.62, 0.78, 0.72, 0.85, 0.80, 0.92];
const target = [0.20, 0.25, 0.30, 0.35, 0.40, 0.45, 0.50, 0.55, 0.60, 0.65, 0.70, 0.75];

const points = computed(() =>
  series.map((v, i) => ({
    x: (i * 600) / (series.length - 1),
    y: 200 - v * 180,
  })),
);
const linePath = computed(() => {
  const pts = points.value;
  if (pts.length === 0) return '';
  return (
    'M' +
    pts.map((p, i) => (i === 0 ? `${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ')
  );
});
const areaPath = computed(() => {
  const pts = points.value;
  if (pts.length === 0) return '';
  return (
    'M' +
    pts.map((p, i) => (i === 0 ? `${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ') +
    `L${pts[pts.length - 1].x},220 L${pts[0].x},220 Z`
  );
});
const targetPath = computed(() => {
  const pts = target.map((v, i) => ({
    x: (i * 600) / (target.length - 1),
    y: 200 - v * 180,
  }));
  return 'M' + pts.map((p, i) => (i === 0 ? `${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ');
});
</script>

<style scoped lang="scss">
.page {
  padding: 36px 40px 60px;
  max-width: 1440px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

/* ─── Page header ─────────────────────────────────────────────── */
.page-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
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
  font-size: clamp(32px, 3.6vw, 48px);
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
.page-head-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.tab-switch {
  display: flex;
  gap: 0;
  border: 1px solid var(--line-soft);
  background: var(--bg-elev-1);
  border-radius: var(--r-sm);
  padding: 2px;
}
.ts-tab {
  font-size: 11px;
  letter-spacing: 0.12em;
  color: var(--ink-400);
  background: transparent;
  border: 0;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-out);
  text-transform: uppercase;
  &.active {
    background: var(--accent);
    color: var(--bg-canvas);
    font-weight: 500;
  }
  &:not(.active):hover { color: var(--ink-200); }
}
.btn-ghost {
  display: flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 1px solid var(--line-default);
  color: var(--ink-200);
  padding: 8px 14px;
  font-size: 12px;
  font-family: var(--font-sans);
  letter-spacing: 0.04em;
  border-radius: var(--r-sm);
  cursor: pointer;
  transition: all var(--dur-fast) var(--ease-out);
  &:hover {
    border-color: var(--accent);
    color: var(--accent);
  }
}

/* ─── Stat grid ───────────────────────────────────────────────── */
.stat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.stat-card {
  position: relative;
  background: var(--bg-elev-1);
  border: 1px solid var(--line-soft);
  border-radius: var(--r-md);
  padding: 22px 22px 16px;
  overflow: hidden;
  transition: all var(--dur-base) var(--ease-out);
  opacity: 0;
  animation: fade-up 0.6s var(--ease-out) both;

  &:hover {
    transform: translateY(-2px);
    border-color: var(--line-default);
    background: var(--bg-elev-2);
  }
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--accent);
    transition: width var(--dur-base) var(--ease-out);
  }
  &:hover::before { width: 100%; }
}
.stat-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}
.stat-eyebrow {
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ink-400);
}
.stat-ico {
  color: var(--ink-400);
  font-size: 16px;
}
.stat-value {
  font-family: var(--font-display);
  font-size: 34px;
  font-weight: 400;
  color: var(--ink-100);
  line-height: 1;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}
.stat-foot {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 12px;
}
.stat-delta {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-family: var(--font-mono);
  font-weight: 500;
  &.up { color: var(--ok); }
  &.down { color: var(--err); }
  .el-icon { font-size: 10px; }
}
.stat-label {
  color: var(--ink-500);
  font-size: 11px;
}
.stat-spark {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 36px;
  color: var(--accent);
  opacity: 0.45;
  pointer-events: none;
}

/* ─── Cards ───────────────────────────────────────────────────── */
.card {
  background: var(--bg-elev-1);
  border: 1px solid var(--line-soft);
  border-radius: var(--r-md);
  padding: 24px 26px 26px;
  transition: border-color var(--dur-base);
  &:hover { border-color: var(--line-default); }
}
.card-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 20px;
  .eyebrow { margin-bottom: 8px; }
}
.card-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 400;
  color: var(--ink-100);
  letter-spacing: -0.01em;
  em {
    font-style: italic;
    color: var(--accent);
  }
}
.card-link {
  font-size: 11px;
  letter-spacing: 0.16em;
  color: var(--ink-400);
  cursor: pointer;
  text-transform: uppercase;
  &:hover { color: var(--accent); }
}

/* ─── Two-column grid ─────────────────────────────────────────── */
.grid-2 {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 16px;
}

/* ─── Chart ───────────────────────────────────────────────────── */
.legend {
  display: flex;
  gap: 18px;
  font-size: 11px;
  color: var(--ink-400);
  letter-spacing: 0.06em;
  span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  i {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    display: inline-block;
  }
  .dot-c { background: var(--accent); }
  .dot-d {
    background: transparent;
    border: 1px dashed var(--ink-400);
  }
}
.chart {
  margin-top: 8px;
}
.chart-svg {
  width: 100%;
  height: 220px;
  display: block;
  .grid line { stroke: var(--line-faint); stroke-width: 1; }
}
.chart-axis {
  display: flex;
  justify-content: space-between;
  font-size: 10px;
  letter-spacing: 0.14em;
  color: var(--ink-500);
  margin-top: 6px;
  text-transform: uppercase;
}

/* ─── Activity list ───────────────────────────────────────────── */
.activity {
  list-style: none;
  display: flex;
  flex-direction: column;
}
.activity li {
  display: grid;
  grid-template-columns: 12px 1fr auto;
  gap: 14px;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid var(--line-faint);
  opacity: 0;
  animation: fade-up 0.5s var(--ease-out) both;
  &:last-child { border-bottom: 0; }
}
.act-mark {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 6px;
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.02);
}
.act-title {
  font-size: 13.5px;
  color: var(--ink-100);
  font-weight: 500;
  margin-bottom: 4px;
}
.act-desc {
  font-size: 12px;
  color: var(--ink-400);
}
.act-time {
  font-size: 11px;
  color: var(--ink-500);
  letter-spacing: 0.04em;
  padding-top: 4px;
}

/* ─── Table ───────────────────────────────────────────────────── */
.table-card { padding-bottom: 0; }
.table-tools {
  display: flex;
  align-items: center;
  gap: 14px;
}
.count {
  font-size: 11px;
  color: var(--ink-500);
  letter-spacing: 0.06em;
}
.btn-mini {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.12em;
  padding: 4px 10px;
  background: var(--bg-elev-2);
  border: 1px solid var(--line-soft);
  color: var(--ink-300);
  border-radius: 4px;
  cursor: pointer;
  text-transform: uppercase;
  &:hover { color: var(--ink-100); border-color: var(--line-default); }
}

:deep(.orders) {
  --el-table-border: none;
  margin: 0 -26px;
  th.el-table__cell {
    background: var(--bg-elev-2) !important;
    border-bottom: 1px solid var(--line-soft) !important;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--ink-400) !important;
    font-weight: 500;
  }
  td.el-table__cell {
    border-bottom: 1px solid var(--line-faint) !important;
    padding: 16px 0 !important;
  }
  tr:hover > td.el-table__cell { background: var(--bg-elev-2) !important; }
}
.client {
  display: flex;
  align-items: center;
  gap: 10px;
}
.client-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--bg-elev-3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-style: italic;
  color: var(--accent);
  font-size: 13px;
  font-weight: 500;
}
.client-name { font-size: 13.5px; color: var(--ink-100); font-weight: 500; }
.client-mail { font-size: 11px; color: var(--ink-500); margin-top: 2px; }
.amount { font-size: 15px; color: var(--ink-100); }
.date { font-size: 12px; color: var(--ink-400); }

.status-pill {
  display: inline-block;
  padding: 3px 9px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  border-radius: 3px;
  font-weight: 500;
  &[data-s="Paid"]    { background: rgba(138, 171, 126, 0.12); color: var(--ok); }
  &[data-s="Pending"] { background: rgba(212, 165, 116, 0.12); color: var(--accent); }
  &[data-s="Refunded"]{ background: rgba(196, 134, 142, 0.12); color: var(--err); }
}

/* ─── Page footer ─────────────────────────────────────────────── */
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

/* ─── Animations ──────────────────────────────────────────────── */
@keyframes fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ─── Responsive ──────────────────────────────────────────────── */
@media (max-width: 1100px) {
  .stat-grid { grid-template-columns: repeat(2, 1fr); }
  .grid-2 { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .page { padding: 24px 20px 40px; }
  .page-head { flex-direction: column; align-items: stretch; }
  .stat-grid { grid-template-columns: 1fr; }
}
</style>
