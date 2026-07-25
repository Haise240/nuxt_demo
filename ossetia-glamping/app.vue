<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.19, 1, 0.22, 1);
}
.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

@media (min-width: 768px) {
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #0E100E; }
  ::-webkit-scrollbar-thumb { background: #C87E4F; border-radius: 3px; }
}

::selection {
  background: #c87e4f55;
  color: #ECE9E2;
}

html {
  scroll-behavior: smooth;
}
</style>
