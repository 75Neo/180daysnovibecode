<template>
  <div class="px-coder" aria-hidden="true">
    <svg
      viewBox="0 0 24 22"
      xmlns="http://www.w3.org/2000/svg"
      shape-rendering="crispEdges"
      class="px-svg h-auto w-48 sm:w-56 md:w-64 lg:w-72"
    >
      <!-- Silhouette nhân vật và tai nghe -->
      <path d="M8 3h2V2h7v1h2v2h1v5h-2V6h-1V5h-2V4h-5v2H8v3H6V6h2z" fill="#171b2b" />
      <path d="M7 6h2v-2h3v2h-1v2H9v2H7zM13 3h3v1h2v2h1v2h-2V6h-2V5h-2z" fill="#41465d" />
      <path d="M6 6h2v5H6zM18 6h2v5h-2z" fill="#29394b" />
      <rect x="6" y="8" width="1" height="2" fill="#f2bd59" />
      <rect x="19" y="8" width="1" height="2" fill="#f2bd59" />

      <!-- Khuôn mặt: highlight từ màn hình, mắt tập trung -->
      <path d="M9 5h8v2h1v4h-2v2h-6v-1H8V7h1z" fill="#df9c73" />
      <path d="M9 6h2v4H9z" fill="#f4c18d" />
      <path d="M10 7h3v1h-3zM15 7h3v1h-3zM10 8h2v2h-2zM15 8h2v2h-2z" fill="#282c40" />
      <rect x="10" y="8" width="1" height="1" fill="#fff0be" />
      <rect x="15" y="8" width="1" height="1" fill="#fff0be" />
      <path d="M13 10h2v1h-2zM13 12h3v1h-3z" fill="#a95754" />
      <path d="M10 12h5v2h-5z" fill="#b86f5c" />

      <!-- Hoodie, side folds and pocket -->
      <path d="M9 13h7v1h3v2h2v3h-2v1H6v-1H4v-3h2v-2h3z" fill="#143740" />
      <path d="M10 13h5v2h3v3H7v-3h3z" fill="#287b78" />
      <path d="M10 13h2v5h-2zM12 13h3v1h-3z" fill="#4caf9a" />
      <path d="M14 16h3v2h-3z" fill="#21656a" />
      <path d="M12 14h1v2h-1zM14 14h1v2h-1z" fill="#efc56f" />

      <!-- Laptop ở tiền cảnh, viền tối và ánh màn hình -->
      <g transform="translate(0 1)">
        <path d="M4 9h16v1h1v8H3v-8h1z" fill="#111a29" />
        <path d="M5 10h14v6H5z" fill="#263a49" />
        <path d="M6 11h12v4H6z" fill="#101b2b" />
        <path d="M7 12h3v1H7zM12 12h4v1h-4z" fill="#ef9878" />
        <path d="M8 14h2v1H8zM11 14h5v1h-5z" fill="#7dc8a5" />
        <rect class="caret" x="17" y="14" width="1" height="1" fill="#f2bd59" />
        <path d="M2 18h20v1h-1v1H3v-1H2z" fill="#172333" />
        <path d="M3 18h18v1H3z" fill="#566b75" />
        <path d="M9 19h6v1H9z" fill="#a9b9b2" />
      </g>

      <!-- Hai bàn tay đặt trên phím ở tiền cảnh -->
      <path class="hand hand-left" d="M5 17h3v1H7v2H5v-1H4v-1h1z" fill="#df9c73" />
      <path class="hand hand-right" d="M17 17h3v1h1v1h-1v1h-2v-2h-1z" fill="#df9c73" />
      <path d="M5 17h2v1H5zM18 17h2v1h-2z" fill="#f4c18d" />
    </svg>
  </div>
</template>

<style scoped>
.px-coder {
  display: inline-block;
  image-rendering: pixelated;
  line-height: 0;
}

.px-svg {
  display: block;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.caret {
  animation: blink 1s steps(1) infinite;
}

.hand-left {
  animation: type-left 0.4s steps(1) infinite;
}

.hand-right {
  animation: type-right 0.4s steps(1) 0.2s infinite;
}

@keyframes blink {
  0%,
  48% {
    opacity: 1;
  }
  49%,
  100% {
    opacity: 0;
  }
}

@keyframes type-left {
  0%,
  49% {
    transform: translateY(0);
  }
  50%,
  100% {
    transform: translateY(-1px);
  }
}

@keyframes type-right {
  0%,
  49% {
    transform: translateY(-1px);
  }
  50%,
  100% {
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .caret,
  .hand-left,
  .hand-right {
    animation: none;
  }
}
</style>
