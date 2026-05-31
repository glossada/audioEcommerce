<template>
  <div class="layout-admin">
    <aside class="sidebar">
      <!-- Sidebar admin: se implementa en su módulo -->
    </aside>
    <div class="admin-body">
      <header class="admin-topbar">
        <!-- Topbar admin: se implementa en su módulo -->
      </header>
      <main class="admin-content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.layout-admin {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  background: $color-primary;
  flex-shrink: 0;
}

.admin-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.admin-topbar {
  height: $navbar-height;
  background: $color-white;
  border-bottom: 1px solid $color-gray-200;
  flex-shrink: 0;
}

.admin-content {
  flex: 1;
  padding: $spacing-6;
  background: $color-gray-50;
  overflow-y: auto;
}
</style>
