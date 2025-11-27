import { Language } from '@/stores/language'
import { IPoi } from 'dabeeomaps/dist/src/model/map/IPoi'

// 혼잡도별 색상 변환
export const congestionColor = (congestion: string): string => {
  let color: string
  switch (congestion) {
    case 'low':
      color = '#32a1ff'
      break
    case 'medium':
      color = '#00c73c'
      break
    case 'high':
      color = '#ff823f'
      break
    case 'veryhigh':
      color = '#ff5959'
      break
    default:
      color = '#32a1ff'
  }

  return color
}

// 1출국장 openTime 체크 함수
export const openTime = (): boolean => {
  let date = new Date()
  const hour = Number(date.getHours())
  const minute = Number(date.getMinutes())
  const nowTime = hour * 60 + minute
  if (
    nowTime >= 60 * 6 + 30 && // 1출국장 open Time AM 6:30
    nowTime <= 60 * 9 + 30 // 1출국장 close Time AM 9:30
  ) {
    return true
  } else {
    return false
  }
}

//  dabeeo측에서 데이터를 일관되게 넣어주지 않아 언어 맞추기 함수
export const convertLanguage = (lang: Language, poi: IPoi): string => {
  const title = poi.titleByLanguages.find((title) => title.lang === lang)

  if (title) {
    console.log('return title:', title.text)
    return title.text
  }

  // fallback: 첫 번째 언어 또는 빈 문자열
  return poi.titleByLanguages.find((title) => title.lang === 'en')?.text || '-'
}
