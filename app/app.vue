<script setup lang="ts">
useHead({
  htmlAttrs: { lang: "vi" },
  link: [
    { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
  ],
  meta: [
    { name: "theme-color", content: "#2f80b8" },
    { name: "color-scheme", content: "light dark" },
  ],
  titleTemplate: (title) => (title ? `${title} · 180 Days Challenge` : "180 Days Challenge"),
});

const { data: navigation } = await useAsyncData("search-navigation", async () => [
  ...(await queryCollectionNavigation("fundamentals", ["order"]).order("order", "ASC")),
  ...(await queryCollectionNavigation("challenges", ["day"]).order("day", "ASC")),
]);

const { data: files } = useLazyAsyncData(
  "search-files",
  async () => [
    ...(await queryCollectionSearchSections("fundamentals")),
    ...(await queryCollectionSearchSections("challenges")),
  ],
  { server: false },
);
</script>

<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        :navigation="navigation"
        :fuse="{ fuseOptions: { threshold: 0.35, ignoreLocation: true }, resultLimit: 40 }"
        placeholder="Tìm ngày học, thuật toán, C++, Java, Canvas..."
      />
    </ClientOnly>
  </UApp>
</template>
