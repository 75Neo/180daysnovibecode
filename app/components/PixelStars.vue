<script setup lang="ts">
import { animate, stagger } from "animejs";

const containerRef = ref<HTMLElement | null>(null);

onMounted(() => {
  if (!containerRef.value) return;
  const stars = containerRef.value.querySelectorAll(".px-star");
  // Twinkle effect: mỗi ngôi sao nhấp nháy với delay khác nhau
  animate(stars, {
    opacity: [0.2, 1, 0.2],
    scale: [0.8, 1.2, 0.8],
    duration: 1800,
    delay: stagger(220, { from: "random" }),
    loop: true,
    ease: "inOutSine",
  });
});
</script>

<template>
  <div ref="containerRef" class="pixel-stars" aria-hidden="true">
    <!-- 5 ngôi sao pixel nhỏ trang trí -->
    <svg
      v-for="i in 5"
      :key="i"
      class="px-star"
      viewBox="0 0 8 8"
      :width="6 + (i % 3) * 2"
      :height="6 + (i % 3) * 2"
      xmlns="http://www.w3.org/2000/svg"
      shape-rendering="crispEdges"
    >
      <!-- Plus/cross pixel star shape -->
      <rect x="3" y="0" width="2" height="8" :fill="['#d95d57','#2f80b8','#e7c95e','#3aa181','#d95d57'][i-1]" opacity="0.7"/>
      <rect x="0" y="3" width="8" height="2" :fill="['#d95d57','#2f80b8','#e7c95e','#3aa181','#d95d57'][i-1]" opacity="0.7"/>
    </svg>
  </div>
</template>

<style scoped>
.pixel-stars {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  image-rendering: pixelated;
}
.px-star {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  opacity: 0.4;
}
@media (prefers-reduced-motion: reduce) {
  .px-star {
    opacity: 0.5;
    animation: none !important;
  }
}
</style>
