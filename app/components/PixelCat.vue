<script setup lang="ts">
// Pixel cat chạy — 16×16 per frame, 4-frame walk cycle
// Màu: cam vàng (#f97316), hi (#fb923c), shadow (#c2410c), outline (#7c2d12)
// Light source: trên-trái
// 4 frames: stand, stepA, stand, stepB — stored as separate SVG groups via CSS
</script>

<template>
  <div class="cat-track" aria-hidden="true">
    <div class="cat-runner">
      <!-- Frame A -->
      <svg
        class="cat-frame frame-a"
        viewBox="0 0 16 16"
        width="64"
        height="64"
        xmlns="http://www.w3.org/2000/svg"
        shape-rendering="crispEdges"
      >
        <!-- ĐUÔI — cong lên -->
        <rect x="12" y="10" width="1" height="1" fill="#7c2d12"/>
        <rect x="13" y="8"  width="1" height="3" fill="#c2410c"/>
        <rect x="14" y="7"  width="1" height="2" fill="#f97316"/>
        <rect x="14" y="6"  width="1" height="1" fill="#fb923c"/>
        <rect x="15" y="6"  width="1" height="1" fill="#f97316"/>
        <rect x="15" y="5"  width="1" height="1" fill="#fb923c"/>

        <!-- THÂN -->
        <!-- outline thân -->
        <rect x="3"  y="7"  width="10" height="1"  fill="#7c2d12"/>
        <rect x="2"  y="8"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="12" y="8"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="3"  y="12" width="10" height="1"  fill="#7c2d12"/>
        <!-- fill thân -->
        <rect x="3"  y="8"  width="9"  height="4"  fill="#f97316"/>
        <!-- highlight lưng (top-left) -->
        <rect x="3"  y="8"  width="9"  height="1"  fill="#fb923c"/>
        <rect x="3"  y="8"  width="1"  height="4"  fill="#fb923c"/>
        <!-- shadow bụng-phải -->
        <rect x="10" y="9"  width="2"  height="3"  fill="#c2410c"/>
        <!-- bụng sáng -->
        <rect x="5"  y="9"  width="4"  height="3"  fill="#fed7aa"/>
        <rect x="5"  y="9"  width="4"  height="1"  fill="#ffedd5"/>

        <!-- ĐẦU -->
        <!-- outline đầu -->
        <rect x="1"  y="3"  width="8"  height="1"  fill="#7c2d12"/>
        <rect x="0"  y="4"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="9"  y="4"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="1"  y="8"  width="2"  height="1"  fill="#7c2d12"/>
        <rect x="7"  y="8"  width="2"  height="1"  fill="#7c2d12"/>
        <!-- fill đầu -->
        <rect x="1"  y="4"  width="8"  height="4"  fill="#f97316"/>
        <!-- highlight đầu (trên-trái) -->
        <rect x="1"  y="4"  width="8"  height="1"  fill="#fb923c"/>
        <rect x="1"  y="4"  width="1"  height="4"  fill="#fb923c"/>
        <!-- shadow đầu (phải) -->
        <rect x="8"  y="5"  width="1"  height="3"  fill="#c2410c"/>

        <!-- TAI TRÁI -->
        <rect x="1"  y="1"  width="1"  height="1"  fill="#7c2d12"/>
        <rect x="2"  y="1"  width="2"  height="2"  fill="#f97316"/>
        <rect x="2"  y="1"  width="2"  height="1"  fill="#fb923c"/>
        <rect x="2"  y="2"  width="1"  height="1"  fill="#fda4af"/>
        <!-- TAI PHẢI -->
        <rect x="8"  y="1"  width="1"  height="1"  fill="#7c2d12"/>
        <rect x="6"  y="1"  width="2"  height="2"  fill="#f97316"/>
        <rect x="7"  y="2"  width="1"  height="1"  fill="#fda4af"/>

        <!-- MẮT TRÁI -->
        <rect x="2"  y="5"  width="2"  height="2"  fill="#1e293b"/>
        <rect x="2"  y="5"  width="1"  height="1"  fill="#f8fafc"/>
        <!-- MẮT PHẢI -->
        <rect x="6"  y="5"  width="2"  height="2"  fill="#1e293b"/>
        <rect x="6"  y="5"  width="1"  height="1"  fill="#f8fafc"/>

        <!-- MŨI + MÕM -->
        <rect x="4"  y="6"  width="2"  height="1"  fill="#fda4af"/>
        <rect x="3"  y="7"  width="1"  height="1"  fill="#f97316"/>
        <rect x="4"  y="7"  width="2"  height="1"  fill="#fda4af"/>
        <rect x="6"  y="7"  width="1"  height="1"  fill="#f97316"/>

        <!-- RIA MÈO (3px mỗi bên) -->
        <rect x="0"  y="6"  width="3"  height="1"  fill="#fff7ed" opacity="0.8"/>
        <rect x="7"  y="6"  width="3"  height="1"  fill="#fff7ed" opacity="0.8"/>

        <!-- CHÂN (frame A: đứng bình thường) -->
        <!-- chân trước trái -->
        <rect x="3"  y="12" width="2"  height="3"  fill="#c2410c"/>
        <rect x="3"  y="12" width="1"  height="3"  fill="#f97316"/>
        <rect x="3"  y="14" width="2"  height="1"  fill="#7c2d12"/>
        <!-- chân trước phải -->
        <rect x="8"  y="12" width="2"  height="3"  fill="#c2410c"/>
        <rect x="8"  y="12" width="1"  height="3"  fill="#f97316"/>
        <rect x="8"  y="14" width="2"  height="1"  fill="#7c2d12"/>
        <!-- chân sau trái -->
        <rect x="5"  y="12" width="2"  height="2"  fill="#c2410c"/>
        <rect x="5"  y="13" width="2"  height="1"  fill="#7c2d12"/>
        <!-- chân sau phải -->
        <rect x="9"  y="12" width="2"  height="2"  fill="#c2410c"/>
        <rect x="9"  y="13" width="2"  height="1"  fill="#7c2d12"/>
      </svg>

      <!-- Frame B — chân bước -->
      <svg
        class="cat-frame frame-b"
        viewBox="0 0 16 16"
        width="64"
        height="64"
        xmlns="http://www.w3.org/2000/svg"
        shape-rendering="crispEdges"
      >
        <!-- đuôi (giống frame A) -->
        <rect x="12" y="10" width="1" height="1" fill="#7c2d12"/>
        <rect x="13" y="8"  width="1" height="3" fill="#c2410c"/>
        <rect x="14" y="7"  width="1" height="2" fill="#f97316"/>
        <rect x="14" y="6"  width="1" height="1" fill="#fb923c"/>
        <rect x="15" y="6"  width="1" height="1" fill="#f97316"/>
        <rect x="15" y="5"  width="1" height="1" fill="#fb923c"/>
        <!-- thân (giống) -->
        <rect x="3"  y="7"  width="10" height="1"  fill="#7c2d12"/>
        <rect x="2"  y="8"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="12" y="8"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="3"  y="12" width="10" height="1"  fill="#7c2d12"/>
        <rect x="3"  y="8"  width="9"  height="4"  fill="#f97316"/>
        <rect x="3"  y="8"  width="9"  height="1"  fill="#fb923c"/>
        <rect x="3"  y="8"  width="1"  height="4"  fill="#fb923c"/>
        <rect x="10" y="9"  width="2"  height="3"  fill="#c2410c"/>
        <rect x="5"  y="9"  width="4"  height="3"  fill="#fed7aa"/>
        <rect x="5"  y="9"  width="4"  height="1"  fill="#ffedd5"/>
        <!-- đầu (giống) -->
        <rect x="1"  y="3"  width="8"  height="1"  fill="#7c2d12"/>
        <rect x="0"  y="4"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="9"  y="4"  width="1"  height="5"  fill="#7c2d12"/>
        <rect x="1"  y="8"  width="2"  height="1"  fill="#7c2d12"/>
        <rect x="7"  y="8"  width="2"  height="1"  fill="#7c2d12"/>
        <rect x="1"  y="4"  width="8"  height="4"  fill="#f97316"/>
        <rect x="1"  y="4"  width="8"  height="1"  fill="#fb923c"/>
        <rect x="1"  y="4"  width="1"  height="4"  fill="#fb923c"/>
        <rect x="8"  y="5"  width="1"  height="3"  fill="#c2410c"/>
        <rect x="1"  y="1"  width="1"  height="1"  fill="#7c2d12"/>
        <rect x="2"  y="1"  width="2"  height="2"  fill="#f97316"/>
        <rect x="2"  y="1"  width="2"  height="1"  fill="#fb923c"/>
        <rect x="2"  y="2"  width="1"  height="1"  fill="#fda4af"/>
        <rect x="8"  y="1"  width="1"  height="1"  fill="#7c2d12"/>
        <rect x="6"  y="1"  width="2"  height="2"  fill="#f97316"/>
        <rect x="7"  y="2"  width="1"  height="1"  fill="#fda4af"/>
        <rect x="2"  y="5"  width="2"  height="2"  fill="#1e293b"/>
        <rect x="2"  y="5"  width="1"  height="1"  fill="#f8fafc"/>
        <rect x="6"  y="5"  width="2"  height="2"  fill="#1e293b"/>
        <rect x="6"  y="5"  width="1"  height="1"  fill="#f8fafc"/>
        <rect x="4"  y="6"  width="2"  height="1"  fill="#fda4af"/>
        <rect x="3"  y="7"  width="1"  height="1"  fill="#f97316"/>
        <rect x="4"  y="7"  width="2"  height="1"  fill="#fda4af"/>
        <rect x="6"  y="7"  width="1"  height="1"  fill="#f97316"/>
        <rect x="0"  y="6"  width="3"  height="1"  fill="#fff7ed" opacity="0.8"/>
        <rect x="7"  y="6"  width="3"  height="1"  fill="#fff7ed" opacity="0.8"/>

        <!-- CHÂN frame B — bước (chân trái ra trước, chân phải ra sau) -->
        <!-- chân trước trái: lên cao / ra trước -->
        <rect x="2"  y="11" width="2"  height="2"  fill="#c2410c"/>
        <rect x="2"  y="11" width="1"  height="2"  fill="#f97316"/>
        <rect x="2"  y="12" width="2"  height="1"  fill="#7c2d12"/>
        <!-- chân trước phải: xuống / ra sau -->
        <rect x="9"  y="12" width="2"  height="4"  fill="#c2410c"/>
        <rect x="9"  y="12" width="1"  height="4"  fill="#f97316"/>
        <rect x="9"  y="15" width="2"  height="1"  fill="#7c2d12"/>
        <!-- chân sau trái: ra sau -->
        <rect x="4"  y="12" width="2"  height="4"  fill="#c2410c"/>
        <rect x="4"  y="15" width="2"  height="1"  fill="#7c2d12"/>
        <!-- chân sau phải: lên -->
        <rect x="8"  y="11" width="2"  height="2"  fill="#c2410c"/>
        <rect x="8"  y="12" width="2"  height="1"  fill="#7c2d12"/>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.cat-track {
  position: relative;
  height: 72px;
  overflow: hidden;
  pointer-events: none;
  user-select: none;
}

.cat-runner {
  position: absolute;
  bottom: 6px;
  left: -72px;
  animation: cat-travel 22s linear infinite;
  image-rendering: pixelated;
}

/* Walk cycle: alternate frame-a dan frame-b via opacity steps */
.cat-frame {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
  display: block;
  position: absolute;
  bottom: 0;
  left: 0;
}

.frame-a {
  animation: frame-a-cycle 0.32s steps(1) infinite;
}
.frame-b {
  animation: frame-b-cycle 0.32s steps(1) infinite;
  opacity: 0;
}
@keyframes frame-a-cycle {
  0%, 49%  { opacity: 1; }
  50%, 100% { opacity: 0; }
}
@keyframes frame-b-cycle {
  0%, 49%  { opacity: 0; }
  50%, 100% { opacity: 1; }
}

/* Di chuyển: trái->phải rồi phải->trái */
@keyframes cat-travel {
  0%   { left: -72px;             transform: scaleX(1);  }
  44%  { left: calc(100% + 72px); transform: scaleX(1);  }
  45%  { left: calc(100% + 72px); transform: scaleX(-1); }
  /* nghỉ 1s rồi quay lại */
  47%  { left: calc(100% + 72px); transform: scaleX(-1); }
  91%  { left: -72px;             transform: scaleX(-1); }
  92%  { left: -72px;             transform: scaleX(1);  }
  /* nghỉ trước khi lặp lại */
  100% { left: -72px;             transform: scaleX(1);  }
}

/* nhún nhẹ theo bước */
.cat-runner {
  animation: cat-travel 22s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .cat-runner { animation: none; left: 50%; transform: translateX(-50%); }
  .frame-a { animation: none; opacity: 1; }
  .frame-b { animation: none; opacity: 0; }
}
</style>
