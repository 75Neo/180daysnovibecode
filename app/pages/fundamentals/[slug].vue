<script setup lang="ts">
type FundamentalEntry = {
  path: string;
  stem?: string;
  order: number;
  title: string;
  description?: string;
  estimatedMinutes?: number;
  tags?: string[];
  body?: { toc?: { links?: unknown[] } };
};

const route = useRoute();
const slug = computed(() => String(route.params.slug ?? ""));

const { data: all } = await useAsyncData("fundamentals-all", () =>
  queryCollection("fundamentals").order("order", "ASC").all(),
);

const sorted = computed(() => (all.value ?? []) as FundamentalEntry[]);
const idx = computed(() => sorted.value.findIndex((p) => stemOf(p) === slug.value));
const page = computed(() => sorted.value[idx.value] ?? null);
const prev = computed(() => (idx.value > 0 ? sorted.value[idx.value - 1] : null));
const next = computed(() =>
  idx.value >= 0 && idx.value < sorted.value.length - 1 ? sorted.value[idx.value + 1] : null,
);

useSeoDefaults({
  title: computed(() => page.value?.title ?? "Không tìm thấy bài nền tảng"),
  description: computed(() => page.value?.description ?? null),
  path: computed(() => `/fundamentals/${slug.value}`),
  type: "article",
});
</script>

<template>
  <UContainer>
    <UPage v-if="page">
      <UPageHeader :title="page.title" :description="page.description">
        <template #headline>
          <UBreadcrumb
            :items="[{ label: 'Nền tảng', to: '/fundamentals' }, { label: 'Lý thuyết' }]"
          />
        </template>
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <UBadge v-if="page.estimatedMinutes" color="neutral" variant="outline">
            ~{{ page.estimatedMinutes }} phút đọc
          </UBadge>
          <UBadge
            v-for="t in page.tags?.slice(0, 4) ?? []"
            :key="t"
            color="neutral"
            variant="subtle"
          >
            #{{ t }}
          </UBadge>
        </div>
      </UPageHeader>

      <UPageBody>
        <article>
          <ContentRenderer :value="page" />
        </article>

        <USeparator />

        <nav aria-label="Điều hướng bài nền tảng" class="grid gap-3 sm:grid-cols-2">
          <UPageCard
            v-if="prev"
            :to="`/fundamentals/${stemOf(prev)}`"
            :title="prev.title"
            description="Bài trước"
            variant="outline"
          />
          <div v-else />
          <UPageCard
            v-if="next"
            :to="`/fundamentals/${stemOf(next)}`"
            :title="next.title"
            description="Bài tiếp"
            variant="outline"
          />
        </nav>
      </UPageBody>

      <template v-if="page.body?.toc?.links?.length" #right>
        <UContentToc :links="(page.body.toc.links as never[])" title="Trong bài này" highlight />
      </template>
    </UPage>

    <UEmpty
      v-else
      icon="i-lucide-book-x"
      title="Không tìm thấy bài nền tảng"
      description="Bài lý thuyết này không tồn tại."
      class="py-24"
    >
      <template #actions>
        <UButton to="/fundamentals" label="Về danh sách" />
      </template>
    </UEmpty>
  </UContainer>
</template>
