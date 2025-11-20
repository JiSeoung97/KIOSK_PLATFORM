import { defineStore } from 'pinia'
import { ref } from 'vue'

export type SheetState = 'collapsed' | 'expanded'

export interface UseBottomSheetOptions {
  collapsedHeight?: number // MenuTabs만 보이는 높이 (px)
  expandedHeight?: number // 전체 컨텐츠가 보이는 높이 (px)
  dragThreshold?: number // 드래그 시 상태 변경 임계값 (px)
}

export const useBottomSheetStore = defineStore('bottomSheet', () => {
  // bottomSheet 상태관리
  const activeTab = ref<'congestion' | 'estimate'>('congestion')
  const sheetState = ref<SheetState>('collapsed')
  const sheetHeight = ref<number>(430)
  const expandedHeight = ref<number>(430)
  const collapsedHeight = ref<number>(100)
  const dragThreshold = ref<number>(50)

  const expand = () => {
    sheetState.value = 'expanded'
    sheetHeight.value = expandedHeight.value
  }

  const collapse = () => {
    sheetState.value = 'collapsed'
    sheetHeight.value = collapsedHeight.value
  }

  return {
    //상태관리
    activeTab,
    sheetState,
    sheetHeight,
    expandedHeight,
    collapsedHeight,
    dragThreshold,

    expand,
    collapse,
  }
})
