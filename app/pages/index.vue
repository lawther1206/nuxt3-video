<template>
  <div class="page">
    <head-page />
    <van-tabs v-model:active="active" swipeable sticky>
      <van-tab v-for="channel in channelList" :key="channel.id" :title="channel.name" />
    </van-tabs>

    <van-list v-model:loading="loading" :finished="finished" finished-text="没有更多视频了" loading-text="加载中..."
      @load="onLoad">
      <div class="video-grid">
        <video-detail v-for="item in renderVideoList" :key="item.aid" :videoList="item"></video-detail>
      </div>
    </van-list>
  </div>
</template>

<script setup lang="ts">
import { useList, useHeadList } from '@/hooks/utils'
// 获取顶部的heade
const { active, channelList } = await useHeadList()
// 获取视频列表
const { loading, finished, renderVideoList, onLoad } = await useList()

</script>

<style scoped>
.page {
  min-height: 100vh;
  background: #f4f5f7;
}

.video-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 10px;
}

</style>