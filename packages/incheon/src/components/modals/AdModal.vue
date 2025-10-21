<!-- 추후 개발 예정 -->
<script lang="ts" setup>
const emit = defineEmits<{
  close: []
}>()
const handleCloseModal = () => {
  emit('close')
}
</script>
<template></template>
<style scoped></style>
