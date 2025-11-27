<script setup lang="ts">
import { ILocation } from 'dabeeomaps/dist/src/model/map/ILocation'
import { computed } from 'vue'

enum DIRECTION_EN_TYPE {
  STRAIGHT = 'STRAIGHT',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
  UTURN = 'UTURN',
}

const props = defineProps<{
  route: ILocation
}>()

const routeInfo = computed(() => {
  const distance = Math.round(props.route.distance) / 100
  let findRoute: string = ''
  if (props.route.direction == DIRECTION_EN_TYPE.STRAIGHT) {
    findRoute = '직진'
  } else if (props.route.direction == DIRECTION_EN_TYPE.LEFT) {
    findRoute = '좌회전'
  } else if (props.route.direction == DIRECTION_EN_TYPE.RIGHT) {
    findRoute = '우회전'
  } else if (props.route.direction == DIRECTION_EN_TYPE.UTURN) {
    findRoute = '유턴'
  }
  return `${findRoute}하여 ${distance}m 이동`
})

const routeImg = () => {
  if (props.route.direction == DIRECTION_EN_TYPE.STRAIGHT) {
    return '/src/assets/images/straight.svg'
  } else if (props.route.direction == DIRECTION_EN_TYPE.LEFT) {
    return '/src/assets/images/turnLeft.svg'
  } else if (props.route.direction == DIRECTION_EN_TYPE.RIGHT) {
    return '/src/assets/images/turnRight.svg'
  } else if (props.route.direction == DIRECTION_EN_TYPE.UTURN) {
    return '/src/assets/images/uTurn.svg'
  }
}
</script>
<template>
  <div class="route-card-box">
    <div class="route-box">
      <img :src="routeImg()" class="route-img" />
    </div>
    <div class="route-info">{{ routeInfo }}</div>
  </div>
</template>
<style scoped>
.route-card-box {
  display: flex;
  flex-direction: row;
  height: 92px;
  width: 100%;
  align-items: center;
}
.route-img {
  display: flex;
  width: 32px;
  height: 32px;
  margin-left: 30px;
}
.route-info {
  display: flex;
  margin-left: 30px;
  font-size: 20px;
  font-weight: 500;
  color: var(--gray-600);
}
</style>
