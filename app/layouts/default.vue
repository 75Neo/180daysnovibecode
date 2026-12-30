<script setup lang="ts">
import type { NavigationMenuItem } from "@nuxt/ui";

const items = computed<NavigationMenuItem[]>(() => [
  { label: "Trang chủ", to: "/" },
  { label: "Thử thách", to: "/challenges" },
  { label: "Nền tảng", to: "/fundamentals" },
  { label: "Cách bắt đầu", to: "/bat-dau" },
]);
</script>

<template>
  <div>
    <a href="#main-content" class="skip-link">Bỏ qua tới nội dung chính</a>

    <UHeader>
      <template #title>
        <span class="flex items-center gap-2.5">
          <!-- Biểu tượng khối màu lấy cảm hứng từ pi.dev -->
          <svg
            viewBox="0 0 28 28"
            class="size-6 shrink-0"
            role="img"
            aria-label="Logo 180 Days Challenge"
            shape-rendering="crispEdges"
          >
            <rect x="0"  y="0"  width="13" height="13" rx="1.5" fill="var(--pi-coral)" />
            <rect x="15" y="0"  width="13" height="13" rx="1.5" fill="var(--pi-blue)" />
            <rect x="0"  y="15" width="13" height="13" rx="1.5" fill="var(--pi-butter)" />
            <rect x="15" y="15" width="13" height="13" rx="1.5" fill="var(--pi-mint)" />
          </svg>
          <span class="font-editorial text-lg font-semibold tracking-tight">180 Days</span>
        </span>
      </template>

      <UNavigationMenu :items="items" />

      <template #right>
        <UContentSearchButton :collapsed="true" aria-label="Tìm bài học" />
        <UColorModeButton aria-label="Đổi giao diện sáng tối" />
        <UButton
          icon="i-simple-icons-github"
          color="neutral"
          variant="ghost"
          to="https://github.com/75Neo/180-days-challenge"
          target="_blank"
          aria-label="GitHub"
        />
        <UButton
          to="/challenges/1.mang-va-danh-sach"
          label="Ngày 1"
          class="hidden sm:inline-flex"
        />
      </template>

      <template #body>
        <UNavigationMenu :items="items" orientation="vertical" class="-mx-2.5" />
      </template>
    </UHeader>

    <UMain id="main-content" tabindex="-1">
      <slot />
    </UMain>

    <UFooter class="border-t border-default">
      <!-- Pixel cat chạy qua trước footer -->
      <template #top>
        <PixelCat />
      </template>

      <template #left>
        <div class="flex items-center gap-2.5 text-sm text-muted">
          <svg viewBox="0 0 16 16" class="size-3.5 shrink-0" aria-hidden="true">
            <rect x="0" y="0" width="8" height="8" fill="var(--pi-coral)" />
            <rect x="8" y="0" width="8" height="8" fill="var(--pi-blue)" />
            <rect x="0" y="8" width="8" height="8" fill="var(--pi-butter)" />
            <rect x="8" y="8" width="8" height="8" fill="var(--pi-mint)" />
          </svg>
          <span>180 ngày cai nghiện vibe code.</span>
        </div>
      </template>
      <template #right>
        <nav aria-label="Liên kết chân trang" class="flex flex-wrap gap-5 text-sm">
          <NuxtLink to="/challenges" class="text-muted hover:text-primary transition-colors">
            Thử thách
          </NuxtLink>
          <NuxtLink to="/fundamentals" class="text-muted hover:text-primary transition-colors">
            Nền tảng
          </NuxtLink>
          <NuxtLink to="/bat-dau" class="text-muted hover:text-primary transition-colors">
            Cách bắt đầu
          </NuxtLink>
          <a
            href="https://github.com/75Neo/180-days-challenge"
            target="_blank"
            rel="noopener noreferrer"
            class="text-muted hover:text-primary transition-colors"
          >
            GitHub
          </a>
        </nav>
      </template>
    </UFooter>
  </div>
</template>
