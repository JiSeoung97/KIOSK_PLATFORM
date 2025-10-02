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
/**
 * Button Component Styles
 * 
 * CSS Variables 기반으로 리팩토링됨
 * variables.scss의 Design Tokens를 사용합니다.
 */

.btn {
  /* 기본 스타일 */
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  /* font-family:
    "Pretendard",
    -apple-system,
    sans-serif; */

  /** CSS variables 사용으로 변경 */
  font-family: var(--font-family-primary);
  font-weight: 600;

  border: none;
  outline: none;

  cursor: pointer;

  /* transition: all 300ms ease; */
  /* 애니메이션 - CSS Variable 사용 */
  transition: var(--transition-base);

  /* 텍스트 선택 방지 (키오스크) */
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* 사이즈 */
.btn--sm {
  min-height: 36px;
  padding: var(--spacing-2) var(--spacing-4);
  font-size: var(--font-size-sm);
  border-radius: var(--radius-sm);
}

.btn--md {
  min-height: var(--touch-min);
  padding: var(--spacing-3) var(--spacing-6);
  font-size: var(--font-size-md);
  border-radius: var(--radius-md);
}

.btn--lg {
  min-height: var(--touch-target);
  padding: var(--spacing-4) var(--spacing-8);
  font-size: var(--font-size-lg);
  border-radius: var(--radius-lg);
}

.btn--kiosk {
  min-height: var(--touch-large);
  min-width: 200px;
  padding: 20px 48px;
  font-size: var(--font-size-lg);
  font-weight: 700;
  border-radius: var(--radius-lg);
}

/* 색상 */
.btn--primary {
  background: var(--color-primary-500);
  color: var(--color-gray-0);
}

.btn--primary:hover:not(.btn--disabled) {
  background: var(--color-primary-700);
}

.btn--primary:active:not(.btn--disabled) {
  background: var(--color-primary-900);
}

.btn--secondary {
  background: var(--color-gray-0);
  color: var(--color-primary-500);
  border: 2px solid var(--color-primary-100);
}

.btn--secondary:hover:not(.btn--disabled) {
  background: var(--color-primary-50);
  border-color: var(--color-primary-500);
}

.btn--secondary:active:not(.btn--disabled) {
  background: var(--color-primary-100);
}

.btn--ghost {
  background: transparent;
  color: var(--color-primary-500);
}

.btn--ghost:hover:not(.btn--disabled) {
  background: var(--color-primary-50);
}

.btn--ghost:active:not(.btn--disabled) {
  background: var(--color-primary-100);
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
