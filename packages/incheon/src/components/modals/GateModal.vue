<!-- 추후 개발 예정 -->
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
const handleGateSubmit = () => {
  emit('submit', boardingGateNum.value)
}
</script>
<template></template>
<style scoped></style>
