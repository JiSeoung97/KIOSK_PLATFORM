import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useBottomSheetStore } from '@/stores/bottomSheet'

export function useBottomSheet() {
  // 상태 관리
  const bottomSheetStore = useBottomSheetStore()
  const isDragging = ref(false)

  // 드래그 관련 변수
  let startY = 0
  let startHeight = 0
  let currentY = 0

  // Computed
  const isExpanded = computed(() => bottomSheetStore.sheetState === 'expanded')
  const isCollapsed = computed(() => bottomSheetStore.sheetState === 'collapsed')

  const toggleSheet = () => {
    if (isExpanded.value) {
      bottomSheetStore.collapse()
    } else {
      bottomSheetStore.expand()
    }
  }

  // 드래그 시작
  const handleDragStart = (clientY: number) => {
    isDragging.value = true
    startY = clientY
    startHeight = bottomSheetStore.sheetHeight
    currentY = clientY
  }

  // 드래그 중
  const handleDragMove = (clientY: number) => {
    if (!isDragging.value) return

    currentY = clientY
    const deltaY = startY - currentY // 위로 드래그하면 양수, 아래로 드래그하면 음수

    // 새로운 높이 계산
    let newHeight = startHeight + deltaY

    // 높이 제한 (collapsedHeight ~ expandedHeight 범위)
    newHeight = Math.max(
      bottomSheetStore.collapsedHeight,
      Math.min(bottomSheetStore.expandedHeight, newHeight)
    )

    bottomSheetStore.sheetHeight = newHeight
  }

  // 드래그 종료
  const handleDragEnd = () => {
    if (!isDragging.value) return

    isDragging.value = false

    const dragDistance = currentY - startY

    // 드래그 거리와 방향에 따라 snap
    if (Math.abs(dragDistance) > bottomSheetStore.dragThreshold) {
      // threshold 이상 드래그한 경우
      if (dragDistance > 0) {
        // 아래로 드래그 → collapse
        bottomSheetStore.collapse()
      } else {
        // 위로 드래그 → expand
        bottomSheetStore.expand()
      }
    } else {
      // threshold 이하 드래그한 경우, 현재 높이에 가까운 상태로 snap
      const midHeight = (bottomSheetStore.collapsedHeight + bottomSheetStore.expandedHeight) / 2
      if (bottomSheetStore.sheetHeight > midHeight) {
        bottomSheetStore.expand()
      } else {
        bottomSheetStore.collapse()
      }
    }
  }

  // Touch 이벤트 핸들러
  const onTouchStart = (event: TouchEvent) => {
    handleDragStart(event.touches[0].clientY)
  }

  const onTouchMove = (event: TouchEvent) => {
    handleDragMove(event.touches[0].clientY)
  }

  const onTouchEnd = () => {
    handleDragEnd()
  }

  // Mouse 이벤트 핸들러
  const onMouseDown = (event: MouseEvent) => {
    handleDragStart(event.clientY)
  }

  const onMouseMove = (event: MouseEvent) => {
    if (isDragging.value) {
      event.preventDefault()
      handleDragMove(event.clientY)
    }
  }

  const onMouseUp = () => {
    handleDragEnd()
  }

  // 전역 마우스 이벤트 리스너 (드래그 중 마우스가 영역 밖으로 나가도 추적)
  onMounted(() => {
    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseup', onMouseUp)
  })

  onUnmounted(() => {
    document.removeEventListener('mousemove', onMouseMove)
    document.removeEventListener('mouseup', onMouseUp)
  })

  return {
    // 상태
    isDragging,
    isExpanded,
    isCollapsed,

    // 메서드
    toggleSheet,

    // 이벤트 핸들러
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onMouseDown,
  }
}
