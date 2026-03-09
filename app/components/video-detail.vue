<template>
    <article class="video-card" @click="() => navigateTo(`/video/${videoList.aid}`)">
        <div class="cover-wrap">
            <img :src="videoList.pic" :alt="videoList.title" class="cover">
            <div class="meta-bar">
                <span>{{ formatCount(videoList.stat?.view || 0) }}</span>
                <span>{{ formatDuration(videoList.duration || 0) }}</span>
            </div>
        </div>
        <p class="title">{{ videoList.title }}</p>
    </article>
</template>

<script setup lang="ts">

interface VideoItem {
    aid: number
    pic: string
    title: string
    duration: number
    stat?: {
        view: number
    }
}
defineProps<{
    videoList: VideoItem
}>()

const formatCount = (value: number) => {
    if (value >= 10000) {
        return `${(value / 10000).toFixed(1)}万`
    }
    return `${value}`
}

const formatDuration = (seconds: number) => {
    const mm = Math.floor(seconds / 60)
        .toString()
        .padStart(2, '0')
    const ss = Math.floor(seconds % 60)
        .toString()
        .padStart(2, '0')
    return `${mm}:${ss}`
}
</script>

<style scoped>
.video-card {
    border-radius: 8px;
    overflow: hidden;
    background: #fff;
}

.cover-wrap {
    position: relative;
    aspect-ratio: 16 / 10;
    overflow: hidden;
}

.cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.meta-bar {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    padding: 4px 6px;
    color: #fff;
    font-size: 12px;
    background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.75));
}

.title {
    margin: 8px;
    line-height: 1.4;
    font-size: 13px;
    color: #18191c;
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    min-height: 36px;
}
</style>