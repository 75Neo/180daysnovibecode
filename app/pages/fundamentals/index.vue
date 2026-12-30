<script setup lang="ts">
type FundamentalItem = {
  path: string;
  order: number;
  title: string;
  description?: string;
  estimatedMinutes?: number;
};

useSeoDefaults({
  title: "Nền tảng lý thuyết",
  description:
    "11 bài lý thuyết đọc trước khi chiến thử thách: Big-O, đệ quy, P/NP và nguyên lý thiết kế.",
  path: "/fundamentals",
});

const { data: fundamentals } = await useAsyncData(
  "fundamentals-index",
  () => queryCollection("fundamentals").order("order", "ASC").all(),
  {
    transform: (data) =>
      data.map(
        (f): FundamentalItem => ({
          path: String(f.path ?? ""),
          order: Number(f.order ?? 0),
          title: String(f.title ?? ""),
          description: f.description ? String(f.description) : undefined,
          estimatedMinutes: f.estimatedMinutes ? Number(f.estimatedMinutes) : undefined,
        }),
      ),
  },
);

const items = computed(() => fundamentals.value ?? []);
</script>

<template>
  <UContainer class="py-10 md:py-14">
    <UPageHeader
      title="Nền tảng"
      :description="`${items.length} bài lý thuyết ngắn, đọc theo thứ tự trước khi làm bài tập.`"
    >
      <template #headline>
        <PixelStars />
      </template>
    </UPageHeader>

    <UPageGrid v-if="items.length" class="mt-8 md:grid-cols-2 lg:grid-cols-2">
      <UPageCard
        v-for="f in items"
        :key="f.path"
        :to="`/fundamentals/${stemOf(f)}`"
        :title="f.title"
        :description="f.description"
        variant="outline"
      >
        <template #leading>
          <span class="text-primary font-mono text-lg font-bold tabular-nums">
            {{ String(f.order).padStart(2, "0") }}
          </span>
        </template>
        <template #footer>
          <span v-if="f.estimatedMinutes" class="text-muted text-xs tabular-nums">
            ~{{ f.estimatedMinutes }} phút đọc
          </span>
        </template>
      </UPageCard>
    </UPageGrid>
  </UContainer>
</template>
