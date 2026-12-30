<template>
  <div
    class="pixel-scene-wrap"
    role="img"
    aria-label="Pixel art: một lập trình viên đang chăm chú làm việc bên bàn máy tính"
  >
    <svg
      viewBox="0 0 72 64"
      xmlns="http://www.w3.org/2000/svg"
      shape-rendering="crispEdges"
      class="pixel-scene-svg"
    >
      <!-- Vài pixel sáng rời để tạo nhịp, canvas vẫn trong suốt -->
      <path d="M5 13h2v1H5zM10 6h1v2h-1zM63 12h2v1h-2z" fill="#f2c46e" />
      <path d="M60 7h1v2h-1zM7 22h1v1H7z" fill="#77c9c0" />

      <!-- Màn hình CRT, đặt gọn bên trái để silhouette nhân vật không bị cắt -->
      <g transform="translate(-4 0)">
        <path d="M7 10h29v1h2v23h-2v2H7v-2H5V12h2z" fill="#111a29" />
        <path d="M8 12h28v19H8z" fill="#263a49" />
        <path d="M9 13h26v16H9z" fill="#111a29" />
        <path d="M9 13h26v1H9zM9 13h1v16H9z" fill="#5a7278" />
        <path d="M34 14h1v14h-1zM10 28h24v1H10z" fill="#0b111c" />
        <!-- Code: ngắn, có nhịp thụt dòng và con trỏ -->
        <path d="M11 15h4v1h-4zM17 15h7v1h-7z" fill="#ef9878" />
        <path d="M13 18h2v1h-2zM16 18h8v1h-8zM26 18h5v1h-5z" fill="#8eb8e7" />
        <path d="M13 21h5v1h-5zM20 21h10v1H20z" fill="#7dc8a5" />
        <path d="M13 24h3v1h-3zM18 24h7v1h-7zM27 24h4v1h-4z" fill="#c19ce0" />
        <path d="M11 32h27v1H11z" fill="#536b75" />
        <path d="M20 36h6v4h-6zM18 39h10v2H18z" fill="#243244" />
        <path d="M19 40h9v1h-9z" fill="#596e78" />
      </g>

      <!-- Ghế phía sau nhân vật -->
      <path d="M45 27h10v2h2v11h-2v2H44v-2h-2V30h3z" fill="#172233" />
      <path d="M46 29h8v9h-8z" fill="#2c4052" />
      <path d="M46 29h2v7h-2zM48 39h6v1h-6z" fill="#47616a" />
      <path d="M46 43h9v2h-9zM49 45h3v8h-3zM44 52h13v2H44z" fill="#172233" />
      <path d="M47 44h7v1h-7z" fill="#31495a" />

      <!-- Hoodie silhouette and shoulder, behind the face -->
      <path d="M35 26h12v2h4v3h3v10h-3v3H34v-2h-3v-9h2v-4h2z" fill="#143740" />
      <path d="M36 28h10v2h4v3h2v8H34v-8h2z" fill="#287b78" />
      <path d="M36 28h2v10h-2zM38 28h7v1h-7z" fill="#4caf9a" />
      <path d="M47 30h3v3h2v7h-3v-7h-2zM45 38h5v2h-5z" fill="#1d555b" />
      <!-- Nếp gấp và túi áo -->
      <path d="M39 35h8v4h-2v1h-4v-1h-2z" fill="#21656a" />
      <path d="M40 34h1v3h-1zM45 34h1v3h-1z" fill="#efc56f" />

      <!-- Cổ và đầu nhìn sang trái; các mảng da có highlight / bóng riêng -->
      <path d="M38 24h7v5h-7z" fill="#b86f5c" />
      <path d="M38 24h5v3h-5z" fill="#e1a072" />
      <path d="M35 13h2v-2h10v1h3v3h2v8h-2v3h-3v2h-9v-2h-2v-3h-2v-7h1z" fill="#171b2b" />
      <path d="M36 15h2v-1h8v2h3v2h1v5h-2v2h-3v2h-7v-2h-2v-3h-2v-5h2z" fill="#df9c73" />
      <path d="M37 15h3v1h-3zM37 16h1v3h-1zM38 20h1v2h-1z" fill="#f4c18d" />
      <path d="M45 17h3v2h2v4h-2v2h-3v-2h2v-2h1v-3h-3z" fill="#b96e5f" />
      <!-- Side-swept hair with two little tufts -->
      <path
        d="M34 16h3v-2h3v2h-2v2h-3v3h-2v-2h-1v-2h2zM41 12h5v2h3v3h-2v-2h-4v2h-3v-2h2z"
        fill="#171b2b"
      />
      <path d="M35 15h3v1h-3zM42 13h3v1h-3z" fill="#41465d" />
      <!-- Brow, bright eye, nose and half-smile give the profile a focused expression -->
      <path d="M38 18h4v1h-4zM39 19h2v2h-2z" fill="#282c40" />
      <rect x="39" y="19" width="1" height="1" fill="#fff0be" />
      <path d="M34 21h2v1h-2zM39 24h2v1h-2z" fill="#a95754" />
      <rect x="43" y="23" width="2" height="1" fill="#e9ac7d" />
      <!-- Headphone cup and warm status pixel -->
      <path d="M32 16h2v7h-2zM33 15h1v1h-1z" fill="#29394b" />
      <path d="M32 18h1v3h-1z" fill="#f2bd59" />

      <!-- Arms reaching toward the keys -->
      <path d="M35 31h4v4h-2v4h-3v-2h1z" fill="#287b78" />
      <path d="M34 37h3v2h-2v2h-2v-2h-1v-1h2z" fill="#df9c73" />
      <path d="M32 39h2v1h-2zM35 38h1v1h-1z" fill="#f4c18d" />
      <path d="M49 32h3v5h-2v3h-2v-3h1z" fill="#1d555b" />
      <path d="M48 38h3v2h-1v1h-2v-1h-1v-1h1z" fill="#df9c73" />
      <path d="M48 38h2v1h-2z" fill="#f4c18d" />

      <!-- Chân quần nối liền với thân, chỉ lộ xuống dưới mặt bàn -->
      <path d="M36 41h14v7h-2v5h-5v-2h2v-5h-3v5h-5v-2h2v-5h-3z" fill="#26364a" />
      <path d="M37 42h3v5h-3zM45 42h3v4h-3z" fill="#3a5061" />
      <path d="M36 51h5v3h2v2h-8v-1h1zM45 50h4v4h3v2h-8v-1h1z" fill="#182334" />
      <path d="M35 55h8v1h-8zM44 55h9v1h-9z" fill="#111a29" />

      <!-- Bàn gỗ: một mặt phẳng, chân đỡ rõ; không có mảng phông phía sau -->
      <path d="M4 42h64v2H4z" fill="#171b2b" />
      <path d="M5 42h62v1H5z" fill="#d39a5a" />
      <path d="M6 44h60v2H6z" fill="#89583f" />
      <path d="M9 46h3v10H9zM60 46h3v10h-3z" fill="#603d38" />
      <path d="M9 46h1v8H9zM60 46h1v8h-1z" fill="#aa704b" />
      <path d="M8 55h5v2H8zM59 55h5v2h-5z" fill="#171b2b" />
      <path d="M14 45h9v1h-9zM40 45h8v1h-8z" fill="#c17b4d" />

      <!-- Bàn phím cơ nghiêng nhẹ, từng cụm phím có độ nổi -->
      <path d="M14 39h19v3H14z" fill="#182538" />
      <path d="M15 39h17v1H15z" fill="#536771" />
      <path
        d="M16 40h2v1h-2zM19 40h2v1h-2zM22 40h2v1h-2zM25 40h2v1h-2zM28 40h2v1h-2z"
        fill="#ded9c9"
      />
      <path d="M16 41h4v1h-4zM22 41h7v1h-7z" fill="#9aada8" />
      <rect x="30" y="40" width="2" height="1" fill="#f2bd59" />

      <!-- Cốc sứ đặt trên bàn; hai sợi hơi nước chuyển động nhẹ -->
      <path d="M59 34h6v1h1v6h-1v2h-6v-1h-1v-7h1z" fill="#172333" />
      <path d="M60 35h4v6h-4z" fill="#ead8ae" />
      <path d="M60 35h4v1h-4zM61 36h2v1h-2z" fill="#8c583f" />
      <path d="M65 36h2v1h1v3h-1v1h-2v-1h2v-3h-2z" fill="#ead8ae" />
      <path class="steam steam-one" d="M60 32h1v-2h1v2h-1v2h-1z" fill="#a9c9c5" />
      <path class="steam steam-two" d="M63 32h1v-2h1v2h-1v1h-1z" fill="#a9c9c5" />
    </svg>
  </div>
</template>

<style scoped>
.pixel-scene-wrap {
  display: inline-block;
  image-rendering: pixelated;
  line-height: 0;
}

.pixel-scene-svg {
  display: block;
  width: clamp(200px, 34vw, 320px);
  height: auto;
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

.caret {
  animation: caret-blink 1.1s steps(1) infinite;
}

.steam {
  transform-box: fill-box;
  transform-origin: center bottom;
}

.steam-one {
  animation: steam 2.4s ease-out infinite;
}

.steam-two {
  animation: steam 2.4s ease-out 1.2s infinite;
}

@keyframes caret-blink {
  0%,
  48% {
    opacity: 1;
  }
  49%,
  100% {
    opacity: 0;
  }
}

@keyframes steam {
  0% {
    opacity: 0.65;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-5px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .caret,
  .steam-one,
  .steam-two {
    animation: none;
  }
}
</style>
