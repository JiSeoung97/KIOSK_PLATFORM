<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { Language, useLanguageStore } from '@/stores/language'
import { useDabeeoMap } from '@/composables/useDabeeoMap'
import { useDabeeoStore } from '@/stores/daBeeoMap'
import { useRouter } from 'vue-router'
import { convertLanguage } from '@/utils/utility'
import searchInput from '@/components/common/searchInput.vue'

const emit = defineEmits<{
  'map-ready': [map: any]
}>()

const router = useRouter()

// store

const languageStore = useLanguageStore()
const dabeeoStore = useDabeeoStore()
const mapInstance = ref<any>(null)

// language
const isSelect = ref<boolean>(true)

const startTitle = computed(() => {
  if (dabeeoStore.startPOI) {
    return convertLanguage(languageStore.language, dabeeoStore.startPOI)
  }
  return '-'
})
const arriveTitle = computed(() => {
  if (dabeeoStore.endPOI) {
    return convertLanguage(languageStore.language, dabeeoStore.endPOI)
  }
  return '-'
})
const handleSearch = () => {
  if (dabeeoStore.selectedBtn == 'search') {
    dabeeoStore.selectedBtn = null
  } else {
    dabeeoStore.selectedBtn = 'search'
  }
}

const handleDirection = () => {
  if (dabeeoStore.selectedBtn == 'direction') {
    dabeeoStore.selectedBtn = null
  } else {
    dabeeoStore.selectedBtn = 'direction'
    router.push({ path: '/congestion/poisearch', query: { type: 'direction' } })
  }
}
const goToSearch = () => {
  router.push({ path: '/congestion/poisearch', query: { type: 'search' } })
}

const handleSelectLang = () => {
  isSelect.value = !isSelect.value
}

const handleSelectLangArray = (lang: Language) => {
  console.log(lang)
  isSelect.value = !isSelect.value
  languageStore.setlangArray(lang)
}
const handleClosePoint = () => {
  dabeeoStore.selectedBtn = null
}

onMounted(async () => {
  if (!dabeeoStore.mapInstance) {
    await useDabeeoMap().init()
  } else {
    await useDabeeoMap().reRender()
  }
  if (dabeeoStore.mapInstance) {
    mapInstance.value = dabeeoStore.mapInstance
    emit('map-ready', mapInstance.value)
  }
  dabeeoStore.filteredPOIs = []
})
</script>
<template>
  <div id="map" ref="mapContainer">
    <div class="custom-box">
      <div class="select-lang" @click="handleSelectLang">
        <img class="language-icon" src="@/assets/images/languageIcon.svg" />
        {{ languageStore.languageDatas[languageStore.language] }}
        <img
          class="arrow-icon"
          :src="isSelect ? '/src/assets/images/up.svg' : '/src/assets/images/dropDown.svg'"
        />
      </div>
      <div
        class="search"
        :class="dabeeoStore.selectedBtn == 'search' ? 'select' : ''"
        @click="handleSearch"
      >
        Search
      </div>
      <div
        class="direction"
        :class="dabeeoStore.selectedBtn == 'direction' ? 'select' : ''"
        @click="handleDirection"
      >
        <img
          :src="
            dabeeoStore.selectedBtn == 'direction'
              ? '/src/assets/images/direct_white.svg'
              : '/src/assets/images/direct_black.svg'
          "
        />
        Direction
      </div>
    </div>
    <div
      class="search-input-wrapper"
      :class="dabeeoStore.selectedBtn == 'direction' ? 'point' : ''"
    >
      <search-input
        :readonly="true"
        :search="'map'"
        v-if="dabeeoStore.selectedBtn == 'search'"
        @click="goToSearch"
      ></search-input>
      <div class="route-point" v-if="dabeeoStore.selectedBtn == 'direction'">
        <span class="poi-point">{{ startTitle }}</span>
        <span class="arrow-point">→</span>
        <span class="poi-point">{{ arriveTitle }}</span>
        <span class="close-point" @click="handleClosePoint">&times;</span>
      </div>
    </div>
    <div class="language-change" v-if="isSelect">
      <div
        class="map-lang"
        v-for="lang in languageStore.langArray"
        :key="lang"
        @click="handleSelectLangArray(lang)"
      >
        {{ `${languageStore.languageOrigin(lang)}(${languageStore.languageDatas[lang]})` }}
      </div>
    </div>
  </div>
</template>
<style scoped>
#map {
  width: 100%;
  height: 100%;
  z-index: 1;
}
.custom-box {
  display: flex;
  width: 100%;
  height: fit-content;
  justify-content: space-between;
  z-index: 50;
  position: fixed;
}
.select-lang {
  height: 2rem;
  width: 8rem;
  display: flex;
  justify-content: baseline;
  align-items: center;
  background-color: var(--bg-white);
  padding-left: 5px;
  margin-top: 15px;
  margin-left: 10px;
  font-size: 0.8rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 15px;
  z-index: 50;
}
.language-change {
  display: flex;
  position: absolute;
  height: 8rem;
  width: 10rem;
  background-color: var(--bg-white);
  margin-top: 10px;
  margin-left: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 4px;
  font-size: 0.6rem;
  transform: translateY(50px);
  z-index: 50;
  flex-direction: column;
}

.map-lang {
  width: 100%;
  height: 2rem;
  display: flex;
  align-items: center;
  padding-left: 5px;
}
.search {
  display: flex;
  align-items: center;
  height: 2rem;
  width: 3.5rem;
  justify-content: center;
  align-items: center;
  background-color: var(--bg-white);
  margin-top: 15px;
  margin-left: auto;
  font-size: 0.8rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 15px;
  z-index: 50;
}
.route-point {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.direction {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 2rem;
  width: 5rem;
  display: flex;
  justify-content: baseline;
  align-items: center;
  background-color: var(--bg-white);
  margin-top: 15px;
  margin-left: 10px;
  margin-right: 10px;
  font-size: 0.8rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  border-radius: 15px;
  z-index: 50;
}
.search-input-wrapper.point {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 95%;
  height: 48px;
  flex-direction: row;
  position: absolute;
  margin-top: 70px;
  z-index: 50;
  background-color: var(--primary);
  color: var(--bg-white);
  border-radius: 10px;
  margin-left: 10px;
  margin-right: 10px;
}
.poi-point {
  display: flex;
  width: 40%;
  height: 48px;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 500;
}
.arrow-point {
  display: flex;
  height: 20px;
  font-size: 25px;
  width: 20px;
}
.search.select {
  background-color: var(--bg-black);
  color: var(--bg-white);
}
.direction.select {
  background-color: var(--bg-black);
  color: var(--bg-white);
}
.close-point {
  font-size: 30px;
  margin: 10px;
  color: var(--bg-white);
}
.language-icon {
  height: 1.75vh;
  margin-right: 5px;
  margin-left: 5px;
}
.arrow-icon {
  height: 70%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  margin-right: 15px;
}
.boarding-modal-btn:hover {
  padding: 0;
  border: 1px solid var(--primary-hover);
}
</style>
