import { defineStore } from 'pinia'
import { ref } from 'vue'

export type Language = 'ko' | 'en' | 'zh' | 'ja' | null

export const useLanguageStore = defineStore('language', () => {
  // 상태
  const language = ref<Language>('ko')

  const langArray = ref<Language[]>(['ko', 'en', 'zh', 'ja'])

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

    //method
    setlangArray,
  }
})

export {}
