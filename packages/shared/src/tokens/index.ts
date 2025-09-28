/**
 * @kiosk/shared Design Tokens
 * 키오스크 플랫폼 공통 디자인 토큰
 */

export const tokens = {
  // 1. Colors
  colors: {
    primary: {
      50: "#E6F2FF",
      100: "#CCE5FF",
      500: "#0054A6", // 인천공항 기본 블루
      900: "#001A33",
    },
    semantic: {
      success: "#28A745",
      warning: "#FFC107",
      error: "#DC3545",
      info: "#17A2B8",
    },
    gray: {
      0: "#FFFFFF",
      100: "#F1F3F5",
      500: "#ADB5BD",
      900: "#212529",
      1000: "#000000",
    },
  },

  // 2. Typography
  typography: {
    fontFamily: {
      primary: "'Pretendard', -apple-system, sans-serif",
    },
    fontSize: {
      sm: "16px",
      md: "20px",
      lg: "28px",
      xl: "36px",
      "2xl": "48px",
      kiosk: "64px", // 키오스크 특대
    },
    fontWeight: {
      regular: 400,
      medium: 500,
      bold: 700,
    },
  },

  // 3. Spacing (8px 기반)
  spacing: {
    0: "0px",
    1: "4px",
    2: "8px",
    3: "12px",
    4: "16px",
    6: "24px",
    8: "32px",
    12: "48px",
    16: "64px",
  },

  // 4. Border Radius
  borderRadius: {
    sm: "4px",
    md: "12px",
    lg: "20px",
    xl: "28px",
    full: "9999px",
  },

  // 5. Touch Areas (키오스크 특화)
  touch: {
    minSize: "44px", // 최소값
    targetSize: "60px", // 키오스크 권장
    largeSize: "80px", // 중요 버튼
  },
};
