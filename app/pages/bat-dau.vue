<script setup lang="ts">
const { data: page } = await useAsyncData("guide-start", () =>
  queryCollection("guides").path("/guides/bat-dau").first(),
);

useSeoDefaults({
  title: computed(() => page.value?.title ?? "Cách bắt đầu"),
  description: computed(() => page.value?.description ?? null),
  path: "/bat-dau",
  type: "article",
});
</script>

<template>
  <UContainer>
    <UPage v-if="page">
      <UPageHeader :title="page.title" :description="page.description">
        <template #headline>
          <UBreadcrumb :items="[{ label: 'Trang chủ', to: '/' }, { label: 'Cách bắt đầu' }]" />
        </template>
      </UPageHeader>

      <UPageBody>
        <article>
          <ContentRenderer :value="page" />
        </article>
      </UPageBody>

      <template v-if="page.body?.toc?.links?.length" #right>
        <UContentToc :links="page.body.toc.links" title="Trong bài này" highlight />
      </template>
    </UPage>

    <UEmpty
      v-else
      icon="i-lucide-book-x"
      title="Không tải được trang hướng dẫn"
      description="Quay lại trang chủ hoặc mở trực tiếp ngày 1 để bắt đầu."
      class="py-24"
    >
      <template #actions>
        <UButton to="/" label="Về trang chủ" />
      </template>
    </UEmpty>
  </UContainer>
</template>
