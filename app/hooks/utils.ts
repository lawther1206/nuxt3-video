import { ref, computed } from 'vue'

interface ChannelItem {
    id: number
    name: string
}

interface VideoItem {
    aid: number
    pic: string
    title: string
    duration: number
    stat?: {
        view: number
    }
}

export async function useHeadList() {
    const active = ref(0)
    const { data: channelData } = await useFetch<ChannelItem[]>('/api/channel')
    const channelList = computed(() => channelData.value || [])
    return {
        active,
        channelList,
    }
}

export async function useList() {
    const PAGE_SIZE = 10

    const loading = ref(false)
    const finished = ref(false)
    const page = ref(0)
    const renderVideoList = ref<VideoItem[]>([])

    const { data: videoData } = await useFetch<VideoItem[]>('/api/video')

    const sourceVideoList = computed(() => videoData.value || [])

    const appendNextPage = () => {
        const start = page.value * PAGE_SIZE
        const end = start + PAGE_SIZE
        const nextChunk = sourceVideoList.value.slice(start, end)

        if (nextChunk.length === 0) {
            finished.value = true
            loading.value = false
            return
        }

        renderVideoList.value.push(...nextChunk)
        page.value += 1
        loading.value = false

        if (renderVideoList.value.length >= sourceVideoList.value.length) {
            finished.value = true
        }
    }

    const onLoad = () => {
        appendNextPage()
    }


    return {
        loading,
        finished,
        renderVideoList,
        onLoad
    }
}