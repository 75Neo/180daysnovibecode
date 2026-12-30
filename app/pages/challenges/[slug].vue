<script setup lang="ts">
type ChallengeEntry = {
  path: string;
  stem?: string;
  day: number;
  title: string;
  description?: string;
  difficulty: string;
  category: string;
  estimatedMinutes?: number;
  prerequisites?: string[];
  body?: { toc?: { links?: unknown[] } };
};

type FundamentalEntry = {
  path: string;
  stem?: string;
  order: number;
  title: string;
};

const route = useRoute();
const slug = computed(() => String(route.params.slug ?? ""));

const { data: all } = await useAsyncData("challenges-all", () =>
  queryCollection("challenges").order("day", "ASC").all(),
);
const list = computed(() => (all.value ?? []) as ChallengeEntry[]);
const matches = (p: ChallengeEntry) =>
  stemOf(p) === slug.value || p.path === `/challenges/${slug.value}`;
const idx = computed(() => list.value.findIndex(matches));
const page = computed(() => list.value[idx.value] ?? null);
const prev = computed(() => (idx.value > 0 ? list.value[idx.value - 1] : null));
const next = computed(() =>
  idx.value >= 0 && idx.value < list.value.length - 1 ? list.value[idx.value + 1] : null,
);

const { data: fundamentals } = await useAsyncData("challenges-fundamentals", () =>
  queryCollection("fundamentals").order("order", "ASC").all(),
);

const fundMap = computed(() => {
  const map: Record<string, FundamentalEntry> = {};
  for (const f of (fundamentals.value ?? []) as FundamentalEntry[]) map[stemOf(f)] = f;
  return map;
});

const challengeSlugMap = computed(() => {
  const map: Record<string, ChallengeEntry> = {};
  for (const c of list.value) {
    const stem = stemOf(c);
    map[stem] = c;
    map[stem.replace(/^\d+\./, "")] = c;
  }
  return map;
});

function resolvePrerequisite(p: string) {
  if (fundMap.value[p]) {
    return { to: `/fundamentals/${p}`, label: String(fundMap.value[p].title ?? p) };
  }
  const ch = challengeSlugMap.value[p];
  if (ch) {
    return { to: `/challenges/${stemOf(ch)}`, label: `Ngày ${ch.day}: ${String(ch.title ?? p)}` };
  }
  return null;
}

const resolvedPrerequisites = computed(() =>
  (page.value?.prerequisites ?? [])
    .map(resolvePrerequisite)
    .filter((item): item is { to: string; label: string } => item !== null),
);

useSeoDefaults({
  title: computed(() =>
    page.value ? `Ngày ${page.value.day}: ${page.value.title}` : "Không tìm thấy thử thách",
  ),
  description: computed(() => page.value?.description ?? null),
  path: computed(() => `/challenges/${slug.value}`),
  type: "article",
});

// Progress bar: dùng CSS transition, animate value từ 0 → thực
const progressValue = ref(0);
onMounted(() => {
  if (!page.value) return;
  // Delay nhỏ để transition CSS chạy sau khi render xong
  requestAnimationFrame(() => {
    setTimeout(() => {
      progressValue.value = page.value?.day ?? 0;
    }, 80);
  });
});
</script>

<template>
  <UContainer>
    <UPage v-if="page">
      <UPageHeader :title="page.title" :description="page.description">
        <template #headline>
          <UBreadcrumb
            :items="[
              { label: 'Thử thách', to: '/challenges' },
              { label: `Ngày ${page.day} / 180` },
            ]"
          />
        </template>
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <UBadge :color="difficultyColor[page.difficulty] ?? 'neutral'" variant="subtle">
            {{ difficultyLabel[page.difficulty] ?? page.difficulty }}
          </UBadge>
          <UBadge color="neutral" variant="subtle">
            {{ categoryLabel[page.category] ?? page.category }}
          </UBadge>
          <UBadge v-if="page.estimatedMinutes" color="neutral" variant="outline">
            ~{{ page.estimatedMinutes }} phút
          </UBadge>
        </div>
        <UProgress
          :model-value="progressValue"
          :max="180"
          size="xs"
          class="progress-animated mt-5"
          :aria-label="`Tiến độ: ngày ${page.day} trên 180`"
        />
      </UPageHeader>

      <UPageBody>
        <UCard v-if="resolvedPrerequisites.length" variant="subtle">
          <p class="text-highlighted mb-3 text-sm font-semibold">Ôn trước khi làm</p>
          <div class="flex flex-wrap gap-2">
            <UButton
              v-for="item in resolvedPrerequisites"
              :key="item.to"
              :to="item.to"
              :label="item.label"
              color="neutral"
              variant="outline"
              size="sm"
            />
          </div>
        </UCard>

        <article>
          <ContentRenderer :value="page" />
        </article>

        <USeparator />

        <nav aria-label="Điều hướng ngày học" class="grid gap-3 sm:grid-cols-2">
          <UPageCard
            v-if="prev"
            :to="`/challenges/${stemOf(prev)}`"
            :title="prev.title"
            :description="`Ngày ${prev.day}`"
            variant="outline"
          />
          <div v-else />
          <UPageCard
            v-if="next"
            :to="`/challenges/${stemOf(next)}`"
            :title="next.title"
            :description="`Ngày ${next.day}`"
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
      icon="i-lucide-calendar-x"
      title="Không tìm thấy thử thách"
      description="Ngày học này không có trong danh sách 180 ngày."
      class="py-24"
    >
      <template #actions>
        <UButton to="/challenges" label="Về danh sách" />
      </template>
    </UEmpty>
  </UContainer>
</template>

<style scoped>
/* CSS transition cho progress bar fill */
:deep(.progress-animated [role="progressbar"] > *) {
  transition: width 0.8s cubic-bezier(0.23, 1, 0.32, 1);
}
</style>
