<script setup lang="ts">
// Pixel ghost lơ lửng - dùng cho empty states
</script>

<template>
  <div class="pixel-ghost" aria-hidden="true">
    <svg
      viewBox="0 0 16 20"
      width="40"
      height="50"
      xmlns="http://www.w3.org/2000/svg"
      shape-rendering="crispEdges"
      class="ghost-svg"
    >
      <!-- Thân ghost -->
      <rect x="3"  y="4"  width="10" height="12" fill="currentColor" opacity="0.2"/>
      <!-- Đầu tròn -->
      <rect x="2"  y="2"  width="12" height="6"  fill="currentColor" opacity="0.25"/>
      <rect x="3"  y="1"  width="10" height="2"  fill="currentColor" opacity="0.25"/>
      <rect x="4"  y="0"  width="8"  height="1"  fill="currentColor" opacity="0.25"/>
      <!-- Chân gợn sóng -->
      <rect x="3"  y="15" width="2"  height="3"  fill="currentColor" opacity="0.2"/>
      <rect x="7"  y="16" width="2"  height="2"  fill="currentColor" opacity="0.2"/>
      <rect x="11" y="15" width="2"  height="3"  fill="currentColor" opacity="0.2"/>
      <!-- Mắt trái -->
      <rect x="5"  y="4"  width="2"  height="2"  fill="currentColor" opacity="0.6"/>
      <!-- Mắt phải -->
      <rect x="9"  y="4"  width="2"  height="2"  fill="currentColor" opacity="0.6"/>
    </svg>
  </div>
</template>

<style scoped>
.pixel-ghost {
  display: inline-block;
  image-rendering: pixelated;
  animation: ghost-float 2.4s ease-in-out infinite;
  color: var(--ui-text-muted);
}
.ghost-svg {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
@keyframes ghost-float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-6px); }
}
@media (prefers-reduced-motion: reduce) {
  .pixel-ghost { animation: none; }
}
</style>
