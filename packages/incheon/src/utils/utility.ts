export const congestionColor = (congestion: string): string => {
  let color: string
  switch (congestion) {
    case 'low':
      color = '#32a1ff'
      break
    case 'medium':
      color = '#00c73c'
      break
    case 'high':
      color = '#ff823f'
      break
    case 'veryhigh':
      color = '#ff5959'
      break
    default:
      color = '#32a1ff'
  }

  return color
}

export const openTime = (): boolean => {
  let date = new Date()
  const hour = Number(date.getHours())
  const minute = Number(date.getMinutes())
  const nowTime = hour * 60 + minute
  if (
    nowTime >= 60 * 6 + 30 && // 1출국장 open Time AM 6:30
    nowTime <= 60 * 9 + 30 // 1출국장 close Time AM 9:30
  ) {
    return true
  } else {
    return false
  }
}
