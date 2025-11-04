import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { languageData } from '@/mock/language'

export type Language = 'ko' | 'en' | 'zh' | 'ja'

export const useLanguageStore = defineStore('language', () => {
  // 상태
  const language = ref<Language>('ko')

  const langArray = ref<Language[]>(['ko', 'en', 'zh', 'ja'])

  const languageDatas = computed(() => {
    return languageData[language.value]
  })

  // method

  const setlangArray = (lang: Language) => {
    if (lang) {
      const filteredLang = langArray.value.filter((language) => language !== lang)
      langArray.value = [lang, ...filteredLang]
      language.value = lang
    }
  }

  return {
    // 상태
    language,
    langArray,

    // 언어설정
    languageDatas,

    //method
    setlangArray,
  }
})

export {}
