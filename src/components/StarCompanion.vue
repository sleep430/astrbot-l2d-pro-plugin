<template>
  <div class="companion" aria-hidden="true">
    <i
      v-for="n in 12"
      :key="n"
      :style="{
        left: ((n * 37) % 99) + '%',
        top: ((n * 53) % 92) + '%',
        animationDelay: -n * 0.37 + 's'
      }"
    />
    <img src="@/assets/starlight.png" alt="" draggable="false" />
  </div>
</template>
<style scoped>
.companion {
  position: relative;
  pointer-events: none;
  isolation: isolate;
}
img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center bottom;
  position: relative;
  filter: drop-shadow(0 2px 14px #b09deb44);
}
i {
  position: absolute;
  width: 10px;
  height: 12px;
  background: #ffeab5;
  clip-path: polygon(50% 0, 63% 36%, 100% 50%, 63% 64%, 50% 100%, 37% 64%, 0 50%, 37% 36%);
  opacity: 0.8;
}
i:nth-child(even) {
  width: 5px;
  height: 6px;
  background: #fff;
}
@media (prefers-reduced-motion: no-preference) {
  i {
    animation: twinkle 2.2s ease-in-out infinite alternate;
  }
}
@keyframes twinkle {
  to {
    transform: scale(0.5);
    opacity: 0.35;
  }
}
</style>
