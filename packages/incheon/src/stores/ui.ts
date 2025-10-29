import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * UI 관련 타입 정의
 */

// 모달 타입
export type ModalType = 'ad' | 'gate' | 'trainCenter' | null

// 바텀시트 스냅 포인트
export type SnapPoint = 'peek' | 'half' | 'full'

// 다국어 타입
export type LanguageCode = 'ko' | 'en' | 'zh' | 'ja'

// ad type
export type advertisement = '환전소' | '도시락' | '로밍센터' | '식당가'

/**
 * UI 상태 관리 Store
 * - 모달 표시/숨김 상태 관리
 * - 바텀시트 상태 관리
 * - 다국어 설정 관리
 */

export const useUiStore = defineStore('ui', () => {
  // State - 모달 관리
  const activeModal = ref<ModalType>(null)
  const isAdModalOpen = ref<boolean>(false)
  const isGateModalOpen = ref<boolean>(false)
  const isTrainCenterModalOpen = ref<boolean>(false)

  // adModal 상태관리
  const adName = ref<advertisement>()

  // bottomSheet eastWest component 상태관리
  const selectedGate = ref<{
    departureNumber: string
    direction: 'east' | 'west'
  } | null>(null)

  // 모달 데이터
  const trainCenterKioskNum = ref<number | null>(null)

  // State - 바텀시트 관리
  const currentSnapPoint = ref<SnapPoint>('peek')
  const isBottomSheetDragging = ref<boolean>(false)

  // State - 다국어 관리
  const currentLanguage = ref<LanguageCode>('ko')
  const isLanguageSelectorOpen = ref<boolean>(false)

  // State - 기타 UI
  const isLoading = ref<boolean>(false)
  const loadingMessage = ref<string>('')

  // Getters
  const hasActiveModal = computed<boolean>(() => {
    return activeModal.value !== null
  })

  const isAnyModalOpen = computed<boolean>(() => {
    return isAdModalOpen.value || isGateModalOpen.value || isTrainCenterModalOpen.value
  })

  const isBottomSheetExpanded = computed<boolean>(() => {
    return currentSnapPoint.value === 'full' || currentSnapPoint.value === 'half'
  })

  // Actions - 모달 관리

  /**
   * 광고 모달 열기
   */
  function openAdModal(): void {
    closeAllModals()
    isAdModalOpen.value = true
    activeModal.value = 'ad'
  }

  /**
   * 광고 모달 닫기
   */
  function closeAdModal(): void {
    isAdModalOpen.value = false
    activeModal.value = null
  }

  /**
   * 게이트 입력 모달 열기
   */
  function openGateModal(): void {
    closeAllModals()
    isGateModalOpen.value = true
    activeModal.value = 'gate'
  }

  /**
   * 게이트 입력 모달 닫기
   */
  function closeGateModal(): void {
    isGateModalOpen.value = false
    activeModal.value = null
  }

  /**
   * 교통센터 모달 열기
   */
  function openTrainCenterModal(kioskNum: number): void {
    // 5~8번 키오스크만 허용
    if (kioskNum < 5 || kioskNum > 8) {
      return
    }

    closeAllModals()
    trainCenterKioskNum.value = kioskNum
    isTrainCenterModalOpen.value = true
    activeModal.value = 'trainCenter'
  }

  /**
   * 교통센터 모달 닫기
   */
  function closeTrainCenterModal(): void {
    isTrainCenterModalOpen.value = false
    trainCenterKioskNum.value = null
    activeModal.value = null
  }

  /**
   * 모든 모달 닫기
   */
  function closeAllModals(): void {
    isAdModalOpen.value = false
    isGateModalOpen.value = false
    isTrainCenterModalOpen.value = false
    trainCenterKioskNum.value = null
    activeModal.value = null
  }

  // Actions - 바텀시트 관리

  /**
   * 바텀시트 스냅 포인트 설정
   */
  function setSnapPoint(snapPoint: SnapPoint): void {
    currentSnapPoint.value = snapPoint
  }

  /**
   * 바텀시트 드래그 상태 설정
   */
  function setBottomSheetDragging(isDragging: boolean): void {
    isBottomSheetDragging.value = isDragging
  }

  /**
   * 바텀시트를 Peek 상태로 변경
   */
  function collapseBottomSheet(): void {
    currentSnapPoint.value = 'peek'
  }

  /**
   * 바텀시트를 Full 상태로 변경
   */
  function expandBottomSheet(): void {
    currentSnapPoint.value = 'full'
  }

  // Actions - 다국어 관리

  /**
   * 언어 변경
   */
  function setLanguage(lang: LanguageCode): void {
    currentLanguage.value = lang
    // sessionStorage에 저장
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('language', lang)
    }
  }

  /**
   * sessionStorage에서 언어 불러오기
   */
  function loadLanguageFromStorage(): void {
    if (typeof sessionStorage !== 'undefined') {
      const savedLang = sessionStorage.getItem('language')
      if (savedLang && ['ko', 'en', 'zh', 'ja'].includes(savedLang)) {
        currentLanguage.value = savedLang as LanguageCode
      }
    }
  }

  /**
   * 언어 선택기 토글
   */
  function toggleLanguageSelector(): void {
    isLanguageSelectorOpen.value = !isLanguageSelectorOpen.value
  }

  /**
   * 언어 선택기 닫기
   */
  function closeLanguageSelector(): void {
    isLanguageSelectorOpen.value = false
  }

  // Actions - 로딩 관리

  /**
   * 로딩 시작
   */
  function startLoading(message: string = ''): void {
    isLoading.value = true
    loadingMessage.value = message
  }

  /**
   * 로딩 종료
   */
  function stopLoading(): void {
    isLoading.value = false
    loadingMessage.value = ''
  }

  function selectGate(gate: { departureNumber: string; direction: 'east' | 'west' }) {
    // 같은 게이트를 다시 선택하면 해제
    if (
      selectedGate.value?.departureNumber === gate.departureNumber &&
      selectedGate.value?.direction === gate.direction
    ) {
      selectedGate.value = null
    } else {
      selectedGate.value = gate
    }
  }

  // ✅ 게이트 선택 해제
  function clearSelectedGate() {
    selectedGate.value = null
  }

  // ✅ 특정 게이트가 선택되었는지 확인
  function isGateSelected(departureNumber: string, direction: 'east' | 'west'): boolean {
    if (!selectedGate.value) return false
    return (
      selectedGate.value.departureNumber === departureNumber &&
      selectedGate.value.direction === direction
    )
  }

  // Actions - 초기화

  /**
   * UI 상태 초기화
   */
  function resetUiState(): void {
    closeAllModals()
    collapseBottomSheet()
    closeLanguageSelector()
    stopLoading()
  }

  return {
    // State - 모달
    activeModal,
    isAdModalOpen,
    isGateModalOpen,
    isTrainCenterModalOpen,
    trainCenterKioskNum,
    adName,
    selectedGate,

    // State - 바텀시트
    currentSnapPoint,
    isBottomSheetDragging,

    // State - 다국어
    currentLanguage,
    isLanguageSelectorOpen,

    // State - 로딩
    isLoading,
    loadingMessage,

    // Getters
    hasActiveModal,
    isAnyModalOpen,
    isBottomSheetExpanded,

    // Actions - 모달
    openAdModal,
    closeAdModal,
    openGateModal,
    closeGateModal,
    openTrainCenterModal,
    closeTrainCenterModal,
    closeAllModals,

    // Actions - 바텀시트
    setSnapPoint,
    setBottomSheetDragging,
    collapseBottomSheet,
    expandBottomSheet,
    selectGate,
    clearSelectedGate,
    isGateSelected,

    // Actions - 다국어
    setLanguage,
    loadLanguageFromStorage,
    toggleLanguageSelector,
    closeLanguageSelector,

    // Actions - 로딩
    startLoading,
    stopLoading,

    // Actions - 초기화
    resetUiState,
  }
})
