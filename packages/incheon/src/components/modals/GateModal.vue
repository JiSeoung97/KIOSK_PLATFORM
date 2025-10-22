<script lang="ts" setup>
import { ref } from 'vue'
const emit = defineEmits<{
  close: []
  submit: [boardingNum: number]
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
    emit('submit', boardingGateNum.value)
    handleCloseModal()
  } else {
    alert('유효하지 않은 탑승구 번호입니다.')
  }
}
</script>
<template>
  <div id="modal-background" class="modal-overlay">
    <div class="modal">
      <div class="modal-header">
        <span id="input-gateNum">탑승구 번호를 입력해주세요.</span>
        <div class="modal-close" @click="handleCloseModal">&times;</div>
      </div>
      <div class="input-container">
        <input
          class="gate-input"
          type="number"
          maxlength="3"
          min="1"
          max="132"
          v-model.number="boardingGateNum"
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
  background-color: #fff;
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
  color: #333;
  margin-bottom: 32px;
}
.modal-close {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 20px;
  color: #999;
  cursor: pointer;
  transition: color 0.2s;
}
.modal-close:hover {
  color: #333;
}
.input-container {
  position: relative;
  margin-bottom: 20px;
}
.gate-input {
  border: none;
  outline: none;
  border-bottom: 2px solid #444;
  font-size: 28px;
  width: auto;
  min-width: 20px;
  text-align: center;
  outline: none;
  background-color: transparent;
  color: #333;
}
.gate-input:focus {
  border-bottom-color: #007aff;
}
.subtext {
  font-size: 13px;
  color: #888;
  margin-bottom: 32px;
}
.confirm-btn {
  width: 100%;
  background-color: #e5e7eb;
  border: none;
  border-radius: 12px;
  padding: 12px 0;
  font-size: 16px;
  color: #555;
  cursor: pointer;
  transition: background-color 0.2s;
}
.confirm-btn:hover {
  background-color: #0099ff;
}
.confirm-btn:active {
  background-color: #9ca3af;
}
</style>
