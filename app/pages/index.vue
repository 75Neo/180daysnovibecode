<script setup lang="ts">
import { animate, stagger } from "animejs";

useSeoDefaults({
  title: "180 ngày cai nghiện vibe code",
  description:
    "180 ngày tự code thuật toán, cấu trúc dữ liệu và design patterns bằng C, C++, Java và JS/TS. Không copy-paste, không để AI viết thay.",
  path: "/",
});

const TOTAL_DAYS = 180;
const colors = ["var(--pi-coral)", "var(--pi-blue)", "var(--pi-butter)", "var(--pi-mint)"];

const ticked = ref<Set<number>>(new Set([1, 2, 3, 4, 5, 19, 20, 21, 37, 38]));

function toggleDay(day: number) {
  const next = new Set(ticked.value);
  if (next.has(day)) next.delete(day);
  else next.add(day);
  ticked.value = next;
  const btn = document.querySelector(`[data-day="${day}"]`) as HTMLElement | null;
  if (btn) {
    animate(btn, { scale: [1, 1.4, 0.9, 1], duration: 320, ease: "outBack" });
  }
}

function resetGrid() {
  ticked.value = new Set();
}

function cellColor(day: number) {
  return colors[(day - 1) % colors.length];
}

type Rule = {
  title: string;
  description: string;
  to?: string;
  pixelIcon: string;
};

const rules: Rule[] = [
  {
    title: "Tự dựng repo riêng",
    description: "Trang này không lưu gì. Code và note của bạn nằm trên GitHub.",
    to: "/bat-dau",
    pixelIcon: "folder",
  },
  {
    title: "Tự gõ từng dòng",
    description: "Mỗi bài code tay, chạy test, đọc lỗi biên dịch. Không dán từ AI.",
    pixelIcon: "keyboard",
  },
  {
    title: "Viết note ngắn",
    description: "Ghi chỗ bị kẹt và cách thoát. Vài tuần sau đọc lại sẽ thấy khác.",
    pixelIcon: "notebook",
  },
  {
    title: "Đóng tab AI khi làm bài",
    description: "Hỏi hướng đi khi bí là được. Xin code dán thẳng vào thì thôi.",
    pixelIcon: "botoff",
  },
];

const gridRef = ref<HTMLElement | null>(null);
const displayCount = ref(ticked.value.size);
watch(
  () => ticked.value.size,
  (v) => {
    displayCount.value = v;
  },
);

onMounted(() => {
  if (gridRef.value) {
    const cells = gridRef.value.querySelectorAll("[data-day]");
    animate(cells, {
      opacity: [0, 1],
      scale: [0.4, 1],
      duration: 400,
      delay: stagger(8, { grid: [18, 10], from: "first", axis: "x" }),
      ease: "outQuart",
    });
  }
});
</script>

<template>
  <div>
    <!-- ===== HERO ===== -->
    <UPageHero
      orientation="horizontal"
      :links="[
        { label: 'Bắt đầu ngày 1', to: '/challenges/1.mang-va-danh-sach', size: 'xl' },
        { label: 'Xem cách học', to: '/bat-dau', color: 'neutral', variant: 'outline', size: 'xl' },
      ]"
    >
      <template #title>
        <span
          class="font-editorial block text-5xl font-normal leading-[1.06] tracking-tight md:text-6xl"
        >
          180 ngày
          <em class="text-primary italic">cai nghiện</em>
          vibe code.
        </span>
      </template>

      <template #description>
        <p class="text-muted mt-2 max-w-[46ch] text-lg leading-relaxed">
          180 ngày tự tay code thuật toán, cấu trúc dữ liệu và design patterns bằng C, C++, Java và
          JS/TS. Không copy-paste, không để AI viết thay. Code chạy được thì mới sang ngày tiếp.
        </p>
      </template>

      <!-- Card lưới 180 ô -->
      <UCard variant="subtle">
        <template #header>
          <div class="flex items-center justify-between gap-2 text-sm">
            <span class="font-medium text-highlighted">Bấm thử vào ô</span>
            <span class="text-muted font-mono text-xs tabular-nums">
              {{ displayCount }} / {{ TOTAL_DAYS }}
            </span>
          </div>
        </template>

        <div class="relative">
          <div
            ref="gridRef"
            class="grid grid-cols-18 gap-1"
            role="group"
            aria-label="Lưới minh họa 180 ngày học"
          >
            <button
              v-for="day in TOTAL_DAYS"
              :key="day"
              :data-day="day"
              type="button"
              class="aspect-square w-full rounded-[2px] border border-default/60 transition-colors duration-150 hover:scale-110 active:scale-95"
              :style="
                ticked.has(day)
                  ? { background: cellColor(day), borderColor: 'transparent' }
                  : undefined
              "
              :aria-label="`Ngày ${day}`"
              :aria-pressed="ticked.has(day)"
              :title="`Ngày ${day}`"
              @click="toggleDay(day)"
            />
          </div>
          <PixelConfetti :trigger="ticked.size === TOTAL_DAYS" />
        </div>

        <!-- Pixel coder góc dưới phải card -->
        <div class="mt-2 flex justify-end">
          <PixelCoder />
        </div>

        <template #footer>
          <div class="flex items-center justify-between text-xs text-muted">
            <span>Nháp vui thôi, tiến độ thật giữ ở repo của bạn.</span>
            <button
              v-if="ticked.size"
              type="button"
              class="text-primary font-medium underline underline-offset-4"
              @click="resetGrid"
            >
              Xóa
            </button>
          </div>
        </template>
      </UCard>
    </UPageHero>

    <!-- ===== 4 QUY ƯỚC — dùng pixel art icons thay lucide ===== -->
    <UPageSection
      orientation="horizontal"
      title="4 quy ước"
      description="Không ai chấm điểm. Đủ 180 commit là xong."
    >
      <!-- Pixel scene bên phải thay cho screenshot placeholder -->
      <template #default>
        <div class="flex justify-center lg:justify-end">
          <pixel-scene />
        </div>
      </template>

      <template #features>
        <div class="grid gap-6 sm:grid-cols-2">
          <div v-for="r in rules" :key="r.title" class="flex flex-col gap-3">
            <!-- Pixel art icon -->
            <div class="pixel-rule-icon">
              <pixel-icon-folder v-if="r.pixelIcon === 'folder'" />
              <pixel-icon-keyboard v-else-if="r.pixelIcon === 'keyboard'" />
              <pixel-icon-notebook v-else-if="r.pixelIcon === 'notebook'" />
              <pixel-icon-bot-off v-else-if="r.pixelIcon === 'botoff'" />
            </div>
            <div>
              <NuxtLink
                v-if="r.to"
                :to="r.to"
                class="font-editorial text-base font-semibold text-highlighted hover:text-primary transition-colors"
              >
                {{ r.title }}
              </NuxtLink>
              <p v-else class="font-editorial text-base font-semibold text-highlighted">
                {{ r.title }}
              </p>
              <p class="text-muted mt-1 text-sm leading-relaxed">{{ r.description }}</p>
            </div>
          </div>
        </div>
      </template>
    </UPageSection>

    <!-- ===== NĂM CHẶNG ===== -->
    <UPageSection title="Năm chặng">
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <UPageCard
          v-for="(p, i) in phases"
          :key="p.title"
          :to="`/challenges?phase=${i}`"
          variant="outline"
        >
          <template #header>
            <div class="flex w-full items-start justify-between gap-3">
              <span
                class="inline-flex size-7 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold text-zinc-950 dark:text-zinc-50"
                :style="{ background: p.accent }"
                aria-hidden="true"
              >
                {{ i + 1 }}
              </span>
              <PixelPhaseArt :phase="i" />
            </div>
          </template>
          <template #title>{{ p.title }}</template>
          <template #description>
            <span class="font-mono text-xs tabular-nums">Ngày {{ p.from }}&ndash;{{ p.to }}</span>
          </template>
        </UPageCard>
      </div>
    </UPageSection>

    <!-- ===== CTA ===== -->
    <UContainer class="pb-16">
      <UPageCTA
        title="Đọc nền tảng trước khi code"
        description="11 bài ngắn về Big-O, đệ quy, P/NP và nguyên lý thiết kế."
        orientation="horizontal"
        :links="[
          { label: 'Mở phần nền tảng', to: '/fundamentals', size: 'xl' },
          {
            label: '180 ngày',
            to: '/challenges',
            color: 'neutral',
            variant: 'outline',
            size: 'xl',
          },
        ]"
        variant="subtle"
      >
        <PixelStudyArt />
      </UPageCTA>
    </UContainer>
  </div>
</template>

<style scoped>
[data-day] {
  opacity: 0;
}

.pixel-rule-icon {
  image-rendering: pixelated;
  line-height: 0;
}

@media (prefers-reduced-motion: reduce) {
  [data-day] {
    opacity: 1 !important;
  }
}
</style>
