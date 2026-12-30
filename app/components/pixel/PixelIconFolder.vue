<template>
  <!--
    Git folder icon — 20×18px game item style
    Màu: #2563eb (folder xanh), #3b82f6 (hi), #1d4ed8 (shadow), #172554 (outline)
  -->
  <svg
    viewBox="0 0 20 18"
    width="40"
    height="36"
    xmlns="http://www.w3.org/2000/svg"
    shape-rendering="crispEdges"
    aria-hidden="true"
  >
    <!-- OUTLINE folder -->
    <rect x="0"  y="4"  width="20" height="1"  fill="#172554"/>
    <rect x="0"  y="4"  width="1"  height="12" fill="#172554"/>
    <rect x="19" y="4"  width="1"  height="12" fill="#172554"/>
    <rect x="0"  y="15" width="20" height="1"  fill="#172554"/>
    <!-- tab kẹp giấy -->
    <rect x="1"  y="2"  width="1"  height="1"  fill="#172554"/>
    <rect x="2"  y="1"  width="8"  height="1"  fill="#172554"/>
    <rect x="10" y="2"  width="1"  height="1"  fill="#172554"/>
    <rect x="11" y="3"  width="1"  height="1"  fill="#172554"/>

    <!-- FILL folder -->
    <rect x="1"  y="5"  width="18" height="10" fill="#2563eb"/>
    <!-- tab fill -->
    <rect x="2"  y="2"  width="8"  height="3"  fill="#3b82f6"/>

    <!-- HIGHLIGHT (top + left edge) -->
    <rect x="1"  y="5"  width="18" height="1"  fill="#3b82f6"/>
    <rect x="1"  y="5"  width="1"  height="10" fill="#3b82f6"/>

    <!-- SHADOW (bottom + right edge) -->
    <rect x="1"  y="13" width="18" height="2"  fill="#1d4ed8"/>
    <rect x="17" y="5"  width="2"  height="10" fill="#1d4ed8"/>

    <!-- GIT BRANCH ICON bên trong (màu trắng sữa) -->
    <!-- node circles -->
    <rect x="5"  y="7"  width="2"  height="2"  fill="#bfdbfe"/>
    <rect x="5"  y="7"  width="1"  height="1"  fill="#eff6ff"/>
    <rect x="5"  y="11" width="2"  height="2"  fill="#bfdbfe"/>
    <rect x="12" y="8"  width="2"  height="2"  fill="#93c5fd"/>
    <!-- vertical line -->
    <rect x="6"  y="9"  width="1"  height="2"  fill="#93c5fd"/>
    <!-- branch line -->
    <rect x="7"  y="8"  width="5"  height="1"  fill="#93c5fd"/>
    <rect x="11" y="8"  width="1"  height="1"  fill="#93c5fd"/>
  </svg>
</template>
