<script setup lang="ts">
import { stagger, createTimeline } from "animejs";

const props = defineProps<{ trigger: boolean }>();
const containerRef = ref<HTMLElement | null>(null);

watch(
  () => props.trigger,
  (val) => {
    if (!val || !containerRef.value) return;
    // Lấy tất cả pixel confetti elements
    const pixels = containerRef.value.querySelectorAll(".confetti-px");
    const tl = createTimeline();
    tl.add(pixels, {
      translateX: () => (Math.random() - 0.5) * 160,
      translateY: () => -(Math.random() * 120 + 40),
      scale: [0, 1.2, 0],
      opacity: [1, 1, 0],
      duration: 900,
      delay: stagger(20, { from: "random" }),
      ease: "outCubic",
    });
  },
);
</script>

<template>
  <div ref="containerRef" class="confetti-container" aria-hidden="true">
    <div
      v-for="i in 24"
      :key="i"
      class="confetti-px"
      :style="{
        background: ['#d95d57','#2f80b8','#e7c95e','#3aa181'][i % 4],
        width: '6px',
        height: '6px',
        position: 'absolute',
        top: '50%',
        left: '50%',
        imageRendering: 'pixelated',
      }"
    />
  </div>
</template>

<style scoped>
.confetti-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: visible;
}
.confetti-px {
  image-rendering: pixelated;
  opacity: 0;
}
</style>
