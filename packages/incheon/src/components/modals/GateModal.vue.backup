<script lang="ts" setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', boardingNum: number): void
}>()

const boardingGateNum = ref<number>()
const handleCloseModal = () => {
  emit('close')
}

// 유효성 검사 함수
const isValidGateNum = (num: number | undefined): boolean => {
  if (!num) {
    return false
  }

  // 유효하지 않은 번호 체크
  const invalidNums = [4, 5, 13, 44]
  const invalidRanges = (num > 50 && num < 101) || num > 132

  if (invalidNums.includes(num) || invalidRanges) {
    return false
  }

  return true
}
const handleGateSubmit = () => {
  if (isValidGateNum(boardingGateNum.value)) {
    emit('submit', boardingGateNum.value!)
    sessionStorage.setItem('boardingNum', boardingGateNum.value + '')
    handleCloseModal()
  } else {
    alert('유효하지 않은 탑승구 번호입니다.')
  }
}
onMounted(() => {
  document.body.style.overflow = 'hidden'
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>
<template>
  <div id="modal-background" class="modal-overlay" @click="handleCloseModal">
    <div class="modal" @click.stop>
      <div class="modal-header">
        <span id="input-gateNum">탑승구 번호를 입력해주세요.</span>
        <div class="modal-close" @click="handleCloseModal">&times;</div>
      </div>
      <div class="input-container">
        <input
          class="gate-input"
          type="number"
          maxlength="3"
          inputmode="numeric"
          pattern="[0-9]*"
          min="1"
          max="132"
          v-model.number="boardingGateNum"
          @keyup.enter="handleGateSubmit"
        />
      </div>
      <div class="subtext">탑승구까지의 이동 예상 소요시간을 알려드려요</div>
      <button class="confirm-btn" @click="handleGateSubmit">확인</button>
    </div>
  </div>
</template>
<style scoped>
.modal-overlay {
  visibility: visible;
  opacity: 1;
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex; /* 숨김 상태 */
  background-color: var(--bg-black-light);
  justify-content: center;
  z-index: 4000;
  padding-top: 20px;
  transition:
    visibility 0.3s ease-in-out,
    opacity 0.3s ease-in-out;
}

.modal {
  display: flex;
  flex-direction: column;
  top: 10rem;
  background-color: var(--bg-white);
  border-radius: 16px;
  padding: 24px 16px 16px;
  justify-content: center;
  align-items: center;
  width: 20rem;
  height: 18rem;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  position: relative;
}
.modal-header {
  font-size: 18px;
  font-weight: 600;
  color: var(--gray-800);
  margin-bottom: 32px;
}
.modal-close {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 20px;
  color: var(--gray-400);
  cursor: pointer;
  transition: color 0.2s;
}
.modal-close:hover {
  color: var(--gray-800);
}
.input-container {
  position: relative;
  margin-bottom: 20px;
}
.gate-input {
  border: none;
  outline: none;
  border-bottom: 2px solid var(--gray-350);
  font-size: 28px;
  width: auto;
  min-width: 20px;
  text-align: center;
  outline: none;
  background-color: transparent;
  color: var(--gray-800);
}
.gate-input:focus {
  border-bottom-color: var(--primary-focus);
}
.subtext {
  font-size: 13px;
  color: var(--gray-550);
  margin-bottom: 32px;
}
.confirm-btn {
  width: 100%;
  background-color: var(--gray-200);
  border: none;
  border-radius: 12px;
  padding: 12px 0;
  font-size: 16px;
  color: var(--gray-700);
  cursor: pointer;
  transition: background-color 0.2s;
}
.confirm-btn:hover {
  background-color: var(--primary-hover);
}
.confirm-btn:active {
  background-color: var(--gray-450);
}
input[type='number'] {
  width: 3rem;
  border-top: 0;
  border-left: 0;
  border-right: 0;
  border-bottom: 1px solid var(--bg-black);
  padding-bottom: 3px;
  text-align: center;
  font-size: 1.75rem;
}
input[type='number']::-webkit-outer-spin-button,
input[type='number']::-webkit-inner-spin-button {
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
}
</style>
