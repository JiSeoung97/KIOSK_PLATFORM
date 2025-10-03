<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

let selectLang = ref('ko')
const props = defineProps({
  kiosk: {
    type: Number,
    default: 2,
  },
})
let resetTimer = null
let QRImg = computed(() => {
  return `/images/QRCards/${props.kiosk}_${selectLang.value}.svg`
})
const selectLanguage = (lang) => {
  selectLang.value = lang
}
const resetToKorean = () => {
  selectLang.value = 'ko'
}
const resetInactitivityTimer = () => {
  clearTimeout(resetTimer)
  resetTimer = setTimeout(resetToKorean, 60000) // 60초 후 한국어로 언어 변경
}
onMounted(() => {
  // 전체 화면에서 터치 or 클릭 이벤트 감지
  window.addEventListener('touchstart', resetInactitivityTimer)
  window.addEventListener('click', resetInactitivityTimer)
  resetInactitivityTimer() // 초기 타이머 시작
})
onUnmounted(() => {
  clearTimeout(resetTimer)
  window.removeEventListener('touchstart', resetInactivityTimer)
  window.removeEventListener('click', resetInactivityTimer)
})
</script>
<template>
  <div class="congestion contents">
    <div id="congestionSign">
      <div>
        <span> 출국장<br />혼잡도 </span>
        <div>
          <p>Departure Hall Congestion</p>
          <p>出境大厅拥堵情况</p>
          <p>出国審査場の混雑状況</p>
        </div>
      </div>
    </div>
    <div id="QRMenu">
      <div class="korean language" @click="selectLanguage('ko')">
        <div id="korean" :class="{ select: selectLang === 'ko' }">한국어 · Global</div>
      </div>
      <div class="language-divider">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="43"
          viewBox="0 0 25 43"
          fill="none"
        >
          <path d="M13 0V42.0232" stroke="#B3B3B3" stroke-width="2.21175" />
        </svg>
      </div>
      <div
        id="chinese"
        class="language"
        :class="{ select: selectLang === 'zh' }"
        @click="selectLanguage('zh')"
      >
        <div :class="{ select: selectLang === 'zh' }">简体中文</div>
      </div>
      <div class="language-divider">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="25"
          height="43"
          viewBox="0 0 25 43"
          fill="none"
        >
          <path d="M13 0V42.0232" stroke="#B3B3B3" stroke-width="2.21175" />
        </svg>
      </div>
      <div id="japan" class="language" @click="selectLanguage('ja')">
        <div :class="{ select: selectLang === 'ja' }">日本語</div>
      </div>
    </div>
    <!-- <img id="congestionQRImg" :src="QRImg" alt="no img" /> -->
    <img id="congestionQRImg" :src="QRImg" alt="no img" />
  </div>
</template>
<style scoped>
.congestion {
  display: flex;
  width: 52.875rem;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 3rem 1.125rem;
  border-radius: 4rem;
  background: #fff;
  box-shadow: 0 0 32px 0 rgba(0, 0, 0, 0.1);
}
#congestionSign {
  display: flex;
  width: 758px;
  padding: 34px 28px;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 34px;
  border-radius: 32.668px;
  background: #295ba7;
}
#congestionSign > div > span {
  color: #fff;
  text-align: center;
  font-family: 'Pretendard Variable';
  font-size: 52px;
  font-style: normal;
  font-weight: 700;
  line-height: 68px; /* 130.769% */
  letter-spacing: -1.56px;
}
#congestionSign > div > div > p {
  color: #fff;
  font-size: 1.82407rem;
  font-style: normal;
  font-weight: 600;
  margin: 0px;
}
#congestionSign > div > div {
  display: flex;
  flex-direction: column;
  gap: 15.2px;
}
#congestionSign > div {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 46px;
}
#QRMenu {
  width: 768px;
  height: 88px;
  margin-top: 26px;
  display: flex;
  flex-direction: row;
  align-items: center;
  /* justify-content: space-between; */
  justify-content: space-around;
}
/* .korean {
  display: flex;
  padding: 20px 29px 19px 28.199px;
} */
#korean {
  display: flex;
  /* width: 250px; */
  height: 48px;
}
.language > div.select {
  color: #212122;
  border-bottom: 3px solid #212122;
}
#congestionQRImg {
  width: 50.625rem;
  height: 69.3125rem;
  margin-top: 2.19rem;
}
.language {
  display: flex;
  color: #b3b3b3;
  text-align: center;
  height: 88px;
  /* width: 210px; */
  font-family: 'Pretendard Variable';
  font-size: 35px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  padding: 20px 38px;
  white-space: nowrap;
  align-items: center;
  justify-content: center; /* 텍스트 중앙 정렬 */
  flex-shrink: 0; /* 공간이 부족할 때 요소가 찌그러지는 것을 방지 */
}
.language > div {
  display: flex;
  /* width: 157px; */
  height: 48px;
  text-align: center;
  align-items: center;
  justify-content: center;
}
.language-divider {
  color: #b3b3b3;
  width: 1.5rem;
  height: 2.625rem;
}
</style>
