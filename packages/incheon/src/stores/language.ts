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

  const languageOrigin = (lang: Language): string => {
    const language = {
      zh: '中文',
      ko: '한국어',
      ja: '日本語',
      en: 'English',
    }
    return language[lang]
  }

  const languageIndex = computed((): number => {
    // 추후 dabeeoMap에 언어 추가 시 여기서 추가
    let index: number
    switch (language.value) {
      case 'en':
        index = 0
        break
      case 'ko':
        index = 1
        break
      default:
        index = 0
    }

    console.log('index number : ', index)
    return index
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
    //
    languageIndex,

    //method
    setlangArray,
    languageOrigin,
  }
})

export {}
