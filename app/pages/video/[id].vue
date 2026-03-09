<template>
  <van-sticky>
    <!-- 头部 -->
    <head-page />
    <!-- 弹幕 -->
    <van-barrage ref="barrageRef" v-model="barrageList" :auto-play="false">
      <!-- 视频 -->
      <video ref="videoRef" controls class="video-play" :poster="detail?.pic"
        src="https://video.pearvideo.com/mp4/third/20230706/cont-1784445-12033417-151259-hd.mp4" @play="onPlay"
        @pause="onPause" />
    </van-barrage>
  </van-sticky>
  <!-- 标题作者信息 -->
  <div class="info">
    <h1 class="title-text">{{ detail?.title }}</h1>
    <div class="body">
      <div class="author">
        <img class="avatar" :src="detail?.author.face">
        <span class="name">{{ detail?.author.name }}</span>
      </div>
    </div>
  </div>
  <!-- 相关推荐 -->
  <div class="relate">
    <h3 class="relate-title">相关推荐</h3>
    <van-list v-model:loading="loading" :finished="finished" finished-text="没有更多视频了" loading-text="加载中..."
      @load="onLoad">
      <div class="video-grid">
        <video-detail v-for="item in renderVideoList" :key="item.aid" :videoList="item"></video-detail>
      </div>
    </van-list>
  </div>
</template>

<script setup lang="ts">
import { useList } from '@/hooks/utils'
import type { BarrageInstance } from 'vant';

// 获取视频列表
const { loading, finished, renderVideoList, onLoad } = await useList()

// 获取视频的详情
const route = useRoute()
const { data: detail } = await useFetch('/api/video/detail', {
  method: 'POST',
  body: {
    id: route.params.id
  }
})

// 模拟弹幕数据
const barrageList = ref([
  { id: 100, text: '轻量' },
  { id: 101, text: '可定制的' },
  { id: 102, text: '移动端' },
  { id: 103, text: 'Vue' },
  { id: 104, text: '组件库' },
  { id: 105, text: 'VantUI' },
  { id: 106, text: '666' }
])
// SEO 优化
useSeoMeta({
  title: `${detail.value?.title} - 哔哩哔哩 (゜-゜)つロ 干杯~-bilibili官方`
})

const videoRef = useTemplateRef('videoRef')
const barrageRef = useTemplateRef<BarrageInstance>('barrageRef')

const onPlay = () => {
  videoRef.value?.play()
  barrageRef.value?.play()
}

const onPause = () => {
    videoRef.value?.pause()
  barrageRef.value?.pause()
}
</script>

<style scoped>
.video-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 10px;
}

.video-play {
  width: 100vw;
  height: auto;
  object-fit: contain;
  background-color: #fff;
}

.info {
  padding: 10px;
  border-bottom: 1px solid #eee;

  .title-text {
    font-size: 16px;
    font-weight: normal;
  }

  .body {
    display: flex;
    margin-top: 20px;
    justify-content: space-between;
    align-items: center;
  }

  .author {
    display: flex;
    align-items: center;

    .avatar {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      border: 1px solid #ccc;
    }

    .name {
      margin-left: 10px;
      font-size: 14px;
    }
  }
}

.relate {
  .relate-title {
    height: 32px;
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: normal;
    padding: 0 10px;
    color: #333;
  }

  .relate-list {
    display: flex;
    flex-wrap: wrap;
    padding: 0 5px;
  }
}
</style>
