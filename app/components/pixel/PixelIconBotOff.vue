<template>
  <!-- Pixel art "bot off" icon 32×32 — đóng tab AI -->
  <svg
    viewBox="0 0 32 32"
    width="40"
    height="40"
    xmlns="http://www.w3.org/2000/svg"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    <!-- Thân robot -->
    <rect x="8"  y="12" width="16" height="12" fill="#d95d57"/>
    <!-- Đầu robot -->
    <rect x="10" y="6"  width="12" height="8"  fill="#d95d57"/>
    <!-- Anten -->
    <rect x="15" y="3"  width="2"  height="4"  fill="#eb847f"/>
    <rect x="13" y="3"  width="6"  height="2"  fill="#eb847f"/>
    <!-- Mắt robot bị X (tắt) -->
    <rect x="11" y="9"  width="2"  height="2"  fill="#1e293b"/>
    <rect x="12" y="10" width="1"  height="1"  fill="#fca5a5"/>
    <rect x="19" y="9"  width="2"  height="2"  fill="#1e293b"/>
    <rect x="20" y="10" width="1"  height="1"  fill="#fca5a5"/>
    <!-- Miệng mím -->
    <rect x="12" y="12" width="8"  height="1"  fill="#1e293b"/>
    <!-- Chân -->
    <rect x="10" y="23" width="4"  height="4"  fill="#b91c1c"/>
    <rect x="18" y="23" width="4"  height="4"  fill="#b91c1c"/>
    <!-- Gạch chéo đỏ "off" -->
    <rect
      x="2" y="2" width="4" height="28" fill="#ef4444" opacity="0.0"
      transform="rotate(45 16 16)"
    />
    <!-- Slash line đơn giản hơn — 2 đường pixel -->
    <rect x="22" y="4"  width="3"  height="3"  fill="#ef4444"/>
    <rect x="19" y="7"  width="3"  height="3"  fill="#ef4444"/>
    <rect x="16" y="10" width="3"  height="3"  fill="#ef4444"/>
    <rect x="13" y="13" width="3"  height="3"  fill="#ef4444"/>
    <rect x="10" y="16" width="3"  height="3"  fill="#ef4444"/>
    <rect x="7"  y="19" width="3"  height="3"  fill="#ef4444"/>
  </svg>
</template>
