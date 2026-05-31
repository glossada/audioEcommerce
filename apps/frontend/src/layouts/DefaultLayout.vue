<template>
  <div class="layout-default">
    <header class="navbar">
      <!-- Navbar: se implementa en su módulo -->
    </header>
    <main class="main-content">
      <RouterView />
    </main>
    <footer class="footer">
      <!-- Footer: se implementa en su módulo -->
    </footer>
  </div>
</template>

<style lang="scss" scoped>
.layout-default {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.navbar {
  height: $navbar-height;
  background: $color-primary;
  position: sticky;
  top: 0;
  z-index: 100;
}

.main-content {
  flex: 1;
}

.footer {
  background: $color-secondary;
  color: $color-gray-400;
  padding: $spacing-8 0;
}
</style>
