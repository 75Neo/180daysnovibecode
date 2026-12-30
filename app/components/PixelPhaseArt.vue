<script setup lang="ts">
defineProps<{ phase: number }>();
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    width="52"
    height="52"
    xmlns="http://www.w3.org/2000/svg"
    shape-rendering="crispEdges"
    aria-hidden="true"
    class="pixel-phase-art"
  >
    <!-- Chặng 1: mầm cây vừa nhú khỏi luống đất -->
    <g v-if="phase === 0">
      <path d="M5 18h14v2H5z" fill="#513b36" />
      <path d="M6 18h12v1H6z" fill="#91624b" />
      <path d="M11 11h2v7h-2z" fill="#287b68" />
      <path d="M8 9h3V7h4v2h2v3h-2v1h-3v-2h-2v1H8z" fill="#1b594d" />
      <path d="M9 9h3V8h2v2h2v1h-4v2h-2v-2H9z" fill="#55b78e" />
      <path d="M10 9h2V8h2v1h-2v2h-2z" fill="#b6d98d" />
      <path d="M11 14h2v1h-2zM8 16h2v1H8zM14 16h2v1h-2z" fill="#c18454" />
    </g>

    <!-- Chặng 2: nền tảng được dựng từ những khối chắc -->
    <g v-else-if="phase === 1">
      <path d="M4 18h16v2H4z" fill="#172333" />
      <path d="M5 13h6v5H5z" fill="#28679b" />
      <path d="M6 12h6v5h-1v1H6z" fill="#3e94c5" />
      <path d="M6 12h5v1H6zM6 13h1v4H6z" fill="#8bd0dc" />
      <path d="M12 15h6v3h-6z" fill="#1d527e" />
      <path d="M13 14h6v3h-1v1h-5z" fill="#367fb1" />
      <path d="M13 14h5v1h-5zM13 15h1v2h-1z" fill="#91c5df" />
      <path d="M8 10h3v2H8zM15 11h2v2h-2z" fill="#e5c26c" />
    </g>

    <!-- Chặng 3: bánh răng đại diện cho tư duy hệ thống và patterns -->
    <g v-else-if="phase === 2">
      <path
        d="M10 3h4v2h3v2h2v3h2v4h-2v3h-2v2h-3v2h-4v-2H7v-2H5v-3H3v-4h2V7h2V5h3z"
        fill="#702f3b"
      />
      <path d="M10 5h4v2h3v3h2v4h-2v3h-3v2h-4v-2H7v-3H5v-4h2V7h3z" fill="#d95d57" />
      <path d="M10 5h4v2h-4zM7 8h2v3H7z" fill="#f08b74" />
      <path d="M9 9h6v6H9z" fill="#702f3b" />
      <path d="M10 10h4v4h-4z" fill="#f1c16c" />
      <path d="M11 11h2v2h-2z" fill="#fff0bd" />
      <path d="M19 5h2v2h-2zM3 17h2v2H3z" fill="#e7a65c" />
    </g>

    <!-- Chặng 4: laptop đang chạy một ứng dụng nhỏ -->
    <g v-else-if="phase === 3">
      <path d="M5 5h14v12H5z" fill="#172333" />
      <path d="M6 6h12v10H6z" fill="#566c77" />
      <path d="M7 7h10v7H7z" fill="#18283a" />
      <path d="M8 8h3v1H8zM12 8h4v1h-4z" fill="#e98d72" />
      <path d="M8 10h2v1H8zM11 10h5v1h-5z" fill="#82c7a4" />
      <path d="M8 12h4v1H8z" fill="#83b9dd" />
      <rect x="14" y="12" width="2" height="1" fill="#f2c46e" />
      <path d="M3 18h18v2H3z" fill="#172333" />
      <path d="M5 17h14v1H5z" fill="#738b8c" />
      <path d="M10 18h4v1h-4z" fill="#d7d5c4" />
      <path d="M7 4h3v1H7z" fill="#f2c46e" />
    </g>

    <!-- Chặng 5: chim Flappy luồn qua cặp ống -->
    <g v-else>
      <path d="M17 3h4v6h1v2h-6V9h1zM16 9h6v2h-6z" fill="#28654f" />
      <path d="M17 4h2v4h-2zM16 9h6v1h-6z" fill="#62a86f" />
      <path d="M16 16h6v2h-1v4h-4v-4h-1zM15 15h8v2h-8z" fill="#28654f" />
      <path d="M17 18h2v3h-2zM15 15h8v1h-8z" fill="#62a86f" />
      <path d="M3 10h7v2h2v4h-2v2H4v-2H2v-4h1z" fill="#9b612f" />
      <path d="M4 10h5v2h2v3H9v2H4v-2H3v-3h1z" fill="#efbd4f" />
      <path d="M4 10h4v1H4zM4 11h1v3H4z" fill="#ffe08a" />
      <rect x="8" y="12" width="2" height="2" fill="#fff0bd" />
      <rect x="9" y="12" width="1" height="1" fill="#172333" />
      <path d="M2 14h2v1H2zM1 12h2v1H1z" fill="#d95d57" />
      <path d="M5 17h3v1H5z" fill="#9b612f" />
    </g>
  </svg>
</template>

<style scoped>
.pixel-phase-art {
  flex: none;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}
</style>
