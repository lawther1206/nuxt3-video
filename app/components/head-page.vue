<template>
  <header class="flex items-center justify-between px-4 py-2 bg-white">
    <NuxtLink class="logo" to="/">
      <img
        src="@/assets/images/logo-bilibili.webp"
        class="w-[60px]"
        alt="Bilibili Logo"
      >
    </NuxtLink>
    <section class="flex-1 flex items-center justify-end gap-4">
      <a class="search" href="#">
        <van-icon name="search" />
      </a>
      <a class="face" href="#">
        <img src="@/assets/images/login.png" class="w-[24px]">
      </a>
      <van-button type="primary" size="mini" round>下载 APP</van-button>
    </section>
  </header>
</template>