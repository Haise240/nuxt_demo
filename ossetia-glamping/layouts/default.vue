<template>
  <div class="flex flex-col min-h-screen bg-ink">
    <AppHeader />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
