<template>
  <svg
    viewBox="0 0 72 56"
    xmlns="http://www.w3.org/2000/svg"
    shape-rendering="crispEdges"
    role="img"
    aria-label="Quyển sách pixel đang mở, một cây bút và những ý tưởng đang bay lên"
    class="pixel-study-art"
  >
    <!-- Bóng tiếp xúc nhỏ để quyển sách đứng vững, không có phông nền -->
    <path d="M14 49h44v2H14zM20 51h32v1H20z" fill="#172333" opacity=".14" />

    <g class="book-float">
      <!-- Bìa sau và gáy sách -->
      <path d="M9 17h25v2h3v-2h25v30H37v2h-3v-2H9z" fill="#172333" />
      <path d="M11 19h22v26H11z" fill="#287b78" />
      <path d="M39 19h21v26H39z" fill="#1d5c60" />
      <path d="M11 19h22v2H11zM11 21h2v22h-2z" fill="#4caf9a" />
      <path d="M58 21h2v22h-2zM39 43h19v2H39z" fill="#143740" />

      <!-- Trang giấy, mỗi bên có nét chữ như ghi chú học tập -->
      <path d="M13 16h19v27l-2-1-2 1-2-1-2 1-2-1-2 1-2-1-2 1-3-1z" fill="#fff0cf" />
      <path d="M40 16h17v27l-2-1-2 1-2-1-2 1-2-1-2 1-2-1-3 1z" fill="#ead8ae" />
      <path d="M13 16h18v2H13zM13 18h1v22h-1z" fill="#fff9e9" />
      <path d="M56 18h1v22h-1zM40 41h16v2H40z" fill="#c8b78f" />
      <path d="M33 18h3v27h-3z" fill="#a96b50" />
      <path d="M34 18h1v26h-1z" fill="#e1a072" />
      <path d="M17 22h9v1h-9zM17 25h12v1H17zM17 28h7v1h-7z" fill="#6f9b91" />
      <path d="M17 33h10v1H17zM17 36h6v1h-6z" fill="#d58b68" />
      <path d="M41 22h11v1H41zM41 25h8v1h-8zM41 28h12v1H41z" fill="#77998d" />
      <path d="M41 33h7v1h-7zM41 36h11v1H41z" fill="#d58b68" />

      <!-- Góc trang lật lên -->
      <path class="page-corner" d="M52 16h5v5h-5z" fill="#fff9e9" />
      <path d="M52 20h5v1h-5zM56 16h1v5h-1z" fill="#c8b78f" />

      <!-- Dấu trang đỏ -->
      <path d="M47 17h2v9l-1-1-1 1z" fill="#d95d57" />
    </g>

    <!-- Bút chì nghiêng, có đầu nhọn và gôm -->
    <g transform="rotate(28 54 33)">
      <g class="pencil">
        <path d="M51 8h6v24h-6z" fill="#a95754" />
        <path d="M52 9h4v21h-4z" fill="#f2bd59" />
        <path d="M52 9h1v20h-1z" fill="#ffe08a" />
        <path d="M52 6h4v3h-4z" fill="#d95d57" />
        <path d="M52 32h4v5l-2 3-2-3z" fill="#d6ad7a" />
        <path d="M53 37h2l-1 3z" fill="#172333" />
      </g>
    </g>

    <!-- Những pixel ý tưởng chỉ nhấp nháy nhẹ quanh sách -->
    <g class="idea idea-one" fill="#e2ae56">
      <path d="M13 8h2v5h-2zM11 10h6v2h-6z" />
    </g>
    <g class="idea idea-two" fill="#55a99a">
      <path d="M61 10h2v4h-2zM60 11h4v2h-4z" />
    </g>
    <path class="idea-pixel" d="M21 7h2v2h-2zM63 19h2v2h-2z" fill="#d95d57" />
  </svg>
</template>

<style scoped>
.pixel-study-art {
  display: block;
  width: clamp(148px, 22vw, 220px);
  height: auto;
  overflow: visible;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.book-float {
  animation: book-float 3.4s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: center;
}

.pencil {
  animation: pencil-wag 2.8s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: 50% 100%;
}

.page-corner {
  animation: page-flick 3.4s ease-in-out infinite;
  transform-box: fill-box;
  transform-origin: left bottom;
}

.idea-one {
  animation: idea-twinkle 2.8s ease-in-out infinite;
}

.idea-two {
  animation: idea-twinkle 2.8s ease-in-out 1.2s infinite;
}

.idea-pixel {
  animation: idea-twinkle 2.8s ease-in-out 0.6s infinite;
}

@keyframes book-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2px);
  }
}

@keyframes pencil-wag {
  0%,
  100% {
    transform: rotate(0);
  }
  50% {
    transform: rotate(-4deg);
  }
}

@keyframes page-flick {
  0%,
  72%,
  100% {
    transform: rotate(0);
  }
  82% {
    transform: rotate(-9deg);
  }
}

@keyframes idea-twinkle {
  0%,
  100% {
    opacity: 0.45;
  }
  50% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  .book-float,
  .pencil,
  .page-corner {
    animation: none;
  }

  .idea-one,
  .idea-two,
  .idea-pixel {
    animation-duration: 5.6s;
  }
}
</style>
