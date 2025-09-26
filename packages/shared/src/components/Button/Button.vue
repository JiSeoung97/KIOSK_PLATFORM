<template>
  <button
    :class="buttonClasses"
    :disabled="disabled"
    @click="$emit('click', $event)"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from "vue";

// Props 정의
const props = defineProps({
  variant: {
    type: String,
    default: "primary",
    validator: (value: string) =>
      ["primary", "secondary", "ghost"].includes(value),
  },
  size: {
    type: String,
    default: "md",
    validator: (value: string) => ["sm", "md", "lg", "kiosk"].includes(value),
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  fullWidth: {
    type: Boolean,
    default: false,
  },
});

// Emit 정의
defineEmits(["click"]);

// 버튼 클래스 계산
const buttonClasses = computed(() => {
  return [
    "btn",
    `btn--${props.variant}`,
    `btn--${props.size}`,
    {
      "btn--disabled": props.disabled,
      "btn--full": props.fullWidth,
    },
  ];
});
</script>

<style scoped>
.btn {
  /* 기본 스타일 */
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family:
    "Pretendard",
    -apple-system,
    sans-serif;
  font-weight: 600;
  border: none;
  outline: none;
  cursor: pointer;
  transition: all 300ms ease;
  user-select: none;
}

/* 사이즈 */
.btn--sm {
  min-height: 36px;
  padding: 8px 16px;
  font-size: 14px;
  border-radius: 8px;
}

.btn--md {
  min-height: 44px;
  padding: 12px 24px;
  font-size: 16px;
  border-radius: 12px;
}

.btn--lg {
  min-height: 60px;
  padding: 16px 32px;
  font-size: 20px;
  border-radius: 16px;
}

.btn--kiosk {
  min-height: 80px;
  min-width: 200px;
  padding: 20px 48px;
  font-size: 28px;
  font-weight: 700;
  border-radius: 20px;
}

/* 색상 */
.btn--primary {
  background: #0054a6;
  color: white;
}

.btn--primary:hover:not(.btn--disabled) {
  background: #004080;
}

.btn--secondary {
  background: white;
  color: #0054a6;
  border: 2px solid #e6f2ff;
}

.btn--secondary:hover:not(.btn--disabled) {
  background: #f0f7ff;
}

.btn--ghost {
  background: transparent;
  color: #0054a6;
}

.btn--ghost:hover:not(.btn--disabled) {
  background: rgba(0, 84, 166, 0.05);
}

/* 상태 */
.btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn--full {
  width: 100%;
}

/* 터치 피드백 */
.btn:active:not(.btn--disabled) {
  transform: scale(0.98);
}
</style>
