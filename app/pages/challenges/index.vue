<script setup lang="ts">
type ChallengeItem = {
  path: string;
  day: number;
  title: string;
  description?: string;
  difficulty: string;
  category: string;
  estimatedMinutes?: number;
};

useSeoDefaults({
  title: "180 thử thách",
  description:
    "Danh sách 180 ngày cai nghiện vibe code bằng C, C++, Java và JS/TS (Canvas 2D & Flappy Bird).",
  path: "/challenges",
});

const route = useRoute();
const phase = ref(String(route.query.phase ?? "all"));

const { data: challenges } = await useAsyncData(
  "challenges-list",
  () => queryCollection("challenges").order("day", "ASC").all(),
  {
    transform: (data) =>
      data.map(
        (c): ChallengeItem => ({
          path: String(c.path ?? ""),
          day: Number(c.day ?? 0),
          title: String(c.title ?? ""),
          description: c.description ? String(c.description) : undefined,
          difficulty: String(c.difficulty ?? ""),
          category: String(c.category ?? ""),
          estimatedMinutes: c.estimatedMinutes ? Number(c.estimatedMinutes) : undefined,
        }),
      ),
  },
);

const phaseTabs = [
  { label: "Tất cả", value: "all" },
  ...phases.map((p, i) => ({ label: p.title, value: String(i) })),
];

const allItems = computed(() => challenges.value ?? []);

const filtered = computed(() => {
  const p = phase.value === "all" ? null : phases[Number(phase.value)];
  return allItems.value.filter((c) => {
    if (p && (c.day < p.from || c.day > p.to)) return false;
    return true;
  });
});
</script>

<template>
  <UContainer class="py-10 md:py-14">
    <UPageHeader
      title="180 thử thách"
      description="Đi theo thứ tự hoặc lọc chặng bạn muốn."
    >
      <template #headline>
        <PixelStars />
      </template>
    </UPageHeader>

    <div class="mt-6 space-y-3">
      <UTabs
        v-model="phase"
        :items="phaseTabs"
        :content="false"
        variant="link"
        size="sm"
        class="overflow-x-auto"
      />

      <div class="flex justify-end text-sm">
        <span class="text-muted tabular-nums" aria-live="polite">
          {{ filtered.length }} / {{ allItems.length }} ngày
        </span>
      </div>
    </div>

    <UPageGrid v-if="filtered.length" class="mt-8">
      <UPageCard
        v-for="c in filtered"
        :key="c.path"
        :to="`/challenges/${stemOf(c)}`"
        :title="c.title"
        :description="c.description"
        variant="outline"
      >
        <template #leading>
          <span class="text-primary font-mono text-lg font-bold tabular-nums">
            {{ String(c.day).padStart(3, "0") }}
          </span>
        </template>
        <template #footer>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <UBadge :color="difficultyColor[c.difficulty] ?? 'neutral'" variant="subtle" size="sm">
              {{ difficultyLabel[c.difficulty] ?? c.difficulty }}
            </UBadge>
            <span class="text-muted">{{ categoryLabel[c.category] ?? c.category }}</span>
            <span v-if="c.estimatedMinutes" class="text-muted ml-auto tabular-nums">
              ~{{ c.estimatedMinutes }} phút
            </span>
          </div>
        </template>
      </UPageCard>
    </UPageGrid>

    <UEmpty
      v-else
      icon="i-lucide-search-x"
      title="Chặng này chưa có bài nào"
      description="Chọn chặng khác hoặc xem tất cả 180 ngày."
      class="py-16"
    >
      <template #icon>
        <PixelGhost />
      </template>
      <template #actions>
        <UButton label="Xem tất cả" color="neutral" variant="outline" @click="phase = 'all'" />
      </template>
    </UEmpty>
  </UContainer>
</template>
