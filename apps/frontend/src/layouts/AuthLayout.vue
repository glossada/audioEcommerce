<template>
  <div class="layout-auth">
    <div class="auth-card">
      <RouterView />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.layout-auth {
  @include flex-center;
  min-height: 100vh;
  background: $color-gray-100;
}

.auth-card {
  width: 100%;
  max-width: 440px;
  padding: $spacing-8;
  background: $color-white;
  border-radius: $radius-xl;
  box-shadow: $shadow-lg;
}
</style>
