<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { Language, useLanguageStore } from '@/stores/language'
import { useDabeeoMap } from '@/composables/useDabeeoMap'
import { useDabeeoStore } from '@/stores/daBeeoMap'

const emit = defineEmits<{
  'map-ready': [map: any]
}>()

// store

const languageStore = useLanguageStore()
const dabeeoStore = useDabeeoStore()
const mapInstance = ref<any>(null)

// language
const isSelect = ref<boolean>(true)

const handleSelectLang = () => {
  isSelect.value = !isSelect.value
}

const handleSelectLangArray = (lang: Language) => {
  console.log(lang)
  isSelect.value = !isSelect.value
  languageStore.setlangArray(lang)
}

onMounted(async () => {
  await useDabeeoMap().init()
  if (dabeeoStore.mapInstance) {
    mapInstance.value = dabeeoStore.mapInstance
    emit('map-ready', mapInstance.value)
  }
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
          :src="isSelect ? 'src/assets/images/up.svg' : 'src/assets/images/dropDown.svg'"
        />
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
  position: relative;
}
.custom-box {
  position: relative;
  display: flex;
  width: 100%;
  height: fit-content;
  justify-content: space-between;
  z-index: 50;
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
