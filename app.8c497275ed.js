if(!getComputedStyle(document.documentElement).getPropertyValue('--fs'))throw new Error('style');(function(){var e=document.getElementById('h0s');if(e)e.remove()})();/* =========================================================
   서버 연결 (Apps Script) — 미리보기에서는 예시 데이터 사용
   ========================================================= */
/* ===== 브랜드 ===== */
var APP_NAME = 'HERE';                       // 앱 이름 (바꾸려면 여기만)
var APP_SUB = '목민교회 고등부';
// 목민교회 교단 시그니처 (CI 매뉴얼 원본 벡터, 변형 금지) — 앱 맨 아래에만 사용
var SIG_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310.34 76.63"><path fill="#1475bc" d="M244.46 65.74L281.59 65.74C281.59 24.5 240.88 8.54 240.88 8.54L240.88 62.06C240.88 62.06 240.7 65.74 244.46 65.74"/><path fill="#ffffff" d="M268.49 44.64L268.49 42.25L261.17 42.25C260.27 42.25 259.82 41.7 259.82 40.89L259.82 34.37L257.07 34.37L257.07 40.89C257.07 41.67 256.58 42.25 255.72 42.25L248.39 42.25L248.39 44.64L255.72 45.04C256.41 45.07 257.07 45.52 257.07 46.38L257.07 65.81L259.82 65.81L259.82 46.38C259.82 45.58 260.41 45.09 261.17 45.04L268.49 44.64"/><path fill="#00b9f2" d="M294.05 8.54C294.05 8.54 279.22 14.35 267.46 28.03C269.18 30.02 270.82 32.18 272.35 34.51C279.03 29.54 287.73 26.23 294.05 24.28L294.05 8.54"/><path fill="#f7941d" d="M302.43 37.14L302.43 22.07C302.43 22.07 284.22 25.69 272.35 34.51C274.31 37.51 276.07 40.79 277.52 44.37C285.83 40.56 295.7 38.33 302.43 37.14"/><path fill="#b2d234" d="M277.52 44.37C280.03 50.57 281.59 57.67 281.59 65.74L306.6 65.74C310.34 65.74 310.32 62.06 310.32 62.06L310.32 35.99C310.32 35.99 291.66 37.88 277.52 44.37"/><path fill="#231f20" d="M76.77 32.25h15.96v6.01h-15.96zM87.09 41.91L98.28 41.91L98.28 28.59L70.87 28.59L70.87 38.92C70.87 40.64 72.15 41.9 73.98 41.9L81.53 41.91L81.53 45.62L67.86 45.62L67.86 49.27L100.8 49.27L100.8 45.62L87.09 45.62L87.09 41.91"/><path fill="#231f20" d="M133.26 27.38h5.56v26.25h-5.56z"/><path fill="#231f20" d="M119.47 51.76L113.95 51.76L113.95 62.78C113.95 64.5 115.23 65.76 117.07 65.76L139.42 65.77L139.42 62.12L119.47 62.12L119.47 51.76"/><path fill="#231f20" d="M113.49 32.28h7.84v11.65h-7.84zM126.89 47.58L126.89 28.6L107.97 28.6L107.97 44.59C107.97 46.31 109.25 47.57 111.09 47.58L126.89 47.58"/><path fill="#231f20" d="M193.16 35.12C193.82 34.26 194.81 33.84 195.78 33.84C196.74 33.84 197.74 34.26 198.4 35.12C199.13 36.05 199.62 37.66 199.59 39.29C199.62 40.92 199.13 42.53 198.4 43.47C197.74 44.33 196.74 44.75 195.78 44.75C194.81 44.75 193.82 44.33 193.16 43.47C192.43 42.53 191.94 40.92 191.97 39.29C191.94 37.66 192.43 36.05 193.16 35.12M211.1 27.38L211.1 52.14C210.56 52.51 208.76 53.55 205.47 53.55L198.58 53.55L198.58 48.03C200.04 47.67 201.21 47.12 201.8 46.69C204.33 44.87 205.27 42.09 205.25 39.77C205.22 37.71 204.51 35.29 202.57 33.5L206.91 33.5L206.91 29.82L198.58 29.82L198.58 26.11L193.02 26.11L193.02 29.82L184.79 29.82L184.79 33.5L188.99 33.5C187.05 35.29 186.34 37.71 186.32 39.77C186.29 42.09 187.23 44.87 189.76 46.69C190.36 47.12 191.54 47.68 193.02 48.03L193.02 53.55L184.43 53.55L184.43 57.2C184.43 57.2 202.78 57.2 205.39 57.2C208.42 57.2 210.51 56.12 211.1 55.77L211.1 66.38L216.66 66.38L216.66 27.38L211.1 27.38"/><path fill="#231f20" d="M70.86 56.6L92.25 56.6L92.25 66.38L97.78 66.38L97.78 52.96L70.86 52.95L70.86 56.6"/><path fill="#231f20" d="M176.31 51.11L176.31 28.6L147.76 28.59L147.76 32.25L170.97 32.25L170.97 51.75C170.97 56.56 169.76 58.89 169.22 59.68L166.09 59.68L166.09 42.01L160.72 42.01L160.72 59.68L156.49 59.68L156.49 42.01L151.12 42.01L151.12 59.68L145.75 59.68L145.75 63.33L178.69 63.33L178.69 59.68L174.39 59.68C174.97 58.88 176.31 56.45 176.31 51.11"/><path fill="#231f20" d="M78.19 9.2L78.19 13.09L76.99 13.09L76.99 9.2L75.46 9.2L75.46 17.03C75.15 17.14 74.44 17.32 73.04 17.32L71.34 17.32L71.34 10.95L74.04 10.95L74.04 9.57L69.81 9.57L69.81 9.57L69.81 18.7L73.09 18.7C74.45 18.7 75.15 18.52 75.46 18.41L75.46 21.87L76.99 21.87L76.99 14.47L78.19 14.47L78.19 21.87L79.71 21.87L79.71 9.2L78.19 9.2"/><path fill="#231f20" d="M148.84 19.51L148.84 17.02L152.83 17.02L152.83 15.64L145.05 15.64L145.05 13.87L152.63 13.87L152.63 9.39L143.53 9.39L143.53 10.78L151.11 10.78L151.11 12.48L143.53 12.48L143.53 17.02L147.32 17.02L147.32 19.51L142.73 19.51L142.73 20.89L153.43 20.89L153.43 19.51L148.84 19.51"/><path fill="#231f20" d="M117.16 16.6L106.52 16.6L106.52 17.99L111.06 17.99L111.06 21.87L112.59 21.87L112.59 17.99L117.16 17.99L117.16 16.6"/><path fill="#231f20" d="M111.82 11.7C112.64 12.73 114.45 14.03 116.68 14.55L117.07 13.3C114.44 12.51 112.68 11.1 112.68 9.41L112.68 9.19L110.97 9.19L110.97 9.41C110.97 11.1 109.21 12.51 106.58 13.3L106.97 14.55C109.2 14.03 111.01 12.73 111.82 11.7"/><path fill="#231f20" d="M102.86 9.2h1.53v12.67h-1.53z"/><path fill="#231f20" d="M99.58 14.84C99.6 14.58 99.61 14.3 99.61 14.01C99.61 13.68 99.6 13.37 99.57 13.07L100.48 13.07L100.48 14.84L99.58 14.84M96.76 17.41C95.97 17.41 95.52 15.96 95.52 14.01C95.52 12.07 95.97 10.61 96.76 10.61C97.55 10.61 98 12.07 98 14.01C98 15.96 97.55 17.41 96.76 17.41M100.48 11.68L99.36 11.68C98.95 10.06 98.05 9.19 96.76 9.19C94.95 9.19 93.91 10.88 93.91 14.01C93.91 17.15 94.95 18.84 96.76 18.84C98.08 18.84 98.99 17.93 99.39 16.23L100.48 16.23L100.48 21.87L102 21.87L102 9.2L100.48 9.2L100.48 11.68"/><path fill="#231f20" d="M140.26 11.48L140.26 9.2L138.74 9.2L138.74 15.55L140.26 15.55L140.26 12.87L141.85 12.87L141.85 11.48L140.26 11.48"/><path fill="#231f20" d="M136.34 20.47C134.79 20.47 133.91 19.67 133.91 18.69C133.91 17.7 134.79 16.9 136.34 16.9C137.89 16.9 138.77 17.7 138.77 18.69C138.77 19.67 137.89 20.47 136.34 20.47M136.34 15.5C133.79 15.5 132.33 16.93 132.33 18.69C132.33 20.44 133.79 21.87 136.34 21.87C138.9 21.87 140.35 20.44 140.35 18.69C140.35 16.93 138.9 15.5 136.34 15.5"/><path fill="#231f20" d="M133.99 12.78C134.45 13.55 135.37 14.55 137.06 15.25L137.65 14C135.56 13.11 134.99 11.7 134.84 10.77L137.23 10.77L137.23 9.39L130.75 9.39L130.75 10.77L133.14 10.77C133 11.69 132.45 13.05 130.32 14L130.91 15.25C132.6 14.55 133.52 13.55 133.99 12.78"/><path fill="#231f20" d="M91.24 11.73L91.24 9.2L89.72 9.2L89.72 17.75L91.24 17.75L91.24 13.12L92.83 13.12L92.83 11.73L91.24 11.73"/><path fill="#231f20" d="M84.24 16.73L82.72 16.73L82.72 21.48L91.45 21.48L91.45 20.09L84.24 20.09L84.24 16.73"/><path fill="#231f20" d="M84.98 14.63C84.23 14.63 83.63 13.95 83.63 13.12C83.63 12.28 84.23 11.6 84.98 11.6C85.72 11.6 86.32 12.28 86.32 13.12C86.32 13.95 85.72 14.63 84.98 14.63M84.97 16C86.67 16 87.88 14.71 87.88 13.12C87.88 12.46 87.67 11.85 87.31 11.37L88.38 11.37L88.38 9.99L85.79 9.99L85.79 8.81L84.17 8.81L84.17 9.99L81.57 9.99L81.57 11.37L82.64 11.37C82.28 11.85 82.07 12.46 82.07 13.12C82.07 14.71 83.28 16 84.97 16"/><path fill="#231f20" d="M157.02 13.12C157.02 12.28 157.65 11.6 158.43 11.6C159.2 11.6 159.84 12.28 159.84 13.12C159.84 13.95 159.2 14.64 158.43 14.64C157.65 14.64 157.02 13.95 157.02 13.12M163.5 9.2L163.5 17.02C163.07 17.13 162.18 17.32 160.74 17.32L159.24 17.32L159.24 15.9C160.53 15.57 161.4 14.45 161.4 13.12C161.4 12.46 161.18 11.85 160.81 11.37L161.94 11.37L161.94 9.99L159.21 9.99L159.21 8.81L157.59 8.81L157.59 9.99L154.92 9.99L154.92 11.37L156.04 11.37C155.67 11.85 155.46 12.46 155.46 13.12C155.46 14.45 156.32 15.57 157.62 15.9L157.62 17.32L154.92 17.32L154.92 18.7L160.8 18.7C162.18 18.7 163.07 18.52 163.5 18.4L163.5 21.87L165.02 21.87L165.02 9.2L163.5 9.2"/><path fill="#231f20" d="M127.83 19.51C127.99 18.96 128.26 17.8 128.26 16.1L128.26 9.57L118.96 9.57L118.96 10.95L126.74 10.95L126.74 16.18C126.74 17.69 126.45 18.93 126.29 19.51L124.87 19.51L124.87 14.47L123.35 14.47L123.35 19.51L121.67 19.51L121.67 14.47L120.14 14.47L120.14 19.51L118.36 19.51L118.36 20.89L129.05 20.89L129.05 19.51L127.83 19.51"/><path fill="#231f20" d="M49.35 8.83C49.18 9.86 48.54 10.48 47.62 10.52C47.62 10.52 47.47 10.52 47.4 10.52C47.12 10.5 46.87 10.36 46.7 10.12C46.59 9.97 46.52 9.79 46.48 9.6L48.21 9.43L48.25 9.35C48.25 9.35 48.47 9.03 48.52 8.69C48.55 8.42 48.47 8.12 48.3 7.9C48.13 7.71 47.9 7.58 47.65 7.57C47.58 7.57 47.47 7.57 47.35 7.59L46.08 7.77C46.65 7.29 47.23 6.98 47.82 6.83C47.86 6.82 47.99 6.79 48.12 6.79C48.48 6.79 48.77 6.91 48.99 7.15C49.33 7.51 49.47 8.16 49.35 8.83M46.53 8.88C46.63 8.55 46.91 8.02 47.42 7.93C47.42 7.93 47.54 7.9 47.63 7.92C47.78 7.93 47.92 8 48.03 8.12C48.14 8.27 48.2 8.46 48.17 8.64C48.14 8.82 48.05 9 48 9.1L46.47 9.26C46.47 9.13 46.5 9 46.53 8.88M45.64 8.18L46.58 8.05C46.4 8.26 46.27 8.52 46.2 8.78C46.04 9.34 46.12 9.91 46.42 10.32C46.5 10.44 46.59 10.53 46.69 10.61L43.69 10.91C44.29 9.79 44.94 8.88 45.64 8.18M42.64 12.3C41.13 15.92 40.51 20.35 40.9 24.78C41.37 30 42.24 36.16 42.4 37.08C43.95 45.91 43.76 53.32 41.82 59.73C40.27 64.84 39.19 65.54 37.73 65.65C37.31 65.69 36.94 65.46 36.67 65.09C36.6 65 36.54 64.9 36.49 64.8L38.29 64.52C39.16 64.39 39.55 63.91 39.72 63.26C39.89 62.64 39.8 62.04 39.48 61.6C39.24 61.28 38.91 61.09 38.54 61.07C38.45 61.06 38.25 61.08 38 61.1L4.57 65.2C5.08 64.37 6.47 61.91 7.71 58.02C8.61 55.19 9.25 52.16 9.61 49.02C10.06 45.1 10.08 41 9.67 36.83C9.54 35.58 9.34 34.4 8.86 31.55C8.75 30.9 8.63 30.16 8.49 29.32C7.65 24.23 7.68 20.51 8.58 17.58C9.4 14.92 10.94 12.9 13.57 11.04C14.82 10.16 16.58 9.62 18.83 9.43C24.41 8.94 41.87 7.35 46.7 6.92C45.2 7.78 43.73 9.69 42.64 12.3M4.69 69.77C3.96 69.85 3.27 69.88 2.81 69.44C2.36 69.02 2.15 68.42 2.2 67.71C2.32 65.91 3.83 65.59 4.16 65.59C4.19 65.59 4.33 65.58 4.33 65.58L37 61.58C36.53 61.94 36.19 62.5 36.01 63.19C35.83 63.95 35.97 64.74 36.39 65.3C36.54 65.5 36.71 65.66 36.91 65.79L4.69 69.77M38.29 64.17C37.93 64.19 37.73 63.76 37.75 63.38C37.76 62.93 38.07 62.58 38.07 62.58C38.07 62.58 38.22 62.38 38.35 62.26C38.36 62.25 38.39 62.22 38.33 62.23C38.27 62.24 36.69 62.45 36.69 62.45C37.02 61.91 37.51 61.54 38.08 61.44L38.29 61.41C38.37 61.41 38.44 61.41 38.52 61.41C38.78 61.42 39.02 61.57 39.2 61.81C39.45 62.15 39.52 62.66 39.38 63.16C39.28 63.55 38.94 64.15 38.29 64.17M36.35 63.27C36.39 63.12 36.43 62.97 36.5 62.83L37.59 62.68C37.49 62.86 37.41 63.1 37.4 63.37C37.39 63.69 37.5 64.03 37.71 64.26L36.36 64.46C36.26 64.09 36.25 63.68 36.35 63.27M49.25 6.91C48.92 6.56 48.47 6.4 47.92 6.46C47.69 6.48 25.26 8.52 18.8 9.08C16.46 9.28 14.69 9.83 13.37 10.76C10.68 12.66 9.1 14.74 8.24 17.48C7.33 20.46 7.29 24.23 8.15 29.37C8.29 30.21 8.41 30.95 8.52 31.6C9 34.44 9.19 35.62 9.32 36.87C10.26 46.24 8.78 53.48 7.38 57.9C6.01 62.24 4.43 64.79 4.13 65.24C3.69 65.26 1.99 65.65 1.85 67.68C1.8 68.5 2.05 69.2 2.57 69.69C3.03 70.12 3.46 70.21 4.73 70.11C4.73 70.11 37.83 66.02 37.88 66.01C39.59 65.81 40.59 64.99 42.15 59.83C44.11 53.37 44.3 45.91 42.74 37.02C42.58 36.11 41.71 29.95 41.25 24.75C40.86 20.38 41.47 16.01 42.97 12.44C43.13 12.03 43.31 11.64 43.5 11.27L47.63 10.87C48.72 10.78 49.49 10.08 49.7 8.89C49.83 8.1 49.67 7.36 49.25 6.91"/><path fill="#00a56a" d="M49.35 8.83C49.18 9.86 48.54 10.48 47.62 10.52C47.62 10.52 47.47 10.52 47.4 10.52C47.12 10.5 46.87 10.36 46.7 10.12C46.59 9.97 46.52 9.79 46.48 9.6L48.21 9.43L48.25 9.35C48.25 9.35 48.47 9.03 48.52 8.69C48.55 8.42 48.47 8.12 48.3 7.9C48.13 7.71 47.9 7.58 47.65 7.57C47.58 7.57 47.47 7.57 47.35 7.59L46.08 7.77C46.65 7.29 47.23 6.98 47.82 6.83C47.86 6.82 47.99 6.79 48.12 6.79C48.48 6.79 48.77 6.91 48.99 7.15C49.33 7.51 49.47 8.16 49.35 8.83M46.53 8.88C46.63 8.55 46.91 8.02 47.42 7.93C47.42 7.93 47.54 7.9 47.63 7.92C47.78 7.93 47.92 8 48.03 8.12C48.14 8.27 48.2 8.46 48.17 8.64C48.14 8.82 48.05 9 48 9.1L46.47 9.26C46.47 9.13 46.5 9 46.53 8.88M45.64 8.18L46.58 8.05C46.4 8.26 46.27 8.52 46.2 8.78C46.04 9.34 46.12 9.91 46.42 10.32C46.5 10.44 46.59 10.53 46.69 10.61L43.69 10.91C44.29 9.79 44.94 8.88 45.64 8.18M42.64 12.3C41.13 15.92 40.51 20.35 40.9 24.78C41.37 30 42.24 36.16 42.4 37.08C43.95 45.91 43.76 53.32 41.82 59.73C40.27 64.84 39.19 65.54 37.73 65.65C37.31 65.69 36.94 65.46 36.67 65.09C36.6 65 36.54 64.9 36.49 64.8L38.29 64.52C39.16 64.39 39.55 63.91 39.72 63.26C39.89 62.64 39.8 62.04 39.48 61.6C39.24 61.28 38.91 61.09 38.54 61.07C38.45 61.06 38.25 61.08 38 61.1L4.57 65.2C5.08 64.37 6.47 61.91 7.71 58.02C8.61 55.19 9.25 52.16 9.61 49.02C10.06 45.1 10.08 41 9.67 36.83C9.54 35.58 9.34 34.4 8.86 31.55C8.75 30.9 8.63 30.16 8.49 29.32C7.65 24.23 7.68 20.51 8.58 17.58C9.4 14.92 10.94 12.9 13.57 11.04C14.82 10.16 16.58 9.62 18.83 9.43C24.41 8.94 41.87 7.35 46.7 6.92C45.2 7.78 43.73 9.69 42.64 12.3M4.69 69.77C3.96 69.85 3.27 69.88 2.81 69.44C2.36 69.02 2.15 68.42 2.2 67.71C2.32 65.91 3.83 65.59 4.16 65.59C4.19 65.59 4.33 65.58 4.33 65.58L37 61.58C36.53 61.94 36.19 62.5 36.01 63.19C35.83 63.95 35.97 64.74 36.39 65.3C36.54 65.5 36.71 65.66 36.91 65.79L4.69 69.77M38.29 64.17C37.93 64.19 37.73 63.76 37.75 63.38C37.76 62.93 38.07 62.58 38.07 62.58C38.07 62.58 38.22 62.38 38.35 62.26C38.36 62.25 38.39 62.22 38.33 62.23C38.27 62.24 36.69 62.45 36.69 62.45C37.02 61.91 37.51 61.54 38.08 61.44L38.29 61.41C38.37 61.41 38.44 61.41 38.52 61.41C38.78 61.42 39.02 61.57 39.2 61.81C39.45 62.15 39.52 62.66 39.38 63.16C39.28 63.55 38.94 64.15 38.29 64.17M36.35 63.27C36.39 63.12 36.43 62.97 36.5 62.83L37.59 62.68C37.49 62.86 37.41 63.1 37.4 63.37C37.39 63.69 37.5 64.03 37.71 64.26L36.36 64.46C36.26 64.09 36.25 63.68 36.35 63.27"/><path fill="#eb2b3a" d="M31.61 19.15C31.61 20.29 30.68 21.23 29.56 21.23C28.42 21.23 27.51 20.31 27.51 19.18C27.51 18.05 28.45 16.92 29.98 17.11C29.99 16.94 30.6 0.01 30.6 0.01L18.73 0L19.59 17.05C20.84 16.84 21.9 18.01 21.9 19.12C21.91 20.19 20.98 21.15 19.88 21.15C18.76 21.15 17.69 20.19 17.69 19.08L0 17.9L0 29.62C0 29.62 17.63 28.91 17.63 28.86C17.63 27.75 18.53 26.79 19.64 26.79C20.76 26.79 21.64 27.61 21.65 28.72C21.65 29.53 20.84 30.57 19.8 30.64C19.8 30.76 18.77 76.6 18.77 76.6L30.31 76.63L29.78 30.83C28.73 30.8 27.67 29.83 27.67 28.72C27.67 27.61 28.51 26.78 29.63 26.78C30.73 26.78 31.66 27.61 31.66 28.72L49.59 29.49L49.59 18.04L31.61 19.15"/><path fill="#ffffff" d="M20.81 31.38C20.76 33.72 19.88 72.66 19.81 75.64L29.24 75.62L28.76 31.49C27.6 31.12 26.77 30 26.77 28.78C26.77 27.2 28.05 25.93 29.63 25.93C30.81 25.93 31.87 26.65 32.29 27.76L48.32 28.27L48.32 19.19L32.22 20.06C31.83 21.22 30.72 22.08 29.6 22.08L29.51 22.08C27.87 22.02 26.73 20.8 26.73 19.13C26.73 17.87 27.55 16.77 28.75 16.42C28.8 15.28 29.16 6.19 29.35 1.13L19.99 1.12L20.73 16.23C22 16.61 22.86 17.76 22.86 19.09C22.86 20.74 21.52 22.09 19.88 22.09C18.63 22.09 17.49 21.28 17.06 20.12L1.29 19.27L1.29 28.4C6.46 28.22 15.85 27.88 16.94 27.81C17.34 26.67 18.44 25.87 19.66 25.87C21.25 25.87 22.53 27.16 22.53 28.75C22.53 29.9 21.86 30.92 20.81 31.38M19.46 75.99L19.46 75.81C19.5 74 20.47 31.37 20.47 31.25L20.48 31.14L20.58 31.1C21.56 30.72 22.19 29.79 22.19 28.75C22.19 27.35 21.05 26.22 19.66 26.22C18.56 26.22 17.57 26.95 17.25 28C17.23 28.14 17.1 28.15 16.91 28.16C16.79 28.17 16.62 28.18 16.4 28.19C15.98 28.2 15.38 28.23 14.59 28.27C13.26 28.32 11.42 28.38 9.1 28.47C5.15 28.61 1.16 28.75 1.12 28.76L0.94 28.76L0.94 18.9L17.31 19.79L17.35 19.9C17.7 20.98 18.74 21.73 19.88 21.73C21.33 21.73 22.52 20.55 22.52 19.09C22.52 17.88 21.7 16.83 20.52 16.53L20.4 16.49L19.63 0.78L29.71 0.79L29.71 0.97C29.65 2.54 29.11 16.4 29.08 16.57L29.08 16.69L28.96 16.72C27.85 16.99 27.08 17.98 27.08 19.13C27.08 20.86 28.3 21.69 29.52 21.73L29.6 21.73C30.74 21.73 31.66 20.75 31.93 19.84L31.97 19.73L48.67 18.83L48.67 28.63L32.04 28.1L32 27.98C31.66 26.96 30.7 26.27 29.63 26.27C28.24 26.27 27.12 27.4 27.12 28.78C27.12 29.89 27.9 30.91 28.98 31.2L29.11 31.23L29.59 75.96L19.46 75.99"/></svg>';
var SIG = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SIG_SVG);
function brandName() { return esc(APP_NAME) + '<em>.</em>'; }
/** 텍스트 타이틀 (로고 이미지 없이) */
function wordmark(lg) { return '<div class="wm' + (lg ? ' lg' : '') + '"><b>' + brandName() + '</b><span class="bar"><i></i><i></i><i></i><i></i></span><small>' + esc(APP_SUB) + '</small></div>'; }
function verLine(st) { return '<div class="ver"' + (st ? ' style="' + st + '"' : '') + '><button class="vb" onclick="openAbout()" aria-label="앱 소개">' + brandName() + '</button><span>버전 ' + verText() + '</span><span class="vsep">·</span><button class="vab" onclick="openAbout()">이름의 뜻 · 앱 소개</button></div>'; }
/* ========================= 앱 소개 (HERE. 이야기) =========================
   글 형식: '# 제목' 은 칸 나눔, '> 문장' 은 강조, '- 제목: 설명 (성경 구절)' 은 항목, 그 밖의 줄은 문단.
   관리자가 고친 글은 기준 구글시트 '설정' 탭의 '앱소개' 에 저장 (비우면 기본 글). */
var ABOUT_WHO = "# 누구를 위한 앱인가요\n> 학생도 선생님도, 목민교회 고등부 모두를 위한 앱이에요.\n- 학생: 이번 주 주보와 말씀 · 찬양을 보고, 교회에 온 날 출석을 체크하고, 받은 은혜를 친구들과 나눠요.\n- 선생님: 출석 · 새신자 · 면담 · 공지를 함께 보며 한 사람 한 사람을 챙겨요.\n- 함께: 예배와 절기, 말씀과 찬양을 같은 자리에서 보며 한 공동체로 이어져요.";
var ABOUT_DEF = ABOUT_WHO + "\n\n# 이름의 뜻\n> HERE. 지금 여기 함께하시는 주님 앞에, \"저 여기 있어요\" 하고 대답하는 우리.\n- 여기요!: 출석을 부를 때 \"여기요!\" 하고 대답하는 그 한마디에서 이름을 지었어요.\n- 임마누엘: 지금 여기, 우리와 함께하시는 예수님. (마 1:23)\n- 하나님 나라: 먼 훗날이 아니라 지금 여기 임하는 하나님 나라. (눅 17:21)\n- 내가 여기 있나이다: 부르심에 응답했던 아브라함, 사무엘, 이사야처럼 출석 한 번이 주님께 드리는 작은 응답이 되기를. (창 22:1 · 삼상 3:10 · 사 6:8)\n- 네가 어디 있느냐: 하나님이 먼저 찾으셨듯, 오지 않은 친구를 먼저 찾아가는 마음. 언젠가 그 친구가 \"저 여기 있어요\" 하고 대답하기를. (창 3:9)\n- 두세 사람이 모인 곳에: 우리가 함께 모인 바로 여기에 주님이 계십니다. (마 18:20)\n- 네 자리는 여기 있어: 고등부는 언제든 돌아올 수 있는 자리. 새 친구는 반갑게 맞고, 쉬고 있는 친구의 자리는 비워 두고 기다려요.\n\n# 왜 만들었나요\n> 사역이 '일'이 아니라 '감사'가 되도록.\n- AI로 줄인 일: 출석 · 명단 · 공지 · 기록처럼 반복되는 일을 AI를 활용해 가볍게 했어요.\n- 대신할 수 없는 것에 집중: AI가 대신할 수 없는 영성과 관계, 한 영혼을 만나는 일에 마음을 쏟기 위해.\n- 양육에 집중: 교역자가 행정보다 말씀과 양육에 집중할 수 있도록 돕기 위해.\n- 이견 없는 행정: 하나의 자료를 함께 보며, 불필요한 행정과 그로 인한 오해 · 이견을 줄이기 위해.\n- 감사가 되는 사역: 맡은 일이 짐이 아니라, 함께 섬기는 기쁨과 감사가 되기 위해.";
function aboutText() {
  var t = S.boot && S.boot.about !== undefined ? S.boot.about : store('hs_about');
  t = String(t || '').trim(); if (!t) return ABOUT_DEF;
  return /모두를 위한|누구를 위한/.test(t) ? t : ABOUT_WHO + '\n\n' + t;   // 전에 고쳐 둔 글에도 '모두를 위한 앱' 소개를 먼저
}
function aboutHtml(text) {
  var secs = [], cur = { h: '', body: '' };
  var li = function (line) {
    var x = line.replace(/^-\s*/, ''), ref = '', m = x.match(/\s*\(([^()]*\d[^()]*)\)\s*$/);
    if (m) { ref = m[1]; x = x.slice(0, m.index); }
    var k = x.indexOf(': '), t = k > 0 && k < 24 ? x.slice(0, k) : '', d = k > 0 && k < 24 ? x.slice(k + 2) : x;
    return '<li><i></i><div>' + (t ? '<b>' + esc(t) + '</b>' : '') + '<span>' + esc(d) + '</span>' + (ref ? '<small>' + esc(ref) + '</small>' : '') + '</div></li>';
  };
  String(text).split(/\r?\n/).forEach(function (line) {
    line = line.trim(); if (!line) return;
    if (/^#\s*/.test(line)) { if (cur.h || cur.body) secs.push(cur); cur = { h: line.replace(/^#\s*/, ''), body: '' }; return; }
    if (/^>\s*/.test(line)) { cur.body += '<p class="ab-q">' + esc(line.replace(/^>\s*/, '')) + '</p>'; return; }
    if (/^-\s*/.test(line)) { cur.body += '<ul class="ab-ul">' + li(line) + '</ul>'; return; }
    cur.body += '<p class="ab-p">' + esc(line) + '</p>';
  });
  if (cur.h || cur.body) secs.push(cur);
  return secs.map(function (s) { return '<section class="ab-sec">' + (s.h ? '<h2>' + esc(s.h) + '</h2>' : '') + s.body.replace(/<\/ul><ul class="ab-ul">/g, '') + '</section>'; }).join('');
}
function aboutPage(inModal) {
  return '<div class="ab-hero"><div class="ab-wm">' + brandName() + '</div><p>지금, 여기.</p><small>' + esc(APP_SUB) + ' 모두의 앱</small></div>' +
    (!inModal && isAdmin() ? '<button class="btn light small ab-edit" onclick="aboutForm()">' + ic('pen') + '소개 글 고치기</button>' : '') +
    aboutHtml(aboutText()) + verLine('margin-top:1.4rem') + sigFooter();
}
function openAbout() { if (S.user && S.boot && !S.stu) go('about'); else modal(aboutPage(true)); }
function aboutForm() {
  modal('<h2>앱 소개 글 고치기</h2>' +
    '<div class="hint" style="margin-top:.3rem"><b># 제목</b> 은 칸 나누기, <b>&gt; 문장</b> 은 강조 문장, <b>- 제목: 설명 (성경 구절)</b> 은 항목이에요. 그냥 쓴 줄은 문단이 됩니다.</div>' +
    '<textarea id="ab_t" style="min-height:22rem;font-size:.9rem;line-height:1.5">' + esc(aboutText()) + '</textarea>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveAbout()">저장</button>' +
    '<button class="btn light" style="margin-top:.5rem" onclick="$(\'ab_t\').value=ABOUT_DEF">기본 글로 되돌리기</button>');
}
function saveAbout() {
  if (!needSynced()) return;
  var v = $('ab_t').value.trim(); if (v === ABOUT_DEF.trim()) v = '';
  call('saveAbout', { text: v }).then(function () { S.boot.about = v; store('hs_about', v); closeModal(); render(); toast('앱 소개를 바꿨어요'); });
}
/* ---------- 학생 정보 고치기 권한 · 정보 메모 ---------- */
/** 내가 맡은 반들 (담당반 + 반 담임교사) */
function myClassSet() {
  var o = {}, t = S.boot.teachers.filter(function (x) { return x.이름 === S.user; })[0];
  if (t && t.담당반) o[t.담당반] = 1;
  (S.boot.classes || []).forEach(function (c) { if ((c.담임교사 || '').split(/[,\s]+/).indexOf(S.user) >= 0) o[c.반] = 1; });
  return o;
}
function canEditStu(cls) { return isAdmin() || !!myClassSet()[cls || '']; }
function memoForm(sid) {
  var s = (S.params._data && S.params._data.student) || stuById(sid) || {};
  modal('<h2>정보 메모 남기기</h2><p class="muted" style="margin:.2rem 0 .5rem"><b>' + esc(s.이름 || '') + '</b> (' + cN(s.반 || '') + ') 학생의 바뀐 정보를 적어 주세요. 담임 선생님이나 담당 선생님이 확인하고 반영해요.</p>' +
    '<textarea id="im_t" placeholder="예) 연락처가 010-1234-5678 로 바뀌었대요 / 학교를 OO고로 옮겼어요" style="min-height:8rem"></textarea>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveMemo(\'' + sid + '\')">메모 남기기</button>');
}
function saveMemo(sid) {
  if (!needSynced()) return;
  var v = $('im_t').value.trim(); if (!v) { toast('내용을 써 주세요'); return; }
  call('addInfoMemo', { studentId: sid, text: v }).then(function (m) {
    if (S.params._data && S.params._data.student && S.params._data.student.ID === sid) (S.params._data.memos = S.params._data.memos || []).unshift(m);
    closeModal(); render(); toast('메모를 남겼어요. 담임 선생님께 전해져요');
  });
}
function doneMemo(id) {
  if (!needSynced()) return;
  call('doneInfoMemo', { id: id }).then(function () {
    var d = S.params._data; if (d && d.memos) d.memos.forEach(function (m) { if (m.ID === id) { m.상태 = '반영'; m.확인자 = S.user; } });
    S.boot.infoMemos = (S.boot.infoMemos || []).filter(function (m) { return m.ID !== id; });
    render(); toast('확인했어요. 고마워요');
  });
}
function memoList(memos, can) {
  var open = (memos || []).filter(function (m) { return m.상태 !== '반영'; }), done = (memos || []).filter(function (m) { return m.상태 === '반영'; });
  if (!open.length && !done.length) return '';
  return '<div class="card memo"><h3>정보 메모 ' + (open.length ? '<span class="badge w">확인 전 ' + open.length + '</span>' : '') + '</h3>' +
    open.map(function (m) {
      return '<div class="mm"><p>' + esc(m.내용) + '</p><small>' + esc(shortD(m.날짜)) + ' · ' + esc(m.작성자) + '</small>' +
        (can ? '<div class="row" style="margin-top:.4rem"><button class="btn light small" onclick="studentForm(\'' + m.학생ID + '\')">정보 고치기</button><button class="btn ok small" onclick="doneMemo(\'' + m.ID + '\')">' + ic('tick') + ' 반영했어요</button></div>' : '') + '</div>';
    }).join('') +
    (done.length ? '<p class="muted" style="margin:.4rem 0 0">반영한 메모 ' + done.length + '개' + (done[0].확인자 ? ' · 최근 ' + esc(done[0].확인자) : '') + '</p>' : '') + '</div>';
}
/** 홈: 우리 반에 확인할 정보 메모 */
function memoCard() {
  var L = S.boot.infoMemos || []; if (!L.length || isPastYear()) return '';
  return '<div class="card memo-home"><b>' + ic('pen') + ' 확인할 학생 정보 메모 ' + L.length + '개</b>' +
    L.slice(0, 3).map(function (m) { return '<button class="mmrow" onclick="go(\'student\',{id:\'' + m.학생ID + '\'})"><span><b>' + esc(m.학생) + '</b> <span class="muted">' + cN(m.반) + ' · ' + esc(m.작성자) + '</span></span><em>' + esc(m.내용) + '</em></button>'; }).join('') +
    (L.length > 3 ? '<p class="muted" style="margin:.3rem 0 0">그 밖에 ' + (L.length - 3) + '개 더 있어요</p>' : '') + '</div>';
}

/* ---------- 내 정보 고치기 (선생님 본인) ---------- */
function myInfoForm() {
  call('getDirectory').then(function (all) {
    var t = (all || []).filter(function (x) { return x.이름 === S.user; })[0] || {};
    var f = function (k, label, v, ph, type) { return '<label>' + label + '</label><input id="mi_' + k + '" type="' + (type || 'text') + '" value="' + esc(v || '') + '" placeholder="' + (ph || '') + '">'; };
    modal('<h2>내 정보 고치기</h2>' +
      f('직분', '직분', t.직분, '집사, 권사, 청년…') +
      f('연락처', '연락처', t.연락처, '010-0000-0000', 'tel') +
      '<div class="hint" style="margin-top:.35rem">로그인 번호는 연락처와 따로예요. 설정의 [내 번호 바꾸기]에서 바꿔요.</div>' +
      '<div class="row"><div>' + f('생일', '생일 (월-일)', t.생일, '03-15') + '</div><div style="flex:0 0 7rem">' + luSel('mi_양음력', t.양음력) + '</div></div>' +
      f('주소', '주소', t.주소, '적지 않아도 돼요') +
      ((t.역할들 || []).length ? '<div class="hint" style="margin-top:.6rem"><b>내가 맡은 역할</b>: ' + t.역할들.map(esc).join(' · ') + '</div>' : '') +
      '<button class="btn" style="margin-top:1rem" onclick="saveMyInfo()">저장</button>');
  });
}
function saveMyInfo() {
  if (!needSynced()) return;
  var o = {}; ['직분', '연락처', '생일', '양음력', '주소'].forEach(function (k) { o[k] = $('mi_' + k).value.trim(); });
  call('saveMyInfo', o).then(function (d) {
    if (d && d.token) { S._token = d.token; saveLogin(S.user, !!store('hs_login')); }
    var me = S.boot.teachers.filter(function (x) { return x.이름 === S.user; })[0]; if (me) me.직분 = o.직분;
    if (S.view === 'directory') S.params._data = null;
    closeModal(); render(); toast('내 정보를 고쳤어요');
  });
}
function sigFooter() { return '<div class="sig"><img src="' + SIG + '" alt="대한예수교장로회 목민교회"></div>'; }

/* ===== 아이콘 (둥근 선 + 옅은 면, 24px 격자) ===== */
var ICONS = {
  inbox: '<path d="M3.5 13.5l2.3-7.2c.3-.8 1-1.3 1.9-1.3h8.6c.9 0 1.6.5 1.9 1.3l2.3 7.2v4.3c0 1-.8 1.7-1.7 1.7H5.2c-1 0-1.7-.8-1.7-1.7z" fill="currentColor" fill-opacity=".12"/><path d="M3.5 13.5h4.6l1.3 2.2h5.2l1.3-2.2h4.6"/>',
  wrench: '<path d="M14.6 4.2a4.6 4.6 0 0 0-5.3 6L4.1 15.4a2 2 0 0 0 2.8 2.8l5.2-5.2a4.6 4.6 0 0 0 6-5.3l-2.8 2.8-2.4-.4-.4-2.4z" fill="currentColor" fill-opacity=".16"/>',
  bulb: '<path d="M8.4 14.6a6 6 0 1 1 7.2 0c-.7.6-1.1 1.3-1.1 2.1v.6h-5v-.6c0-.8-.4-1.5-1.1-2.1z" fill="currentColor" fill-opacity=".16"/><path d="M9.6 20h4.8"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  doc: '<path d="M6.5 3.5h7.3l3.7 3.7v12.1c0 .7-.5 1.2-1.2 1.2H6.5c-.7 0-1.2-.5-1.2-1.2V4.7c0-.7.5-1.2 1.2-1.2z" fill="currentColor" fill-opacity=".14"/><path d="M13.5 3.7v3.8h3.8M8.5 12h7M8.5 15.5h5"/>',
  student: '<path d="M2.5 9.4L12 5l9.5 4.4L12 13.8z" fill="currentColor" fill-opacity=".18"/><path d="M6.5 11.5v4.3c1.5 1.4 3.4 2.2 5.5 2.2s4-.8 5.5-2.2v-4.3"/><path d="M21.5 9.4v5"/>',
  usercheck: '<circle cx="9.5" cy="8" r="3.4" fill="currentColor" fill-opacity=".18"/><path d="M3.5 19.5c.7-3.3 3-5.2 6-5.2 1.3 0 2.5.3 3.4.9"/><path d="M15 17.2l2 2 4-4.2"/>',
  layers: '<path d="M12 3.5l8.5 4.3L12 12 3.5 7.8z" fill="currentColor" fill-opacity=".18"/><path d="M3.5 12.2L12 16.5l8.5-4.3"/><path d="M3.5 16.4L12 20.6l8.5-4.2"/>',
  sliders: '<path d="M4 7h9M17.4 7H20M4 17h2.6M11.4 17H20"/><circle cx="15.2" cy="7" r="2.2" fill="currentColor" fill-opacity=".18"/><circle cx="9" cy="17" r="2.2" fill="currentColor" fill-opacity=".18"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  cake: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3M12 8v3M17 8v3"/><path d="M7 4h.01M12 4h.01M17 4h.01"/>',
  pen: '<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  check: '<rect x="3.5" y="3.5" width="17" height="17" rx="6" fill="currentColor" fill-opacity=".16"/><path d="M8 12.4l2.8 2.8 5.4-5.6"/>',
  sprout: '<path d="M12 20.5v-7"/><path d="M12 13.5c.2-4.2 2.8-6.6 7.5-6.6-.1 4.4-2.9 6.6-7.5 6.6z" fill="currentColor" fill-opacity=".18"/><path d="M12 15.5c-.2-3.3-2.4-5.3-6.2-5.3.1 3.5 2.4 5.3 6.2 5.3z"/><path d="M7.5 20.5h9"/>',
  chat: '<path d="M20 11.4a7.6 7.6 0 0 1-11.2 6.7L4 19.8l1.7-4.4A7.6 7.6 0 1 1 20 11.4z" fill="currentColor" fill-opacity=".16"/><path d="M8.6 11.5h.01M12.2 11.5h.01M15.8 11.5h.01" stroke-width="2.6"/>',
  chart: '<path d="M4 20.2h16"/><rect x="5.5" y="11" width="3.4" height="6.2" rx="1.2"/><rect x="10.3" y="6.5" width="3.4" height="10.7" rx="1.2" fill="currentColor" fill-opacity=".2"/><rect x="15.1" y="13.2" width="3.4" height="4" rx="1.2"/>',
  people: '<circle cx="9" cy="8.6" r="3.3" fill="currentColor" fill-opacity=".18"/><path d="M3.4 19.2c.7-3.1 2.9-4.9 5.6-4.9s4.9 1.8 5.6 4.9"/><circle cx="17.2" cy="9.6" r="2.4"/><path d="M15.8 14.5c2.4-.3 4.3 1.2 4.9 4.1"/>',
  megaphone: '<path d="M4 10.2v3.6c0 .7.5 1.2 1.2 1.2h1.9l6.4 4.2V4.8L7.1 9H5.2C4.5 9 4 9.5 4 10.2z" fill="currentColor" fill-opacity=".16"/><path d="M17 9.2a4 4 0 0 1 0 5.6M19.4 6.8a7.4 7.4 0 0 1 0 10.4"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="4.2" fill="currentColor" fill-opacity=".14"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M12 12.6l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" stroke-width="1.6"/>',
  grid: '<rect x="3.5" y="4" width="17" height="16" rx="3.6" fill="currentColor" fill-opacity=".14"/><path d="M3.5 9.4h17M3.5 14.7h17M9.4 4v16"/>',
  back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
  next: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
  arrow: '<path d="M5 12h13.5M13 6.5l5.5 5.5-5.5 5.5"/>',
  tick: '<path d="M5.5 12.6l4 4L18.5 7.6" stroke-width="3"/>',
  book: '<path d="M5 4.5h10.5a3 3 0 0 1 3 3v12H8a3 3 0 0 1-3-3z" fill="currentColor" fill-opacity=".16"/><path d="M5 16.5a3 3 0 0 1 3-3h10.5"/><circle cx="11.5" cy="8.6" r="1.6"/>',
  org: '<rect x="9" y="3.5" width="6" height="4.5" rx="1.5" fill="currentColor" fill-opacity=".2"/><rect x="3.5" y="15.5" width="6" height="4.5" rx="1.5"/><rect x="14.5" y="15.5" width="6" height="4.5" rx="1.5"/><path d="M12 8v3.8M6.5 15.5v-3.7h11v3.7"/>',
  pray: '<path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.8a4.3 4.3 0 0 1 7.5 2.5c0 5.6-7.5 10.2-7.5 10.2z" fill="currentColor" fill-opacity=".18"/><path d="M12 3v3M10.5 4.5h3"/>',
  music: '<path d="M9 17.5V6l10-2v11.5"/><circle cx="6.5" cy="17.5" r="2.5" fill="currentColor" fill-opacity=".2"/><circle cx="16.5" cy="15.5" r="2.5"/>',
  star: '<path d="M12 3.8l2.5 5.1 5.6.8-4 4 .9 5.6-5-2.6-5 2.6.9-5.6-4-4 5.6-.8z" fill="currentColor" fill-opacity=".18"/>',
  gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
  share: '<path d="M12 3.5v11M8 7.5l4-4 4 4"/><path d="M8.5 10.5h-2a1.5 1.5 0 0 0-1.5 1.5v7a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-2"/>',
  plusapp: '<rect x="4" y="4" width="16" height="16" rx="4" fill="currentColor" fill-opacity=".16"/><path d="M12 8.5v7M8.5 12h7"/>',
  down: '<path d="M12 4.5v14M6.5 13l5.5 5.5 5.5-5.5"/>',
  coin: '<ellipse cx="12" cy="7" rx="7" ry="3" fill="currentColor" fill-opacity=".18"/><path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5"/>',
  shield: '<path d="M12 3.5l7 2.8v5.2c0 4.4-3 7.8-7 9-4-1.2-7-4.6-7-9V6.3z" fill="currentColor" fill-opacity=".16"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
  refresh: '<path d="M19 12a7 7 0 1 1-2.05-4.95M19 4.5v4h-4"/>',
  bell: '<path d="M6 8.5a6 6 0 0 1 12 0c0 6.5 2.8 8.5 2.8 8.5H3.2S6 15 6 8.5"/><path d="M10.2 20.5a2 2 0 0 0 3.6 0"/>',
  home: '<path d="M3.5 10.5L12 3.5l8.5 7"/><path d="M5.5 9v10.5a1 1 0 0 0 1 1H10v-6h4v6h3.5a1 1 0 0 0 1-1V9"/>',
  logout: '<path d="M9.5 20.5H6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h3.5"/><path d="M15.5 16.5L20 12l-4.5-4.5M20 12H9.5"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  sheet: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M4 9h16M4 14.5h16M10 9v11.5"/>',
  type: '<path d="M4.5 7V4.5h15V7M9 19.5h6M12 4.5v15"/>',
  monitor: '<rect x="3" y="4" width="18" height="12.5" rx="2.2"/><path d="M8.5 20.5h7M12 16.5v4"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c.9-3.6 3.8-5.6 7.5-5.6s6.6 2 7.5 5.6"/>',
  chatbub: '<path d="M20.5 12a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.2-4.2A8.5 8.5 0 1 1 20.5 12z"/>',
  phone: '<path d="M6.6 3.6h2.5l1.4 3.9-2 1.3a11.3 11.3 0 0 0 6.7 6.7l1.3-2 3.9 1.4v2.5a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 5.8a2 2 0 0 1 2-2.2z"/>'
};
/* ===== 디자인 고르기 (이 기기에만 저장: hs_dsg · hs_mode) ===== */
var DSG = [['orig', '오리지날', '깔끔한 기본 모습'], ['cute', '양떼목장', '귀여운 양과 그림 아이콘'], ['classic', 'Newspaper', '신문처럼 또렷하게']];
var DSG_FONT = { cute: ['https://fonts.googleapis.com/css2?family=Jua&display=swap', 'https://cdn.jsdelivr.net/gh/moonspam/NanumSquare@2.0/nanumsquareround.css'],
  classic: ['https://fonts.googleapis.com/css2?family=Noto+Serif+KR:wght@500;600;700;900&family=Playfair+Display:ital,wght@0,900;1,700&display=swap'] };
var TIC_URL = {};
function dsg() { return document.documentElement.getAttribute('data-d') || 'orig'; }
function dsgMode() { return document.documentElement.getAttribute('data-m') || 'light'; }
/** 고른 디자인에 필요한 글꼴 · 아이콘만 받음. 못 받아도 앱은 그대로 쓸 수 있음(기본 글꼴 · 기본 아이콘) */
function dsgLoad() {
  var d = dsg(), t = document.querySelector('meta[name=theme-color]');
  if (t) t.content = getComputedStyle(document.documentElement).getPropertyValue(d === 'cute' ? '--sky1' : '--bg').trim() || '#f7f8fa';
  (DSG_FONT[d] || []).forEach(function (u, i) { var id = 'df_' + d + i; if (document.getElementById(id)) return; var l = document.createElement('link'); l.id = id; l.rel = 'stylesheet'; l.href = u; document.head.appendChild(l); });
  if (d === 'orig' || (window.TICONS && TICONS[d])) return Promise.resolve();
  return new Promise(function (ok) {
    var x = document.createElement('script'); x.onload = ok; x.onerror = function () { x.remove(); ok(); };
    x.src = window.HERE_A && HERE_A[d] || (IS_GAS ? 'https://liebjesu.github.io/here/' : window.APP_API ? '' : 'pwa/') + 'icons-' + d + '.js'; document.head.appendChild(x);
  });
}
function dsgSet(d, m) {
  var e = document.documentElement; if (d) { e.setAttribute('data-d', d); store('hs_dsg', d); } if (m) { e.setAttribute('data-m', m); store('hs_mode', m); }
  var y = window.scrollY; render(); window.scrollTo(0, y); if ($('dg_first')) $('dg_first').innerHTML = dsgPick();
  dsgLoad().then(function () { if (d && d === dsg() && (!$('modal').innerHTML || $('dg_first'))) { render(); window.scrollTo(0, y); } });
}
/** 설정(선생님) · 내 정보(학생)에 나오는 고르기 */
function dsgPick() {
  dsgPre();
  var d = dsg(), m = dsgMode();
  return '<div class="dsgp"><div class="dg" role="group" aria-label="디자인">' + DSG.map(function (x) {
    return '<button class="dgb ' + x[0] + (x[0] === d ? ' on' : '') + '" aria-pressed="' + (x[0] === d) + '" onclick="dsgSet(\'' + x[0] + '\')"><i aria-hidden="true"><u>가</u></i><b>' + x[1] + '</b><small>' + x[2] + '</small></button>';
  }).join('') + '</div><div class="dm" role="group" aria-label="밝기">' + [['light', '밝게'], ['dark', '어둡게']].map(function (x) {
    return '<button class="' + (x[0] === m ? 'on' : '') + '" aria-pressed="' + (x[0] === m) + '" onclick="dsgSet(\'\',\'' + x[0] + '\')">' + x[1] + '</button>';
  }).join('') + '</div></div>';
}
/** 인쇄할 때는 원래 색으로 */
(function () {
  var e = document.documentElement, k = null;
  window.addEventListener('beforeprint', function () { k = [dsg(), dsgMode()]; e.removeAttribute('data-d'); e.removeAttribute('data-m'); });
  window.addEventListener('afterprint', function () { if (k) { e.setAttribute('data-d', k[0]); e.setAttribute('data-m', k[1]); k = null; } });
})();
/** 이미지로 저장할 때 쓰는 사본에서 디자인을 떼어, 누가 저장해도 같은 색 · 같은 글꼴로 */
function plainDoc(doc) { doc.documentElement.removeAttribute('data-d'); doc.documentElement.removeAttribute('data-m'); }
/** n = 아이콘 이름, l = 메뉴 이름(디자인에 따라 메뉴마다 다른 그림) */
function ic(n, l) {
  var d = dsg(), T = d !== 'orig' && window.TICONS && TICONS[d], k = T && (T[l] ? l : T[n] ? n : ''), x = k && T[k];
  if (x && d === 'cute' && (l || n !== 'pen')) {
    if (typeof x === 'string') return '<img class="tic" alt="" src="' + x + '">';
    if (!TIC_URL[k]) TIC_URL[k] = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + x[0] + ' ' + x[0] + '">' + x[1] + '</svg>');
    return '<img class="tic" alt="" src="' + TIC_URL[k] + '">';
  }
  if (x && d === 'classic') return '<svg class="ic tic" viewBox="0 0 ' + x[0] + ' ' + x[0] + '" fill="currentColor" aria-hidden="true">' + x[1] + '</svg>';
  return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || '') + '</svg>'; }

var IS_GAS = typeof google !== 'undefined' && google.script && google.script.run;
var S = {           // 앱 상태
  user: null, auth: null, role: '', isSuper: false, boot: null,
  view: 'home', params: {}, history: [],
  att: null, dirty: false
};

function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
/** 꼭 남겨야 하는 것(저장 대기 · 쓰던 글 · 출석): 자리가 없으면 다시 받을 수 있는 화면 자료를 비우고 한 번 더 */
function storeHard(k, v) {
  var s = JSON.stringify(v), put = function () { try { localStorage.setItem(k, s); return true; } catch (e) { return false; } };
  if (put()) return true;
  ['hs_snap', 'hs_sx', 'hs_sbl', 'hs_perf', 'hs_about'].forEach(unstore);
  if (put()) return true;
  if (!S._full) { S._full = 1; toast('휴대폰 저장 공간이 꽉 찼어요. 저장이 끝날 때까지 앱을 닫지 말아 주세요', 8000, 1); setTimeout(function () { S._full = 0; }, 60e3); }
  return false;
}
/** 목록으로 적어 둔 것 읽기: 모양이 깨졌으면 빈 목록 */
function storeL(k) { var v = k && store(k); return Array.isArray(v) ? v.filter(function (o) { return o && typeof o === 'object' && o.action && o.opId; }) : []; }
/** 묶음으로 적어 둔 것 읽기 */
function storeO(k) { var v = store(k); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; }
function unstore(k) { try { localStorage.removeItem(k); } catch (e) {} }

/* ---------- 빠른 길 (Cloudflare) ----------
   읽기 요청만 먼저 window.EDGE_API(기억해 둔 답)에 묻고, 조금이라도 이상하면 바로 원래 길(APP_API = Apps Script)로 다시 묻는다.
   저장 · 번호 로그인은 늘 원래 길. 저장한 뒤에는 /bump 로 '기억을 버리라'고 알린다.
   끄기: config.js 의 EDGE_API 를 비움(edge.ps1 -Off) · 이 기기만: 설정 → 속도 기록 */
var EDGE_READ = /^(start|boot|prefetch|get(Attendance|AttendanceRange|Stats|Student|Newcomers|Notes|Notices|Ministry|Teachers|Grace|StuApp|Report|Directory|Requests|Tab|StuCheck|FinPrev)|stu(Boot|Bulletin|People|Me|Grace))$/;
var EDGE_KEEP = /^(get|boot|prefetch|start|ai|geo|loginInfo|weekly|stu(Boot|Bulletin|People|Me|Grace)$)/;   // 자료를 바꾸지 않는 요청
var EDGE = { hold: 0, soft: 0, t: null }, EDGE_HEAD_MS = 2500, EDGE_SLOW_MS = 6000;
function edgeRest() { var r = storeO('hs_edge_rest'); return r && r.t < Date.now() + 36e5 && r.n > 0 ? r : { t: 0, n: 0 }; }   // 기기 시계가 바뀌어도 영영 쉬지 않게
function edgeReady() { return !!(window.EDGE_API && !IS_GAS && window.AbortController && S.auth && S.auth.token && !S.auth.code); }
function edgeOn(action) { return edgeReady() && EDGE_READ.test(action) && !EDGE.hold && !store('hs_edge_bump') && !store('hs_edge_off') && Date.now() > edgeRest().t; }
/** 빠른 길을 잠시 쉼: 1분 → 2분 → 4분 … 최대 30분 뒤 저절로 다시 해 봄 */
function edgeTrip() { var n = edgeRest().n + 1; EDGE.soft = 0; store('hs_edge_rest', { t: Date.now() + Math.min(30, Math.pow(2, n - 1)) * 60e3, n: n }); }
function edgePost(path, text, ms) {
  var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms);
  return fetch(window.EDGE_API + path, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: text, signal: c.signal, keepalive: path === '/bump' })
    .then(function (r) { clearTimeout(t); if (!r.ok) throw new Error('edge ' + r.status); return r; }, function (e) { clearTimeout(t); throw e; });
}
function parseRes(t) { var d = JSON.parse(t); if (!d || typeof d !== 'object' || (typeof d.ok !== 'boolean' && !d.edgeFail)) throw new Error('답이 이상함'); return { res: d, kb: t.length / 1024 }; }
/** 원래 길: Apps Script 웹앱에 직접 (text/plain 이라 CORS 사전요청 없음) */
function sendDirect(text, ms) {
  return new Promise(function (ok, no) {
    var c = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { no(new Error('늦음')); if (c) c.abort(); }, ms || 60e3);   // 답이 영영 안 오면 '잠시만요' 창에 갇히므로 끊음
    fetch(window.APP_API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: text, redirect: 'follow', signal: c ? c.signal : undefined })
      .then(function (r) { return r.text(); }).then(parseRes).then(function (x) { clearTimeout(t); ok(x); }, function (e) { clearTimeout(t); no(e); });
  });
}
/** 오래 걸리는 일은 더 기다림 */
function limMs(action) { return /^(create|weekly)/.test(action) ? 300e3 : /^ai|Img$/.test(action) ? 150e3 : 60e3; }
/** 바로 보내는 저장: 저장마다 번호표(op)를 붙여, 답이 늦거나 끊기면 같은 번호표로 다시 보냄.
 *  서버는 같은 번호표를 한 번만 저장하므로 두 번 들어가지 않음. 끝내 못 받아 다시 눌러도 같은 내용이면 같은 번호표를 씀 */
var WOP = {}, WR = { again: 15e3, gap: 1500 };
function sendSafe(action, q) {
  var sig = action + JSON.stringify(q), op = WOP[sig] = WOP[sig] || Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  var text = JSON.stringify({ auth: S.auth, action: action, p: q, op: op }), ms = limMs(action);
  return new Promise(function (ok, no) {
    var n = 0, live = 0, over = false, late, lim;
    var end = function (f, x) { if (over) return; over = true; clearTimeout(late); clearTimeout(lim); f(x); };
    var go = function () {
      if (over) return; n++; live++;
      sendDirect(text, ms).then(function (x) {
        live--; if (over) return;
        if (x.res && x.res.busy && n > 1) { if (live) return; if (n < 4) { setTimeout(go, 3000); return; } }   // 앞서 보낸 것이 아직 저장되는 중
        if (!(x.res && x.res.busy)) delete WOP[sig]; end(ok, x);
      }, function (e) { live--; if (over || live) return; if (n < 3) setTimeout(go, WR.gap * n); else end(no, e); });
    };
    late = setTimeout(function () { if (over) return; var el = $('loading'); if (el && el.classList.contains('on')) ldText('조금 늦어지고 있어요', '이어서 저장하는 중이에요'); go(); }, WR.again);
    lim = setTimeout(function () { end(no, new Error('늦음')); }, ms + 20e3);
    go();
  });
}
function send(action, p) {
  var q = {}; for (var k in p) if (!/^_(rc|fresh|st|min)$/.test(k)) q[k] = p[k];
  var plain = JSON.stringify({ auth: S.auth, action: action, p: q });
  if (EDGE_READ.test(action) && !EDGE.hold && !EDGE.t && store('hs_edge_bump')) edgeBump();   // 못 알린 저장이 남아 있으면 먼저 다시 알림
  if (!edgeOn(action)) {
    // 처음 여는 기기: 올린 화면(split.ps1)이 앱을 받는 동안 이름 목록을 미리 물어 둠 → 그 답을 한 번만 씀
    if (action === 'loginInfo' && !q.year && !q.warm && window.HERE_PRE) { var pre = HERE_PRE; window.HERE_PRE = null; return pre.then(parseRes).then(function (x) { if (!x.res.ok) throw 0; return x; }).catch(function () { return sendDirect(plain, limMs(action)); }); }
    var d = (WRITE_RE.test(action) || /^stu(Log|SaveMe|GraceSave|GraceDel)$/.test(action)) ? sendSafe(action, q) : sendDirect(plain, limMs(action));
    if (!EDGE_KEEP.test(action)) { var ks = edgeKeys(action, q), b = function () { edgeBump(ks); }; d.then(b, b); }   // 답을 못 받았어도 저장은 됐을 수 있으니 알림
    return d;
  }
  return new Promise(function (ok, no) {
    var over = false, edgeDead = false, dirErr = null, dir = false, hard = false, slow;
    var win = function (x) { if (over) return; over = true; clearTimeout(slow); ok(x); };
    var goDirect = function () {
      if (dir || over) return; dir = true;
      sendDirect(plain).then(function (x) {
        if (over) return;
        if (hard) edgeTrip(); else if (++EDGE.soft >= 3) edgeTrip();   // 원래 길은 되는데 빠른 길만 안 됨
        win(x);
      }, function (e) { dirErr = e; if (edgeDead && !over) { over = true; no(e); } });   // 둘 다 안 됨 = 인터넷 문제 → 빠른 길 탓이 아님
    };
    slow = setTimeout(goDirect, EDGE_SLOW_MS);   // 답이 늦으면 원래 길에도 물어 먼저 온 답을 씀 (읽기라서 두 번 물어도 괜찮음)
    var head = false;
    if (p._st) p._min = edgeMin(action, p);
    edgePost('/', JSON.stringify({ auth: S.auth, action: action, p: p }), EDGE_HEAD_MS)
      .then(function (r) { head = true; return r.text(); }).then(parseRes)
      .then(function (x) {
        if (x.res.edgeFail || typeof x.res.ok !== 'boolean') throw new Error('edgeFail');
        if (!over) { EDGE.soft = 0; if (edgeRest().n) unstore('hs_edge_rest'); }
        win(x);
      }).catch(function () { edgeDead = true; hard = !head; if (dirErr && !over) { over = true; no(dirErr); return; } goDirect(); });
  });
}
/** 저장했다고 빠른 길에 알림. 알릴 때까지 이 기기는 원래 길만 쓰고, 안 되면 계속 다시 알림 (앱을 다시 열어도) */
function edgeBump(keys) {
  if (!edgeReady()) return;
  var old = storeO('hs_edge_bump'), ks = (old && Array.isArray(old.k) ? old.k : []).concat(keys || []), mark = Date.now() + Math.random();
  EDGE.hold++; store('hs_edge_bump', { t: mark, k: ks }); clearTimeout(EDGE.t); EDGE.t = null;
  edgePost('/bump', JSON.stringify({ auth: S.auth }), 5000).then(function (r) { return r.json(); }).then(function (j) {
    if (!j.ok) throw new Error('bump');
    var m = storeO('hs_edge_min') || {}; if (Object.keys(m).length > 60) m = { '*': j.ep };
    ks.forEach(function (k) { m[k] = j.ep; }); store('hs_edge_min', m);
    var cur = storeO('hs_edge_bump'); if (!cur || cur.t === mark) unstore('hs_edge_bump');
    EDGE.hold--;
    if (ks.indexOf('getAttendanceRange') >= 0 || ks.indexOf('*') >= 0) { clearTimeout(EDGE.pt); EDGE.pt = setTimeout(function () { edgePrep(true); }, 15000); }   // 출석부를 새 기록으로 다시 준비
  }).catch(function () { EDGE.hold--; clearTimeout(EDGE.t); EDGE.t = setTimeout(function () { EDGE.t = null; edgeBump(); }, 20000); });
}
/** 이 저장이 바꾸는 읽기들. 이 답들은 내 저장보다 오래된 것을 받지 않음 (모르는 저장은 '*' = 모두).
 *  학생 정보의 출석 기록은 직전 답 → 1~2초 뒤 새 답으로 맞춰지므로 넣지 않음 */
function edgeKeys(action, p) {
  if (action === 'batch') { var o = {}; (p.ops || []).forEach(function (x) { edgeKeys(x.action, x.p || {}).forEach(function (k) { o[k] = 1; }); }); return Object.keys(o); }
  if (action === 'saveAttendance') return ['getAttendance:' + p.date, 'getAttendanceRange', 'getStats', 'getReport', 'start', 'prefetch'];
  if (action === 'saveTeacherAtt') return ['getTab', 'getReport', 'start', 'prefetch'];
  if (action === 'saveNote') return ['getNotes', 'getStudent', 'start', 'prefetch'];
  if (/^(save|delete)Notice$/.test(action)) return ['getNotices', 'getTab', 'start', 'prefetch'];
  if (/^(save|delete)Ministry$/.test(action)) return ['getMinistry', 'start', 'prefetch'];
  return ['*'];
}
function edgeMin(action, p) { var m = storeO('hs_edge_min') || {}; return Math.max(m['*'] || 0, m[action] || 0, m[action + ':' + p.date] || 0); }
function edgeState() {
  if (!window.EDGE_API) return '아직 연결하지 않음';
  if (store('hs_edge_off')) return '이 기기에서 끔 (원래 길로 받는 중)';
  var r = edgeRest(); if (Date.now() < r.t) return '쉬는 중 (원래 길로 받는 중 · ' + Math.ceil((r.t - Date.now()) / 60e3) + '분 뒤 다시 해 봄)';
  return store('hs_edge_bump') ? '저장을 알리는 중 (원래 길로 받는 중)' : '켜짐';
}
function edgeToggle() { if (store('hs_edge_off')) unstore('hs_edge_off'); else store('hs_edge_off', 1); unstore('hs_edge_rest'); perfView(); }

var WRITE_RE = /^(save|delete|add|create|promote|assign|bulk|fill|reply|comment|done)/;
var WAY = {};
/** 지금 누가 · 어느 해를 보고 있는지 (늦게 온 답이 다른 사람 · 다른 해 화면에 섞이지 않게) */
function whoYr() { var a = S.auth; return a ? (a.stu ? 's:' : 't:') + (a.name || '') + '|' + (a.year || (S.boot && S.boot.year) || '') : ''; }
/** onChk: 빠른 길이 조금 지난 답을 줬을 때, 화면에 쓴 뒤 최신인지 한 번 더 확인하는 일 */
function call(action, payload, quiet, onChk, again1) {
  // 전체 보기(보기 전용)로 들어온 분: 고치는 요청은 보내지 않음
  if (S.viewOnly && action !== 'savePin' && (WRITE_RE.test(action) || action === 'batch')) { if (quiet !== 'silent') toast('보기 전용이에요. 고치기는 할 수 없어요'); return Promise.reject({ error: 'view' }); }
  // 같은 저장이 아직 가는 중이면(엔터 두 번 · 두 번 누름) 한 번만 보냄
  if (!quiet && WRITE_RE.test(action) && !again1) {
    var dk = action + JSON.stringify(payload || {}); if (WAY[dk]) return WAY[dk];
    var end = function () { delete WAY[dk]; }; WAY[dk] = call(action, payload, quiet, onChk, 2); WAY[dk].then(end, end); return WAY[dk];
  }
  if (WRITE_RE.test(action) || action === 'batch') S._wseq = (S._wseq || 0) + 1;
  if (!quiet) { LD.n++; ldShow(); }
  if (quiet !== 'silent') NET++;   // 사람이 기다리는 요청 (미리 받기는 비켜 줌)
  var t0 = Date.now(), kb = 0, wantV = !!(payload && '_v' in payload), tk0 = S.auth && S.auth.token, who0 = whoYr();
  return new Promise(function (resolve, reject) {
    var left = 0, leave = function () {
      if (left) return; left = 1; if (quiet !== 'silent') NET--; if (!quiet) { LD.n--; ldShow(); }
      if (WRITE_RE.test(action) || action === 'batch') { S._wseq = (S._wseq || 0) + 1; fillDrop(edgeKeys(action, payload || {})); }
    };
    var done = function (res) {
      leave();
      // 묻고 나서 로그아웃했거나 다른 사람 · 다른 해로 바뀜 → 읽어 온 자료는 버리고, 저장 답은 권한 · 열쇠를 건드리지 않음
      if (who0 && whoYr() !== who0) { if (WRITE_RE.test(action) || action === 'batch') { if (res && res.ok) resolve(res.data); else reject(res || {}); } else reject({ stale: true }); return; }
      perfLog(action, Date.now() - t0, res && /^(hit|old)$/.test(res.edge) ? null : res && res.ms, kb, res && res.same, res && res.edge);
      if (!res || !res.ok) {
        loadFail();
        // 들어와 있는데 인증이 풀렸으면 (예: 관리자가 연락처를 바꿈) 로그인 화면으로
        // 내 번호를 정하는 사이에 옛 열쇠로 물은 것이면 새 열쇠로 한 번 더 (로그인 화면으로 보내지 않음)
        if (res && res.auth && S.user && !/^(savePin|stuPin)$/.test(action)) {
          var re = function () { if (!S.auth || S.auth.token === tk0) return false; call(action, payload, quiet, onChk).then(resolve, reject); return true; };
          if (re()) return;
          if (S._pinP) { S._pinP.then(function () { if (!re()) reject(res); }); return; }
        }
        if (res && res.temp && again1 !== 1 && (EDGE_READ.test(action) || action === 'loginInfo')) { setTimeout(function () { call(action, payload, quiet, onChk, 1).then(resolve, reject); }, 1500); return; }   // 구글이 잠깐 안 됨: 읽기는 한 번 더
        if (res && res.auth && S.user) { toast(res.error || '다시 로그인해 주세요'); logout(true, true, res.error); reject(res); return; }
        if (quiet !== 'silent') { if (WRITE_RE.test(action)) toast('저장하지 못했어요: ' + ((res && res.error) || '오류가 났어요'), 7000, 1); else toast((res && res.error) || '오류가 났어요'); } reject(res || {}); return;
      }
      if (res.role) { S.role = res.role; S.isSuper = !!res.isSuper; S.fin = !!res.fin; S.viewOnly = !!res.view; }
      if (S._pinDone && res.data) { var bb = res.data.boot || res.data; if (bb.pinNeed) bb.pinNeed = 0; }   // 방금 번호를 정했는데 그 전에 물은 답이 늦게 옴
      if (res.token && tk0) {   // 쓰던 열쇠의 날짜가 얼마 안 남아 서버가 새 열쇠를 줌 → 이 기기에 바꿔 둠
        if (S.auth && S.auth.token === tk0) {
          S.auth.token = res.token;
          if (S.auth.stu) { var sv = stuLoad(); if (sv) { sv.token = res.token; stuStore(sv); if (S.stuBl) store('hs_sbl', S.stuBl); } } else saveLogin(S.auth.name, !!store('hs_login'));
        }
      } else if (res.token) S._token = res.token;   // 번호로 들어오면 서버가 주는 로그인 열쇠
      resolve(wantV ? { same: !!res.same, ver: res.ver || '', data: res.data } : res.data);
      if (res.warn) setTimeout(function () { toast(res.warn, 7000); }, 300);   // 이 해에는 저장, 옆 해에는 못 함
      if (res.chk && onChk) setTimeout(function () { onChk(); }, 60);
    };
    var fail = function (e) { leave(); if (who0 && whoYr() !== who0) { reject({ stale: true }); return; } loadFail(); if (quiet !== 'silent') { if (WRITE_RE.test(action)) toast('저장하지 못했어요. 인터넷 연결을 확인하고 다시 눌러 주세요', 7000, 1); else toast('인터넷 연결을 확인해 주세요'); } reject(e); };
    if (IS_GAS) google.script.run.withSuccessHandler(done).withFailureHandler(fail).api(S.auth, action, payload || {});
    else if (window.APP_API) {
      var pl = payload || {};
      if (onChk) { pl = {}; for (var k in payload) pl[k] = payload[k]; pl._rc = 1; }
      send(action, pl).then(function (x) { kb = x.kb; done(x.res); }).catch(fail);
    }
    else setTimeout(function () { done(MOCK.api(S.auth, action, payload || {})); }, 250);
  });
}

/** 답이 오기 전에 다른 화면으로 갔으면, 그 답을 물어본 화면 것으로만 처리 (지금 보는 화면에 남의 자료가 들어가지 않게) */
function forP(f) {
  var P = S.params;
  return function (x) {
    if (S.params === P) return f(x);
    var now = S.params, r = render; S.params = P; render = function () {};
    try { return f(x); } finally { S.params = now; render = r; if (S.user && !$('modal').innerHTML && !typedIn()) render(); }
  };
}
/** 읽기 사본: 직전 답이 있으면 바로 use(자료)로 그리고, 뒤에서 새 답을 받아 달라졌으면 한 번 더 use.
 *  그사이 다른 화면으로 갔거나 창을 열었거나 입력 중이면 바꾸지 않음 */
function callLive(action, payload, use) {
  var P = S.params, first = '', pl = {}, use1 = use; for (var k in payload || {}) pl[k] = payload[k];
  // 답이 오기 전에 다른 화면으로 갔으면 물어본 화면의 자료로만 넣고, 지금 보는 화면은 건드리지 않음
  use = function (d) {
    if (S.params === P) return use1(d);
    var now = S.params, r = render; S.params = P; render = function () {};
    try { return use1(d); } finally { S.params = now; render = r; }
  };
  var again = function (soft) {
    var f = {}; for (var k in payload || {}) f[k] = payload[k]; if (!soft) f._fresh = 1;
    rcv(call(action, f, 'silent', soft ? function () { again(); } : null)).then(function (d) {
      var a = document.activeElement;
      if (S.params !== P || OUT.q.length || S.dirty || $('modal').innerHTML || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) || JSON.stringify(d) === first) return;
      use(d);
    }).catch(function () {});
  };
  pl._st = 1;
  // 뒤에서 미리 받아 둔 자료(FILL)가 있으면 기다리지 않고 바로 그린 뒤, 새 자료로 맞춤
  var qk = action === 'getAttendanceRange' ? 'q:' + action + JSON.stringify(payload || {}) : '', hit = qk && CACHE[qk], u0 = use, seq = S._wseq || 0;
  if (qk) use = function (d) { if (!OUT.q.length && (S._wseq || 0) === seq) CACHE[qk] = d; u0(d); };
  if (hit) { first = JSON.stringify(hit); Promise.resolve().then(function () { u0(hit); again(1); }); return; }
  call(action, pl, false, again).then(function (d) { first = JSON.stringify(d); use(d); }).catch(function () {});
}
/* ---------- 안 들어간 메뉴 미리 받기 (FILL) ----------
   첫 화면이 열린 뒤, 아직 안 열어 본 화면의 자료를 뒤에서 하나씩 받아 둠. 다른 메뉴를 보고 있어도 계속 받음.
   - 사람이 누른 요청(NET)이 있거나 저장을 보내는 중이면 비켜 줌 · 한 번에 하나씩만 (주일에 한꺼번에 몰리지 않게)
   - 여기서 받은 것은 '먼저 보여 줄 것'일 뿐: 그 화면을 열면 늘 새 자료로 한 번 더 맞춤
   - 저장하면 그 저장이 바꾸는 자료는 버리고(fillDrop) 다시 받음 */
var FILL = { on: 0, t: null, bad: 0 }, NET = 0;
function fillList() {
  var L = [], sun = yearSunday(), hc = homeClass(), rp = rpDate({}), miss = function (k) { return !CACHE[k]; };
  Object.keys(CACHE).forEach(function (k) { if (k.indexOf('q:') === 0 && ['4주', '12주', '올해'].every(function (x) { return k !== 'q:getAttendanceRange' + JSON.stringify(sheetRange(x)); })) delete CACHE[k]; });   // 지난 날짜로 받아 둔 것
  // 처음 한꺼번에 받을 때(prefetch) 빠진 메뉴가 있으면 그것부터
  ['notices', 'ministry', 'newcomers', 'notes', 'stats', 'bulletin', 'worship', 'prayer', 'directory', 'org', 'officers', 'tatt', 'requests', 'finance'].forEach(function (v) { var sp = loadSpec(v, {}); if (sp && miss(sp.key)) L.push([sp.action, sp.payload, function (d) { if (!CACHE[sp.key]) CACHE[sp.key] = d; }]); });
  ['4주', '12주', '올해'].forEach(function (x) { var rg = sheetRange(x), k = 'q:getAttendanceRange' + JSON.stringify(rg); if (miss(k)) L.push(['getAttendanceRange', rg, function (d) { CACHE[k] = d; }]); });
  if (miss('report:' + rp)) L.push(['getReport', { date: rp }, function (d) { CACHE['report:' + rp] = d; }]);
  var old = function (d) { [7, 14].forEach(function (n) { var x = addDays(d, -n); if (!(S.GR || {})[x]) L.push(['getGrace', { date: x }, function (g) { if (!(S.GR || {})[x]) grPut(g); }]); }); };
  if (S.grace) old(S.grace.date); else L.push(['getGrace', {}, function (d) { if (!S.grace) grPut(d, 1); old(d.date); }]);
  [1, 2, 3].forEach(function (n) { var d = addDays(sun, -7 * n); if (!ATT[d] && d.slice(0, 4) === viewYear()) L.push(['getAttendance', { date: d }, function (x) { if (!ATT[d]) ATT[d] = x; }]); });
  if (hc && edgeOn('getStudent')) students().filter(function (s) { return s.반 === hc && s.상태 === '재적'; }).slice(0, 15).forEach(function (s) { var k = 'student:' + s.ID; if (miss(k)) L.push(['getStudent', { id: s.ID }, function (d) { CACHE[k] = d; }]); });
  return L;
}
function fillSoon(ms) { clearTimeout(FILL.t); if (!FILL.on) FILL.t = setTimeout(fillRun, ms); }
function fillRun() {
  var au = S.auth, cn = navigator.connection;
  if (FILL.on || !S.user || !S.boot || S.boot.student || !au || isPastYear() || (cn && cn.saveData)) return;
  if (S._warmBusy || !S._warm) { if (FILL.bad++ < 20) fillSoon(3000); return; }
  var L = fillList(), yr = S.boot.year; FILL.on = 1;
  var stop = function (ms) { FILL.on = 0; if (ms) fillSoon(ms); };
  var next = function () {
    if (S.auth !== au || !S.user) { stop(); return; }
    if (NET > 0 || OUT.q.length || OUT.busy) { setTimeout(next, 700); return; }
    if (S.boot.year !== yr) { stop(4000); return; }   // 보는 연도가 바뀜
    var x = L.shift(); if (!x) { FILL.bad = 0; stop(); saveSnapSoon(); return; }
    var seq = S._wseq || 0, p = { _st: 1 }; for (var k in x[1]) p[k] = x[1][k];
    call(x[0], p, 'silent').then(function (d) {
      if (S.auth === au && S.boot && S.boot.year === yr && (S._wseq || 0) === seq && !OUT.q.length) x[2](d);   // 그사이 저장했으면 버림 (저장 뒤에 다시 받음)
      setTimeout(next, 250);
    }, function (e) { if (e && e.ok === false && !e.temp) { setTimeout(next, 250); return; } stop(FILL.bad++ < 5 ? 60e3 : 0); });   // 볼 수 없는 자료면 건너뜀 · 인터넷이 안 되면 1분 뒤
  };
  next();
}
/** 저장이 바꾸는 자료 버리기 */
function fillDrop(ks) {
  var all = ks.indexOf('*') >= 0, has = function (a) { return all || ks.indexOf(a) >= 0; };
  Object.keys(CACHE).forEach(function (k) { if (k.indexOf('q:getAttendanceRange') === 0 && has('getAttendanceRange')) delete CACHE[k]; });
  if (S.user && !(S.boot && S.boot.student)) fillSoon(8000);
}
/** 다른 디자인의 그림 아이콘도 미리 (고르는 화면이 보일 때) */
function dsgPre() {
  if (dsgPre.done || !window.HERE_A || !window.fetch) return; dsgPre.done = 1;
  setTimeout(function () { for (var d in HERE_A) if (d !== dsg()) fetch(HERE_A[d]).then(function (r) { return r.blob(); }).catch(function () {}); }, 800);
}
/** 자주 여는 화면의 답을 하루 한 번 조용히 준비해 둠 (이 선생님 열쇠로 · 이미 있으면 구글에 묻지 않음) */
function edgePrep(sheetOnly) {
  if (EDGE.prep || !S.user || !S.boot || S.boot.student || isPastYear() || (!sheetOnly && store('hs_edge_prep') === todayStr() + S.user) || !edgeOn('getStudent')) return;
  var L = [], hc = homeClass(), sun = yearSunday();
  if (!sheetOnly) [1, 2, 3].forEach(function (n) { L.push(['getAttendance', { date: addDays(sun, -7 * n) }]); });
  ['4주', '12주'].forEach(function (x) { L.push(['getAttendanceRange', sheetRange(x)]); });
  if (!sheetOnly) students().filter(function (s) { return hc && s.반 === hc && s.상태 === '재적'; }).slice(0, 15).forEach(function (s) { L.push(['getStudent', { id: s.ID }]); });
  EDGE.prep = true;
  var next = function () {
    if (!L.length) { EDGE.prep = false; if (S.user && !sheetOnly) store('hs_edge_prep', todayStr() + S.user); return; }
    if (!S.user || document.visibilityState === 'hidden' || OUT.q.length || !edgeOn('getStudent')) { EDGE.prep = false; return; }   // 다음에 이어서 (있는 것은 금방 지나감)
    var x = L.shift(), p = { _pre: 1, _min: edgeMin(x[0], x[1]) }; for (var k in x[1]) p[k] = x[1][k];
    edgePost('/', JSON.stringify({ auth: S.auth, action: x[0], p: p }), EDGE_HEAD_MS).then(function (r) { return r.text(); }).then(parseRes)
      .then(function (r) { if (r.res.edgeFail || r.res.auth) throw new Error('prep'); setTimeout(next, 300); }).catch(function () { EDGE.prep = false; });
  };
  next();
}

/* ---------- 속도 기록: 요청마다 걸린 시간 (설정 → 속도 기록) ----------
   [때, 요청, 전체ms, 서버ms, 크기KB, 같음] · 이 기기에 최근 80번만 */
var PERF = null;
function perfLog(a, ms, sms, kb, same, edge) {
  if (!PERF) PERF = [].concat(store('hs_perf') || []).filter(function (x) { return x && typeof x === 'object'; });
  PERF.unshift([Date.now(), a, ms, sms == null ? -1 : sms, Math.round(kb * 10) / 10, same ? 1 : 0, edge || '']);
  if (PERF.length > 80) PERF.length = 80;
  clearTimeout(perfLog._t); perfLog._t = setTimeout(function () { store('hs_perf', PERF); }, 2000);
}
function perfView() {
  var L = PERF || [].concat(store('hs_perf') || []).filter(function (x) { return x && typeof x === 'object'; });
  var sec = function (ms) { return (ms / 1000).toFixed(1) + '초'; }, by = {};
  L.forEach(function (r) { var o = by[r[1]] = by[r[1]] || { n: 0, t: 0, s: 0, sn: 0 }; o.n++; o.t += r[2]; if (r[3] >= 0) { o.s += r[3]; o.sn++; } });
  var sum = Object.keys(by).sort(function (a, b) { return by[b].t / by[b].n - by[a].t / by[a].n; }).map(function (k) {
    var o = by[k]; return '<tr><td>' + esc(k) + '</td><td>' + o.n + '</td><td><b>' + sec(o.t / o.n) + '</b></td><td>' + (o.sn ? sec(o.s / o.sn) : '-') + '</td></tr>';
  }).join('');
  var rec = L.slice(0, 30).map(function (r) {
    var d = new Date(r[0]);
    return '<tr><td>' + (d.getMonth() + 1) + '/' + d.getDate() + ' ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + '</td><td>' + esc(r[1]) + (r[5] ? ' <small class="muted">같음</small>' : '') + (r[6] === 'hit' || r[6] === 'old' ? ' <small class="g">⚡' + (r[6] === 'old' ? '직전 답' : '') + '</small>' : '') + '</td><td><b>' + sec(r[2]) + '</b></td><td>' + (r[3] >= 0 ? sec(r[3]) : '-') + '</td><td>' + (r[4] ? r[4] + 'KB' : '') + '</td></tr>';
  }).join('');
  modal('<h2>속도 기록</h2><p class="muted" style="font-size:.82rem;margin-top:0">전체: 누르고 답을 받기까지 · 서버: 구글 안에서 계산한 시간. 둘의 차이는 Apps Script를 부르고 오가는 시간이에요. \'같음\'은 바뀐 게 없어서 다시 받지 않은 요청, ⚡는 빠른 길이 기억해 둔 답이에요. \'직전 답\'은 먼저 보여 드리고 뒤에서 새 자료로 바꿔요.</p>' +
    '<div class="card" style="margin:.4rem 0"><b>빠른 길</b> · ' + edgeState() + (window.EDGE_API ? '<br><button class="btn light small" style="margin-top:.4rem" onclick="edgeToggle()">이 기기에서 ' + (store('hs_edge_off') ? '켜기' : '끄기') + '</button>' : '') + '</div>' +
    '<h4>요청별 평균 (이 기기)</h4><table class="ptbl"><tr><th>요청</th><th>번</th><th>전체</th><th>서버</th></tr>' + sum + '</table>' +
    '<h4>최근 30번</h4><table class="ptbl"><tr><th>때</th><th>요청</th><th>전체</th><th>서버</th><th>크기</th></tr>' + rec + '</table>' +
    '<button class="btn light" onclick="PERF=[];unstore(\'hs_perf\');closeModal();toast(\'기록을 지웠어요\')">기록 지우기</button>');
}

/* ========================= 유틸 ========================= */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function $(id) { return document.getElementById(id); }
/* 전화번호 칸(type=tel): 쓰는 대로 하이픈(-) 자동 · 010-1234-5678 */
function fmtPhone(s, done) {
  s = String(s || ''); if (/[^\d\s\-.()+]/.test(s)) return s;   // 글자가 섞이면 그대로
  var d = s.replace(/\D/g, '').slice(0, 11);
  if (/^02/.test(d)) {
    if (d.length <= 2) return d;
    if (d.length <= 5) return d.slice(0, 2) + '-' + d.slice(2);
    if (d.length <= 9) return d.slice(0, 2) + '-' + d.slice(2, 5) + '-' + d.slice(5);
    return d.slice(0, 2) + '-' + d.slice(2, 6) + '-' + d.slice(6, 10);
  }
  if (d.length === 8 && /^1[56]/.test(d)) return d.slice(0, 4) + '-' + d.slice(4);
  if (d.length <= 3) return d;
  if (d.length <= 7) return d.slice(0, 3) + '-' + d.slice(3);
  if (d.length === 10 && (done || !/^010/.test(d))) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
  return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
}
document.addEventListener('input', function (e) {
  var el = e.target; if (!el || el.type !== 'tel') return;
  if (el.selectionStart !== el.value.length) return;   // 가운데를 고치는 중이면 건드리지 않음
  var f = fmtPhone(el.value); if (f !== el.value) el.value = f;
});
document.addEventListener('change', function (e) {
  var el = e.target; if (!el || el.type !== 'tel') return;
  var f = fmtPhone(el.value, true); if (f !== el.value) el.value = f;
});
function toast(msg, ms, bad) { var t = $('toast'); t.textContent = msg; t.className = bad ? 'bad' : ''; t.style.display = 'block'; clearTimeout(t._h); t._h = setTimeout(function () { t.style.display = 'none'; }, ms || 2200); }
/* 가운데 안내 카드. LD.n = 사람이 기다리는 요청 수, LD.h = 직접 켠 것. 뒤에서 조용히 받는 요청이 끝나도 꺼지지 않게 따로 셈 */
var LD = { n: 0, h: 0, t: [] };
function loading(on) { LD.h = on ? 1 : 0; ldShow(); }
function ldShow() {
  var el = $('loading'), on = LD.n > 0 || !!LD.h, was = el.classList.contains('on');
  el.classList.toggle('on', on); if (on === was) return;
  LD.t.forEach(clearTimeout); LD.t = [];
  if (on) ldSay([[0, '잠시만요…', ''], [6000, '조금 오래 걸리고 있어요', '그대로 기다려 주세요']]);
}
function ldText(a, b) { $('loading').innerHTML = '<span><b>' + a + '</b>' + (b ? '<small>' + b + '</small>' : '') + '</span>'; }
/** 기다리는 동안 때에 맞춰 바뀌는 안내 [[ms, 제목, 설명], …] */
function ldSay(L) {
  LD.t.forEach(clearTimeout);
  LD.t = L.map(function (x) { if (!x[0]) { ldText(x[1], x[2]); return 0; } return setTimeout(function () { if ($('loading').classList.contains('on')) ldText(x[1], x[2]); }, x[0]); });
}
/** 번호를 누른 뒤: 자판을 내리고, 번호가 들어갔다는 것부터 알림 */
function ldLogin() {
  var a = document.activeElement; if (a && a.blur && /^(INPUT|TEXTAREA)$/.test(a.tagName)) a.blur();
  loading(true);
  ldSay([[0, '들어가는 중이에요', '번호를 확인하고 있어요'], [2500, '자료를 받는 중이에요', '번호는 잘 들어갔어요. 조금만 기다려 주세요'], [10000, '조금 오래 걸리고 있어요', '앱을 닫지 말고 그대로 기다려 주세요']]);
}
/** 화면은 보이지만 뒤에서 새 자료를 받는 중: 머리줄 아래의 작은 표시 (0.5초 넘게 걸릴 때만).
    받는 중 → 다 받으면 '최신 자료예요 ✓', 못 받으면 지난번 자료라고 알려 줌. say = 받는 동안의 말 */
var RCV = { n: 0, t: null, on: 0, bad: 0, say: '' };
function rcv(pr, say) {
  if (!RCV.n) { RCV.bad = 0; RCV.say = say || '지난번 자료예요 · 새 자료를 받는 중'; clearTimeout(RCV.t); RCV.t = setTimeout(function () { RCV.on = 1; rcvSet('', RCV.say); }, 500); }
  RCV.n++;
  var end = function (bad) {
    if (bad) RCV.bad = 1;
    if (--RCV.n > 0) return;
    clearTimeout(RCV.t); if (!RCV.on) return; RCV.on = 0;   // 금방 받았으면 아무 말도 하지 않음
    if (RCV.bad) rcvSet('bad', '인터넷이 약해서 지난번 자료예요'); else rcvSet('ok', '최신 자료예요 ✓');
    RCV.t = setTimeout(function () { rcvSet(null); }, RCV.bad ? 4500 : 1500);
  };
  pr.then(function () { end(0); }, function () { end(1); }); return pr;
}
function rcvSet(c, s) { var e = $('rcv'); if (!e) return; if (c === null) { e.className = ''; return; } e.className = 'on ' + c; e.lastChild.textContent = s; rcvMute(); setTimeout(rcvMute, 80); }
/** 같은 말이 화면에 이미 있으면(홈의 띠 · 불러오는 중) 작은 표시는 숨김 */
function rcvMute() { var e = $('rcv'); if (e && e.className) e.classList.toggle('mute', !!($('warmbar') || document.querySelector('#app .empty.load'))); }
var WD = ['일', '월', '화', '수', '목', '금', '토'];
function parseD(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function fmtD(s, withYear) { if (!s || !/^\d{4}-\d{2}-\d{2}/.test(s)) return s || ''; var d = parseD(s.slice(0, 10)); return (withYear ? d.getFullYear() + '년 ' : '') + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WD[d.getDay()] + ')'; }
function shortD(s) { var d = parseD(s); return (d.getMonth() + 1) + '/' + d.getDate(); }
function todayStr() { return (S.boot && S.boot.today) || ymd(new Date()); }
function lastSunday() { var d = parseD(todayStr()); d.setDate(d.getDate() - d.getDay()); return ymd(d); }
/* 고른 연도 기준 주일: 올해면 지난(오늘) 주일, 다음 해면 그 해 첫 주일, 지난 해면 그 해 마지막 주일 */
function viewYear() { return (S.boot && S.boot.year) || todayStr().slice(0, 4); }
function isFutureYear() { return viewYear() > todayStr().slice(0, 4); }
function firstSundayOf(y) { var d = parseD(y + '-01-01'); d.setDate(d.getDate() + (7 - d.getDay()) % 7); return ymd(d); }
function lastSundayOf(y) { var d = parseD(y + '-12-31'); d.setDate(d.getDate() - d.getDay()); return ymd(d); }
/** 출석 기본 날짜: 금 · 토요일부터는 다가오는 주일 (출석 대기), 그 밖에는 지난 주일 */
function attSunday() { var t = todayStr(), wd = parseD(t).getDay(), n = wd >= 5 ? addDays(t, 7 - wd) : lastSunday(); return n.slice(0, 4) === t.slice(0, 4) ? n : lastSunday(); }
/** past: 보고서처럼 지난 주일이 기본인 곳 */
function yearSunday(past) { var y = viewYear(), ty = todayStr().slice(0, 4); return y === ty ? (past ? lastSunday() : attSunday()) : y > ty ? firstSundayOf(y) : lastSundayOf(y); }
function isFutureDay(d) { return d.slice(0, 10) > todayStr(); }
function addDays(s, n) { var d = parseD(s); d.setDate(d.getDate() + n); return ymd(d); }
function tel(n) { return String(n || '').replace(/[^0-9]/g, ''); }
/* 부르는 이름: 교역자는 직분으로 (이한빈 목사님), 그 밖의 선생님은 친근하게 '쌤' */
function personOf(name) {
  var pools = [(S.boot && S.boot.teachers) || []], li = LOGIN.lists || {}, c = storeO('hs_li') || {};
  Object.keys(li).forEach(function (y) { pools.push(li[y] || []); });
  Object.keys(c.lists || {}).forEach(function (y) { pools.push(c.lists[y] || []); });
  for (var i = 0; i < pools.length; i++) for (var j = 0; j < pools[i].length; j++) if (pools[i][j].이름 === name) return pools[i][j];
  return null;
}
function honor(name) {
  var t = personOf(name) || {}, j = String(t.직분 || ''), r = String(t.역할 || '');
  var m = (j + ' ' + r).match(/(담임목사|부목사|목사|강도사|전도사)/);
  if (m) return m[1] + '님';
  if (/교역자/.test(r)) return '목사님';
  return '쌤';
}
function callName(name) { return name + ' ' + honor(name); }
function isAdmin() { return S.role === 'admin'; }
/** 구성을 고칠 수 있음 (보기 전용은 빼고) */
function canAdm() { return isAdmin() && !S.viewOnly; }
/** 일반 선생님 쓰기: 보기 전용 · 손님(다른 해 선생님) · 지난 해 자료는 안 됨 */
function canWrite() { return isAdmin() ? !S.viewOnly : !S.viewOnly && !(S.boot && S.boot.guest) && !isPastYear(); }
function students() { return S.boot.students; }
function stuById(id) { return students().filter(function (s) { return s.ID === id; })[0]; }
var CLS_RE = /^\d-(\d+|통합)$/;   // 반 이름: 1-1 … · 반배정 전 통합반은 3-통합
function classNames() { return S.boot.classes.map(function (c) { return c.반; }).filter(function (c) { return CLS_RE.test(c); }); }
/** 담임 반 (담임이 아니면 '') */
function homeClass() {
  var t = S.boot.teachers.filter(function (t) { return t.이름 === S.user; })[0];
  if (t && CLS_RE.test(t.담당반 || '')) return t.담당반;
  var c = S.boot.classes.filter(function (c) { return CLS_RE.test(c.반) && (c.담임교사 || '').split(/[,\s]+/).indexOf(S.user) >= 0; })[0];
  return c ? c.반 : '';
}
function myClass() { return homeClass() || classNames()[0]; }
/** 반에서 맡은 자리 (역할에 '부담임'이 있으면 부담임) */
var T_SEATS = ['담임', '부담임', '보조교사'];   // 반에서 맡는 자리 (역할 칸에 적어 둠 · 아무것도 없으면 담임). 서버 T_SEATS_ 와 같게
function tPos(t) {
  if (t && t.담당반 && !CLS_RE.test(t.담당반)) return '담당';   // 새신자반 등 학년 반이 아닌 곳
  var r = String(t && t.역할 || ''); return /부담임/.test(r) ? '부담임' : /보조교사/.test(r) ? '보조교사' : '담임';
}
/** '1-1반 담임' · '새신자반 담당' (맡은 반이 없으면 '') */
function tSeat(t) { return t && t.담당반 ? cN(t.담당반) + ' ' + tPos(t) : ''; }
/** 한 줄 소개: 맡은 반 · 역할 (둘 다 없으면 '') */
function tSub(t) {
  var L = roleOnly(t && t.역할).split(', ').filter(function (x) { return x && x !== (t && t.담당반); });   // '새신자반 담당 · 새신자반' 처럼 두 번 나오지 않게
  return [tSeat(t), L.join(', ')].filter(Boolean).join(' · ');
}
/** 선생님 분류: 교역자 · 반 선생님 · 섬김 선생님(반 없이 부장 · 총무 · 방송 · 새신자반 등) · 아직 정하지 않음 */
var T_KINDS = ['교역자', '반 선생님', '섬김 선생님', '맡은 일을 정하지 않은 선생님'];
function tKind(t) {
  if (/교역자|목사|전도사|강도사/.test((t.직분 || '') + ' ' + (t.역할 || ''))) return T_KINDS[0];
  if (CLS_RE.test(t.담당반 || '')) return T_KINDS[1];
  return t.담당반 || roleOnly(t.역할) || (t.역할들 || []).length ? T_KINDS[2] : T_KINDS[3];
}
function withPos(role, pos) {
  var L = String(role || '').split(/[,，、\/\n]+/).map(function (x) { return x.trim(); }).filter(function (x) { return x && T_SEATS.indexOf(x) < 0 && !/^\d-(\d+|통합)\s*(\(.*\))?$/.test(x); });
  if (pos) L.unshift(pos);
  return L.join(', ');
}
function roleOnly(role) { return withPos(role, ''); }
/** 반 정보 · 이름 (반배정 전 = '3-통합' 은 화면에 '3학년(구성중)') */
function cInfo(cls) { return ((S.boot && S.boot.classes) || []).filter(function (c) { return c.반 === cls; })[0] || { 반: cls }; }
/** 반 이름 글씨: 1-1 → 1-1반 · 새신자반 → 새신자반(반을 또 붙이지 않음) · 3-통합 → 3학년(구성중) */
function cN(cls) {
  var c = String(cls || '').trim(); if (!c) return '';
  var m = c.match(/^(\d)-통합$/); if (m) return m[1] + '학년(구성중)';
  return esc(c) + (/(반|학년|부|팀)$/.test(c) ? '' : '반');
}
function cLabel(cls, short) {
  var c = cInfo(cls);
  if (c.통합 || /통합$/.test(cls)) return esc(c.통합 || String(cls).charAt(0) + '학년') + '(구성중)' + (c.성별 && c.성별 !== '혼성' ? ' ' + esc(c.성별) : '');
  return esc(cls) + (CLS_RE.test(cls) ? '반' : '');
}

/* ========================= 빠르게 열기 (캐시) =========================
   한 번 본 화면은 지난 데이터로 바로 보여주고, 뒤에서 조용히 새 데이터를 받아 바뀐 게 있으면 다시 그립니다. */
var CACHE = {}, ATT = {}, CACHEV = {};   // CACHEV[열쇠] = 그 자료를 받은 서버 자료 버전
function loadSpec(view, p) {
  switch (view) {
    case 'stats': return { key: 'stats', action: 'getStats', payload: {} };
    case 'newcomers': return { key: 'newcomers', action: 'getNewcomers', payload: {} };
    case 'notes': return { key: 'notes', action: 'getNotes', payload: { limit: 120 } };
    case 'notices': return { key: 'notices', action: 'getNotices', payload: {} };
    case 'ministry': return { key: 'ministry', action: 'getMinistry', payload: {} };
    case 'student': return p && p.id ? { key: 'student:' + p.id, action: 'getStudent', payload: { id: p.id } } : null;
    case 'directory': return { key: 'directory', action: 'getDirectory', payload: {} };
    case 'org': return { key: 'org', action: 'getTab', payload: { tab: '조직' } };
    case 'prayer': return { key: 'prayer', action: 'getTab', payload: { tab: '기도봉헌' } };
    case 'worship': return { key: 'worship', action: 'getTab', payload: { tabs: ['찬양팀', '찬양인도', '찬양콘티'] } };
    case 'bulletin': return { key: 'bulletin', action: 'getTab', payload: { tabs: BL_TABS } };
    case 'officers': return { key: 'officers', action: 'getTab', payload: { tabs: ['임역원', '임역원회의'] } };
    case 'tatt': return { key: 'tatt', action: 'getTab', payload: { tabs: ['교사모임', '교사출석'] } };
    case 'requests': case 'reqApp': case 'reqIdea': case 'reqPlan': return { key: 'requests', action: 'getRequests', payload: {} };
    case 'finance': return { key: 'finance', action: 'getTab', payload: { tabs: ['회계', '예산', '회계이월'] } };
    case 'report': return { key: 'report:' + rpDate(p), action: 'getReport', payload: { date: rpDate(p) } };
    case 'admTeachers': return isAdmin() ? { key: 'admTeachers', action: 'getTeachers', payload: {} } : null;
  }
  return null;
}
function refreshQuiet(view, spec, fresh) {
  var here = function () { var x = S.view === view && loadSpec(S.view, S.params); return !!x && x.key === spec.key; };   // 같은 화면이어도 다른 학생 · 다른 날이면 아님
  if (OUT.q.length) return;   // 아직 보내지 않은 저장이 있으면 지금 화면(내가 바꾼 것)을 그대로 둠
  var pl = {}; for (var k in spec.payload) pl[k] = spec.payload[k];
  pl._v = CACHEV[spec.key] || ''; if (fresh) pl._fresh = 1;
  rcv(call(spec.action, pl, true, fresh ? null : function () { if (here()) refreshQuiet(view, spec, 1); })).then(function (r) {
    if (OUT.q.length || r.same) return;   // 바뀐 게 없음
    var d = r.data; CACHEV[spec.key] = r.ver;
    var changed = JSON.stringify(d) !== JSON.stringify(CACHE[spec.key]);
    CACHE[spec.key] = d; if (changed) saveSnapSoon();
    if (changed && here() && !$('modal').innerHTML) { if (view === 'bulletin') blKeep(); S.params._data = d; render(); }   // 주보 입력 중이면 쓰던 칸을 지킴
  }).catch(function () {});
}
/** 로그인 직후: 이번 주 출석과 모든 메뉴 데이터를 한 번에 미리 받기 (다 받으면 메뉴가 바로 열림) */
function warmUp() {
  if (S._warm) return; S._warm = true; S._warmBusy = true;
  var sun = yearSunday();
  rcv(call('prefetch', { date: sun, _v: '' }, 'silent'), '메뉴 자료를 미리 받는 중').then(function (r) { applyPre(r.data, sun, r.ver); })
    .catch(function () { S._warm = false; S._warmBusy = false; var w = $('warmbar'); if (w) w.remove(); });
}
/** 미리 받은 자료 넣기 (warmUp · 앱 열 때 start). force: 기본 자료(boot)도 바뀌었으니 자료 없는 화면도 다시 그림 */
function applyPre(d, sun, ver, force) {
    S._warmBusy = false; if (ver) S._ver = ver; fillSoon(1200 + Math.random() * 1500);
    var fresh = { stats: d.stats, newcomers: d.newcomers, notes: d.notes, notices: d.notices, ministry: d.ministry };
    if (d.tatt) fresh.tatt = d.tatt;
    for (var k in (d.more || {})) fresh[k] = d.more[k];
    var spec = loadSpec(S.view, S.params), cur = spec && spec.key, changed = false;
    for (var k2 in fresh) {
      if (k2 === cur && OUT.q.length) continue;   // 아직 보내는 중인 저장이 있으면 지금 화면 그대로
      if (k2 === cur && JSON.stringify(fresh[k2]) !== JSON.stringify(CACHE[k2])) changed = true;
      CACHE[k2] = fresh[k2]; if (ver) CACHEV[k2] = ver;
    }
    if (!ATT[sun] && d.attendance) ATT[sun] = d.attendance;
    saveSnap();
    if ($('modal').innerHTML || S.dirty) { var w = $('warmbar'); if (w) w.remove(); return; }
    if (S.view === 'home' || (force && !cur)) render();
    else if (changed) { S.params._data = CACHE[cur]; render(); }
    else { var w2 = $('warmbar'); if (w2) w2.remove(); }
}

/* ---------- 이 기기에 마지막 화면 자료 보관 (로그인 유지 기기만) → 다음에 열 때 기다리지 않고 바로 시작 ---------- */
var SNAP_KEY = 'hs_snap', SNAP_DAYS = 21;
function saveSnap() {
  if (!S.boot || !S.user || !store('hs_login') || isPastYear()) return;   // 로그인 유지를 끈 기기 · 지난 해 자료는 보관하지 않음
  var c = {}; for (var k in CACHE) if (k.indexOf('student:') !== 0 && k.indexOf('"from":"' + viewYear() + '-01-01') < 0) c[k] = CACHE[k];   // 학생 상세 · 한 해 출석부(큼)는 보관하지 않음
  var v = { n: S.user, y: S.boot.year, t: Date.now(), boot: S.boot, role: S.role, isSuper: S.isSuper, fin: S.fin, cache: c, v: S._ver || '', cv: CACHEV };
  try { localStorage.setItem(SNAP_KEY, JSON.stringify(v)); }
  catch (e) { try { v.cache = {}; v.v = ''; v.cv = {}; localStorage.setItem(SNAP_KEY, JSON.stringify(v)); } catch (e2) { unstore(SNAP_KEY); } }   // 자리가 모자라면 첫 화면 자료만
}
function loadSnap(name) {
  var v = storeO(SNAP_KEY);
  if (!v || v.n !== name || !v.y || !v.boot || !v.boot.me || !Array.isArray(v.boot.students) || !Array.isArray(v.boot.teachers) || !Array.isArray(v.boot.classes) || Date.now() - (v.t || 0) > SNAP_DAYS * 864e5) return null;
  return v;
}
var _snapT;
function saveSnapSoon() { clearTimeout(_snapT); _snapT = setTimeout(saveSnap, 1500); }
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') saveSnap(); });

/* ========================= 저장 대기열 (한 번에 모아서 보내기) =========================
   누르면 화면은 바로 바뀌고, 저장은 이 기기에 쌓였다가 약 1초 뒤 한 번에 구글시트로 갑니다.
   인터넷이 끊기면 보관했다가 다시 연결되면 보냅니다. (앱을 닫아도 다음에 열 때 보냄) */
var OUT = { q: [], busy: false, timer: null, err: 0, hard: 0, okUntil: 0, fail: [], undo: 0, gone: {}, tmp: {} };
function outKey() { return S.auth ? 'hs_out_' + S.auth.name + '_' + S.auth.year : ''; }
/** 크롬과 설치한 앱을 함께 켜 두면 같은 자리를 씀 → 다른 창이 적어 둔 것은 지우지 않고 합침 (GONE = 이 창이 끝낸 것) */
function saveOut() {
  if (!outKey()) return;
  var mine = {}; OUT.q.forEach(function (o) { mine[o.opId] = 1; });
  var other = storeL(outKey()).filter(function (o) { return !mine[o.opId] && !OUT.gone[o.opId]; });
  storeHard(outKey(), other.concat(OUT.q));
}
/** 앱으로 돌아왔을 때: 닫힌 다른 창이 남긴 저장도 보냄 (서버가 번호로 걸러서 두 번 적히지 않음) */
function adoptOut() {
  if (!outKey() || !S.user || OUT.busy) return;
  var have = {}; OUT.q.forEach(function (o) { have[o.opId] = 1; });
  var add = storeL(outKey()).filter(function (o) { return !have[o.opId] && !OUT.gone[o.opId]; });
  if (add.length) { OUT.q = add.concat(OUT.q); syncBadge(); }
}
/* 저장하지 못한 것: 이 기기에 남겨 두고(껐다 켜도) 이유와 쓴 내용을 보여 줌 → 다시 저장 / 지우기 */
function failKey() { return S.auth ? 'hs_fail_' + S.auth.name + '_' + S.auth.year : ''; }
function saveFail() { if (failKey()) { if (OUT.fail.length) storeHard(failKey(), OUT.fail); else unstore(failKey()); } }
function failLabel(o) {
  var p = o.p || {}, r = p.row || p, a = o.action, nm = r.이름 || r.사역명 || r.제목 || r.역할 || r.항목 || p.name || '';
  if (a === 'saveAttendance') { var c = {}; (p.records || []).forEach(function (x) { c[x.반] = 1; }); return fmtD(p.date) + ' 출석 · ' + Object.keys(c).map(function (x) { return cN(x); }).join(', '); }
  if (a === 'bulkStudents') return '학생 반 · 상태 ' + (p.items || []).length + '명';
  if (!nm) { var id = p.id || r.ID, L = [students(), CACHE.newcomers, CACHE.ministry, CACHE.notices]; L.forEach(function (l) { (Array.isArray(l) ? l : []).forEach(function (x) { if (id && x.ID === id && !nm) nm = x.이름 || x.사역명 || x.제목 || ''; }); }); }
  var k = p.tab || { saveStudent: '학생 정보', saveNewcomer: '새신자', saveNote: '면담 기록', saveNotice: '공지', deleteNotice: '공지', saveMinistry: '일정', deleteMinistry: '일정', assignTeacher: '선생님 배정', saveTeacherAtt: '교사 출석' }[a] || '기록';
  return k + (r.날짜 || p.date ? ' · ' + fmtD(r.날짜 || p.date) : r.월 ? ' · ' + r.월 : '') + (nm ? ' · ' + nm : '') + (/^delete/.test(a) ? ' 삭제' : '');
}
/** 쓴 내용 (다시 옮겨 적을 수 있게) */
function failBody(o) {
  var p = o.p || {}, r = p.row || p, out = [];
  if (o.action === 'saveAttendance') {
    [['출석', '출석'], ['결석', '결석']].forEach(function (k) { var L = (p.records || []).filter(function (x) { return x.상태 === k[0]; }); if (L.length) out.push([k[1] + ' ' + L.length + '명', L.map(function (x) { return x.이름 + (x.사유 ? '(' + x.사유 + ')' : ''); }).join(', ')]); });
  } else if (o.action === 'bulkStudents') (p.items || []).forEach(function (x) { var s = stuById(x.ID) || {}; out.push([s.이름 || x.ID, [x.반 ? cN(x.반) : '', x.상태].filter(Boolean).join(' · ')]); });
  else if (!/^delete/.test(o.action)) (Array.isArray(r.가족) ? r.가족 : []).map(function (f) { out.push(['가족 ' + (f.관계 || ''), [f.이름, f['출석교회·직분'], f.연락처].filter(Boolean).join(' · ')]); }), Object.keys(r).forEach(function (k) { if (!/ID$|^(tab|row|기록시각|기록일시|name|date|meet|meetId|on)$/.test(k) && r[k] !== '' && typeof r[k] !== 'object') out.push([k, r[k]]); });
  return out.length ? '<dl>' + out.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>' : '';
}
function failAdd(list) {   // list = [[저장, 이유], …]
  var n = new Date(), at = (n.getMonth() + 1) + '/' + n.getDate() + ' ' + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2);
  list.forEach(function (x) { OUT.fail.push({ opId: x[0].opId, action: x[0].action, p: x[0].p, why: x[1] || '알 수 없는 오류', at: at, label: x[0].label || failLabel(x[0]) }); });
  saveFail(); undoSoon();
  var el = document.activeElement;
  if ($('modal').innerHTML || (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) toast('저장하지 못한 것이 있어요: ' + list[0][1], 7000, 1); else failView();
}
function failView() {
  if (!OUT.fail.length) { closeModal(); return; }
  modal('<h2>저장하지 못한 것 ' + OUT.fail.length + '건</h2><p class="muted" style="margin:.2rem 0 .6rem">구글시트에 들어가지 않았어요. 화면은 시트에 있는 내용으로 돌려 놓을게요.</p>' +
    OUT.fail.map(function (f) {
      return '<div class="card fl"><b>' + esc(f.label) + '</b> <span class="muted">' + esc(f.at) + '</span><div style="color:#c0284f;font-weight:700;font-size:.88rem;margin-top:.2rem">' + esc(f.why) + '</div>' + failBody(f) +
        '<div class="row" style="margin-top:.6rem"><button class="btn light small" onclick="failDrop(\'' + f.opId + '\')">지우기</button><button class="btn small" onclick="failRetry(\'' + f.opId + '\')">다시 저장</button></div></div>';
    }).join('') + (OUT.fail.length > 1 ? '<button class="btn" onclick="failRetry()">모두 다시 저장</button>' : '') + '<button class="btn light" style="margin-top:.5rem" onclick="closeModal()">나중에 하기</button>');
}
/** 다시 저장: 서버가 앞서 실패한 번호를 기억하므로 새 번호로 보냄 */
function failRetry(id) {
  OUT.fail = OUT.fail.filter(function (f) { if (id && f.opId !== id) return true; OUT.q.push({ opId: newId('op'), action: f.action, p: f.p, label: f.label }); return false; });
  saveOut(); saveFail(); closeModal(); undoSoon(); syncBadge(); scheduleFlush(100);
}
function failDrop(id) {
  if (!confirm('쓴 내용을 지울까요? 시트에는 들어가지 않아요.')) return;
  OUT.fail = OUT.fail.filter(function (f) { return f.opId !== id; }); saveFail(); syncBadge(); failView();
}
/** 화면에 남은 '저장 안 된 값'을 시트 내용으로 되돌림. 창이 열렸거나 쓰는 중이면 끝날 때까지 기다림 */
function undoSoon() { OUT.undo = 1; clearTimeout(OUT.ut); OUT.ut = setTimeout(undoNow, 400); }
function undoNow() {
  clearTimeout(OUT.ut);
  if (!OUT.undo || !S.user || !S.boot || S.boot.student) return;
  var el = document.activeElement, again = function (ms) { clearTimeout(OUT.ut); OUT.ut = setTimeout(undoNow, ms); };
  var typing = el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName), open = $('modal').innerHTML && !document.querySelector('#modal .fl');
  if (OUT.q.length || OUT.busy || S.dirty || typing || open) { again(1500); return; }
  OUT.undo = 0; var u = S.user, y = S.auth.year;
  call('boot', { _fresh: 1 }, 'silent').then(function (b) {
    if (S.user !== u || S.auth.year !== y || !S.boot) return;
    if (OUT.q.length || S.dirty) { undoSoon(); return; }
    S.boot = b; CACHE = {}; CACHEV = {}; ATT = {}; NOTE_REQ = false; S._warm = false; S._ver = '';
    (S.history || []).forEach(function (h) { var hp = h && (h.params || h[1]); if (hp && hp._data) hp._data = null; });
    if (S.att) S.att.loaded = false;
    if (S.view === 'admSettings' || S.view === 'admStuApp') return;   // 저장 전에 쓰던 칸이 지워지지 않게
    if (S.view === 'bulletin') blKeep();
    if (S.params._data) S.params._data = null;
    render(); saveSnapSoon();
  }).catch(function () { OUT.undo = 1; again(6000); });
}
/* 다른 선생님이 바꾼 명단 · 반 · 담임을 앱을 다시 열지 않아도 맞춤: 화면을 옮길 때 · 앱으로 돌아올 때(2분에 한 번), 켜 둔 동안(3분에 한 번).
   바뀐 게 없으면 서버는 '같음'만 보냄. 쓰는 중이거나 저장이 남아 있으면 다음에 */
function baseBusy() {
  var a = document.activeElement;
  return OUT.q.length || OUT.busy || S.dirty || !!$('modal').innerHTML || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
}
/** 화면에 저장 안 한 글이 있나 (처음 값과 달라진 칸) */
function typedIn() {
  return [].some.call($('app').querySelectorAll('input,textarea,select'), function (e) {
    if (e.type === 'checkbox' || e.type === 'radio') return e.checked !== e.defaultChecked;
    if (e.tagName === 'SELECT') return false;
    return e.value !== e.defaultValue;
  });
}
function baseQuiet(gap) {
  if (!S.user || !S.boot || S.boot.student || !S.auth || S._snapOpen || baseBusy()) return;
  if (S._bFor !== S.user + S.boot.year) { S._bFor = S.user + S.boot.year; S._bAt = Date.now(); S._bv = ''; return; }   // 막 들어옴
  if (Date.now() - S._bAt < gap) return;
  S._bAt = Date.now(); var f = S._bFor, w = S._wseq || 0;
  call('boot', { q: 1, _v: S._bv, _fresh: 1 }, 'silent').then(function (r) {
    if (r.same || !S.boot || S._bFor !== f || S.user + S.boot.year !== f || r.data.year !== S.boot.year) return;
    if (baseBusy() || w !== (S._wseq || 0)) { S._bAt = Date.now() - 90e3; return; }   // 그사이 고치는 중 → 30초 뒤부터 다시
    S._bv = r.ver; if (JSON.stringify(r.data) === JSON.stringify(S.boot)) return;
    S.boot = r.data; saveSnapSoon();
    if (S.view !== 'admSettings' && S.view !== 'admStuApp' && !typedIn()) render();
  }).catch(function () {});
}
setInterval(function () { if (document.visibilityState !== 'visible') return; baseQuiet(170e3); if (dayOver()) stuQuiet(600e3); if (S.view === 'attend' && S.user) stuChk(60e3); }, 60e3);
/* 학생이 앱으로 한 출석 체크 (그날 · 표시만) */
var SCHK = {};
function stuChk(gap) {
  var a = S.att, d = a && a.date; if (!d || isFutureDay(d)) return;
  var k = S.boot.year + d, o = SCHK[k] = SCHK[k] || { t: 0, L: [] }; if (Date.now() - o.t < gap) return;
  o.t = Date.now();
  call('getStuCheck', { date: d, _fresh: 1 }, 'silent').then(function (L) {
    if (!Array.isArray(L) || JSON.stringify(L) === JSON.stringify(o.L)) return;
    o.L = L; if (S.view === 'attend' && S.att && S.att.date === d) render();
  }).catch(function () {});
}
function chkOf(d) { var m = {}; ((SCHK[S.boot.year + d] || {}).L || []).forEach(function (r) { m[r.학생ID] = r.시각 || '체크'; }); return m; }
function chkFill() {
  if (attFutureBlock()) return;
  var a = S.att, m = chkOf(a.date);
  students().forEach(function (s) { if (s.반 === a.cls && m[s.ID] && a.marks[s.ID] !== '출석') { a.marks[s.ID] = '출석'; (a.mine = a.mine || {})[s.ID] = 1; a.touched[a.cls] = 1; S.dirty = true; } });
  attDraft(); render();
}
function loadOut() { OUT.q = storeL(outKey()); OUT.fail = storeL(failKey()); OUT.err = 0; OUT.hard = 0; OUT.undo = 0; syncBadge(); if (OUT.q.length) scheduleFlush(500); setTimeout(flushOld, 3000); }
/** 다른 해에 쌓아 두고 못 보낸 저장 (연말에 쓰고 새해에 열었을 때): 그 해 시트로 조용히 보냄 */
function flushOld() {
  if (!S.user || !S.boot || S.boot.student || !S.auth || !S.auth.token || S.viewOnly || IS_GAS || !window.APP_API) return;
  var nm = S.auth.name, now = String(S.boot.year), y = [], i, m, au = S.auth;
  try { for (i = 0; i < localStorage.length; i++) { m = /^hs_out_(.+)_(\d{4})$/.exec(localStorage.key(i)); if (m && m[1] === nm && m[2] !== now) y.push(m[2]); } } catch (e) { return; }
  y.forEach(function (yy) {
    var k = 'hs_out_' + nm + '_' + yy, ops = storeL(k).slice(0, 40); if (!ops.length) { unstore(k); return; }
    sendDirect(JSON.stringify({ auth: { name: nm, token: au.token, year: yy }, action: 'batch', p: { ops: ops } }), 120e3).then(function (x) {
      var R = x.res; if (!R.ok || !Array.isArray(R.data) || R.data.length !== ops.length) return;   // 다음에 열 때 다시
      var end = {}, bad = [];
      ops.forEach(function (o, j) { var a = R.data[j]; if (a && a.temp) return; end[o.opId] = 1; if (a && !a.ok) bad.push({ opId: o.opId, action: o.action, p: o.p, why: a.error, at: yy + '년', label: failLabel(o) }); });
      var left = storeL(k).filter(function (o) { return !end[o.opId]; }); if (left.length) storeHard(k, left); else unstore(k);
      if (bad.length) { var fk = 'hs_fail_' + nm + '_' + yy; storeHard(fk, storeL(fk).concat(bad)); }
      if (S.auth && S.auth.name === nm) { edgeBump(['*']); toast(bad.length ? yy + '년에 쓴 것 가운데 ' + bad.length + '건은 저장하지 못했어요. ' + yy + '년으로 바꾸면 볼 수 있어요' : yy + '년에 못 보낸 저장 ' + ops.length + '건을 ' + yy + '년 시트에 넣었어요', 7000, bad.length ? 1 : 0); }
    }).catch(function () {});
  });
}
function newId(prefix) { return prefix + 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
function enqueue(action, p) {
  if (S.viewOnly) { setTimeout(function () { toast('보기 전용이에요. 고치기는 할 수 없어요', 5000, 1); }, 50); undoSoon(); return; }
  OUT.q.push({ opId: newId('op'), action: action, p: p });
  saveOut(); syncBadge(); scheduleFlush(900);
}
function scheduleFlush(ms) { clearTimeout(OUT.timer); OUT.timer = setTimeout(flushOut, ms); }
function flushOut() {
  if (OUT.busy && Date.now() - OUT.busy < 30000) return;   // 보내는 중 (30초 넘게 답이 없으면 다시 시도)
  if (!OUT.q.length || !S.auth) return;
  OUT.busy = Date.now(); syncBadge();
  var batch = OUT.q.slice(0, 40);
  call('batch', { ops: batch }, 'silent').then(function (res) {
    if (!Array.isArray(res) || res.length !== batch.length) throw {};   // 답이 모자라면 저장됐다고 보지 않음
    OUT.busy = false; OUT.err = 0; OUT.hard = 0;
    var done = {}, bad = [], wait = 0;
    batch.forEach(function (o, i) {
      if (res[i] && res[i].temp && (OUT.tmp[o.opId] = (OUT.tmp[o.opId] || 0) + 1) < 8) { wait = 1; return; }   // 구글이 잠깐 안 됨 → 이것만 다시
      done[o.opId] = 1; if (!res[i] || !res[i].ok) bad.push([o, (res[i] && res[i].error) || '']);
    });
    OUT.q = OUT.q.filter(function (o) { if (done[o.opId]) OUT.gone[o.opId] = 1; return !done[o.opId]; });
    saveOut(); delete CACHE.stats;
    if (bad.length) failAdd(bad);
    OUT.okUntil = bad.length ? 0 : Date.now() + 1800; syncBadge();
    if (wait) { OUT.err = 1; OUT.okUntil = 0; syncBadge(); }
    if (OUT.q.length) scheduleFlush(wait ? 5000 : 300); else setTimeout(syncBadge, 1900);
  }).catch(function (e) {
    OUT.busy = false;
    // 서버가 통째로 거절: 저장이 몰린 것(busy)이면 계속, 다른 오류면 3번까지 다시 보내고 그래도 안 되면 '저장하지 못한 것'으로
    if (e && e.ok === false && !e.auth && !e.busy && ++OUT.hard >= (e.temp ? 12 : 3)) {
      OUT.hard = 0; OUT.err = 0; OUT.q = OUT.q.filter(function (o) { if (batch.indexOf(o) >= 0) OUT.gone[o.opId] = 1; return batch.indexOf(o) < 0; }); saveOut();
      failAdd(batch.map(function (o) { return [o, e.error]; })); syncBadge(); if (OUT.q.length) scheduleFlush(300); return;
    }
    OUT.err++; syncBadge(); scheduleFlush(Math.min(30000, 2500 * OUT.err));
  });
}
function syncBadge() {
  var el = $('sync'); if (!el) return;
  var n = OUT.q.length;
  el.onclick = null; if (!S.user) { el.className = ''; return; }
  if (n) { el.className = 'on ' + (OUT.err ? 'wait' : 'busy'); el.innerHTML = '<i></i>' + (OUT.err ? '연결 기다리는 중 ' : '저장 중 ') + n; }
  else if (OUT.fail.length) { el.className = 'on fail'; el.innerHTML = '저장 못 한 것 ' + OUT.fail.length + ' · 보기'; el.onclick = failView; }
  else if (Date.now() < OUT.okUntil) { el.className = 'on ok'; el.innerHTML = ic('tick') + '저장됨'; }
  else el.className = '';
}
/** 서버 결과가 꼭 필요한 일(학생 명단 올리기 등) 전에: 쌓인 저장부터 보냄 */
function needSynced() {
  if (!OUT.q.length) return true;
  flushOut(); toast('먼저 저장하는 중이에요. 잠시 후 다시 눌러 주세요'); return false;
}
function upsertLocal(list, obj, key) {
  key = key || 'ID';
  var f = list.filter(function (x) { return x[key] === obj[key]; })[0];
  if (f) { for (var k in obj) if (obj[k] !== undefined) f[k] = obj[k]; return f; }
  list.push(obj); return obj;
}
function removeLocal(list, id) { var i = list.findIndex(function (x) { return x.ID === id; }); if (i >= 0) list.splice(i, 1); }
window.addEventListener('online', function () { OUT.err = 0; scheduleFlush(200); });
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') { adoptOut(); scheduleFlush(300); } });

/* ========================= 화면 전환 ========================= */
function go(view, params, noPush) {
  if (S.dirty && S.view === 'attend' && view !== 'attend') {
    attAsk(function () { go(view, params, noPush); }); return false;
  }
  if (!noPush && S.view !== view) { S.history.push({ view: S.view, params: S.params }); histPut(); }
  S.view = view; S.params = params || {};
  var spec = loadSpec(view, S.params), quick = false;
  if (spec && !S.params._data && CACHE[spec.key]) { S.params._data = CACHE[spec.key]; quick = true; }
  closeModal();
  render();
  window.scrollTo(0, 0);
  if (quick) refreshQuiet(view, spec);
  baseQuiet(120e3);
}
/** 저장하지 않은 출석이 있는데 다른 곳으로 가려 할 때: 저장하고 나가기 / 그냥 나가기 / 계속 (next = 가려던 일) */
function attAsk(next) {
  S._next = next;
  modal('<h2>저장하지 않은 출석이 있어요</h2><p class="muted" style="margin:.2rem 0 .8rem">' + fmtD(S.att.date) + ' · ' + Object.keys(S.att.touched).map(function (c) { return cN(c); }).join(', ') + '</p>' +
    '<button class="btn ok" onclick="attLeave(1)">저장하고 나가기</button><button class="btn light" style="margin-top:.5rem" onclick="attLeave(0)">저장 안 하고 나가기</button><button class="btn light" style="margin-top:.5rem" onclick="closeModal()">계속 체크하기</button>');
}
function attLeave(keep) {
  var f = S._next, n = 0; S._next = null; closeModal();
  var end = function () { if (S.dirty && keep && n++ < 40) { setTimeout(end, 250); return; } if (S.dirty && keep) return; S.dirty = false; if (f) f(); };
  if (keep) { saveAtt(); end(); }   // 다른 선생님 기록을 확인하는 중이면 끝나고 저장된 뒤에 나감 (길어도 8초)
  else { attDraftDel(S.att.date); S.att.loaded = false; S.dirty = false; end(); }
}
/** 화면 위 [뒤로]: 휴대폰 뒤로 버튼과 같은 길로 */
function back() {
  if (!(HB.on && S.history.length && histAt() === S.history.length)) { backNow(); return; }
  if (Date.now() - (HB.bt || 0) < 700) return;   // 빠르게 두 번 누르면 두 칸을 물러나 앱 밖으로 나가던 것
  HB.bt = Date.now(); history.back();
}
function backNow() {
  var h = S.history.pop(), d = h || { view: 'home', params: {} };
  if (go(d.view, d.params, true) === false) { if (h) S.history.push(h); S._next = back; return false; }   // 저장하지 않은 출석이 있어서 남기로 함
}
/* ---------- 휴대폰의 뒤로 버튼 · 뒤로 밀기 ----------
   화면을 옮길 때마다 브라우저에도 한 칸씩 쌓아 둠 → 뒤로를 누르면 앱이 닫히지 않고 앞 화면으로.
   창이 열려 있으면 창만 닫고, 홈에서는 한 번 알려 주고 두 번째에 닫힘 */
var HB = { on: false, skip: 0 };
function histAt() { var h = history.state && history.state.here; return typeof h === 'number' ? h : -1; }
function histPut() { if (HB.on && !HB.skip) history.pushState({ here: S.history.length }, ''); }
/** 홈으로 처음부터: 쌓인 칸도 비움 */
function histHome() { S.history = []; var n = HB.on ? histAt() : 0; if (n > 0 && !HB.skip) { HB.skip = 1; history.go(-n); setTimeout(function () { HB.skip = 0; }, 800); } }
function histInit() {
  if (IS_GAS || !window.history || !history.pushState) return;
  HB.on = true; histHome();
  window.addEventListener('popstate', function () {
    HB.bt = 0;
    if (HB.skip) { HB.skip = 0; if (S.history.length > Math.max(histAt(), 0)) for (var i = Math.max(histAt(), 0) + 1; i <= S.history.length; i++) history.pushState({ here: i }, ''); return; }
    var at = histAt(), n = S.history.length;
    if ($('modal').innerHTML) { if (!document.querySelector('#modal .pinreq')) { if ($('md_q')) $('md_q').remove(); else modalX(); } if (at < n || at < 0) histPut(); return; }
    if (at > n) { HB.skip = 1; history.go(n - at); return; }   // 앞으로 가기는 쓰지 않음
    if (at === n) return;
    if (n) { while (S.history.length > Math.max(at, 0) + 1) S.history.pop(); if (backNow() === false) histPut(); return; }
    if (!S.user && LOGIN.step === 'code') { LOGIN.step = 'name'; LOGIN.code = ''; render(); histPut(); return; }
    if (S.user && S.view !== 'home' && S.view !== 'stuHome') { backNow(); histPut(); return; }
    toast('한 번 더 누르면 앱이 닫혀요');
  });
  // 홈에서도 첫 번째 뒤로에 바로 닫히지 않게 한 칸 (누른 적이 있어야 브라우저가 칸으로 쳐 줌)
  document.addEventListener('click', function () { if (histAt() < 0 && !HB.skip) history.pushState({ here: S.history.length }, ''); }, true);
}
/** 해마다 다른 자료를 보는 화면: 제목 옆에서 바로 연도 바꾸기 */
var YR_VIEW = { students: 1, sheet: 1, stats: 1, directory: 1, org: 1, notes: 1, officers: 1, newcomers: 1 };
function yrChip() { return S.boot && !S.boot.student && YR_VIEW[S.view] && (S.boot.years || []).length > 1 ? '<button class="yr2" onclick="yearMenu()" aria-label="연도 바꾸기">' + esc(S.boot.year) + '<i>▼</i></button>' : ''; }
function topbar(title, extra) {
  return '<div class="top"><button class="back" onclick="back()" aria-label="뒤로">' + ic('back') + '</button><h1>' + esc(title) + '</h1>' + yrChip() + (extra || '') + fsSeg() + '</div>';
}
/** 모든 화면 맨 위: 글씨 크기(가로로 넓은 버튼) + PC 넓게 보기 */
function toolStrip() {
  return '<div class="tools"><span class="fs-lb">글씨 크기</span>' + fsSeg() +
    '<button class="pcbtn" onclick="togglePC()">' + (isWide() ? '휴대폰 화면' : 'PC 넓게 보기') + '</button></div>';
}
function isWide() { var v = store('hs_pc'); return (v === null || v === undefined) ? window.innerWidth >= 900 : !!v; }
function applyWide() { document.body.classList.toggle('wide', isWide()); }
function togglePC() { store('hs_pc', !isWide()); applyWide(); renderKeep(); }
/** 화면을 그리다 문제가 생기면 흰 화면으로 두지 않고 되돌아갈 길을 보여 줌 */
function render() {
  try { render0(); }
  catch (e) {
    if (window.console) console.error(e); S._rerr = (S._rerr || 0) + 1;
    var home = S.view === 'home' || S.view === 'stuHome';
    if (home && S._snapOpen) throw e;   // 보관해 둔 자료가 깨진 것: autoLogin 이 버리고 새로 받음
    $('app').innerHTML = '<div class="card" style="margin:2rem .2rem;text-align:center"><h2 style="margin:.2rem 0">화면을 열지 못했어요</h2><p class="muted" style="margin:.3rem 0 .8rem">저장한 것은 그대로 있어요. 아래를 눌러 다시 열어 주세요.</p>' +
      (home || !S.user ? '' : '<button class="btn" onclick="S.history=[];go(S.boot.student?\'stuHome\':\'home\',{},true)">홈으로</button>') + '<button class="btn light" style="margin-top:.5rem" onclick="freshStart()">자료를 새로 받아 다시 열기</button><p class="muted" style="font-size:.75rem;margin:.7rem 0 0">' + esc(S.view + ' · ' + String(e && e.message).slice(0, 90)) + '</p></div>';
  }
}
/** 이 기기에 보관한 화면 자료만 버리고 다시 엶 (로그인 · 아직 못 보낸 저장 · 쓰던 글은 그대로) */
function freshStart() {
  ['hs_snap', 'hs_sx', 'hs_sbl', 'hs_perf', 'hs_about', 'hs_edge_rest', 'hs_edge_min'].forEach(unstore);
  var v = storeO('hs_slogin'); if (v) { delete v.b; store('hs_slogin', v); }
  S.dirty = false; sessSet('hs_reload', 'manual'); location.reload();
}
function render0() {
  if (S.user && S.boot && S.boot.pinNeed) setTimeout(pinAsk, 0);
  if (S.user && S.boot && S.boot.bakDue && !S._bak) { S._bak = 1; setTimeout(function () { call('weeklyBackup', {}, 'silent').catch(function () {}); }, 20000); }   // 7일에 한 번 시트 복사 (조용히)
  var app = $('app');
  if (!S.user || !S.boot) { app.innerHTML = toolStrip() + viewLogin(); return; }
  if (S.boot.student) { var sv = (/^stu/.test(S.view) && VIEWS[S.view]) || VIEWS.stuHome; app.innerHTML = sv(S.params); return; }   // 학생 앱: 가벼운 화면만 (미리 받기 없음)
  var v = VIEWS[S.view] || VIEWS.home;
  var out = v(S.params);
  if (typeof out === 'string') app.innerHTML = out + (out.indexOf('class="savebar"') < 0 ? bnav() : '');
  rcvMute();
  var spec = loadSpec(S.view, S.params);
  if (spec && S.params._data) CACHE[spec.key] = S.params._data;
  if (S.boot && S.user) warmUp();
}
/** 아래에서 올라오는 창: 맨 위 오른쪽 ✕, 저장 버튼이 있는 창에는 맨 아래 [저장하지 않고 닫기]도 */
function modal(html) {
  var hasSave = /onclick="[^"]*save/i.test(html);
  $('modal').innerHTML = '<div class="sheet-bg" onclick="if(event.target===this)modalX()"><div class="sheet">' +
    '<button class="sheet-x" onclick="modalX()" aria-label="닫기">✕</button>' + html +
    (hasSave ? '<button class="btn light" style="margin-top:.5rem" onclick="modalX()">저장하지 않고 닫기</button>' : '') + '</div></div>';
  MD.on = 0; mdOffer();
}
function closeModal() { if (MD.on) mdDrop(); MD.on = 0; $('modal').innerHTML = ''; }
/* 창에서 쓰던 글: 잘못 눌러 닫히지 않게 묻고, 앱이 꺼져도 이 기기에 남겨 두었다가 같은 창을 열면 이어서 쓰게 함
   (hs_md_이름 = 하나만. 번호 · 열쇠를 넣는 창은 남기지 않음) */
var MD = { on: 0, t: null };
function mdKey() { return S.auth && S.user ? 'hs_md_' + S.auth.name : ''; }
function mdFields() {
  return [].filter.call($('modal').querySelectorAll('input,textarea,select'), function (e) { return e.id && !e.readOnly && !/^(checkbox|radio|file|search|password|button)$/.test(e.type) && !/찾기|검색/.test(e.placeholder || ''); });
}
function mdNo() { return !!$('modal').querySelector('.pin4,.pinreq,input[type=password],[id^=ai_],#bl_paste,#bl_doctext'); }
/** 같은 창인지: 제목 + 처음 들어 있던 값 (다른 학생 글이 섞이지 않게) */
function mdSig() {
  var h = $('modal').querySelector('h2');
  return S.boot.year + '|' + (h ? h.textContent : '') + '|' + mdFields().filter(function (e) { return e.tagName !== 'SELECT' && e.type !== 'date' && e.type !== 'month'; }).map(function (e) { return e.id + '=' + e.defaultValue; }).join('&');
}
function mdTyped() { return MD.on && mdFields().some(function (e) { return e.tagName !== 'SELECT' && e.value.trim() !== e.defaultValue.trim(); }); }
function mdSave() {
  clearTimeout(MD.t); if (!mdKey() || !$('modal').innerHTML || mdNo()) return;
  if (!mdTyped()) { if (MD.on) mdDrop(); return; }
  var v = {}; mdFields().forEach(function (e) { v[e.id] = e.value; });
  storeHard(mdKey(), { g: mdSig(), t: Date.now(), v: v, nf: $('nt_c') ? NF : null });
}
function mdDrop() { clearTimeout(MD.t); if (mdKey()) unstore(mdKey()); }
function mdGet() { var d = mdKey() && storeO(mdKey()); return d && d.v && typeof d.v === 'object' && Date.now() - d.t < 14 * 864e5 ? d : null; }
function mdOffer() {
  var d = S.boot && mdGet(); if (!d || mdNo() || d.g !== mdSig() || $('md_of')) return;
  var h = $('modal').querySelector('h2'), n = new Date(d.t), s = d.nf && d.nf.sid && stuById(d.nf.sid); if (!h) return;
  h.insertAdjacentHTML('afterend', '<div class="hint warm" id="md_of" style="display:block;margin:.4rem 0"><b>쓰다 만 글이 있어요</b> <span class="muted">' + (s ? esc(s.이름) + ' · ' : '') + (n.getMonth() + 1) + '/' + n.getDate() + ' ' + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2) + '</span><div class="row" style="margin-top:.45rem"><button class="btn light small" onclick="mdDrop();$(\'md_of\').remove()">지우기</button><button class="btn small" onclick="mdBack()">이어서 쓰기</button></div></div>');
}
function mdBack() {
  var d = mdGet(); if (!d) return;
  if (d.nf && $('nt_c')) { NF = d.nf; mdDrop(); drawNoteForm(); }
  Object.keys(d.v).forEach(function (id) { var e = $(id); if (e) e.value = d.v[id]; });
  MD.on = 1; var o = $('md_of'); if (o) o.remove(); mdSave();
}
/** 사람이 창을 닫을 때(✕ · 창 밖 · 휴대폰 뒤로): 쓴 글이 있으면 먼저 물음 */
function modalX() {
  if (!mdTyped()) { closeModal(); return; }
  if ($('md_q')) return;
  $('modal').querySelector('.sheet').insertAdjacentHTML('beforeend', '<div id="md_q" role="alertdialog" aria-label="쓰던 글이 있어요"><b>쓰던 글이 있어요. 지우고 닫을까요?</b><div class="row" style="margin-top:.5rem"><button class="btn light small" onclick="closeModal()">지우고 닫기</button><button class="btn small" onclick="$(\'md_q\').remove()">계속 쓰기</button></div></div>');
}
document.addEventListener('input', function (e) {
  var x = e.target; if (!x.closest || !x.closest('#modal') || !/^(INPUT|TEXTAREA|SELECT)$/.test(x.tagName)) return;
  if (x.tagName !== 'SELECT') MD.on = 1; clearTimeout(MD.t); MD.t = setTimeout(mdSave, 500);
}, true);
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && MD.on) mdSave(); });

/* ========================= 내 번호 정하기 =========================
   로그인 번호를 전화번호와 따로 둠. 아직 안 정했거나(1) 임시 번호로 들어왔으면(2) 홈이 열릴 때 먼저 정함 */
function pinAsk() {
  if (!S.user || !S.boot || !S.boot.pinNeed || S._pinDone || S._pinSkip || S._snapOpen || $('modal').innerHTML || S.dirty || (S.view !== 'home' && S.view !== 'stuHome')) return;
  $('toast').style.display = 'none';   // 환영 인사가 글을 가리지 않게
  pinBox(S.boot.pinNeed);
}
/** 이름을 잘못 골라 들어왔을 때: 번호를 정하지 않고 첫 화면으로 */
function pinBackB() { return '<button class="btn light" style="margin-top:.5rem" onclick="pinBack()">‹ 첫 화면으로</button>'; }
function pinBack() { if (S._pinP) { toast('저장 중이에요. 잠시만 기다려 주세요'); return; } if (S.boot && S.boot.student) stuGone(''); else logout(true); }
function pinBox(need) {
  var stu = S.boot.student, inp = function (id, l) { return '<label for="' + id + '">' + l + '</label><input id="' + id + '" class="pin4" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="숫자 4자리">'; };
  var h = '<h2>' + (need ? '내 번호를 정해 주세요' : '내 번호 바꾸기') + '</h2><p class="muted" style="margin:.2rem 0 .5rem">' +
    (need === 2 ? '지금 번호는 임시 번호예요. ' + '나만 아는 번호로 바꿔 주세요.' : need ? (stu ? '전화번호는 친구들도 볼 수 있어서, 이제 나만 아는 번호로 들어와요.' : '나만 아는 번호로 정해 주세요. 다음부터 이 번호로 들어와요.') : '바꾸면 다른 기기에서는 새 번호로 다시 들어와야 해요.') + '</p>' +
    (stu ? '' : '<div class="hint warn" style="margin:.4rem 0"><b>전화번호 뒷자리는 되도록 쓰지 말아 주세요.</b> 학생들도 이 앱을 쓰고 선생님 전화번호를 볼 수 있어서, 선생님 이름으로 들어올 수 있어요. 다른 번호를 외우기 어려울 때만 써 주세요.</div>') +
    (need ? '' : inp('pn_c', '지금 번호')) + inp('pn_a', '새 번호') + inp('pn_b', '새 번호 한 번 더') +
    '<p class="muted" style="font-size:.8rem;margin:.5rem 0 0">' + (stu ? '전화번호 뒷자리 · ' : '') + '생일 · 1234 같은 번호는 쓸 수 없어요. 잊어버리면 ' + (stu ? '담임 선생님' : '담당 선생님') + '께 임시 번호를 받을 수 있어요.</p>' +
    '<p class="pinmsg" id="pn_m" role="alert"></p><button class="btn" id="pn_go" onclick="pinSave(' + need + ')">' + (need ? '정하기' : '바꾸기') + '</button>';
  if (!need) { modal(h); return; }
  $('modal').innerHTML = '<div class="sheet-bg pinreq"><div class="sheet">' + h + '<div id="pn_later"></div>' + pinBackB() + '</div></div>';
}
function pinSave(need) {
  var v = function (id) { var e = $(id); return e ? e.value.trim() : ''; }, a = v('pn_a'), say = function (t) { var m = $('pn_m'); if (m) m.textContent = t; };
  if (!need && !/^\d{4}$/.test(v('pn_c'))) { say('지금 번호 4자리를 넣어 주세요'); return; }
  if (!/^\d{4}$/.test(a)) { say('새 번호는 숫자 4자리로 정해 주세요'); return; }
  if (a !== v('pn_b')) { say('두 번 쓴 새 번호가 서로 달라요'); return; }
  if (!S.boot.student && !needSynced()) return;
  var stu = S.boot.student, b = $('pn_go'), end; if (b.disabled) return; b.disabled = true; b.textContent = '저장 중…'; say('');
  if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
  loading(true); ldSay([[0, '번호를 저장하는 중이에요', '조금만 기다려 주세요'], [6000, '조금 오래 걸리고 있어요', '앱을 닫지 말고 그대로 기다려 주세요']]);
  S._pinP = new Promise(function (f) { end = f; });
  call(stu ? 'stuPin' : 'savePin', { pin: a, cur: v('pn_c'), dev: devName() }, 'silent').then(function (d) {
    loading(false); S._pinDone = 1; S.boot.pinNeed = 0;
    if (stu) {
      S.auth.token = d.token; S.stu.pinNeed = 0;
      var w = stuLoad(); if (w) { w.token = d.token; if (w.b) w.b.pinNeed = 0; stuStore(w); }
    } else { S._token = d.token; saveLogin(S.user, !!store('hs_login')); saveSnapSoon(); }
    S._pinP = null; end(); closeModal(); render();
    if (need === 1 || (need && !store('hs_dsg'))) dsgFirst(); else toast('번호를 정했어요. 다음부터 이 번호로 들어와요', 4000);
  }).catch(function (e) {
    loading(false); S._pinP = null; end(); if (!S.user) return;
    b = $('pn_go'); if (b) { b.disabled = false; b.textContent = need ? '정하기' : '바꾸기'; }
    if (e && e.auth) { toast(e.error || '다시 로그인해 주세요'); logout(true, true, e.error); return; }
    say((e && e.error) || '인터넷이 약해서 확인하지 못했어요. 다시 로그인하라고 나오면 방금 정한 번호를 넣어 보세요');
    if (need && !(e && e.error) && $('pn_later')) $('pn_later').innerHTML = '<button class="btn light" style="margin-top:.5rem" onclick="S._pinSkip=1;closeModal()">나중에 하기</button>';
  });
}
/** 처음 들어와 번호를 정한 바로 뒤: 앱 디자인 고르기. 누르면 뒤 화면까지 바로 바뀌어 보고 고를 수 있음 */
function dsgFirst() {
  $('modal').innerHTML = '<div class="sheet-bg pinreq dsgfirst"><div class="sheet"><h2>앱 디자인을 골라 주세요</h2><p class="muted" style="margin:.2rem 0 .6rem">번호를 정했어요 ✓ 누르면 바로 바뀌어요. 나중에 ' +
    (S.boot && S.boot.student ? '[내 정보]' : '[설정]') + '에서 언제든 바꿀 수 있어요.</p><div id="dg_first">' + dsgPick() + '</div><button class="btn" style="margin-top:.8rem" onclick="dsgDone()">이 디자인으로 시작하기</button>' + pinBackB() + '</div></div>';
}
function dsgDone() { store('hs_dsg', dsg()); closeModal(); render(); toast('반가워요! 다음부터 방금 정한 번호로 들어와요', 4000); }
/** 만든 임시 번호 보여 주기 · 내 휴대폰 문자 앱으로 보내기 */
function pinMsg(nm, pin, stu) {
  return '[HERE. 목민교회 고등부 앱]\n' + nm + (stu ? '' : ' 선생님') + ' 임시 번호는 ' + pin + ' 이에요.\n' + location.href.split(/[?#]/)[0] + (stu ? '?stu' : '') + '\n들어오면 바로 내 번호를 새로 정해 주세요.';
}
function pinDone(nm, pin, telNo, stu) {
  PIN_MSG = pinMsg(nm, pin, stu); var n = String(telNo || '').replace(/\D/g, '');
  modal('<h2>' + esc(nm) + ' 임시 번호</h2><div class="pinbig">' + esc(pin) + '</div><p class="muted">본인에게만 알려 주세요. 이 번호로 들어오면 바로 새 번호를 정하게 돼요. 이 창을 닫으면 다시 볼 수 없어요.</p>' +
    (n.length >= 8 ? '<a class="btn light" style="margin-bottom:.5rem" href="sms:' + n + '?&body=' + encodeURIComponent(PIN_MSG) + '">' + ic('chat') + ' 본인 휴대폰으로 문자 보내기</a>' : '') +
    '<button class="btn light" style="margin-bottom:.5rem" onclick="copyText(PIN_MSG,\'안내 글을 복사했어요\')">안내 글 복사</button>' +
    '<button class="btn" onclick="closeModal();render()">확인</button>');
}
var PIN_MSG = '';
/** 번호를 잊은 분께 임시 번호 (o = {name} 선생님 · {id} 학생) */
function pinTemp(o, nm) {
  if (!confirm(nm + '의 임시 번호를 만들까요?\n지금 쓰던 번호와 로그인은 바로 풀려요.')) return;
  call('savePinTemp', o).then(function (d) {
    if (S.view === 'student' && S.params._data) S.params._data.pin = 'T';
    pinDone(nm, d.pin, o.id ? (stuById(o.id) || {}).연락처 : ((S.boot.teachers || []).filter(function (t) { return t.이름 === o.name; })[0] || {}).연락처, !!o.id);
  }).catch(function () {});
}

var VIEWS = {};   // 화면들 (관리자 화면이 먼저 등록되므로 여기서 선언)

/* ========================= 로그인: 연도 → 이름 → 내 번호 ========================= */
var LOGIN = { mode: /[?&]stu\b/.test(location.search) || store('hs_lmode') === 'stu' ? 'stu' : 't', step: 'name', year: '', years: null, defaultYear: '', lists: {}, name: '', code: '', busy: false };
function loadLoginInfo(year) {
  // 이 기기에 기억해 둔 이름 목록을 먼저 보여주고, 서버에서 새로 받아 바꿈
  var cached = storeO('hs_li');
  if (cached && !LOGIN.years) { LOGIN.years = cached.years; LOGIN.pinOnly = cached.pinOnly; LOGIN.defaultYear = cached.defaultYear; LOGIN.lists = cached.lists || {}; LOGIN.year = LOGIN.year || cached.defaultYear; }
  LOGIN._loading = true; LOGIN._bad = 0; clearTimeout(LOGIN._rt);
  return call('loginInfo', { year: year || '' }, 'silent').then(function (d) {
    LOGIN._loading = false;
    LOGIN.years = d.years; LOGIN.defaultYear = d.defaultYear; LOGIN.pinOnly = !!d.pinOnly;
    if (!LOGIN.year || LOGIN.year === d.year || (!year && !LOGIN._pick)) LOGIN.year = d.year;   // 처음 물은 답이 늦게 와도, 그사이 고른 연도는 그대로
    LOGIN.lists[d.year] = d.teachers;
    store('hs_li', { pinOnly: !!d.pinOnly, years: d.years, defaultYear: d.defaultYear, lists: LOGIN.lists });
    if (!S.user) render();
  }).catch(function () {   // 바로 또 묻지 않고 안내를 보여 줌 · 6초마다 저절로 한 번씩 다시
    LOGIN._loading = false; LOGIN._bad = 1; clearTimeout(LOGIN._rt); LOGIN._rt = setTimeout(lgAgain, 6000); if (!S.user && LOGIN.mode !== 'stu') render();
  });
}
function lgAgain() { if (S.user || !LOGIN._bad || LOGIN._loading) return; if (LOGIN.mode === 'stu' || LOGIN.step === 'code') { LOGIN._bad = 0; return; } loadLoginInfo(LOGIN.years ? LOGIN.year : ''); render(); }
function lgWait() { return LOGIN._bad ? '<div class="empty">인터넷 연결을 확인해 주세요<br><small class="muted">이어지면 저절로 이름이 나와요</small><br><button class="btn light small" style="margin-top:.7rem" onclick="lgAgain()">다시 받기</button></div>' : '<div class="empty load">불러오는 중…</div>'; }
/** 선생님 · 학생 탭: 고른 쪽을 기억해서 다음에도 그대로 (학생에게 보내는 주소는 ?stu) */
function lgMode(m) { LOGIN.err = ''; LOGIN.mode = m; store('hs_lmode', m); render(); }
function loginSeg() {
  var m = LOGIN.mode === 'stu';
  return '<div class="lseg" role="tablist"><button role="tab" class="' + (m ? '' : 'on') + '" onclick="lgMode(\'t\')">선생님</button>' +
    '<button role="tab" class="' + (m ? 'on' : '') + '" onclick="lgMode(\'stu\')">학생</button></div>';
}
function viewLogin() {
  var head = '<div class="login-hero">' + wordmark(true) + '</div>';
  if (LOGIN.mode === 'stu') {
    if (Date.now() - (LOGIN._warm || 0) > 48e4) { LOGIN._warm = Date.now(); setTimeout(function () { call('loginInfo', { warm: 1 }, 'silent').catch(function () {}); }, 50); }   // 이름을 치는 동안 서버가 미리 준비
    return head + loginSeg() + stuLoginView();
  }
  if (!LOGIN.years && !LOGIN._loading && !LOGIN._bad) loadLoginInfo('');
  if (!LOGIN.years) return head + loginSeg() + lgWait() + verLine('margin-top:1.2rem') + sigFooter();
  var list = LOGIN.lists[LOGIN.year];
  if (!list && !LOGIN._loading && !LOGIN._bad) loadLoginInfo(LOGIN.year);

  if (LOGIN.step === 'code') {
    var dots = '';
    for (var i = 0; i < 4; i++) dots += '<i class="' + (LOGIN.code.length > i ? 'on' : '') + '"></i>';
    var keys = [1, 2, 3, 4, 5, 6, 7, 8, 9, '처음', 0, '지우기'].map(function (k) {
      return '<button class="' + (k === '지우기' || k === '처음' ? 'k-del' : '') + '" onclick="codeKey(\'' + k + '\')">' + k + '</button>';
    }).join('');
    return head + '<div class="who"><span class="av">' + esc(LOGIN.name.charAt(0)) + '</span><div><b>' + esc(callName(LOGIN.name)) + '</b><span>' + esc(LOGIN.year) + '년</span></div></div>' +
      '<p style="text-align:center;margin:.9rem 0 0"><b>내 번호 4자리</b>를 눌러 주세요' + (LOGIN.pinOnly ? '' : '<br><small class="muted">아직 안 정했으면 전화번호 뒷자리 4자리</small>') + '</p>' +
      '<div class="pin-dots">' + dots + '</div>' + lgErr() + '<div class="pad">' + keys + '</div>' +
      '<label class="keep"><input type="checkbox" ' + (LOGIN.keep !== false ? 'checked' : '') + ' onchange="LOGIN.keep=this.checked">이 기기에 로그인 유지</label>' +
      '<p class="muted" style="text-align:center;margin:.2rem 0 0">다른 사람 휴대폰 · 교회 PC라면 체크를 끄고 들어오세요.</p>' +
      '<p class="muted" style="text-align:center;margin:.35rem 0 0">번호를 잊었으면 담당 선생님께 임시 번호를 받아 주세요.</p>' +
      '<div class="hint" style="margin-top:.8rem">구글시트와 연결되어 있어서 <b>처음 들어올 때는 조금 기다려야 해요</b> (10초쯤). 한 번 들어오면 모든 메뉴 자료를 미리 받아 두고, 로그인을 유지한 기기는 다음부터 바로 열려요.</div>' + verLine('margin-top:1.2rem') + sigFooter();
  }

  var years = '<div class="yearsel">' + LOGIN.years.map(function (y) {
    var tag = y === LOGIN.defaultYear ? '기본' : y < LOGIN.defaultYear ? '지난 자료' : '준비 중';
    return '<button class="' + (y === LOGIN.year ? 'on' : '') + '" onclick="pickYear(\'' + y + '\')"><b>' + y + '</b><small>' + tag + '</small></button>';
  }).join('') + '</div>';
  var rows = !list ? lgWait() : list.map(function (t) {
    var sub = tSub(t);
    return '<button class="list-item" ' + (t.ok ? 'onclick="pickTeacher(\'' + esc(t.이름) + '\')"' : 'onclick="toast(\'연락처가 등록되어 있지 않아요. 담당 선생님께 문의해 주세요\')" style="opacity:.55"') + '>' +
      '<span class="av">' + esc((t.이름 || '?').charAt(0)) + '</span><span class="grow"><b>' + esc(t.이름) + '</b> <span class="muted">' + esc(t.직분 || '') + '</span>' +
      '<br><span class="muted">' + (t.ok ? esc(sub) || '고등부 선생님' : '연락처 없음') + '</span></span></button>';
  }).join('');
  return head + loginSeg() + appIntro() + (LOGIN.years.length > 1 ? years : '') +
    '<h3 style="margin:1rem 0 .2rem">어느 선생님이세요?</h3><p class="muted" style="margin:0">반가워요! 내 이름을 눌러 주세요</p>' + rows + verLine('margin-top:1.2rem') + sigFooter();
}
function pickYear(y) {
  var has = !!LOGIN.lists[y]; LOGIN.year = LOGIN._pick = y; LOGIN.step = 'name'; LOGIN.err = ''; LOGIN._loading = true; render();   // _loading: render가 한 번 더 묻지 않게
  if (!has) ldYear(y, '이름 목록을 받는 중이에요');
  var pr = loadLoginInfo(y), end = function () { if (!has) loading(false); if (LOGIN.year === y && !LOGIN.lists[y]) toast('인터넷이 약해서 받지 못했어요. 연도를 다시 눌러 주세요', 5000, 1); };
  if (has) rcv(pr); pr.then(end, end);
}
function ldYear(y, a) { loading(true); ldSay([[0, y + '년으로 바꾸는 중이에요', a], [5000, y + '년 자료를 받는 중이에요', '잘 눌렸어요. 조금만 기다려 주세요'], [12000, '조금 오래 걸리고 있어요', '앱을 닫지 말고 그대로 기다려 주세요']]); }
function pickTeacher(n) { LOGIN.err = ''; LOGIN.name = n; LOGIN.code = ''; LOGIN.step = 'code'; render(); }
function lgErr() { return LOGIN.err ? '<p class="lgerr" role="alert">' + esc(LOGIN.err) + '</p>' : ''; }
function codeKey(k) {
  if (LOGIN.busy || S.user) return;   // 이미 들어왔으면 늦게 온 누름은 버림
  LOGIN.err = '';
  if (k === '처음') { LOGIN.step = 'name'; LOGIN.code = ''; render(); return; }
  if (k === '지우기') LOGIN.code = LOGIN.code.slice(0, -1);
  else if (LOGIN.code.length < 4) LOGIN.code += k;
  render();
  if (LOGIN.code.length === 4) tryLogin();
}
function tryLogin() {
  S.auth = { year: LOGIN.year, name: LOGIN.name, code: LOGIN.code };
  LOGIN.busy = true; S._pinDone = S._pinSkip = 0;
  var bootP = call('boot', { dev: devName() }, 'silent');
  ldLogin();
  bootP.then(function (b) {
    LOGIN.busy = false; LOGIN.code = ''; loading(false);
    saveLogin(LOGIN.name);   // 번호는 버리고 열쇠만 보관
    afterBoot(b);
    toast(callName(S.user) + ', 환영합니다!');
  }).catch(function (e) { LOGIN.busy = false; loading(false); LOGIN.code = ''; S.auth = null; LOGIN.err = (e && e.error) || '인터넷 연결을 확인하고 번호를 다시 눌러 주세요'; render(); });
}
function afterBoot(b) {
  S.boot = b; S.user = b.me.이름; S.auth.year = b.year; store('hs_about', b.about || '');
  CACHE = {}; ATT = {}; CACHEV = {}; S._ver = ''; S._warm = false; S.att = null;
  S.view = 'home'; S.params = {}; histHome();
  render(); loadOut(); saveSnapSoon();
}
/** 보관해 둔 자료로 먼저 연 뒤 서버 자료가 오면: 같은 해면 지금 화면을 그대로 두고 자료만 바꿈 */
function softBoot(b) {
  if (!S.boot || b.year !== S.boot.year || b.me.이름 !== S.user) { afterBoot(b); return; }
  S.boot = b; S.auth.year = b.year; store('hs_about', b.about || '');
  S._warm = false;
  if (!$('modal').innerHTML && !S.dirty && (S.view === 'home' || !loadSpec(S.view, S.params))) render(); else warmUp();
}
function logout(silent, again, why) {
  if (S.boot && S.boot.student) { stuLogout(silent, why); return; }
  if (!silent && OUT.q.length) { flushOut(); toast('저장 중인 내용이 있어요. 잠시 후 다시 눌러 주세요'); return; }
  var df = !silent && (Object.keys(attDrafts()).length || mdGet());
  if (!silent && !confirm(df ? '저장하지 않은 출석이나 쓰다 만 글이 있어요. 로그아웃하면 지워져요.\n로그아웃 할까요?' : OUT.fail.length ? '저장하지 못한 것이 ' + OUT.fail.length + '건 있어요. 로그아웃하면 지워져요.\n로그아웃 할까요?' : '로그아웃 할까요?')) return;
  if (!silent) { OUT.fail = []; saveFail(); if (attDKey()) unstore(attDKey()); mdDrop(); } else { mdSave(); MD.on = 0; }   // 열쇠가 만료된 것이면 쓰던 것은 남겨 둠
  var nm = S.auth && S.auth.name, yr = S.auth && S.auth.year;
  // 이 기기에 남은 로그인·화면 자료를 지움
  clearLogin(); unstore(SNAP_KEY); S.user = null; S.auth = null; S.boot = null; S.role = ''; S.isSuper = false; S.fin = false; CACHE = {}; ATT = {}; CACHEV = {}; S.grace = null; S.GR = {}; S._ver = ''; S._warm = false; S.att = null; S.params = {};
  closeModal(); histHome(); S._pinDone = S._pinSkip = S._bak = 0; S._attOk = {};
  LOGIN.mode = 't'; LOGIN.err = again ? lgWhy(why) : ''; LOGIN.step = 'name'; LOGIN.code = ''; LOGIN.busy = false; LOGIN.year = LOGIN.defaultYear || LOGIN.year;
  if (again && nm) { LOGIN.name = nm; LOGIN.step = 'code'; LOGIN.year = yr || LOGIN.year; }   // 열쇠가 만료됨 → 번호만 다시
  render();
}
/** 로그인이 저절로 풀렸을 때 번호 칸 아래에 남길 까닭 (잠깐 뜨는 알림은 놓치기 쉬움) */
function lgWhy(m) { return !m || /^다시 로그인/.test(m) ? '로그인이 풀렸어요. 번호를 다시 넣어 주세요' : m; }
/** 컴퓨터 자판으로도 번호를 누를 수 있게 (선생님 번호 화면에서만) */
document.addEventListener('keydown', function (e) {
  if (S.user || LOGIN.mode === 'stu' || LOGIN.step !== 'code' || e.ctrlKey || e.altKey || e.metaKey || e.repeat || $('modal').innerHTML || !document.querySelector('#app .pad')) return;
  if (/^[0-9]$/.test(e.key)) codeKey(e.key); else if (e.key === 'Backspace') { e.preventDefault(); codeKey('지우기'); }
});
/** 들어온 뒤 연도 바꾸기 (같은 이름·번호로) */
function yearMenu() {
  var ys = S.boot.years || [S.boot.year];
  modal('<h2>연도 선택</h2><p class="muted">지난해 자료는 참고용이에요.</p><div class="yearsel">' + ys.map(function (y) {
    return '<button class="' + (y === S.boot.year ? 'on' : '') + '" onclick="switchYear(\'' + y + '\')"><b>' + y + '</b><small>' + (y === (S.boot.editYear || S.boot.latestYear) ? '올해' : y > (S.boot.editYear || '') ? '준비 중' : '지난 자료') + '</small></button>';
  }).join('') + '</div>');
}
function switchYear(y) {
  closeModal();
  if (y === S.boot.year) return;
  if (!needSynced()) return;
  if (S.dirty) { attAsk(function () { switchYear(y); }); return; }
  var keep = YR_VIEW[S.view] ? S.view : '';   // 보던 화면 그대로 다른 해 자료로
  var old = S.auth.year; S.auth.year = y;
  ldYear(y, '자료를 받고 있어요. 조금만 기다려 주세요');
  call('boot', {}, true).then(function (b) { loading(false); afterBoot(b); if (keep) go(keep, {}); toast(y + '년 자료를 보고 있어요'); })
    .catch(function () { loading(false); if (S.auth) S.auth.year = old; if (S.user) render(); });
}
/** 지난 해 = 올해(기본 연도)보다 앞선 해. 내년 시트가 미리 있어도 올해는 지난 해가 아님 */
function isPastYear() { var e = S.boot && (S.boot.editYear || S.boot.latestYear); return !!(e && S.boot.year < e); }
function isSuper() { return !!S.isSuper; }

/* ========================= 관리자 ========================= */
/* 권한은 따로따로 체크 (시트 '권한' 칸에는 "일반, 구성, 회계, 권한지정" 처럼 저장. 예전 값도 읽음) */
var PERMS = [
  ['일반', '일반', '앱 사용 (끄면 로그인할 수 없어요)'],
  ['구성', '구성 관리', '반 편성 · 학생 · 선생님 · 공지 · 조직표 등'],
  ['회계', '회계', '회계 기록 · 예산 · 보고서'],
  ['서기', '서기', '주간 교육활동 보고서 쓰기 · 고치기'],
  ['권한지정', '권한 지정', '이 권한 체크 바꾸기 · 새 연도 만들기 (구성 관리 포함)'],
  ['전체보기', '전체 보기', '모든 화면 보기만 (고치기 없음) · 전화번호는 주소록에 안 보임 · 위임목사님 등'],
  ['통계제외', '출석 통계 빼기', '교사 출석 통계 · 주간 보고서 교사 출석 인원에서 뺌 (다른 권한은 그대로) · 목사님 · 전도사님은 체크 안 해도 늘 빠져요']];
function permsOf(v) {
  v = String(v || '').trim();
  var f = { 일반: true, 구성: false, 회계: false, 서기: false, 권한지정: false, 전체보기: false };
  if (v === '최고관리자') return { 일반: true, 구성: true, 회계: true, 서기: true, 권한지정: true };
  if (v === '관리자') { f.구성 = true; f.회계 = true; return f; }
  if (v === '회계') { f.회계 = true; return f; }
  if (v === '' || v === '교사') return f;
  var parts = v.split(/[,\s·/]+/);
  PERMS.forEach(function (p) { f[p[0]] = parts.indexOf(p[0]) >= 0; });
  if (f.권한지정) { f.구성 = true; f.일반 = true; }
  return f;
}
function permStr(f) { if (f.권한지정) { f.구성 = true; f.일반 = true; } var s = PERMS.map(function (p) { return p[0]; }).filter(function (k) { return f[k]; }).join(', '); return f.일반 ? s : '중지' + (s ? ', ' + s : ''); }
function roleBadge(r) {
  var f = permsOf(r), b = function (icon, color, title) { return ' <span title="' + title + '" style="color:' + color + ';display:inline-flex;vertical-align:-2px">' + ic(icon) + '</span>'; };
  if (!f.일반) return ' <span class="badge r">사용 안 함</span>';
  return (f.권한지정 ? b('shield', 'var(--ci-blue)', '권한 지정') : f.구성 ? b('gear', 'var(--ci-orange)', '구성 관리') : '') + (f.회계 ? b('coin', 'var(--ok)', '회계') : '') + (f.서기 ? b('doc', 'var(--ci-blue)', '서기') : '') + (f.전체보기 && !f.구성 ? b('search', 'var(--sub)', '전체 보기') : '');
}
/** 권한 체크: 권한 지정을 켜면 구성 관리 · 일반도 함께 켜짐 */
function permTick(k) {
  var on = function (x) { var el = $('pm_' + x); return el && el.checked; };
  if (k === '권한지정' && on('권한지정')) { $('pm_구성').checked = true; $('pm_일반').checked = true; }
  if ((k === '구성' || k === '일반') && !on(k) && on('권한지정')) { $('pm_권한지정').checked = false; }
}
function reloadBoot() { return call('boot', {}, true).then(function (b) { S.boot = b; }).catch(function () {}); }

VIEWS.admin = function () {
  var item = function (icon, cls, title, desc, view) {
    return '<button class="tile ' + cls + ' wide" onclick="go(\'' + view + '\')" style="min-height:4.4rem"><span class="ib">' + ic(icon) + '</span><span><b>' + title + '</b><small style="text-transform:none;letter-spacing:0;font-size:.78rem;font-weight:600;color:var(--sub)">' + desc + '</small></span></button>';
  };
  return topbar('구성 관리') +
    '<div class="hint" style="margin-top:.7rem">' + esc(S.boot.year) + '년 구성을 고치는 곳입니다. 학생 명단과 조직표는 홈 메뉴에서 고쳐요.</div>' +
    '<h3 class="mg-h">선생님</h3><div class="tiles">' +
    item('people', 't-blue', '선생님 정보 · 권한', '이름 · 직분 · 연락처 · 생일 · 앱 권한', 'admTeachers') +
    item('layers', 't-lime', '반 편성 · 선생님 배정', '반 추가/삭제, 반마다 담임 · 부담임 · 보조교사', 'admClasses') +
    '</div><h3 class="mg-h">학생</h3><div class="tiles">' +
    item('check', 't-rose', '학생 반 배정', '학생마다 반 · 상태(재적/장결/졸업) 한꺼번에', 'admStudents') +
    item('shield', 't-sky', '학생 로그인 관리', '전화번호 없는 학생 · 번호 지정 · 잠긴 것 풀기', 'admStuLogin') +
    '</div><h3 class="mg-h">앱 운영</h3><div class="tiles">' +
    item('calendar', 't-lilac', '연도 관리', '연도별 시트, 새 연도 시작하기', 'admYears') +
    item('sliders', 't-peach', '앱 설정', '부서명, 인사말, 교사 단톡방 링크', 'admSettings') +
    item('layers', 't-lime', '선택 항목', '새신자 교육 주수, 학생 상태, 면담 종류, 회계 항목', 'admOpts') +
    item('student', 't-sky', '학생 앱', '학생 로그인 번호 · 교회 위치 · 학생 출석 기록', 'admStuApp') +
    item('sheet', 't-lime', '시트 반영 기록', '언제 · 누가 · 몇 건 구글시트에 저장했는지', 'admSync') +
    item('shield', 't-blue', '보안 · 접속 기록', '누가 언제 들어왔는지, 모든 기기 다시 로그인', 'admSecurity') +
    '</div>';
};

/* ---- 선생님 · 권한 ---- */
/** 볼 수 있는 연도: 시작(새로 온 선생님이 지난 자료 보기) · 끝(나가는 선생님) */
/* ========================= 주간 교육활동 보고서 (서기) =========================
   출석 · 새신자 · 교사 출석 · 대표기도 · 결재 이름 · 헌금(회계)은 자동으로 채움.
   [수정]으로 고친 칸만 따로 보관 → 안 고친 칸은 늘 최신 자동 값. [이미지로 저장]은 그림 파일로 */
var RP_W = 1210;
function rpDate(p) { return (p && p.date) || yearSunday(1); }
function rpN(v) { var s = String(v == null ? '' : v).replace(/[^\d-]/g, ''); return s === '' ? '' : (+s).toLocaleString('ko-KR'); }
function rpVal(v) { return v === undefined || v === null ? '' : v; }
/** 자동 값 + 고친 값 */
function rpMerge(d) {
  var a = d.auto || {}, s = d.saved || {}, m = {};
  var pickO = function (k, sub) { var sv = s[k] || {}, av = a[k] || {}, o = {}; sub.forEach(function (x) { o[x] = sv[x] !== undefined ? sv[x] : rpVal(av[x]); }); return o; };
  m.sign = pickO('sign', ['서기', '총무', '부장', '교역자']);
  ['성경', '설교', '기도', '특이', '건의', '기도제목', 'absent'].forEach(function (k) { m[k] = s[k] !== undefined ? s[k] : rpVal(a[k]); });
  m.edu = pickO('edu', ['일시', '장소', '인원', '내용']);
  m.plan = pickO('plan', ['학생', '교사', '특이']);
  m.t = pickO('t', ['재적', '출석', '결석']);
  m.offer = (s.offer || a.offer || []).map(function (o) { return { k: o.k, v: o.v, m: o.m || '' }; });
  m.stu = {};
  Object.keys(a.stu || {}).concat(Object.keys(s.stu || {})).forEach(function (c) {
    if (m.stu[c]) return;
    var av = (a.stu || {})[c] || {}, sv = (s.stu || {})[c] || {};
    m.stu[c] = {}; ['재적', '출석', '결석', '새신자'].forEach(function (k) { m.stu[c][k] = sv[k] !== undefined ? sv[k] : rpVal(av[k]); });
  });
  return m;
}
function rpSum(list) { var any = false, n = 0; list.forEach(function (v) { if (String(v) !== '') { any = true; n += +String(v).replace(/[^\d-]/g, '') || 0; } }); return any ? n : ''; }
function rpBr(s) { return esc(s).replace(/\n/g, '<br>'); }
function rpV(t) { return t.split('').map(esc).join('<br>'); }
/** 보고서 한 장: 종이 양식(가로 1210px 기준) 그대로 */
function rpHtml(m, date, ap, preview) {
  var d = parseD(date), sg = m.sign; ap = ap || {};
  var cg = function (ws) { return '<colgroup>' + ws.map(function (w) { return '<col style="width:' + w + 'px">'; }).join('') + '</colgroup>'; };
  var head = '<div class="rp-head"><div class="rp-tt"><h1>(고등)부 주간 교육활동 보고서</h1><p>' + d.getFullYear() + ' 년 &nbsp;' + (d.getMonth() + 1) + ' 월 &nbsp; ' + d.getDate() + ' 일</p></div>' +
    '<table class="rp-sign">' + cg([33, 87, 99, 100, 98]) + '<tr class="rp-h"><td rowspan="2" class="rp-sl">결<br>재</td><td>서 기</td><td>총 무</td><td>부 장</td><td>교역자</td></tr>' +
    '<tr class="rp-n">' + ['서기', '총무', '부장', '교역자'].map(function (k) {
      return '<td>' + esc(sg[k] || (ap[k] && ap[k].n) || '') + '</td>';
    }).join('') + '</tr></table></div>';
  // 예배 · 교사교육
  var t1 = '<table class="rp-t">' + cg([56, 169, 168, 180, 186, 362]) +
    '<tr style="height:31px"><th rowspan="2" class="rp-l">' + rpV('예배') + '</th><th colspan="2">성 &nbsp; &nbsp;경</th><th>설교제목</th><th>기도</th><th>특이사항</th></tr>' +
    '<tr style="height:79px"><td colspan="2">' + rpBr(m.성경) + '</td><td>' + rpBr(m.설교) + '</td><td class="rp-sm">' + rpBr(m.기도) + '</td><td rowspan="3" class="rp-txt">' + rpBr(m.특이) + '</td></tr>' +
    '<tr style="height:29px"><th rowspan="2" class="rp-l">' + rpV('교사교육') + '</th><th>일 &nbsp; 시</th><th>장 &nbsp; &nbsp;소</th><th>인 &nbsp; &nbsp;원</th><th>교육내용</th></tr>' +
    '<tr style="height:69px"><td>' + rpBr(m.edu.일시) + '</td><td>' + rpBr(m.edu.장소) + '</td><td>' + rpBr(m.edu.인원) + '</td><td>' + rpBr(m.edu.내용) + '</td></tr></table>';
  // 헌금: 원본은 8가지 + 계 → 칸 수에 맞춰 나눔
  var of = m.offer, tot = rpSum(of.map(function (o) { return o.v; }));
  var ow = Math.floor((1121 - 56 - 119) / Math.max(1, of.length));
  var spaced = function (k) { return k.length === 2 ? k.charAt(0) + ' &nbsp; ' + k.charAt(1) : esc(k).replace(/ {2,}/g, function (x) { return x.replace(/ /g, '&nbsp;'); }); };
  var t2 = '<table class="rp-t rp-sec">' + cg([56].concat(of.map(function () { return ow; })).concat([1121 - 56 - ow * of.length])) +
    '<tr style="height:59px"><th rowspan="2" class="rp-l">' + rpV('헌금') + '</th>' + of.map(function (o) { return '<th class="rp-ok">' + spaced(o.k) + '</th>'; }).join('') + '<th>계</th></tr>' +
    '<tr style="height:75px">' + of.map(function (o) { return '<td>' + rpN(o.v) + (o.m ? '<br>(' + esc(o.m) + ')' : '') + '</td>'; }).join('') + '<td>' + rpN(tot) + '</td></tr></table>';
  // 다음주 계획
  var t3 = '<table class="rp-t rp-sec">' + cg([56, 337, 366, 362]) +
    '<tr style="height:28px"><th rowspan="2" class="rp-l">' + rpV('다음주계획') + '</th><th>학 &nbsp; 생</th><th>교 &nbsp; 사</th><th>특이사항</th></tr>' +
    '<tr style="height:85px"><td class="rp-txt">' + rpBr(m.plan.학생) + '</td><td class="rp-txt">' + rpBr(m.plan.교사) + '</td><td class="rp-txt">' + rpBr(m.plan.특이) + '</td></tr></table>';
  // 학생 출석 (원본처럼 1~15반)
  var maxN = 15;
  Object.keys(m.stu).forEach(function (c) { var n = +c.split('-')[1]; if (n > maxN) maxN = n; });
  // 반배정 전 통합반(3-통합)은 번호가 없어서, 그 학년의 숫자 반 다음 빈 칸에 넣고 학년 칸에 '통합'이라고 적음
  var uni = {};
  [1, 2, 3].forEach(function (g) {
    if (!m.stu[g + '-통합']) return;
    var top = 0; Object.keys(m.stu).forEach(function (c) { var q = c.split('-'); if (+q[0] === g && +q[1] > top) top = +q[1]; });
    uni[g] = top + 1; if (uni[g] > maxN) maxN = uni[g];
  });
  var nums = []; for (var i = 1; i <= maxN; i++) nums.push(i);
  var cw = Math.floor(805 / maxN * 10) / 10;
  var allA = [], allR = [];
  var rows = [1, 2, 3].map(function (g) {
    var cell = function (n, k) { var o = m.stu[g + '-' + (n === uni[g] ? '통합' : n)]; return o ? o[k] : ''; };
    var gA = rpSum(nums.map(function (n) { return cell(n, '출석'); })), gR = rpSum(nums.map(function (n) { return cell(n, '재적'); }));
    allA.push(gA); allR.push(gR);
    return ['재 &nbsp; 적', '출 &nbsp; 석', '결 &nbsp; 석', '새신자'].map(function (lb, j) {
      var k = ['재적', '출석', '결석', '새신자'][j];
      return '<tr style="height:' + (j === 1 ? 40 : 35) + 'px">' + (j === 0 ? '<td rowspan="4" class="rp-g">' + g + (uni[g] ? '<br><small>구성중</small>' : '') + '</td>' : '') + '<td class="rp-k">' + lb + '</td>' +
        nums.map(function (n) { return '<td>' + esc(cell(n, k)) + '</td>'; }).join('') +
        '<td>' + (k === '출석' ? esc(gA) : '') + '</td><td>' + (k === '재적' ? esc(gR) : '') + '</td></tr>';
    }).join('');
  }).join('');
  var t4 = '<table class="rp-t rp-sec rp-stu">' + cg([56, 42, 100].concat(nums.map(function () { return cw; })).concat([58, 60])) +
    '<tr style="height:50px"><th rowspan="14" class="rp-l">' + rpV('학생출석현황') + '<br><span class="rp-u">(명)</span></th><th colspan="2" class="rp-diag"><i></i><span class="rp-a">반</span><span class="rp-b">학년 &nbsp;구분</span></th>' +
    nums.map(function (n) { return '<th class="rp-w">' + n + '</th>'; }).join('') + '<th class="rp-w">출석</th><th class="rp-w">재적</th></tr>' +
    rows + '<tr style="height:55px"><td colspan="' + (2 + nums.length) + '" class="rp-tot">총 &nbsp; &nbsp; 계</td><td class="rp-tc">' + esc(rpSum(allA)) + '</td><td class="rp-tc">' + esc(rpSum(allR)) + '</td></tr></table>';
  // 교사 현황 · 결석명단 · 건의사항 · 기도제목
  var t5 = '<table class="rp-t rp-sec rp-w">' + cg([168, 173, 172, 48, 560]) +
    '<tr style="height:30px"><td colspan="3" class="rp-hd">교사 현황(명)</td><td rowspan="3" class="rp-vl">' + rpV('결석명단및사유') + '</td><td rowspan="3" class="rp-ab">' + rpBr(m.absent) + '</td></tr>' +
    '<tr style="height:27px"><td class="rp-hd2">재 적</td><td class="rp-hd2">출 &nbsp; 석</td><td class="rp-hd2">결 &nbsp; 석</td></tr>' +
    '<tr style="height:96px"><td class="rp-bn">' + esc(m.t.재적) + '</td><td class="rp-bn">' + esc(m.t.출석) + '</td><td class="rp-bn">' + esc(m.t.결석) + '</td></tr></table>' +
    '<table class="rp-t rp-sec rp-w">' + cg([48, 465, 48, 560]) +
    '<tr style="height:127px"><td class="rp-vb">' + rpV('건의사항') + '</td><td class="rp-txt">' + rpBr(m.건의) + '</td><td class="rp-vb">' + rpV('기도제목') + '</td><td class="rp-txt">' + rpBr(m.기도제목) + '</td></tr></table>';
  return head + '<div class="rp-body">' + t1 + t2 + t3 + t4 + t5 + '</div>';
}
function fitRp() {
  var w = $('rpWrap'), s = $('rpSheet'); if (!w || !s) return;
  var k = Math.min(1, w.clientWidth / RP_W);
  s.style.transform = 'scale(' + k + ')'; w.style.height = Math.ceil(s.offsetHeight * k) + 'px';
}
window.addEventListener('resize', function () { if (S.view === 'report') fitRp(); });
VIEWS.report = function (p) {
  var date = rpDate(p);
  if (!S.params._data) { call('getReport', { date: date }).then(forP(function (d) { S.params._data = d; render(); })); return loadingView('주간 보고서'); }
  var d = S.params._data, m = rpMerge(d), can = d.can && !(S.boot && S.boot.guest);
  var edited = Object.keys(d.saved || {}).length > 0;
  setTimeout(fitRp, 0);
  return topbar('주간 보고서', can ? '<button class="btn small" onclick="rpEdit()">' + ic('pen') + ' 수정</button>' : '') +
    '<div class="rp-nav noprint"><button class="btn light small" onclick="rpGo(\'' + addDays(date, -7) + '\')">‹ 지난주</button>' +
    '<input type="date" value="' + date + '" onchange="rpGo(this.value)"><button class="btn light small" onclick="rpGo(\'' + addDays(date, 7) + '\')">다음 주 ›</button></div>' +
    '<p class="muted" style="margin:.4rem 0 .5rem">' + (edited ? esc(d.by) + ' 쌤이 고침 · ' + esc(d.at) : '자동으로 채운 보고서예요') + ' · 출석 · 교사 출석 · 기도 · 헌금(회계)은 앱 기록에서 자동으로 들어와요</p>' +
    '<div class="row noprint rp-btn" style="margin-bottom:.6rem"><button class="btn" onclick="rpImage()">' + ic('download') + ' 이미지 저장</button>' +
      '<button class="btn" onclick="rpImage(\'word\')">' + ic('download') + ' 워드 저장</button>' +
    (can ? '<button class="btn light" onclick="rpEdit()">' + ic('pen') + ' 수정</button>' : '') + '</div>' +
    '<div class="rp-wrap" id="rpWrap"><div class="rp" id="rpSheet">' + rpHtml(m, date, d.ap, true) + '</div></div>' +
    (can && edited ? '<button class="btn light small" style="margin-top:.7rem" onclick="rpReset()">고친 칸 지우고 자동 값으로</button>' : '') +
    (!can ? '<p class="muted" style="margin-top:.6rem">고치기는 서기 권한이 있는 선생님만 할 수 있어요.</p>' : '') +
    rpLogBox(d) +
    ((d.dates || []).length ? '<h3 class="org-h">저장된 보고서</h3><div class="chips">' + d.dates.slice(0, 12).map(function (x) { return '<button class="chip ' + (x === date ? 'on' : '') + '" onclick="rpGo(\'' + x + '\')">' + shortD(x) + '</button>'; }).join('') + '</div>' : '');
};
/** 바뀐 기록 */
var RP_LK = { edit: '고침', auto: '출석 기록에서 바뀜', ok: '결재', undo: '결재 취소', img: '파일 저장' };
function rpLogBox(d) {
  var lg = d.log || []; if (!lg.length) return '';
  var all = S.params._logAll, list = all ? lg : lg.slice(0, 6);
  return '<h3 class="org-h">업데이트 이력 <span class="muted" style="font-size:.8rem">' + lg.length + '건</span></h3><ul class="rp-lg">' + list.map(function (e) {
    var who = e.k === 'auto' ? '앱 기록' : esc(callName(e.by));
    var tag = '';
    var show = e.k === 'edit' || e.k === 'auto';
    return '<li><div><b>' + (e.k === 'img' ? esc((e.d || [])[0] || '이미지 저장') : (RP_LK[e.k] || e.k)) + '</b>' + tag + (!show && e.k !== 'img' ? ' · ' + esc((e.d || []).join(', ')) : '') + '</div><div class="when">' + esc(e.at) + ' · ' + who + '</div>' +
      (show && (e.d || []).length ? '<ul>' + e.d.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') + '</li>';
  }).join('') + '</ul>' +
  (!all && lg.length > 6 ? '<button class="btn light small" onclick="S.params._logAll=1;render()">이력 모두 보기</button>' : '');
}
function rpGo(date) { if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return; var d = parseD(date); if (d.getDay()) date = addDays(date, -d.getDay()); go('report', { date: date }, true); }
/* ---------- 수정 ---------- */
var RPE = null;
function rpEdit() {
  var d = S.params._data; if (!d) return;
  var m = rpMerge(d); RPE = { offer: m.offer.map(function (o) { return { k: o.k, v: o.v, m: o.m }; }) };
  var inp = function (id, v, ph, cls) { return '<input id="rp_' + id + '" value="' + esc(v) + '" placeholder="' + (ph || '') + '"' + (cls ? ' class="' + cls + '"' : '') + '>'; };
  var ta = function (id, v, ph) { return '<textarea id="rp_' + id + '" rows="2" placeholder="' + (ph || '') + '">' + esc(v) + '</textarea>'; };
  var L = function (t) { return '<label>' + t + '</label>'; };
  var cls = Object.keys(m.stu).sort();
  var stu = '<div class="rp-eg"><div class="h"><span>반</span><span>재적</span><span>출석</span><span>결석</span><span>새신자</span></div>' + cls.map(function (c) {
    return '<div><span><b>' + esc(c) + '</b></span>' + ['재적', '출석', '결석', '새신자'].map(function (k) { return '<input inputmode="numeric" id="rps_' + c + '_' + k + '" value="' + esc(m.stu[c][k]) + '">'; }).join('') + '</div>';
  }).join('') + '</div>';
  modal('<h2>보고서 수정 <span class="muted" style="font-size:.85rem">' + fmtD(d.date) + '</span></h2>' +
    '<p class="muted" style="margin:.2rem 0 0">비워 둔 칸은 비어 있는 채로 나와요. 자동으로 들어온 값도 고칠 수 있어요.</p>' +
    '<h3 class="rp-eh">결재 칸 이름 <span class="muted" style="font-size:.8rem">보고서 결재 칸에 그대로 들어가요</span></h3><div class="row">' + ['서기', '총무', '부장', '교역자'].map(function (k) { return '<div>' + L(k) + inp('s_' + k, m.sign[k]) + '</div>'; }).join('') + '</div>' +
    '<h3 class="rp-eh">예배</h3>' + L('성경') + inp('성경', m.성경, '예) 요 2:13-22') + '<div class="row"><div>' + L('설교제목') + inp('설교', m.설교) + '</div><div>' + L('기도') + inp('기도', m.기도, '예) 홍길동 학생') + '</div></div>' + L('특이사항') + ta('특이', m.특이) +
    '<h3 class="rp-eh">교사교육</h3><div class="row"><div>' + L('일시') + inp('e_일시', m.edu.일시) + '</div><div>' + L('장소') + inp('e_장소', m.edu.장소) + '</div></div><div class="row"><div>' + L('인원') + inp('e_인원', m.edu.인원) + '</div><div>' + L('교육내용') + inp('e_내용', m.edu.내용) + '</div></div>' +
    '<h3 class="rp-eh">헌금 <span class="muted" style="font-size:.8rem">종류 이름도 바꿀 수 있어요 · 다음 주에도 이어져요</span></h3><div id="rpOffer"></div>' +
    '<button class="btn light small" onclick="rpOfAdd()">+ 헌금 종류 추가</button>' +
    '<h3 class="rp-eh">다음주 계획</h3>' + L('학생') + ta('p_학생', m.plan.학생) + L('교사') + ta('p_교사', m.plan.교사) + L('특이사항') + ta('p_특이', m.plan.특이) +
    '<h3 class="rp-eh">학생 출석 현황 (명)</h3>' + stu +
    '<h3 class="rp-eh">교사 현황 (명)</h3><div class="row">' + ['재적', '출석', '결석'].map(function (k) { return '<div>' + L(k) + '<input inputmode="numeric" id="rp_t_' + k + '" value="' + esc(m.t[k]) + '"></div>'; }).join('') + '</div>' +
    L('결석 명단 및 사유') + ta('absent', m.absent, '예) 홍길동 (출장)') +
    L('건의사항') + ta('건의', m.건의) + L('기도제목') + ta('기도제목', m.기도제목) +
    '<button class="btn" style="margin-top:1rem" onclick="rpSave()">저장</button>');
  rpOfDraw();
}
function rpOfRead() { if (!RPE) return; RPE.offer.forEach(function (o, i) { var a = $('rpo_k' + i); if (a) { o.k = a.value.trim(); o.v = $('rpo_v' + i).value.replace(/[^\d]/g, ''); o.m = $('rpo_m' + i).value.trim(); } }); }
function rpOfDraw() {
  var el = $('rpOffer'); if (!el) return;
  el.innerHTML = RPE.offer.map(function (o, i) {
    return '<div class="rp-of"><input id="rpo_k' + i + '" value="' + esc(o.k) + '" placeholder="종류"><input id="rpo_v' + i + '" inputmode="numeric" value="' + esc(rpN(o.v)) + '" placeholder="금액" oninput="this.value=rpN(this.value)">' +
      '<input id="rpo_m' + i + '" value="' + esc(o.m) + '" placeholder="메모 (이름)"><button class="btn light small" onclick="rpOfDel(' + i + ')" aria-label="빼기">✕</button></div>';
  }).join('');
}
function rpOfAdd() { rpOfRead(); RPE.offer.push({ k: '', v: '', m: '' }); rpOfDraw(); var i = RPE.offer.length - 1; if ($('rpo_k' + i)) $('rpo_k' + i).focus(); }
function rpOfDel(i) { rpOfRead(); RPE.offer.splice(i, 1); rpOfDraw(); }
function rpSave() {
  var d = S.params._data, a = d.auto || {}, out = {};
  var v = function (id) { var el = $('rp_' + id); return el ? el.value.trim() : ''; };
  var keep = function (val, auto) { return String(val) !== String(rpVal(auto)); };
  var grp = function (name, keys, pre) { var o = {}, n = 0; keys.forEach(function (k) { var x = v(pre + k); if (keep(x, (a[name] || {})[k])) { o[k] = x; n++; } }); if (n) out[name] = o; };
  grp('sign', ['서기', '총무', '부장', '교역자'], 's_');
  ['성경', '설교', '기도', '특이', '건의', '기도제목', 'absent'].forEach(function (k) { var x = v(k); if (keep(x, a[k])) out[k] = x; });
  grp('edu', ['일시', '장소', '인원', '내용'], 'e_');
  grp('plan', ['학생', '교사', '특이'], 'p_');
  grp('t', ['재적', '출석', '결석'], 't_');
  rpOfRead();
  var offer = RPE.offer.filter(function (o) { return o.k || o.v; });
  var autoOf = (a.offer || []).map(function (o) { return { k: o.k, v: o.v || '', m: o.m || '' }; });
  if (JSON.stringify(offer) !== JSON.stringify(autoOf)) out.offer = offer;
  var stu = {};
  Object.keys(rpMerge(d).stu).forEach(function (c) {
    ['재적', '출석', '결석', '새신자'].forEach(function (k) {
      var el = $('rps_' + c + '_' + k); if (!el) return;
      var x = el.value.replace(/[^\d]/g, ''); if (keep(x, ((a.stu || {})[c] || {})[k])) { (stu[c] = stu[c] || {})[k] = x; }
    });
  });
  if (Object.keys(stu).length) out.stu = stu;
  call('saveReport', { date: d.date, data: out }).then(forP(function (nd) { closeModal(); S.params._data = nd; CACHE['report:' + nd.date] = nd; render(); toast('보고서를 저장했어요'); }));
}
function rpReset() {
  if (!confirm('고친 칸을 모두 지우고 자동 값으로 되돌릴까요?')) return;
  var d = S.params._data;
  call('saveReport', { date: d.date, data: {} }).then(forP(function (nd) { S.params._data = nd; CACHE['report:' + nd.date] = nd; render(); toast('자동 값으로 되돌렸어요'); }));
}
/* ---------- 이미지로 저장 ---------- */
var H2C_URL = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
function loadH2C() {
  if (window.html2canvas) return Promise.resolve();
  return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = H2C_URL; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
}
function rpImage(kind) {
  var P = S.params, d = P._data; if (!d) return;
  loading(true);
  // 받기 직전에 최신 값으로 다시 읽고 기록을 남김 → 출석이 바뀌었으면 바뀐 값으로 그림
  call('saveReportImg', { date: d.date, kind: kind === 'word' ? 'word' : 'img' }, 'silent').then(function (nd) {
    P._data = d = nd; CACHE['report:' + nd.date] = nd; loading(true);
    return kind === 'word' ? null : loadH2C();
  }).then(function () {
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:-10000px;top:0;width:' + RP_W + 'px;background:#fff';
    box.innerHTML = '<div class="rp">' + rpHtml(rpMerge(d), d.date, d.ap, false) + '</div>';
    document.body.appendChild(box);
    if (kind === 'word') {
      try { var blob = rpDocx(box.firstChild); } finally { document.body.removeChild(box); }
      loading(false);
      rpSaveBlob(blob, '고등부_주간보고_' + d.date + '.docx', blob.type, '워드 파일을 저장했어요');
      return;
    }
    return html2canvas(box.firstChild, { scale: 1.5, backgroundColor: '#ffffff', logging: false, onclone: plainDoc }).then(function (cv) {
      document.body.removeChild(box);
      var name = '고등부_주간보고_' + d.date + '.png';
      cv.toBlob(function (blob) {
        loading(false);
        rpSaveBlob(blob, name, 'image/png', '이미지를 저장했어요');
      }, 'image/png');
    }).catch(function (e) { try { document.body.removeChild(box); } catch (x) {} throw e; });
  }).catch(function (e) { loading(false); toast((e && (e.error || e.message)) || (kind === 'word' ? '워드 파일을 만들지 못했어요' : '이미지를 만들지 못했어요. 인터넷 연결을 확인해 주세요')); });
}
/* ---------- 워드 파일(.docx)로 저장: 한글(HWP)에서도 열려요 ----------
   보고서 표를 화면에 그린 뒤 칸 크기 · 글자 크기 · 배경을 읽어 Word 표로 옮김 (A4 세로) */
var CRC_T = null;
function crc32(u) {
  if (!CRC_T) { CRC_T = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC_T[n] = c >>> 0; } }
  var x = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) x = CRC_T[(x ^ u[i]) & 255] ^ (x >>> 8);
  return (x ^ 0xFFFFFFFF) >>> 0;
}
/** 압축 없는 zip (docx 껍데기) */
function zipStore(files) {
  var enc = new TextEncoder(), parts = [], cen = [], off = 0, nd = new Date();
  var dt = ((nd.getHours() << 11) | (nd.getMinutes() << 5) | (nd.getSeconds() >> 1)), dd = (((nd.getFullYear() - 1980) << 9) | ((nd.getMonth() + 1) << 5) | nd.getDate());
  var le = function (n, b) { var a = []; for (var i = 0; i < b; i++) a.push((n >>> (8 * i)) & 255); return a; };
  files.forEach(function (f) {
    var nm = enc.encode(f.name), d = enc.encode(f.data), c = crc32(d);
    var common = [].concat(le(20, 2), le(0, 2), le(0, 2), le(dt, 2), le(dd, 2), le(c, 4), le(d.length, 4), le(d.length, 4), le(nm.length, 2), le(0, 2));
    var lh = new Uint8Array([].concat(le(0x04034b50, 4), common));
    parts.push(lh, nm, d);
    cen.push(new Uint8Array([].concat(le(0x02014b50, 4), le(20, 2), common, le(0, 2), le(0, 2), le(0, 2), le(0, 4), le(off, 4))), nm);
    off += lh.length + nm.length + d.length;
  });
  var cl = cen.reduce(function (s, a) { return s + a.length; }, 0);
  var end = new Uint8Array([].concat(le(0x06054b50, 4), le(0, 2), le(0, 2), le(files.length, 2), le(files.length, 2), le(cl, 4), le(off, 4), le(0, 2)));
  return new Blob(parts.concat(cen, [end]), { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
}
function xq(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function rpDocx(sheet) {
  var BODY = 1121, PAGE = 10466, K = PAGE / BODY;                 // 화면 1px → twip
  var tw = function (px) { return Math.round(px * K); };
  var hp = function (px) { return Math.max(13, Math.round(parseFloat(px) * 0.75 * (K / 15) * 2 * 1.08)); };   // 글자 크기(반 포인트)
  var rgb = function (c) { var m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/.exec(c || ''); if (!m || m[4] === '0') return ''; var h = [m[1], m[2], m[3]].map(function (v) { return ('0' + (+v).toString(16)).slice(-2); }).join(''); return h === 'ffffff' ? '' : h; };
  var FONT = '<w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="Malgun Gothic" w:cs="Malgun Gothic"/>';
  var rpr = function (el, extra) {
    var cs = getComputedStyle(el), sz = hp(cs.fontSize);
    return '<w:rPr>' + FONT + (+cs.fontWeight >= 600 ? '<w:b/><w:bCs/>' : '') + '<w:sz w:val="' + sz + '"/><w:szCs w:val="' + sz + '"/>' + (extra || '') + '</w:rPr>';
  };
  var para = function (runs, jc, ln) { return '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="' + (ln || 240) + '" w:lineRule="auto"/><w:jc w:val="' + jc + '"/></w:pPr>' + runs + '</w:p>'; };
  // 칸 안 글: <br> 은 줄바꿈
  var runsOf = function (node) {
    var out = '';
    node.childNodes.forEach(function (n) {
      if (n.nodeType === 3) { if (n.nodeValue) out += '<w:r>' + rpr(n.parentNode) + '<w:t xml:space="preserve">' + xq(n.nodeValue) + '</w:t></w:r>'; }
      else if (n.nodeName === 'BR') out += '<w:r><w:br/></w:r>';
      else if (n.nodeType === 1 && n.nodeName !== 'I') out += runsOf(n);
    });
    return out;
  };
  var B = function (sz) { return 'w:val="single" w:sz="' + sz + '" w:space="0" w:color="000000"'; };
  var tbl = function (t, opt) {
    opt = opt || {};
    var ws = [].map.call(t.querySelectorAll('col'), function (c) { return parseFloat(c.style.width) || 0; });
    var sum = ws.reduce(function (a, b) { return a + b; }, 0), sc = opt.width ? opt.width / sum : 1;
    var g = ws.map(function (w) { return tw(w * sc); });
    var ob = opt.outer || 12;
    var x = '<w:tbl><w:tblPr><w:tblW w:w="' + g.reduce(function (a, b) { return a + b; }, 0) + '" w:type="dxa"/>' + (opt.jc ? '<w:jc w:val="' + opt.jc + '"/>' : '') +
      '<w:tblBorders><w:top ' + B(ob) + '/><w:left ' + B(ob) + '/><w:bottom ' + B(ob) + '/><w:right ' + B(ob) + '/><w:insideH ' + B(4) + '/><w:insideV ' + B(4) + '/></w:tblBorders><w:tblLayout w:type="fixed"/>' +
      '<w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="45" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="45" w:type="dxa"/></w:tblCellMar><w:tblLook w:val="0000" w:firstRow="0" w:lastRow="0" w:firstColumn="0" w:lastColumn="0" w:noHBand="1" w:noVBand="1"/></w:tblPr><w:tblGrid>' +
      g.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>';
    var hold = [];   // 위 칸에서 이어지는 칸: hold[열] = {left: 남은 줄, span}
    [].forEach.call(t.rows, function (tr) {
      var h = parseFloat(tr.style.height) || tr.getBoundingClientRect().height;
      x += '<w:tr><w:trPr><w:cantSplit/><w:trHeight w:val="' + tw(h) + '" w:hRule="atLeast"/></w:trPr>';
      var ci = 0, col = 0, cells = tr.cells;
      while (col < g.length) {
        var hd = hold[col];
        if (hd && hd.left > 0) {
          x += '<w:tc><w:tcPr><w:tcW w:w="' + g.slice(col, col + hd.span).reduce(function (a, b) { return a + b; }, 0) + '" w:type="dxa"/>' + (hd.span > 1 ? '<w:gridSpan w:val="' + hd.span + '"/>' : '') + '<w:vMerge/>' + hd.pr + '</w:tcPr><w:p/></w:tc>';
          hd.left--; col += hd.span; continue;
        }
        var td = cells[ci++]; if (!td) break;
        var span = td.colSpan || 1, rs = td.rowSpan || 1, cs = getComputedStyle(td);
        var bg = rgb(cs.backgroundColor), va = cs.verticalAlign === 'top' ? 'top' : 'center';
        var noB = opt.noBorder && opt.noBorder(td);
        var pr = (bg ? '<w:shd w:val="clear" w:color="auto" w:fill="' + bg + '"/>' : '') + '<w:vAlign w:val="' + va + '"/>';
        var brd = noB ? '<w:tcBorders><w:top w:val="nil"/><w:left w:val="nil"/><w:bottom w:val="nil"/><w:right w:val="nil"/></w:tcBorders>' :
          (td.classList.contains('rp-diag') ? '<w:tcBorders><w:tl2br ' + B(6) + '/></w:tcBorders>' : '');
        var jc = cs.textAlign === 'left' || cs.textAlign === 'start' ? 'left' : 'center';
        var body;
        if (td.classList.contains('rp-diag')) {
          body = para(runsOf(td.querySelector('.rp-a')), 'right') + para(runsOf(td.querySelector('.rp-b')), 'left');
        } else if (opt.block && opt.block(td)) {
          body = opt.block(td);
        } else {
          var lh = parseFloat(cs.lineHeight) / parseFloat(cs.fontSize);   // 세로 글씨 칸은 줄 간격을 좁게
          body = para(runsOf(td), jc, lh && lh < 1.15 ? 190 : 240);
        }
        x += '<w:tc><w:tcPr><w:tcW w:w="' + g.slice(col, col + span).reduce(function (a, b) { return a + b; }, 0) + '" w:type="dxa"/>' + (span > 1 ? '<w:gridSpan w:val="' + span + '"/>' : '') +
          (rs > 1 ? '<w:vMerge w:val="restart"/>' : '') + brd + pr + '</w:tcPr>' + body + '</w:tc>';
        if (rs > 1) hold[col] = { left: rs - 1, span: span, pr: brd + pr };
        col += span;
      }
      x += '</w:tr>';
    });
    return x + '</w:tbl>';
  };
  var gap = '<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="20" w:lineRule="exact"/></w:pPr><w:r><w:rPr><w:sz w:val="2"/></w:rPr></w:r></w:p>';
  // 머리: 왼쪽 제목 · 날짜 (테두리 없음) + 오른쪽 결재 칸 → 표 하나로
  var h1 = sheet.querySelector('.rp-tt h1'), dp = sheet.querySelector('.rp-tt p'), sign = sheet.querySelector('.rp-sign');
  var head = sign.cloneNode(true);
  var c0 = document.createElement('col'); c0.style.width = '704px'; head.querySelector('colgroup').insertBefore(c0, head.querySelector('col'));
  var t0 = document.createElement('td'); t0.rowSpan = 2; t0.className = 'rp-hx'; head.rows[0].insertBefore(t0, head.rows[0].firstChild);
  sign.parentNode.appendChild(head); head.style.visibility = 'hidden';
  var title = para('<w:r>' + rpr(h1, '<w:u w:val="single"/>') + '<w:t xml:space="preserve">' + xq(h1.textContent) + '</w:t></w:r>', 'center') +
    '<w:p><w:pPr><w:spacing w:before="240" w:after="0"/><w:jc w:val="center"/></w:pPr><w:r>' + rpr(dp) + '<w:t xml:space="preserve">' + xq(dp.textContent) + '</w:t></w:r></w:p>';
  var x = tbl(head, { width: BODY, outer: 0, noBorder: function (td) { return td.className === 'rp-hx'; }, block: function (td) { return td.className === 'rp-hx' ? title : ''; } })
    .replace(/<w:tblBorders>[\s\S]*?<\/w:tblBorders>/, '<w:tblBorders><w:insideH ' + B(8) + '/><w:insideV ' + B(8) + '/></w:tblBorders>');
  head.parentNode.removeChild(head);
  // 결재 칸 바깥 테두리
  x = x.replace(/<w:tc><w:tcPr>((?:(?!<\/w:tcPr>).)*?)<\/w:tcPr>/g, function (all, pr) {
    if (/w:val="nil"/.test(pr)) return all;
    var tb = '<w:tcBorders><w:top ' + B(8) + '/><w:left ' + B(8) + '/><w:bottom ' + B(8) + '/><w:right ' + B(8) + '/></w:tcBorders>';
    pr = pr.replace(/<w:tcBorders>[\s\S]*?<\/w:tcBorders>/, '');
    return '<w:tc><w:tcPr>' + pr.replace(/(<w:shd|<w:vAlign)/, tb + '$1') + '</w:tcPr>';
  });
  x += gap;
  [].forEach.call(sheet.querySelectorAll('.rp-body > table'), function (t, i) { x += (i ? gap : '') + tbl(t); });
  var W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', XH = '<' + '?xml version="1.0" encoding="UTF-8" standalone="yes"?' + '>';
  var REL = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  var doc = XH + '<w:document ' + W + ' xmlns:r="' + REL + '"><w:body>' + x + gap +
    '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="567" w:right="720" w:bottom="454" w:left="720" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr></w:body></w:document>';
  var CT = 'application/vnd.openxmlformats-officedocument.', PR = 'http://schemas.openxmlformats.org/package/2006/relationships';
  var styles = XH + '<w:styles ' + W + '><w:docDefaults><w:rPrDefault><w:rPr>' + FONT + '<w:sz w:val="20"/><w:szCs w:val="20"/><w:lang w:val="en-US" w:eastAsia="ko-KR"/></w:rPr></w:rPrDefault>' +
    '<w:pPrDefault><w:pPr><w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
    '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>' +
    '<w:style w:type="table" w:default="1" w:styleId="TableNormal"><w:name w:val="Normal Table"/><w:uiPriority w:val="99"/><w:semiHidden/><w:tblPr><w:tblInd w:w="0" w:type="dxa"/><w:tblCellMar><w:top w:w="0" w:type="dxa"/><w:left w:w="108" w:type="dxa"/><w:bottom w:w="0" w:type="dxa"/><w:right w:w="108" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style></w:styles>';
  var settings = XH + '<w:settings ' + W + '><w:defaultTabStop w:val="800"/><w:characterSpacingControl w:val="doNotCompress"/><w:compat><w:spaceForUL/><w:balanceSingleByteDoubleByteWidth/><w:doNotLeaveBackslashAlone/><w:ulTrailSpace/><w:doNotExpandShiftReturn/><w:adjustLineHeightInTable/><w:useFELayout/></w:compat></w:settings>';
  var fonts = XH + '<w:fonts ' + W + '><w:font w:name="Malgun Gothic"><w:altName w:val="맑은 고딕"/><w:charset w:val="81"/><w:family w:val="swiss"/><w:pitch w:val="variable"/></w:font></w:fonts>';
  var now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  var core = XH + '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">' +
    '<dc:title>주간 교육활동 보고서</dc:title><dc:creator>HERE.</dc:creator><dcterms:created xsi:type="dcterms:W3CDTF">' + now + '</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">' + now + '</dcterms:modified></cp:coreProperties>';
  var app = XH + '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Office Word</Application></Properties>';
  return zipStore([
    { name: '[Content_Types].xml', data: XH + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/word/document.xml" ContentType="' + CT + 'wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="' + CT + 'wordprocessingml.styles+xml"/>' +
      '<Override PartName="/word/settings.xml" ContentType="' + CT + 'wordprocessingml.settings+xml"/><Override PartName="/word/fontTable.xml" ContentType="' + CT + 'wordprocessingml.fontTable+xml"/>' +
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="' + CT + 'extended-properties+xml"/></Types>' },
    { name: '_rels/.rels', data: XH + '<Relationships xmlns="' + PR + '"><Relationship Id="rId1" Type="' + REL + '/officeDocument" Target="word/document.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="' + REL + '/extended-properties" Target="docProps/app.xml"/></Relationships>' },
    { name: 'word/_rels/document.xml.rels', data: XH + '<Relationships xmlns="' + PR + '"><Relationship Id="rId1" Type="' + REL + '/styles" Target="styles.xml"/><Relationship Id="rId2" Type="' + REL + '/settings" Target="settings.xml"/><Relationship Id="rId3" Type="' + REL + '/fontTable" Target="fontTable.xml"/></Relationships>' },
    { name: 'word/document.xml', data: doc },
    { name: 'word/styles.xml', data: styles },
    { name: 'word/settings.xml', data: settings },
    { name: 'word/fontTable.xml', data: fonts },
    { name: 'docProps/core.xml', data: core },
    { name: 'docProps/app.xml', data: app }
  ]);
}
function rpSaveBlob(blob, name, type, msg) {
  var url = URL.createObjectURL(blob), touch = 'ontouchstart' in window;
  var file = null; try { file = window.File ? new File([blob], name, { type: type }) : null; } catch (e) {}
  if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
    // 파일을 만드는 사이 시간이 지나면 아이폰이 공유 창을 막음 → 창을 띄워 한 번 더 누르게 함
    navigator.share({ files: [file], title: name }).catch(function (e) { if (!e || e.name !== 'AbortError') rpFileModal(url, name, type, file); });
    return;
  }
  if (touch && PLAT.ios) { rpFileModal(url, name, type, null); return; }
  var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  if (touch && type === 'image/png') rpFileModal(url, name, type, null); else toast(msg);
  if (S.view === 'report') render();
}
function rpFileModal(url, name, type, file) {
  var img = type === 'image/png'; S._file = file;
  modal('<h2>' + (img ? '이미지가' : '파일이') + ' 준비됐어요</h2><p class="muted">' + (img ? '사진을 <b>꾹 눌러</b> 저장하거나 아래 버튼을 눌러 주세요.' : esc(name)) + '</p>' +
    (img ? '<img src="' + url + '" alt="' + esc(name) + '" style="width:100%;border:1px solid var(--line);border-radius:8px">' : '') +
    (file ? '<button class="btn" style="margin-top:.7rem" onclick="rpShare()">' + ic('share') + ' 저장 · 공유하기</button>' : '') +
    '<a class="btn' + (file ? ' light' : '') + '" style="margin-top:.6rem" href="' + url + '" download="' + esc(name) + '"' + (PLAT.ios ? ' target="_blank"' : '') + '>' + ic('download') + ' 파일로 받기</a>');
}
function rpShare() {
  if (S._file) navigator.share({ files: [S._file], title: S._file.name }).then(closeModal, function (e) { if (!e || e.name !== 'AbortError') toast('공유 창을 열지 못했어요. [파일로 받기]를 눌러 주세요', 5000); });
}

/** 선생님이 맡은 역할 한 줄 (서버가 담당반 · 역할 · 조직표 · 찬양팀 · 찬양 인도 · 임역원에서 모음) */
function roleLine(t) {
  if ((t.역할들 || []).length) return t.역할들.join(' · ');
  return tSub(t);
}
/** 역할 점검: 어긋난 곳을 모아 보여 주고, 누르면 바로 맞춤 */
function roleCheckCard(list) {
  var items = [];
  (list || []).forEach(function (t) { (t.점검 || []).forEach(function (w) { items.push({ t: t, w: w }); }); });
  var multi = (list || []).filter(function (t) { return (t.역할들 || []).length >= 2; }).length;
  if (!items.length) return '<div class="hint" style="margin-top:.7rem">역할 점검: 어긋난 곳이 없어요' + (multi ? ' · 역할을 겸하는 선생님 ' + multi + '명' : '') + '</div>';
  return '<div class="card" style="margin-top:.7rem"><h3 style="margin:0 0 .4rem">역할 점검 <span class="badge r">' + items.length + '</span></h3>' + items.map(function (x) {
    var btn = x.w.fix === 'fin' && isSuper() ? '<button class="btn small" onclick="roleFix(\'fin\',\'' + esc(x.t.이름) + '\')">회계 권한 켜기</button>'
      : x.w.fix === 'cls' ? '<button class="btn small light" onclick="roleFix(\'cls\',\'' + esc(x.t.이름) + '\',\'' + esc(x.w.v) + '\')">담당반을 ' + cN(x.w.v) + '으로</button>' : '';
    return '<div class="list-item" style="align-items:center"><span class="grow"><b>' + esc(x.t.이름) + '</b><br><span class="muted">' + esc(x.w.m) + '</span></span>' + btn + '</div>';
  }).join('') + (items.some(function (x) { return x.w.fix === 'fin'; }) && !isSuper() ? '<p class="muted" style="margin:.3rem 0 0">권한은 권한 지정을 맡은 선생님이 켤 수 있어요.</p>' : '') + '</div>';
}
function roleFix(kind, name, v) {
  var t = (S.params._data || []).filter(function (x) { return x.이름 === name; })[0]; if (!t) return;
  var done = function () { S.params._data = null; delete CACHE.admTeachers; delete CACHE.directory; render(); reloadBoot(); toast('맞췄어요'); };
  if (kind === 'fin') { var f = permsOf(t.권한); f.회계 = true; call('saveTeacher', { _orig: name, 이름: name, 권한: permStr(f) }).then(done); }
  if (kind === 'cls') call('assignTeacher', { name: name, 반: v }).then(function (c) { S.boot.classes = c; done(); });
}
function tyLabel(t) { return (t.시작연도 || '') + '~' + (t.끝연도 || '') + '년'; }
function tyFields(t, can) {
  var ys = (S.boot.years || []).slice(), last = +(ys[ys.length - 1] || todayStr().slice(0, 4));
  for (var y = last + 1; y <= last + 3; y++) ys.push(String(y));
  var o = function (v, cur) { return '<option value="">제한 없음</option>' + ys.map(function (y) { return '<option' + (y === cur ? ' selected' : '') + '>' + y + '</option>'; }).join(''); };
  return '<label>볼 수 있는 연도 ' + (can ? '' : '<span class="muted">(권한 지정 선생님만 바꿀 수 있어요)</span>') + '</label>' +
    '<div class="row"><div><select id="t_시작연도"' + (can ? '' : ' disabled') + '>' + o('', t.시작연도 || '') + '</select><p class="muted" style="margin:.2rem 0 0">부터</p></div>' +
    '<div><select id="t_끝연도"' + (can ? '' : ' disabled') + '>' + o('', t.끝연도 || '') + '</select><p class="muted" style="margin:.2rem 0 0">까지</p></div></div>' +
    '<div class="hint" style="margin-top:.35rem"><b>끝</b>: 그 해까지만 들어올 수 있어요 (나가는 선생님 · 새 연도 명단에서 빠짐)<br><b>시작</b>: 그 해부터 볼 수 있어요. 그 해 명단에 없으면 <b>보기만</b> (새로 온 선생님이 지난 자료 확인)<br>비워 두면 명단에 있는 해만 들어와요.</div>';
}
VIEWS.admTeachers = function () {
  if (!S.params._data) { call('getTeachers').then(forP(function (d) { S.params._data = d; render(); })); return topbar('선생님 · 권한') + '<div class="empty load">불러오는 중…</div>'; }
  if (S.params.add && !S.params._added) { S.params._added = 1; var an = S.params.add; setTimeout(function () { teacherForm(''); $('t_이름').value = an; if (S.params.clergy) $('t_직분').value = '목사'; }, 0); }
  var rowOf = function (t) {
    return '<button class="list-item" onclick="teacherForm(\'' + esc(t.이름) + '\')"><span class="av">' + esc(t.이름.charAt(0)) + '</span><span class="grow"><b>' + esc(t.이름) + '</b> <span class="muted">' + esc(t.직분 || '') + '</span> ' + roleBadge(t.권한) +
      ((t.점검 || []).length ? ' <span class="badge r">점검 ' + t.점검.length + '</span>' : '') +
      '<br><span class="muted">' + esc(roleLine(t) || '맡은 일 없음') + ' · ' + (t.연락처 ? esc(t.연락처) : '<span class="r">연락처 없음 (로그인 불가)</span>') + (t.시작연도 || t.끝연도 ? ' · <span class="badge w">' + esc(tyLabel(t)) + '</span>' : '') + (t.번호 === 'Y' ? '' : ' · <span class="badge">' + (t.번호 === 'T' ? '임시 번호' : '번호 안 정함') + '</span>') + '</span></span></button>';
  };
  var rows = T_KINDS.map(function (k) {
    var L = S.params._data.filter(function (t) { return tKind(t) === k; }); if (!L.length) return '';
    var cnt = k === T_KINDS[1] ? T_SEATS.map(function (p) { var n = L.filter(function (t) { return tPos(t) === p; }).length; return n ? p + ' ' + n : ''; }).filter(Boolean).join(' · ') : '';
    if (k === T_KINDS[1]) L.sort(function (a, b) { return a.담당반 < b.담당반 ? -1 : a.담당반 > b.담당반 ? 1 : T_SEATS.indexOf(tPos(a)) - T_SEATS.indexOf(tPos(b)); });
    return '<h3 class="org-h">' + k + ' <span class="muted" style="font-size:.8rem">' + L.length + '명' + (cnt ? ' · ' + cnt : '') + '</span></h3>' +
      (k === T_KINDS[3] ? '<p class="muted" style="margin:0 0 .3rem;font-size:.8rem">반을 맡지 않아도 괜찮아요. 이름을 눌러 역할(방송 · 찬양 · 서기 …)을 적어 주세요.</p>' : '') + '<div class="cols">' + L.map(rowOf).join('') + '</div>';
  }).join('');
  return topbar('선생님 · 권한') + roleCheckCard(S.params._data) + '<button class="btn" style="margin-top:.7rem" onclick="teacherForm(\'\')">+ 선생님 추가</button>' +
    '<p class="muted">로그인 번호는 선생님마다 직접 정해요. <b>번호 안 정함</b>은 아직 전화번호 뒷자리로 들어오는 분이에요.</p>' + rows;
};
var TF = {};   // 지금 열린 선생님 정보 (고치기 전 값)
function teacherForm(name, list) {
  var t = name ? (list || S.params._data).filter(function (x) { return x.이름 === name; })[0] : { 권한: '일반' };
  if (!t) { toast('선생님을 찾을 수 없어요. 새로 고침 뒤 다시 눌러 주세요'); return; }
  TF = { 생일: String(t['생일(월-일)'] || t.생일 || ''), 양음력: t.양음력 === '음력' ? '음력' : '양력', 주소: String(t.주소 || '') };
  var pf = permsOf(t.권한), can = isSuper();
  var clsOpts = ['<option value="">맡은 반 없음</option>'].concat(S.boot.classes.map(function (c) { return '<option ' + (c.반 === t.담당반 ? 'selected' : '') + '>' + esc(c.반) + '</option>'; })).join('');
  var perms = PERMS.map(function (p) {
    return '<label class="perm' + (pf[p[0]] ? ' on' : '') + '"><input type="checkbox" id="pm_' + p[0] + '" ' + (pf[p[0]] ? 'checked' : '') + (can ? '' : ' disabled') +
      ' onchange="permTick(\'' + p[0] + '\');this.parentNode.classList.toggle(\'on\',this.checked)"><span><b>' + p[1] + '</b><small>' + p[2] + '</small></span></label>';
  }).join('');
  var f = function (k, ph, type) { return '<label>' + k + '</label><input id="t_' + k + '" type="' + (type || 'text') + '" value="' + esc(t[k] || '') + '" placeholder="' + (ph || '') + '">'; };
  modal('<h2>' + (name ? '선생님 정보' : '선생님 추가') + '</h2>' + f('이름') +
    '<div class="row"><div>' + f('직분', '집사, 권사, 청년…') + '</div><div>' + '<label>역할</label><input id="t_역할" value="' + esc(roleOnly(t.역할)) + '" placeholder="총무, 방송 (여러 개는 쉼표로)">' + '</div></div>' +
    '<p class="muted" style="margin:.3rem 0 0;font-size:.8rem">' + ic('org') + ' 조직표와 이어져 있어요. 직분이 목사 · 전도사 · 강도사면 \'교역자\' 칸에, 역할에 부장 · 총무 · 회계 · 서기 등을 적으면 그 칸에 들어가요.</p>' +
    ((t.역할들 || []).length ? '<div class="hint" style="margin-top:.35rem"><b>맡은 역할 ' + t.역할들.length + '개</b>: ' + t.역할들.map(esc).join(' · ') + '<br><small>담당반 · 조직표 · 찬양팀 · 찬양 인도 · 임역원에서 이름으로 모아요</small></div>' : '') +
    (t.점검 || []).map(function (w) { return '<div class="hint warn" style="margin-top:.35rem">' + esc(w.m) + '</div>'; }).join('') +
    '<div class="row"><div><label>담당반</label><select id="t_담당반" onchange="tSeatTick()">' + clsOpts + '</select></div><div style="flex:0 0 8rem"><label>자리</label><select id="t_자리"' + (CLS_RE.test(t.담당반 || '') ? '' : ' disabled') + '>' + T_SEATS.map(function (p) { return '<option' + (tPos(t) === p ? ' selected' : '') + '>' + p + '</option>'; }).join('') + '</select></div></div>' +
    '<p class="muted" style="margin:.3rem 0 0;font-size:.8rem">반을 맡지 않는 선생님(부장 · 총무 · 방송 · 찬양 등)은 <b>맡은 반 없음</b>으로 두고, 위 <b>역할</b>에 하는 일을 적어 주세요.</p>' +
    f('연락처', '010-0000-0000', 'tel') + (t.번호 ? '' : '<p class="muted" style="margin:.3rem 0 0">내 번호를 정하기 전에는 뒷자리 4자리로 들어와요.</p>') +
    (name && name !== S.user && (can || !pf.권한지정) ? '<button class="btn light small" style="margin-top:.4rem" onclick="pinTemp({name:\'' + esc(name) + '\'},\'' + esc(callName(name)) + '\')">로그인 번호를 잊었을 때 · 임시 번호 만들기</button>' : '') +
    '<div class="row"><div><label>생일 (월-일)</label><input id="t_생일" value="' + esc(TF.생일) + '" placeholder="03-15"></div><div style="flex:0 0 7rem">' + luSel('t_양음력', TF.양음력) + '</div></div>' +
    '<label>주소</label><input id="t_주소" value="' + esc(TF.주소) + '" placeholder="적지 않아도 돼요">' + (name ? shareHint('이름 · 직분 · 연락처 · 생일 · 주소는') : '') + tyFields(t, can) +
    '<label>앱 권한 ' + (can ? '<span class="muted">(필요한 것만 체크)</span>' : '<span class="muted">(권한 지정 선생님만 바꿀 수 있어요)</span>') + '</label><div class="perms">' + perms + '</div>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveTeacher(\'' + esc(name) + '\')">저장</button>' +
    (name && name !== S.user ? '<button class="btn danger" style="margin-top:.5rem" onclick="delTeacher(\'' + esc(name) + '\')">이 선생님 삭제</button>' : ''));
}
function tSeatTick() { $('t_자리').disabled = !CLS_RE.test($('t_담당반').value); }
function saveTeacher(orig) {
  var o = { _orig: orig };
  ['이름', '직분', '역할', '담당반', '연락처'].forEach(function (k) { o[k] = $('t_' + k).value.trim(); });
  o.역할 = withPos(o.역할, CLS_RE.test(o.담당반) ? $('t_자리').value : '');
  if (isSuper()) { var f = {}; PERMS.forEach(function (p) { f[p[0]] = $('pm_' + p[0]).checked; }); o.권한 = permStr(f); o.시작연도 = $('t_시작연도').value; o.끝연도 = $('t_끝연도').value; }
  // 생일 · 주소는 바꾼 것만 보냄
  var b = $('t_생일').value.trim(), bm = b.match(/^(\d{1,2})\s*[-./월]\s*(\d{1,2})\s*일?$/) || b.match(/^(\d{2})(\d{2})$/);
  if (bm) b = ('0' + bm[1]).slice(-2) + '-' + ('0' + bm[2]).slice(-2);
  if (b !== TF.생일) { if (b && (!bm || !(+bm[1] >= 1 && +bm[1] <= 12 && +bm[2] >= 1 && +bm[2] <= 31))) { toast('생일은 03-15 처럼 월-일로 써 주세요'); return; } o.생일 = b; }
  if ($('t_양음력').value !== TF.양음력) o.양음력 = $('t_양음력').value;
  if ($('t_주소').value.trim() !== TF.주소) o.주소 = $('t_주소').value.trim();
  if (o.시작연도 && o.끝연도 && o.시작연도 > o.끝연도) { toast('시작 연도가 끝 연도보다 늦어요'); return; }
  if (!o.이름) { toast('이름을 써 주세요'); return; }
  call('saveTeacher', o).then(forP(function () {
    delete CACHE.org; delete CACHE.directory; closeModal(); S.params._data = null; render(); toast('저장했어요');
    reloadBoot().then(function () { if (orig === S.user && o.이름 !== orig) { toast('이름이 바뀌어 다시 로그인해 주세요'); logout(true); } });
  }));
}
function delTeacher(name) {
  if (!confirm(callName(name) + '을 ' + S.boot.year + '년 명단에서 삭제할까요?')) return;
  call('deleteTeacher', { name: name }).then(forP(function () { delete CACHE.org; delete CACHE.directory; closeModal(); S.params._data = null; render(); reloadBoot(); toast('삭제했어요'); }));
}

/* ---- 반 편성 · 선생님 배정 ---- */
VIEWS.admClasses = function () {
  var ts = S.boot.teachers;
  var cards = S.boot.classes.map(function (c) {
    var mine = ts.filter(function (t) { return t.담당반 === c.반; }).sort(function (a, b) { return T_SEATS.indexOf(tPos(a)) - T_SEATS.indexOf(tPos(b)); });
    var n = students().filter(function (s) { return s.반 === c.반 && s.상태 === '재적'; }).length;
    return '<div class="card"><div style="display:flex;align-items:center;gap:.5rem"><h3 style="flex:1;margin:0">' + (c.통합 ? cLabel(c.반) : esc(c.반) + (CLS_RE.test(c.반) ? '반' : '')) + ' <span class="muted">' + (c.통합 ? '' : esc(c.성별 || '') + ' · ') + '재적 ' + n + '명' + (c.통합 ? ' (' + ['여', '남'].map(function (g) { return g + ' ' + students().filter(function (s) { return s.반 === c.반 && s.상태 === '재적' && s.성별 === g; }).length; }).join(' · ') + ')' : '') + '</span>' +
      (c.통합 ? ' <span class="badge w">반배정 전</span>' : '') + '</h3>' +
      '<button class="btn light small" onclick="classMenu(\'' + esc(c.반) + '\')">설정</button></div>' +
      '<div class="chips wrap">' + (mine.map(function (t) {
        return '<button class="chip on" onclick="tSeatMenu(\'' + esc(t.이름) + '\',\'' + esc(c.반) + '\')">' + esc(t.이름) + ' <small style="opacity:.8">' + tPos(t) + '</small></button>';
      }).join('') || '<span class="muted">선생님 미배정</span>') +
      '<button class="chip" onclick="pickTeacherFor(\'' + esc(c.반) + '\')">+ 선생님</button></div></div>';
  }).join('');
  var free = ts.filter(function (t) { return !t.담당반; }).map(function (t) { return '<span class="chip">' + esc(t.이름) + (roleOnly(t.역할) ? ' <small style="opacity:.75">' + esc(roleOnly(t.역할)) + '</small>' : '') + '</span>'; }).join('');
  return topbar('반 편성 · 선생님 배정') +
    '<div class="hint" style="margin-top:.7rem">[+ 선생님]으로 담임 · 부담임 · 보조교사를 배정해요. 한 반에 여러 명 둘 수 있고, 한 선생님은 한 반만 맡아요. 이름을 누르면 자리 바꾸기 · 배정 해제. 부장 · 총무 · 방송처럼 반을 맡지 않는 선생님은 배정하지 않아도 돼요.</div>' +
    (S.boot.classes.some(function (c) { return c.통합; }) ? '<div class="hint warm"><b>구성중 (반배정 전)</b> · 아직 반을 나누지 않은 학년은 한 반(시트 이름 3-통합)으로 모여 있고, 학생마다 성별이 보여요.<br><b>반배정 하는 법</b> ① [+ 반 추가]로 3-1, 3-2 … 만들기 ② <a href="#" onclick="go(\'admStudents\',{f:\'3-통합\'});return false">학생 반 배정</a>에서 학생마다 반 고르고 [한꺼번에 저장] ③ 선생님 배정 ④ 비어 있는 \'구성중\' 반은 [설정] → 이 반 삭제</div>' : '') +
    '<div class="card"><h3>반을 맡지 않는 선생님 <span class="muted">' + ts.filter(function (t) { return !t.담당반; }).length + '명</span></h3><div class="chips wrap">' + (free || '<span class="muted">없음</span>') + '</div></div>' +
    '<button class="btn light" onclick="addClass()">+ 반 추가</button>' +
    '<div class="cols">' + cards + '</div>';
};
function pickTeacherFor(cls) {
  var hasHead = S.boot.teachers.some(function (t) { return t.담당반 === cls && tPos(t) === '담임'; });
  var seat = !CLS_RE.test(cls) ? '' : '<div class="wchips" id="tseat" style="margin:.4rem 0 .6rem">' + T_SEATS.map(function (p) { return '<button data-v="' + p + '" class="' + (p === (hasHead ? '부담임' : '담임') ? 'on' : '') + '" onclick="this.parentNode.querySelectorAll(\'button\').forEach(function (b) { b.classList.remove(\'on\'); });this.classList.add(\'on\')">' + p + '</button>'; }).join('') + '</div>';
  var rows = S.boot.teachers.filter(function (t) { return t.담당반 !== cls; }).map(function (t) {
    return '<button class="list-item" onclick="assignT(\'' + esc(t.이름) + '\',\'' + esc(cls) + '\',((document.querySelector(\'#tseat .on\')||{dataset:{}}).dataset.v||\'\'))"><span class="av">' + esc(t.이름.charAt(0)) + '</span><span class="grow"><b>' + esc(t.이름) + '</b><br><span class="muted">' + (t.담당반 ? '지금 ' + cN(t.담당반) + ' → ' + cN(cls) + '으로 옮김' : esc(roleOnly(t.역할)) || '맡은 반 없음') + '</span></span></button>';
  }).join('');
  modal('<h2>' + cN(cls) + ' 선생님 배정</h2>' + seat + rows);
}
function tSeatMenu(name, cls) {
  var t = S.boot.teachers.filter(function (x) { return x.이름 === name; })[0] || {}, others = CLS_RE.test(cls) ? T_SEATS.filter(function (x) { return x !== tPos(t); }) : [];
  modal('<h2>' + esc(name) + ' <span class="muted" style="font-size:.9rem">' + cN(cls) + ' ' + tPos(t) + '</span></h2>' +
    others.map(function (o, i) { return '<button class="btn' + (i ? ' light' : '') + '" style="margin-top:.5rem" onclick="assignT(\'' + esc(name) + '\',\'' + esc(cls) + '\',\'' + o + '\')">' + o + '로 바꾸기</button>'; }).join('') +
    '<button class="btn danger" style="margin-top:.5rem" onclick="assignT(\'' + esc(name) + '\',\'\')">배정 해제</button>');
}
function assignT(name, cls, pos) {
  closeModal();
  S.boot.teachers.forEach(function (t) { if (t.이름 === name) { t.담당반 = cls; t.역할 = withPos(t.역할, CLS_RE.test(cls) ? (pos || tPos(t)) : ''); } });
  S.boot.classes.forEach(function (c) {
    var nm = S.boot.teachers.filter(function (t) { return t.담당반 === c.반; }).map(function (t) { return t.이름; }).join(', ');
    if (nm || CLS_RE.test(c.반)) c.담임교사 = nm;
  });
  enqueue('assignTeacher', { name: name, 반: cls, 직: pos || '' });
  render(); toast(cls ? name + ' → ' + cN(cls) + (pos ? ' ' + pos : '') : name + ' 배정 해제');
}
function addClass() {
  modal('<h2>반 추가</h2><label>반 이름</label><input id="c_n" placeholder="예) 1-3 · 반배정 전이면 3학년 구성중"><p class="muted" style="margin:.3rem 0 0;font-size:.8rem">반을 나누기 전 학년은 \'3학년 구성중\'처럼 쓰면 한 반으로 모여요.</p><label>구분</label><select id="c_g"><option value="">-</option><option>여</option><option>남</option><option>혼성</option></select>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveClass()">추가</button>');
}
/** 반 이름 바로잡기: '1-3반' · '1학년 3반' → 1-3, '3학년 구성중' · '3학년 통합반' → 3-통합 */
function clsFix(v) {
  v = String(v || '').trim(); var m = v.match(/^(\d)\s*(?:-|학년)\s*(\d+)\s*반?$/); if (m) return m[1] + '-' + m[2];
  m = v.match(/^(\d)\s*(?:-|학년)?\s*\(?\s*(?:통합|구성\s*중)\s*\)?\s*반?$/); return m ? m[1] + '-통합' : v;
}
function saveClass() {
  var n = clsFix($('c_n').value); if (!n) { toast('반 이름을 써 주세요'); return; }
  call('saveClass', { 반: n, 성별: $('c_g').value }).then(function (classes) { S.boot.classes = classes; closeModal(); render(); toast(cLabel(n) + '을 추가했어요'); });
}
function classMenu(cls) {
  var c = S.boot.classes.filter(function (x) { return x.반 === cls; })[0] || {};
  var tg = '';
  modal('<h2>' + esc(cls) + ' 설정</h2><label>구분</label><select id="c_g">' + ['', '여', '남', '혼성'].map(function (g) { return '<option ' + (g === (c.성별 || '') ? 'selected' : '') + ' value="' + g + '">' + (g || '-') + '</option>'; }).join('') + '</select>' +
    (tg ? '<label class="perm' + (c.통합 ? ' on' : '') + '" style="margin-top:.7rem"><input type="checkbox" id="c_t" value="' + tg + '"' + (c.통합 ? ' checked' : '') + ' onchange="this.parentNode.classList.toggle(\'on\',this.checked)"><span><b>' + tg + ' 구성중 (반배정 전)</b><small>' + tg + ' 반들을 하나로 보여 줘요 (성별은 그대로 표시)</small></span></label>' : '') +
    '<button class="btn" style="margin-top:1rem" onclick="saveClassMenu(\'' + esc(cls) + '\')">저장</button>' +
    '<button class="btn danger" style="margin-top:.5rem" onclick="delClass(\'' + esc(cls) + '\')">이 반 삭제</button>');
}
function saveClassMenu(cls) {
  var o = { 반: cls, 성별: $('c_g').value }, t = $('c_t'); if (t) o.통합 = t.checked ? t.value : '';
  call('saveClass', o).then(function (cl) { S.boot.classes = cl; closeModal(); render(); toast('저장했어요'); });
}
function delClass(cls) {
  if (!confirm(cN(cls) + '을 삭제할까요? (재적 학생이 있으면 삭제되지 않아요)')) return;
  call('deleteClass', { 반: cls }).then(function (classes) {
    S.boot.classes = classes; S.boot.teachers.forEach(function (t) { if (t.담당반 === cls) t.담당반 = ''; });
    closeModal(); render(); toast('삭제했어요');
  });
}

/* ---- 학생 반 배정 (한꺼번에) ---- */
VIEWS.admStudents = function (p) {
  p.ch = p.ch || {};
  var f = p.f || '전체', cls = S.boot.classes.map(function (c) { return c.반; });
  var chips = ['전체'].concat(cls).concat(['반 없음']).map(function (c) {
    return '<button class="chip ' + (c === f ? 'on' : '') + '" onclick="S.params.f=\'' + c + '\';render()">' + esc(c) + '</button>';
  }).join('');
  var list = students().filter(function (s) {
    var curCls = (p.ch[s.ID] && p.ch[s.ID].반 !== undefined) ? p.ch[s.ID].반 : s.반;
    return f === '전체' || (f === '반 없음' ? !curCls || cls.indexOf(curCls) < 0 : s.반 === f);
  });
  var rows = list.map(function (s) {
    var c = p.ch[s.ID] || {}, v반 = c.반 !== undefined ? c.반 : s.반, v상태 = c.상태 !== undefined ? c.상태 : s.상태;
    var changed = (c.반 !== undefined && c.반 !== s.반) || (c.상태 !== undefined && c.상태 !== s.상태);
    return '<div class="list-item" style="' + (changed ? 'border-color:var(--warn-c);background:var(--warn-soft)' : '') + '"><span class="grow"><b>' + esc(s.이름) + '</b>' + (s.성별 ? ' <span class="badge">' + esc(s.성별) + '</span>' : '') + '<br><span class="muted">' + esc(s.학교 || '') + '</span></span>' +
      '<select style="width:auto" onchange="chStu(\'' + s.ID + '\',\'반\',this.value)"><option value="">(없음)</option>' + cls.map(function (x) { return '<option value="' + esc(x) + '" ' + (x === v반 ? 'selected' : '') + '>' + (/통합$/.test(x) ? cLabel(x) : esc(x)) + '</option>'; }).join('') + '</select>' +
      '<select style="width:auto" onchange="chStu(\'' + s.ID + '\',\'상태\',this.value)">' + optWith('학생상태', v상태).map(function (x) { return '<option ' + (x === v상태 ? 'selected' : '') + '>' + x + '</option>'; }).join('') + '</select></div>';
  }).join('') || '<div class="empty">학생이 없어요</div>';
  var n = Object.keys(p.ch).length;
  rows = (canAdm() ? '<div style="margin:.3rem 0;text-align:right">' + optBtn('학생상태') + '</div>' : '') + rows;
  return topbar('학생 반 배정') + '<div class="chips">' + chips + '</div>' +
    '<div class="row"><button class="btn light small" onclick="studentForm(null,\'' + (cls.indexOf(f) >= 0 ? f : '') + '\')">+ 새 학생 (예: 새 고1)</button></div>' +
    '<div class="cols">' + rows + '</div>' +
    '<div class="savebar"><div class="in"><div class="sum">바뀐 학생<br><span class="r">' + n + '명</span></div><button class="btn ' + (n ? 'ok' : 'light') + '" onclick="saveBulk()">' + (n ? '한꺼번에 저장' : '바꾼 내용 없음') + '</button></div></div>';
};
function chStu(id, k, v) {
  var s = stuById(id), ch = S.params.ch;
  ch[id] = ch[id] || {}; ch[id][k] = v;
  if ((ch[id].반 === undefined || ch[id].반 === s.반) && (ch[id].상태 === undefined || ch[id].상태 === s.상태)) delete ch[id];
  render();
}
function saveBulk() {
  var ch = S.params.ch, items = Object.keys(ch).map(function (id) { var o = { ID: id }; for (var k in ch[id]) o[k] = ch[id][k]; return o; });
  if (!items.length) { toast('바뀐 내용이 없어요'); return; }
  items.forEach(function (it) { var st = stuById(it.ID); if (st) { if (it.반 !== undefined) st.반 = it.반; if (it.상태 !== undefined) st.상태 = it.상태; } });
  enqueue('bulkStudents', { items: items });
  S.params.ch = {}; delete CACHE.stats; render(); toast(items.length + '명을 바꿨어요');
}

/* ---- 시트 반영 기록 ---- */
var KIND = { saveAttendance: '출석', saveNote: '면담', saveNewcomer: '새신자', saveStudent: '학생', saveNotice: '공지', deleteNotice: '공지 삭제', saveMinistry: '사역', deleteMinistry: '사역 삭제',
  saveTeacherAtt: '교사 출석', saveTabRow: '기록', deleteTabRow: '기록 삭제', assignTeacher: '선생님 배정', bulkStudents: '반 배정' };
VIEWS.admSync = function () {
  if (!S.params._data) { call('getSyncLog', {}, true).then(forP(function (d) { S.params._data = d; render(); })); return topbar('시트 반영 기록') + '<div class="empty load">불러오는 중…</div>'; }
  var rows = S.params._data.map(function (l) {
    var k = Object.keys(l.kinds || {}).map(function (x) { return (KIND[x] || x) + ' ' + l.kinds[x]; }).join(' · ');
    return '<div class="list-item"><span class="grow"><b>' + esc(l.t) + '</b> <span class="muted">' + esc(l.name) + '</span><br><span class="muted">' + esc(k) + '</span></span><span class="badge g">' + l.n + '건</span></div>';
  }).join('') || '<div class="empty">아직 기록이 없어요</div>';
  return topbar('시트 반영 기록') +
    '<div class="hint" style="margin-top:.7rem">앱에서 바꾼 내용은 이 기기에 잠깐 모였다가 약 1초 뒤 한 번에 구글시트로 저장됩니다. 인터넷이 끊기면 기다렸다가 다시 보냅니다.</div>' +
    '<div class="card"><h3>이 기기에서 보낼 저장</h3><p style="margin:.2rem 0 .6rem"><b>' + OUT.q.length + '건</b> ' + (OUT.q.length ? (OUT.err ? '(연결 기다리는 중)' : '(보내는 중)') : '— 모두 반영됨') + '</p>' +
    '<button class="btn light small" onclick="flushOut();setTimeout(function(){S.params._data=null;render()},2500)">지금 바로 반영</button></div>' +
    '<h3 class="org-h">' + esc(S.boot.year) + '년 반영 기록 (최근 40번)</h3>' + rows;
};

/* ---- 앱 설정 ---- */
VIEWS.admSettings = function () {
  return topbar('앱 설정') +
    '<label>부서명 (앱에 표시)</label><input id="s_t" value="' + esc(S.boot.title) + '">' +
    '<label>교사 단톡방 링크 (선택)</label><input id="s_c" value="' + esc(S.boot.chatLink || '') + '" placeholder="https://open.kakao.com/...">' +
    '<label>첫 화면 인사말 (한 줄에 하나, 날마다 돌아가며 · 비우면 기본 인사)</label><textarea id="s_g" style="min-height:7rem">' + esc(greetLines().join('\n')) + '</textarea>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveSettings()">저장</button>' +
    (S.boot.sheetUrl ? '<a class="btn light" style="margin-top:.6rem" href="' + esc(S.boot.sheetUrl) + '" target="_blank">' + esc(S.boot.year) + '년 구글시트 열기</a>' : '');
};
function saveSettings() {
  var o = { 부서명: $('s_t').value.trim(), 단체톡링크: $('s_c').value.trim(), 인사말: $('s_g').value.split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean).join('\n') };
  call('saveSettings', o).then(function () { S.boot.title = o.부서명; S.boot.chatLink = o.단체톡링크; S.boot.greeting = o.인사말; toast('저장했어요'); });
}

/* ---- 고를 수 있는 항목: 새신자 교육 주수 · 학생 상태 · 면담 종류 · 회계 재원/결제/영수증 (서버 OPT_DEF 와 같게) ----
   그 화면에서도(optBtn), 구성 관리 → 선택 항목에서도 고침 */
var OPT_DEF = { '새신자교육주': 4, '학생상태': ['재적', '장결', '타교회', '졸업'], '면담종류': ['심방', '전화', '카톡/문자', '상담', '기타'],
  '회계재원': ['예산', '후원금', '비예산'], '회계결제': ['현금', '카드', '계좌이체', '기타'], '회계영수증': ['있음', '없음', '제출 예정', '해당 없음'] };
var OPT_LOCK = { '학생상태': ['재적', '장결', '타교회', '졸업'], '회계재원': ['예산'] };
var OPT_T = {
  '새신자교육주': ['새신자 교육 주수', '새신자 교육을 몇 주 동안 하나요?'],
  '학생상태': ['학생 상태', '더한 상태(예: 휴학, 유학)의 학생은 장결처럼 출석 명단에서 빠져요. 새해 명단으로는 그대로 이어져요.'],
  '면담종류': ['면담 종류', '면담을 기록할 때 고르는 종류예요.'],
  '회계재원': ['회계 재원', '예산 집행률은 재원이 \'예산\'인 지출만 세요. 기록이 있는 재원은 빼도 합계에 계속 나와요.'],
  '회계결제': ['회계 결제 방법', '회계 기록에서 고르는 결제 방법이에요.'],
  '회계영수증': ['회계 영수증 종류', '회계 기록에서 고르는 영수증 상태예요.']
};
function opt(k) { var v = ((S.boot || {}).opts || {})[k]; return v === undefined ? OPT_DEF[k] : v; }
/** 지금 적힌 값이 목록에 없어도 (항목을 뺀 뒤의 옛 기록) 사라지지 않게 함께 */
function optWith(k, cur) { var L = opt(k).slice(); if (cur && L.indexOf(cur) < 0) L.push(cur); return L; }
function optCan(k) { return /^회계/.test(k) ? canFinEdit() : canAdm(); }
function optBtn(k, label) { return optCan(k) ? '<button class="btn light small" style="width:auto" onclick="optForm(\'' + k + '\')">' + ic('pen') + ' ' + (label || OPT_T[k][0] + ' 고치기') + '</button>' : ''; }
function optWeeks(n) { var m = opt('새신자교육주'); for (var i = m + 1; i <= 12; i++) if (n && n[i + '주차']) m = i; var L = []; for (var j = 1; j <= m; j++) L.push(j + '주차'); return L; }
var OF = {};
function optForm(k) { if (!optCan(k)) { toast('보기만 할 수 있어요'); return; } var v = opt(k); OF = { k: k, v: Array.isArray(v) ? v.slice() : v }; optDraw(); }
function optDraw() {
  var k = OF.k, T = OPT_T[k], body;
  if (k === '새신자교육주') {
    var o = ''; for (var i = 1; i <= 12; i++) o += '<option value="' + i + '"' + (i === OF.v ? ' selected' : '') + '>' + i + '주</option>';
    body = '<label>주수</label><select id="of_n" onchange="OF.v=+this.value">' + o + '</select><p class="muted" style="margin:.4rem 0 0;font-size:.8rem">줄여도 이미 체크한 주차는 지워지지 않아요.</p>';
  } else {
    var lock = OPT_LOCK[k] || [];
    body = '<div style="margin-top:.6rem">' + OF.v.map(function (x, i) {
      return '<div class="list-item"><span class="grow"><b>' + esc(x) + '</b></span>' + (lock.indexOf(x) >= 0 ? '<span class="muted" style="font-size:.8rem">기본</span>' : '<button class="btn light small" style="width:auto" onclick="optDel(' + i + ')">빼기</button>') + '</div>';
    }).join('') + '</div><label>더하기</label><div class="row"><input id="of_x" maxlength="12" placeholder="새 항목 이름" onkeydown="if(event.key===\'Enter\')optAdd()"><button class="btn light small" style="flex:0 0 auto" onclick="optAdd()">더하기</button></div>' +
      '<p class="muted" style="margin:.4rem 0 0;font-size:.8rem">빼도 이미 적은 기록은 그대로 남아요.</p>';
  }
  modal('<h2>' + T[0] + '</h2><p class="muted" style="margin:.2rem 0 0">' + T[1] + '</p>' + body + '<button class="btn" style="margin-top:1rem" onclick="saveOpt()">저장</button>');
}
function optAdd() {
  var x = ($('of_x').value || '').trim(); if (!x) { toast('이름을 써 주세요'); return false; }
  if (/[,，"'<>\\&=]/.test(x)) { toast('쉼표나 따옴표 같은 기호는 쓸 수 없어요'); return false; }
  if (OF.v.indexOf(x) >= 0) { toast('이미 있어요'); return false; }
  OF.v.push(x); optDraw(); return true;
}
function optDel(i) { if (OF.v.length < 2) { toast('하나는 남겨 주세요'); return; } OF.v.splice(i, 1); optDraw(); }
function saveOpt() {
  if ($('of_x') && $('of_x').value.trim() && !optAdd()) return;   // 써 놓고 [더하기]를 안 누른 것도 함께
  var k = OF.k;
  call('saveOpts', { k: k, v: OF.v }).then(function (o) { S.boot.opts = o; saveSnapSoon(); closeModal(); render(); toast('저장했어요'); }).catch(function () {});
}
VIEWS.admOpts = function () {
  var row = function (k) {
    var v = opt(k); return '<div class="card"><div style="display:flex;gap:.5rem;align-items:center"><h3 style="flex:1;margin:0">' + OPT_T[k][0] + '</h3>' + optBtn(k, '고치기') + '</div><p style="margin:.4rem 0 0">' + (Array.isArray(v) ? v.map(function (x) { return '<span class="badge">' + esc(x) + '</span>'; }).join(' ') : v + '주') + '</p></div>';
  };
  return topbar('선택 항목') + '<div class="hint" style="margin-top:.7rem">화면에서 고르는 항목들이에요. 여기서 정하면 새해에도 이어져요.</div>' +
    '<div class="cols">' + Object.keys(OPT_T).map(row).join('') +
    '<div class="card"><div style="display:flex;gap:.5rem;align-items:center"><h3 style="flex:1;margin:0">총회 제정주일</h3><button class="btn light small" style="width:auto" onclick="go(\'churchyear\')">교회력에서 고치기</button></div><p class="muted" style="margin:.4rem 0 0">해마다 총회가 발표하는 날을 넣어요.</p></div></div>';
};

/* ---- 연도 관리 ---- */
VIEWS.admYears = function () {
  if (!S.params._data) { call('getYears').then(forP(function (d) { S.params._data = d; render(); })); return topbar('연도 관리') + '<div class="empty load">불러오는 중…</div>'; }
  var ys = S.params._data, next = String(+ys[ys.length - 1].연도 + 1);
  var rows = ys.map(function (y) {
    return '<div class="list-item"><span class="grow"><b>' + y.연도 + '년</b> ' + (y.연도 === S.boot.year ? '<span class="badge g">보는 중</span>' : '') + '</span>' +
      (y.연도 !== S.boot.year ? '<button class="btn light small" onclick="switchYear(\'' + y.연도 + '\')">이 연도 보기</button>' : '') +
      '<a class="btn light small" href="' + esc(y.url) + '" target="_blank">시트</a></div>';
  }).join('');
  var early = todayStr() < (+next - 1) + '-10-01';   // 너무 일찍 만들지 않게: 그 전해 10월부터
  var create = isSuper() && early ? '<p class="muted">' + next + '년 시트는 ' + (+next - 1) + '년 10월부터 여기서 만들 수 있어요.</p>' : isSuper()
    ? '<div class="card" style="background:var(--p-lilac);border-color:var(--hld9c9f0)"><h3>' + next + '년 새로 시작하기</h3><div class="muted pre">' +
      '새 구글시트를 만들고 아래처럼 옮깁니다.\n· 고1 → 고2, 고2 → 고3 (타교회 · 졸업은 빼고)\n· 같은 번호 반이 없으면 구성중(반배정 전) 반으로, 그것도 없으면 반을 새로 만듦\n· 고3은 졸업으로 빠짐 · 새 고1(지금 중3)은 나중에 추가\n· 선생님은 모두 옮기고, 담임은 학생을 따라 한 학년 위 반으로 임시 배정 (고3 담임 → 고1)\n· 출석·면담·새신자·공지는 새로 시작 (' + ys[ys.length - 1].연도 + '년 자료는 그대로 남음)</div>' +
      '<button class="btn" style="margin-top:.8rem" onclick="createYear(\'' + next + '\')">' + next + '년 시트 만들기</button></div>'
    : '<p class="muted">새 연도 만들기는 권한 지정을 맡은 선생님만 할 수 있어요.</p>';
  var fix = ys.length > 1 ? '<div class="card"><h3>두 해에 다르게 적힌 정보</h3><p class="muted" style="margin:.2rem 0 .6rem">이제 이름 · 연락처 · 생일 · 주소 · 학교 · 보호자 · 직분은 한 해에서 고치면 다른 해에도 함께 저장돼요. 반 · 담임 · 역할 · 권한 · 출석 · 회계는 해마다 따로예요.<br>이미 다르게 적혀 있던 것은 여기서 맞는 쪽을 골라 주세요.</p><button class="btn light" onclick="go(\'admYearDiff\')">다른 정보 보고 맞추기</button></div>' : '';
  return topbar('연도 관리') + '<div class="cols" style="margin-top:.6rem">' + rows + '</div>' + fix + create;
};
/** 두 해 정보 맞추기: 다른 칸마다 맞는 쪽을 고르고, 다음 해 명단에 빠진 학생을 넣음 */
var YD_L = { '생일(월-일)': '생일', '보호자연락처': '보호자 연락처' };
function ydInit(d) {
  (d.items || []).forEach(function (x) { x.pick = x.a && !x.b ? 'a' : x.b && !x.a ? 'b' : ''; });   // 한쪽이 비어 있으면 적힌 쪽
  (d.miss || []).forEach(function (m) { m.on = !m.같은이름; });
  return d;
}
VIEWS.admYearDiff = function () {
  var d = S.params._data, T = '두 해 정보 맞추기';
  if (!d) { call('getYearDiff').then(forP(function (r) { S.params._data = ydInit(r); render(); })).catch(function () {}); return loadingView(T); }
  if (d.none) return topbar(T) + '<div class="empty">비교할 해가 없어요</div>';
  if (!d.items.length && !d.miss.length) return topbar(T) + '<div class="empty">' + d.a + '년과 ' + d.b + '년 정보가 모두 같아요</div>';
  var by = {}, ord = [];
  d.items.forEach(function (x, i) { var k = x.k + x.id; if (!by[k]) { by[k] = []; ord.push(k); } by[k].push(i); });
  var opt = function (i, w) {
    var x = d.items[i], v = x[w];
    return '<button class="chip' + (x.pick === w ? ' on' : '') + '" aria-pressed="' + (x.pick === w) + '" style="white-space:normal;text-align:left;flex:1 1 8rem;border-radius:12px" onclick="ydPick(' + i + ',\'' + w + '\')"><small>' + d[w] + '년</small><br>' + (v ? esc(v) : '<i>비어 있음</i>') + '</button>';
  };
  var cards = ord.map(function (k) {
    var x0 = d.items[by[k][0]];
    return '<div class="card"><h3>' + esc(x0.이름) + ' <span class="muted">' + (x0.k === 't' ? '선생님' : x0.반 ? cN(x0.반) : '학생') + '</span></h3>' + by[k].map(function (i) {
      return '<div class="muted" style="margin-top:.5rem">' + esc(YD_L[d.items[i].f] || d.items[i].f) + '</div><div style="display:flex;gap:.4rem;flex-wrap:wrap">' + opt(i, 'a') + opt(i, 'b') + '</div>';
    }).join('') + '</div>';
  }).join('');
  var miss = d.miss.length ? '<h3 class="org-h">' + d.b + '년 명단에 없는 학생 ' + d.miss.length + '명</h3><p class="muted" style="margin:0 0 .4rem">체크한 학생을 한 학년 올려 ' + d.b + '년 명단에 넣어요</p>' + d.miss.map(function (m, i) {
    return '<label class="list-item"><input type="checkbox" style="width:auto" ' + (m.on ? 'checked ' : '') + (m.같은이름 ? 'disabled ' : '') + 'onchange="S.params._data.miss[' + i + '].on=this.checked;render()"><span class="grow"><b>' + esc(m.이름) + '</b> <span class="muted">' + cN(m.반) + ' → ' + (m.새반 ? cN(m.새반) : '반 미정') + (m.상태 !== '재적' ? ' · ' + esc(m.상태) : '') + '</span>' +
      (m.같은이름 ? '<br><span class="muted">' + d.b + '년에 같은 이름이 있어요. 같은 사람인지 학생 명단에서 확인해 주세요</span>' : '') + '</span></label>';
  }).join('') : '';
  var n = d.items.filter(function (x) { return x.pick; }).length + d.miss.filter(function (m) { return m.on; }).length;
  return topbar(T) + (d.items.length ? '<div class="hint">다른 칸 ' + d.items.length + '개예요. 맞는 쪽을 누르면 두 해가 같아져요. 고르지 않은 칸은 그대로 둬요.</div>' +
    '<div class="row" style="margin-top:.6rem"><button class="btn light small" onclick="ydAll(\'a\')">모두 ' + d.a + '년으로</button><button class="btn light small" onclick="ydAll(\'b\')">모두 ' + d.b + '년으로</button><button class="btn light small" onclick="ydAll(\'\')">모두 취소</button></div><div class="cols">' + cards + '</div>' : '') +
    miss + '<button class="btn" style="margin-top:1rem" ' + (n ? '' : 'disabled ') + 'onclick="ydSave()">고른 ' + n + '개 맞추기</button>';
};
function ydPick(i, w) { var x = S.params._data.items[i]; x.pick = x.pick === w ? '' : w; render(); }
/** 한꺼번에 고를 때 빈칸 쪽은 고르지 않음 (적힌 값이 지워지지 않게) */
function ydAll(w) { S.params._data.items.forEach(function (x) { x.pick = !w ? '' : x[w] ? w : w === 'a' ? 'b' : 'a'; }); render(); }
function ydSave() {
  if (!needSynced()) return;
  var d = S.params._data, P = S.params, it = d.items.filter(function (x) { return x.pick; }), ad = d.miss.filter(function (m) { return m.on; });
  var gone = it.filter(function (x) { return !x[x.pick]; }).length;
  if (!confirm('정보 ' + it.length + '칸을 고른 값으로 맞추고' + (ad.length ? ', 학생 ' + ad.length + '명을 ' + d.b + '년 명단에 넣을까요?' : ' 저장할까요?') + (gone ? '\n(' + gone + '칸은 빈칸을 골라서, 다른 해에 적힌 값이 지워져요)' : ''))) return;
  call('saveYearFix', { items: it.map(function (x) { return { k: x.k, id: x.id, f: x.f, pick: x.pick }; }), adds: ad.map(function (m) { return m.id; }) }).then(function (r) {
    if (r.token) { S._token = r.token; saveLogin(S.user, !!store('hs_login')); }
    CACHE = {}; P._data = ydInit(r); reloadBoot().then(render); toast(r.done + '개를 맞췄어요');
  }).catch(function () {});
}
function createYear(y) {
  if (!confirm(y + '년 시트를 새로 만들까요?\n(1~2분 걸릴 수 있어요)')) return;
  call('createYear', { year: y }).then(function (r) {
    toast(y + '년 시작! 학생 ' + r.students + '명 · 선생님 ' + r.teachers + '명');
    S.params._data = null; unstore('hs_li'); LOGIN.years = null;
    if ((r.left || []).length) alert('반이 없어서 ' + y + '년 명단에 넣지 못한 학생이 ' + r.left.length + '명 있어요.\n' + r.left.join(', ') + '\n\n학생 명단에서 직접 추가해 주세요.');
    switchYear(r.year);
  });
}

/* ========================= 화면들 ========================= */

VIEWS.home = function () {
  var b = S.boot, n = b.latestNotice;
  var hc = homeClass(), sun = yearSunday(), fut = isFutureYear(), xdT = !fut && !isPastYear() ? attDayOf(todayStr()) : null;
  // 메뉴: 흰 카드 + 아이콘 둘레만 옅은 색. 화면 폭 · 글씨 크기에 맞춰 줄 수가 자동으로 바뀜 (보통 4열)
  var gi = 0, GN = [];
  var G = function (title, items) { if (!items) return ''; GN.push(title); return '<div class="mgroup" id="mg' + (gi++) + '"><h3 class="mg-h">' + title + '</h3><div class="mgrid">' + items + '</div></div>'; };
  setTimeout(function () { var el = $('mjump'); if (el && S._mjump) el.innerHTML = '<b>바로가기</b>' + S._mjump.map(function (t, i) { return '<button onclick="mJump(' + i + ')">' + t + '</button>'; }).join(''); }, 0);
  var M = function (icon, label, view, cls, keys) { return '<button class="mt ' + cls + '" data-k="' + label + ' ' + (keys || '') + '" onclick="go(\'' + view + '\')"><span class="ib">' + ic(icon, label) + '</span><b>' + label + '</b></button>'; };
  var past = b.guest ? '<div class="past"><span>' + esc(b.year) + '년 명단에는 없어서 보기만 할 수 있어요</span>' + (b.editYear && b.editYear !== b.year ? '<button class="btn small" onclick="switchYear(\'' + b.editYear + '\')">' + b.editYear + '년으로</button>' : '') + '</div>' : isPastYear() ? '<div class="past"><span>' + esc(b.year) + '년 자료 · 참고용</span><button class="btn small" onclick="switchYear(\'' + (b.editYear || b.latestYear) + '\')">' + (b.editYear || b.latestYear) + '년으로</button></div>' : '';
  return '<div class="hd"><span class="logo"><img src="' + SIG + '" alt="대한예수교장로회 목민교회"></span>' +
    fsSeg() + '<button class="yearchip" onclick="yearMenu()" aria-label="연도 바꾸기">' + esc(b.year) + ' <i>▼</i></button>' +
    '<button class="icon-btn" onclick="menuSearch()" aria-label="메뉴와 이름 찾기">' + ic('search') + '</button>' +
    '<button class="icon-btn" onclick="go(\'notices\')" aria-label="공지">' + ic('bell') + (newNotice() ? '<i class="dot"></i>' : '') + '</button></div>' + past +
    '<div class="msbar" id="msbar" hidden><label class="msearch">' + ic('search') + '<input id="mq" type="search" placeholder="메뉴 · 학생 · 선생님 이름" aria-label="메뉴와 이름 찾기" oninput="menuFilter(this.value)"></label><button class="mclose" onclick="menuSearchClose()">닫기</button></div><div id="mppl" class="mppl"></div>' +
    (S._warmBusy ? '<div class="warmbar" id="warmbar"><i></i>' + (S._snapOpen ? '지난번 자료로 먼저 열었어요 · 최신 자료로 맞추는 중' : '모든 메뉴 자료를 미리 받는 중이에요 · 다 받으면 메뉴가 바로 열려요') + '</div>' : '') +
    '<div class="hx">' +
    '<div class="welcome"><div><b>' + esc(callName(S.user)) + ',</b><span' + (isAdmin() ? ' class="ge"' : '') + '>' + greet() + (isAdmin() ? ' <button class="gedit" onclick="greetForm()" aria-label="인사말 고치기">' + ic('pen') + '</button>' : '') + '</span></div><i class="wb">' + brandName() + '</i></div>' +
    '<div class="hero2"><button class="main-att" onclick="openAttend()"><span class="tx"><small>' + ic('calendar') + (xdT ? shortD(todayStr()) + ' ' + esc(xdT.이름) : shortD(sun) + ' 주일예배') + '</small>' +
    '<b>' + (hc ? cN(hc) + ' 출석 체크' : '출석 체크') + '</b><p>' + (xdT ? '오늘은 ' + esc(xdT.이름) + '! 함께한 친구들을 기록해 주세요.' : attLine(sun, fut)) + '</p></span><span class="go">' + ic('arrow') + '</span></button>' +
    myAttCard() + '</div>' + attDraftCard() + missCard() +
    weekCard(n) + memoCard() + rqCard() + birthdayCard() + installBanner() + '</div>' +
    G('학생', M('student', '학생 명단', 'students', 't-blue', '학생 명단 연락처 반 추가') +
      M('grid', '출석부', 'sheet', 't-sky', '학생 출석부 표 전체') +
      M('sprout', '새신자', 'newcomers', 't-lime', '학생 새친구') +
      M('chat', '면담', 'notes', 't-peach', '학생 상담 기록')) +
    G('교사', M('book', '교사 주소록', 'directory', 't-lilac', '교사 선생님 연락처 생일') +
      M('usercheck', '교사 출석', 'tatt', 't-lime', '교사 선생님 내 출석 체크 모임') +
      M('calendar', '일정', 'ministry', 't-lilac', '사역 준비 일정 행사 달력 수련회') +
      M('pray', '기도·봉헌', 'prayer', 't-rose', '대표기도 봉헌 순서')) +
    G('예배 · 섬김', M('music', '찬양팀', 'worship', 't-sky', '찬양 콘티') +
      M('chat', '은혜나눔', 'grace', 't-rose', '은혜나눔 찬양 말씀 묵상 댓글 이모지 학생') +
      M('calendar', '교회력', 'churchyear', 't-lilac', '교회력 절기 대림절 성탄절 사순절 부활절 성령강림절 총회 제정주일') +
      M('star', '임역원', 'officers', 't-peach', '임역원 회의') +
      M('org', '조직표', 'org', 't-lime', '교사 조직 섬김이 담임 부담임 보조교사')) +
    G('기록 · 운영', M('chart', '출석 통계', 'stats', 't-sky', '학생 출석률') +
      M('doc', '주간 보고서', 'report', 't-sky', '서기 주간 교육활동 보고서 헌금 출석 결재') +
      M('coin', '회계', 'finance', 't-lime', '예산 후원 지출 수입') +
      M('inbox', '요청·건의', 'requests', 't-peach', '앱 수정 요청 불편 오류 버그 고등부 건의 제안 의견 사역 기안 기안문 졸업여행 회식 수련회 계획 접수함 답변') +
      (isAdmin() ? M('gear', '구성 관리', 'admin', 't-peach', '관리 구성 설정 권한 반편성') : '')) +
    '<div class="empty" id="mnone" hidden>찾는 메뉴나 이름이 없어요</div>' +
    (S._mjump = GN, '') +
    ((b.chatLink || canShowInstall()) ? '<div class="links">' +
      (b.chatLink ? '<a class="btn light small" href="' + esc(b.chatLink) + '" target="_blank">' + ic('chatbub') + '교사 단톡방</a>' : '') +
      (canShowInstall() ? '<button class="btn light small" onclick="installGuide()">' + ic('plusapp') + '홈 화면에 추가</button>' : '') + '</div>' : '') +
    verLine('margin-top:1rem');
};
/** 인사말: 관리자가 '인사말' 을 적어 두면 그 문장(여러 줄이면 날마다 돌아가며), 없으면 요일 · 시간에 맞춘 기본 인사 */
var GREET_DEF = {
  sun: ['은혜로운 주일이에요. 친구들을 반갑게 맞아 주세요.', '오늘 만나는 한 명 한 명이 소중한 선물이에요.', '주일 예배, 함께 세워 주셔서 고마워요.'],
  sat: ['내일은 주일! 친구들 얼굴을 떠올리며 기도해요.', '내일 예배를 함께 준비해요. 오늘도 평안하세요.'],
  am: ['좋은 아침이에요. 오늘도 주님의 평안이 함께하길 바랍니다.', '새 아침, 우리 반 친구들을 위해 짧게 기도해 볼까요?'],
  pm: ['오후도 힘내세요. 오늘의 수고를 주님이 기억하세요.', '바쁜 하루 속에서도 평안이 가득하길 바랍니다.'],
  ev: ['오늘 하루도 수고 많으셨어요. 편안한 저녁 되세요.', '하루를 마치며, 우리 반 친구들을 축복해 주세요.']
};
function greetLines() { return String((S.boot && S.boot.greeting) || '').split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
function greet() {
  var t = todayStr(), wd = parseD(t).getDay(), h = new Date().getHours();
  var day = Math.floor(parseD(t).getTime() / 864e5);
  var own = greetLines();
  var L = own.length ? own : wd === 0 ? GREET_DEF.sun : wd === 6 ? GREET_DEF.sat : h < 12 ? GREET_DEF.am : h < 18 ? GREET_DEF.pm : GREET_DEF.ev;
  return esc(L[day % L.length]);
}
function greetForm() {
  modal('<h2>인사말 고치기</h2><p class="muted" style="margin:.2rem 0 .4rem">선생님 이름 아래에 보이는 문장이에요. <b>한 줄에 하나씩</b> 여러 개를 쓰면 날마다 돌아가며 보여요. 비워 두면 요일 · 시간에 맞춘 기본 인사가 나와요.</p>' +
    '<textarea id="g_greet" style="min-height:9rem" placeholder="예) 오늘도 주님의 평안이 함께하길 바랍니다.">' + esc(greetLines().join('\n')) + '</textarea>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveGreet()">저장</button>');
}
function saveGreet() {
  if (!needSynced()) return;
  var v = $('g_greet').value.split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean).join('\n');
  call('saveSettings', { 인사말: v }).then(function () { S.boot.greeting = v; closeModal(); render(); toast('인사말을 바꿨어요'); });
}
/** 출석 카드 아랫줄: 날짜에 맞는 한마디 */
function attLine(sun, fut) {
  if (fut) return esc(viewYear()) + '년은 ' + shortD(sun) + ' 첫 주일부터 체크할 수 있어요.';
  if (isPastYear()) return esc(viewYear()) + '년 출석을 돌아봐요.';
  var wd = parseD(todayStr()).getDay();
  return wd === 0 ? '오늘 함께한 친구들을 기록해 주세요.' : wd <= 2 ? '지난 주일 출석, 빠짐없이 남겨 주세요.' : '주일까지 ' + (7 - wd) + '일, 친구들을 위해 기도해요.';
}

/* ========================= 음력 생일 =========================
   '양음력' 이 음력이면 그 해 양력 날짜로 바꿔서 알려 줌 (휴대폰 브라우저의 한국 달력 'dangi' 사용).
   윤달은 평달 날짜로, 그 달에 30일이 없으면 29일로. 바꿀 수 없는 기기에서는 적힌 날짜 그대로 */
var LUN = {}, LUN_FMT;
function lunFmt() {
  if (LUN_FMT !== undefined) return LUN_FMT;
  LUN_FMT = null;
  ['dangi', 'chinese'].some(function (c) {
    try { var f = new Intl.DateTimeFormat('en-u-ca-' + c, { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
      if (f.resolvedOptions().calendar === c && f.formatToParts) { LUN_FMT = f; return true; } } catch (e) {}
    return false;
  });
  return LUN_FMT;
}
/** 음력 y년의 'MM-DD' → 양력 'YYYY-MM-DD' 표 */
function lunarMap(y) {
  if (LUN[y]) return LUN[y];
  var f = lunFmt(); if (!f) return null;
  var m = {}, t = Date.UTC(y, 0, 1), end = Date.UTC(y + 1, 2, 1);
  for (; t < end; t += 864e5) {
    var P = {}; f.formatToParts(new Date(t)).forEach(function (x) { P[x.type] = x.value; });
    if (+(P.relatedYear || P.year) !== y || !/^\d+$/.test(P.month)) continue;   // 윤달(6bis 등)은 건너뜀
    m[('0' + P.month).slice(-2) + '-' + ('0' + P.day).slice(-2)] = new Date(t).toISOString().slice(0, 10);
  }
  return (LUN[y] = m);
}
function lunarSolar(y, md) { var m = lunarMap(y); return m ? (m[md] || (md.slice(3) === '30' ? m[md.slice(0, 3) + '29'] : '')) || '' : ''; }
/** from(YYYY-MM-DD) 이후 가장 가까운 생일 (양력 날짜) */
function nextBday(md, lunar, from) {
  if (!/^\d{2}-\d{2}$/.test(md || '')) return '';
  var Y = +from.slice(0, 4);
  if (lunar && lunFmt()) {
    var c = [Y - 1, Y, Y + 1].map(function (y) { return lunarSolar(y, md); }).filter(function (d) { return d && d >= from; }).sort();
    if (c[0]) return c[0];
  }
  var d = Y + '-' + md; return d >= from ? d : (Y + 1) + '-' + md;
}
function dayGap(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
function isLunar(o) { return (o && o.양음력) === '음력'; }
/** 생일 글자: 양력 '3/15' · 음력 '음 3/15 (올해 양력 4/12)' */
function bdayText(md, lunar) {
  if (!/^\d{2}-\d{2}$/.test(md || '')) return md || '';
  var s = (+md.slice(0, 2)) + '/' + (+md.slice(3));
  if (!lunar) return s;
  var n = nextBday(md, true, todayStr());
  return '음 ' + s + (n && lunFmt() ? ' (다음 생일 ' + shortD(n) + ')' : '');
}
function luSel(id, v) { return '<label>양력 · 음력</label><select id="' + id + '"><option>양력</option><option' + (v === '음력' ? ' selected' : '') + '>음력</option></select>'; }

/** 다가오는 생일 (오늘부터 7일 안, 재적 학생 · 음력은 양력으로 바꿔서) */
function birthdayCard() {
  if (isFutureYear() || isPastYear()) return '';
  var t = todayStr(), hc = homeClass();
  var list = students().filter(function (s) { return s.상태 === '재적' && /^\d{4}-\d{2}-\d{2}/.test(s.생년월일 || ''); })
    .map(function (s) { var n = nextBday(s.생년월일.slice(5, 10), isLunar(s), t); return { s: s, i: n ? dayGap(t, n) : 99 }; })
    .filter(function (x) { return x.i >= 0 && x.i < 7; })
    .sort(function (a, b) { return ((a.s.반 === hc ? 0 : 1) - (b.s.반 === hc ? 0 : 1)) || a.i - b.i; });
  if (!list.length) return '';
  var names = list.slice(0, 6).map(function (x) {
    return '<button class="bd-n" onclick="go(\'student\',{id:\'' + x.s.ID + '\'})"><b>' + esc(x.s.이름) + '</b><small>' + (x.i === 0 ? '오늘' : x.i === 1 ? '내일' : shortD(addDays(t, x.i))) + ' · ' + esc(x.s.반) + (isLunar(x.s) ? ' · 음력' : '') + '</small></button>';
  }).join('');
  return '<div class="bday slim"><span class="bi">' + ic('cake') + '</span><div class="bt"><b>' + (list[0].i === 0 ? '오늘 생일!' : '이번 주 생일') + '</b><div class="bd-l">' + names + (list.length > 6 ? '<span class="bd-more">외 ' + (list.length - 6) + '명</span>' : '') + '</div></div></div>';
}
/** 최근 7일 안에 올라온 공지가 있으면 종 아이콘에 점 */
/* 공지 읽음 표시: 이 기기에 '읽은 공지 ID' 를 연도별로 기억 */
function nKey() { return 'hs_nread_' + ((S.boot && S.boot.year) || ''); }
function nRead(list) {
  var r = store(nKey());
  if (!r) {   // 처음 한 번: 2주 넘은 공지는 읽은 것으로 시작 (빨간 점이 계속 남지 않게)
    r = {}; var old = addDays(todayStr(), -14);
    (list || []).forEach(function (n) { if (n.ID && (n.날짜 || '') < old) r[n.ID] = 1; });
    if (list) store(nKey(), r);
  }
  return r;
}
function nMark(ids) { var r = nRead(CACHE.notices); ids.forEach(function (id) { if (id) r[id] = 1; }); store(nKey(), r); }
function unreadNotices(list) { var r = nRead(list); return (list || []).filter(function (n) { return n.ID && !r[n.ID]; }); }
function newNotice() {
  if (CACHE.notices) return unreadNotices(CACHE.notices).length > 0;
  var n = S.boot && S.boot.latestNotice;   // 목록을 아직 못 받았으면: 최근 공지 1개로 판단
  return !!(n && n.ID && !nRead(null)[n.ID] && (n.날짜 || '') >= addDays(todayStr(), -14));
}
function menuSearch() {
  var bar = $('msbar'); if (!bar) return;
  if (!bar.hidden) { menuSearchClose(); return; }
  bar.hidden = false; window.scrollTo(0, 0); var q = $('mq'); q.value = ''; q.focus();
}
function menuSearchClose() { var bar = $('msbar'); if (bar) bar.hidden = true; menuFilter(''); }
function menuFilter(q) {
  q = String(q || '').replace(/\s+/g, ''); var hit = 0;
  document.querySelectorAll('.mgroup').forEach(function (g) {
    var gh = 0;
    g.querySelectorAll('.mt').forEach(function (el) {
      var k = el.getAttribute('data-k'), ok = !q || k.replace(/\s+/g, '').indexOf(q) >= 0 || k.indexOf(q) >= 0;
      el.hidden = !ok; if (ok) { hit++; gh++; }
    });
    g.hidden = !gh;
  });
  // 이름 두 글자부터 학생 · 선생님도
  var P = $('mppl'), h = ''; if (P) {
    if (q.length > 1) {
      var stu = students().filter(function (s) { return String(s.이름).replace(/\s+/g, '').indexOf(q) >= 0 && s.상태 !== '졸업'; }).slice(0, 12), tch = (S.boot.teachers || []).filter(function (t) { return String(t.이름).indexOf(q) >= 0; }).slice(0, 8);
      var li = function (n, sub, go) { return '<button class="list-item" onclick="' + go + '"><span class="av">' + esc(n.charAt(0)) + '</span><span class="grow"><b>' + esc(n) + '</b> <span class="muted">' + esc(sub) + '</span></span>' + ic('next') + '</button>'; };
      h = stu.map(function (s) { return li(s.이름, cN(s.반) + ' 학생' + (s.상태 !== '재적' ? ' · ' + s.상태 : ''), 'go(\'student\',{id:\'' + s.ID + '\'})'); }).join('') +
        tch.map(function (t) { return li(t.이름, (t.직분 ? t.직분 + ' · ' : '') + '선생님', 'go(\'directory\',{q:\'' + esc(t.이름) + '\'})'); }).join('');
      hit += stu.length + tch.length;
    }
    P.innerHTML = h;
  }
  var no = $('mnone'); if (no) no.hidden = hit > 0;
  var hx = document.querySelector('.hx'); if (hx) hx.hidden = !!q;
}
/** 홈 카드: 내 출석 현황 (지난 7일 모임마다 가장 최근 한 번, 눌러서 바로 체크) */
function myAttCard() {
  var head = '<div class="icard"><span class="ih"><b>내 출석 현황</b><button class="more" onclick="go(\'tatt\')">자세히 보기' + ic('next') + '</button></span>';
  var d = CACHE.tatt; if (!d) return head + '<span class="skel"></span></div>';
  if (isFutureYear()) return head + '<span class="muted">' + esc(viewYear()) + '년 일정은 ' + shortD(firstSundayOf(viewYear())) + ' 첫 주일부터 체크할 수 있어요</span></div>';
  var seen = {}, list = [];
  for (var i = 0; i < 7; i++) {
    var dt = addDays(todayStr(), -i);
    meetsOn(d, dt).forEach(function (m) { if (!seen[m.ID]) { seen[m.ID] = 1; list.push([dt, m]); } });
  }
  // 금 · 토: 다가오는 주일 일정을 '출석 대기'로 (지난 주일 같은 일정은 이미 체크했으면 빼고)
  var ns = attSunday();
  if (ns > todayStr()) meetsOn(d, ns).forEach(function (m) {
    list = list.filter(function (x) { return !(x[1].ID === m.ID && tIsIn(d, x[0], m.ID, S.user)); });
    list.push([ns, m, 1]);
  });
  if (!list.length) return head + '<span class="muted">이번 주 일정이 없어요</span></div>';
  list.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
  return head + list.map(function (x) {
    var dt = x[0], m = x[1], on = tIsIn(d, dt, m.ID, S.user);
    if (x[2]) return '<button class="mrow wait" onclick="toast(\'이번 주일 출석 대기 중이에요. 그날 체크해 주세요\')"><span class="ring"></span><span class="mt2"><em>' + shortD(dt) + ' ' + esc(m.이름) + '</em><b>출석 대기</b></span></button>';
    return '<button class="mrow' + (on ? ' on' : '') + '" onclick="tToggle(\'' + dt + '\',\'' + m.ID + '\',S.user)" aria-label="' + esc(m.이름) + (on ? ' 출석 취소' : ' 출석하기') + '">' +
      '<span class="ring">' + (on ? ic('tick') : '') + '</span><span class="mt2"><em>' + (dt === todayStr() ? '오늘' : shortD(dt)) + ' ' + esc(m.이름) + '</em><b>' + (on ? '출석 완료' : '눌러서 출석') + '</b></span></button>';
  }).join('') + '</div>';
}
/** 홈: 이번 주일 묶음 (주보 · 교회력 · 공지) — 주보가 맨 위, 교회력 · 공지는 그 아래 */
function weekCard(n) {
  var sun = nextSunday(), L = lcInfo(sun), dd = lcDiff(sun, todayStr());
  var bl = CACHE.bulletin && CACHE.bulletin['주보'], r = bl ? bl.filter(function (x) { return x.날짜 === sun; })[0] : null;
  var title = r && r.설교제목 ? r.설교제목 : '이번 주 주보';
  var sub = r && (r.본문 || r.설교자) ? [r.본문, r.설교자].filter(Boolean).join(' · ') : '설교 · 반별 나눔 · 찬양 · 광고를 한 장에';
  return '<section class="wkc" style="--lc:' + L.hex + '" aria-label="이번 주일">' +
    '<button class="wk-bl" onclick="go(\'bulletin\')"><span class="wk-ic">' + ic('layers') + '</span>' +
    '<span class="tx"><small>' + shortD(sun) + ' 주보' + (dd > 0 ? ' · D-' + dd : dd === 0 ? ' · 오늘' : '') + '</small><b>' + esc(title) + '</b><p>' + esc(sub) + '</p></span>' +
    '<span class="go">' + ic('arrow') + '</span></button>' +
    '<div class="wk-sub">' + lcHomeCard() + noticeCard(n) + '</div></section>';
}
/** 홈 카드: 공지 (가장 최근 공지) */
function noticeCard(n) {
  return '<button class="icard" onclick="go(\'notices\')"><span class="ih">' + ic('megaphone') + '<b>공지</b>' + (n ? '<small>' + esc(shortD(n.날짜)) + '</small>' : '') + '</span>' +
    (n ? '<span class="nt">' + esc(n.제목) + '</span><span class="ns' + (n.중요 === 'Y' ? ' imp' : '') + '">' + (n.중요 === 'Y' ? '중요 공지 · 눌러서 보기' : '공지 전체 보기') + '</span>'
      : '<span class="nt" style="color:var(--sub);font-weight:600">새 공지가 없어요</span><span class="ns">공지 전체 보기</span>') + '</button>';
}

/* ========================= 하단 고정 메뉴 · 설정 ========================= */
function bnav() {
  var v = S.view, tab = v === 'home' ? 'home' : v === 'ministry' ? 'ministry' : v === 'notices' ? 'notices' : v === 'settings' ? 'settings' : '';
  var B = function (k, icon, label, extra) { return '<button class="' + (tab === k ? 'on' : '') + '" onclick="navTab(\'' + k + '\')"' + (tab === k ? ' aria-current="page"' : '') + '>' + ic(icon) + label + (extra || '') + '</button>'; };
  return '<nav class="bnav" aria-label="아래 메뉴"><div class="in">' + B('home', 'home', '홈') + B('ministry', 'calendar', '일정') +
    B('notices', 'bell', '공지', newNotice() && tab !== 'notices' ? '<i class="dot"></i>' : '') + B('settings', 'gear', '설정') + '</div></nav>';
}
function navTab(v) {
  if (v === S.view) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (v === 'home') { if (go('home', {}, true) === false) { S._next = function () { navTab('home'); }; return; } if (S.view === 'home') histHome(); return; }
  go(v);
}
/** 단톡방 링크 고치기 (앱 설정과 같은 칸) */
function chatForm() {
  modal('<h2>교사 단톡방 링크</h2><label>링크 (비우면 앱에서 안 보여요)</label><input id="ch_l" type="url" value="' + esc(S.boot.chatLink || '') + '" placeholder="https://open.kakao.com/..."><button class="btn" style="margin-top:1rem" onclick="saveChat()">저장</button>');
}
function saveChat() {
  var v = $('ch_l').value.trim();
  if (v && !/^https?:\/\/\S+$/.test(v)) { toast('https:// 로 시작하는 링크를 넣어 주세요'); return; }
  call('saveSettings', { 단체톡링크: v }).then(function () { S.boot.chatLink = v; saveSnapSoon(); closeModal(); render(); toast('저장했어요'); }).catch(function () {});
}
VIEWS.settings = function () {
  var b = S.boot, fs = curFs(), step = SIZES.indexOf(fs) + 1, hc = homeClass();
  var row = function (icon, title, sub, onclick, right, cls) {
    return '<button class="set-row ' + (cls || '') + '" onclick="' + onclick + '"><span class="si">' + ic(icon) + '</span><span class="st"><b>' + title + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span><span class="sv">' + (right || '') + ic('next') + '</span></button>';
  };
  return topbar('설정') +
    '<div class="set-group"><h4>내 정보</h4><button class="set-row" onclick="myInfoForm()"><span class="si">' + ic('user') + '</span><span class="st"><b>' + esc(callName(S.user)) + '</b><small>' + (function (t) { var x = t && tSub(t); return x ? esc(x) + ' · ' : ''; })(personOf(S.user)) + esc(b.year) + '년 · 연락처 · 생일 · 주소 고치기</small></span><span class="sv">' + ic('next') + '</span></button></div>' +
    '<div class="set-group">' + row('shield', '내 번호 바꾸기', '로그인할 때 누르는 숫자 4자리', 'pinBox(S.boot.pinNeed||0)') + '</div>' +
    '<div class="set-group" id="setScr"><h4>화면 · 디자인</h4><div class="set-row"><span class="si">' + ic('type') + '</span><span class="st"><b>글씨 크기</b><small>' + SIZE_NAMES[step - 1] + ' (' + step + ' / ' + SIZES.length + ')</small></span>' +
    fsSeg() + '</div>' + dsgPick() +
    (window.innerWidth >= 700 ? row('monitor', isWide() ? '휴대폰 화면으로 보기' : 'PC 넓게 보기', '큰 화면에서 표 · 카드를 넓게', 'togglePC()') : '') + '</div>' +
    '<div class="set-group"><h4>앱</h4>' +
    row('calendar', '연도 바꾸기', '지난해 자료 보기', 'yearMenu()', esc(b.year) + ' ') +
    row('plusapp', canShowInstall() ? '홈 화면에 추가' : '홈 화면 추가 방법', canShowInstall() ? (PLAT.ios ? '아이폰' : '안드로이드') + ' 앱처럼 쓰기' : '아이폰 · 안드로이드 순서 보기 (다른 선생님 안내용)', 'installGuide()') +
    row('refresh', '새로 고침', '최신 버전 · 최신 자료로', 'safeReload(\'manual\')') +
    (isAdmin() ? row('chart', '속도 기록', '요청마다 걸린 시간 (이 기기)', 'perfView()') : '') +
    (b.chatLink ? '<div class="set-row" style="padding:0;gap:0"><a class="set-row" style="flex:1;min-width:0" href="' + esc(b.chatLink) + '" target="_blank"><span class="si">' + ic('chatbub') + '</span><span class="st"><b>교사 단톡방</b><small>문의 · 연락</small></span>' + (canAdm() ? '' : '<span class="sv">' + ic('next') + '</span>') + '</a>' +
      (canAdm() ? '<button class="btn light small" style="width:auto;flex:none;margin-right:.8rem" onclick="chatForm()">고치기</button>' : '') + '</div>' : canAdm() ? row('chatbub', '교사 단톡방', '아직 링크가 없어요 · 눌러서 넣기', 'chatForm()') : '') +
    (isAdmin() && b.sheetUrl ? '<a class="set-row" href="' + esc(b.sheetUrl) + '" target="_blank"><span class="si">' + ic('sheet') + '</span><span class="st"><b>구글시트 연동</b><small>원본 시트 열기</small></span><span class="sv">' + ic('next') + '</span></a>' : '') +
    '</div>' +
    '<div class="set-group">' + row('info', '앱 소개', 'HERE. 이름의 뜻 · 만든 이유', 'openAbout()') + '</div>' +
    '<div class="set-group">' + row('logout', '로그아웃', '이 기기에서 로그인 지우기', 'logout()', '', 'danger') + '</div>' +
    verLine() + sigFooter();
};

/* ========================= 함께 보기: 주소록 · 조직표 · 기도봉헌 · 찬양팀 · 임역원 ========================= */
function linkify(t) {
  return esc(t).replace(/(https?:\/\/[^\s<]+)/g, function (u) {
    var yt = /youtu\.?be/.test(u);
    return '<a href="' + u + '" target="_blank" class="lnk">' + (yt ? '▶ 영상 보기' : '링크 열기') + '</a>';
  });
}
function nextSunday() { var d = parseD(todayStr()); if (d.getDay() !== 0) d.setDate(d.getDate() + (7 - d.getDay())); return ymd(d); }
function byOrder(a, b) { return (+a.순서 || 999) - (+b.순서 || 999); }
function canEdit(tab) { return tab === '조직' || tab === '임역원' ? isAdmin() : (!isPastYear() || isAdmin()); }

/** 공통 입력 창: fields = [{k, label, type, opts, ph}] */
function rowForm(tab, row, fields, title, after) {
  row = row || {};
  var html = fields.map(function (f) {
    var v = row[f.k] != null ? row[f.k] : (f.def || '');
    if (f.type === 'textarea') return '<label>' + f.label + '</label><textarea id="rf_' + f.k + '" placeholder="' + (f.ph || '') + '" style="min-height:' + (f.tall ? '14rem' : '7rem') + '">' + esc(v) + '</textarea>';
    if (f.type === 'select') return '<label>' + f.label + '</label><select id="rf_' + f.k + '">' + f.opts.map(function (o) { return '<option ' + (o === v ? 'selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>';
    var dl = f.list ? '<datalist id="dl_' + f.k + '">' + f.list.map(function (o) { return '<option value="' + esc(o) + '">'; }).join('') + '</datalist>' : '';
    return '<label>' + f.label + '</label><input id="rf_' + f.k + '" type="' + (f.type || 'text') + '" value="' + esc(v) + '" placeholder="' + (f.ph || '') + '"' + (f.list ? ' list="dl_' + f.k + '"' : '') + '>' + dl;
  }).join('');
  RF = { tab: tab, id: row.ID || '', key: row.월 || '', fields: fields, after: after };
  modal('<h2>' + esc(title) + '</h2>' + html +
    '<button class="btn" style="margin-top:1rem" onclick="saveRowForm()">저장</button>' +
    (row.ID ? '<button class="btn danger" style="margin-top:.5rem" onclick="delRowForm()">삭제</button>' : ''));
}
var RF = {};
function saveRowForm() {
  var o = {}; if (RF.id) o.ID = RF.id; if (RF.key) o.월 = RF.key;
  RF.fields.forEach(function (f) { o[f.k] = $('rf_' + f.k).value.trim(); });
  var PFX = { '조직': 'O', '기도봉헌': 'P', '찬양팀': 'W', '찬양콘티': 'C', '임역원': 'E', '임역원회의': 'R', '회계': 'F', '예산': 'B', '교사모임': 'TM' };
  if (!o.ID && RF.tab !== '찬양인도') o.ID = newId(PFX[RF.tab] || 'X');
  if (RF.tab === '조직') {   // 선생님 정보까지 함께 바뀌므로 저장된 뒤에 화면을 바꿈. 실패하면 창이 그대로 남음
    RF.id = o.ID; var P = S.params;
    call('saveTabRow', { tab: '조직', row: o }).then(function () { closeModal(); toast('저장했어요'); orgReload(P); }).catch(function () {});
    return;
  }
  var d = S.params._data, list = Array.isArray(d) ? d : (d[RF.tab] = d[RF.tab] || []);
  upsertLocal(list, o, RF.tab === '찬양인도' ? '월' : 'ID');
  enqueue('saveTabRow', { tab: RF.tab, row: o });
  closeModal(); render(); toast('저장했어요'); if (RF.after) RF.after();
}
function orgReload(P) { delete CACHE.org; if (P) P._data = null; if (S.params === P) render(); reloadBoot().then(render); }
function delRowForm() {
  if (!confirm('이 항목을 삭제할까요?')) return;
  if (RF.tab === '조직') { var P = S.params; call('deleteTabRow', { tab: '조직', id: RF.id }).then(function () { closeModal(); toast('삭제했어요'); orgReload(P); }).catch(function () {}); return; }
  var d = S.params._data; removeLocal(Array.isArray(d) ? d : d[RF.tab], RF.id);
  enqueue('deleteTabRow', { tab: RF.tab, id: RF.id });
  closeModal(); render(); toast('삭제했어요');
}
/** 선생님 앱: 자료를 못 받으면 '불러오는 중'에 멈춰 있지 않고 [다시 받기]를 보여 줌 (call이 실패했을 때 부름) */
function loadFail() {
  setTimeout(function () {
    var e = document.querySelector('#app .empty.load');
    if (!e || !S.user || !S.boot || S.boot.student || NET > 0 || !/불러오는 중/.test(e.textContent)) return;
    e.className = 'empty'; e.innerHTML = '인터넷이 약해서 받지 못했어요<br><button class="btn light small" style="margin-top:.7rem" onclick="loadAgain()">다시 받기</button>';
  }, 60);
}
function loadAgain() { var p = {}; for (var k in S.params) if (k.charAt(0) !== '_') p[k] = S.params[k]; go(S.view, p, true); }
function loadingView(title) { return topbar(title) + '<div class="empty load">불러오는 중…</div>'; }

/* ---------- 교사 주소록 ---------- */
/** 주소록에서 바로 고치기: 권한까지 담긴 최신 정보를 받아 같은 창을 엶 */
function dirEdit(name) { call('getTeachers').then(function (d) { if (S.view === 'directory') teacherForm(name, d); }).catch(function () {}); }
VIEWS.directory = function (p) {
  if (!S.params._data) { callLive('getDirectory', {}, function (d) { S.params._data = d; render(); }); return loadingView('교사 주소록'); }
  var q = (p.q || '').trim(), mm = todayStr().slice(5, 7);
  var all = S.params._data;
  var ym = todayStr().slice(0, 7);
  var bd = all.map(function (t) { var n = nextBday(t.생일, isLunar(t), ym + '-01'); return n && n.slice(0, 7) === ym ? { t: t, n: n } : null; }).filter(Boolean)
    .sort(function (a, b) { return a.n < b.n ? -1 : 1; });
  var list = all.filter(function (t) { return !q || (t.이름 + t.직분 + t.역할 + t.담당반 + (t.역할들 || []).join(' ')).indexOf(q) >= 0; });
  var card = function (t) {
    var sub = roleLine(t);
    return '<div class="card"><div style="display:flex;align-items:center;gap:.6rem"><span class="av">' + esc(t.이름.charAt(0)) + '</span><div style="flex:1;min-width:0"><b style="font-size:1.05rem">' + esc(t.이름) + '</b> <span class="muted">' + esc(t.직분 || '') + '</span>' +
      (sub ? '<div class="muted">' + esc(sub) + '</div>' : '') + '</div>' + dAct(t) + '</div>' +
      '<div class="muted" style="margin-top:.45rem">' + (t.연락처 ? esc(t.연락처) : '연락처 없음') + (t.생일 ? ' · 생일 ' + esc(bdayText(t.생일, isLunar(t))) : '') + '</div>' +
      (t.주소 ? '<div class="muted">' + esc(t.주소) + '</div>' : '') +
      (t.이름 === S.user ? '<button class="btn light small" style="margin-top:.55rem" onclick="myInfoForm()">' + ic('pen') + ' 내 정보 고치기</button>' : canAdm() ? '<button class="btn light small" style="margin-top:.55rem" onclick="dirEdit(\'' + esc(t.이름) + '\')">' + ic('pen') + ' 고치기</button>' : '') +
      '</div>';
  };
  return topbar('교사 주소록') +
    '<input style="margin-top:.7rem" placeholder="이름·역할로 찾기" value="' + esc(q) + '" onchange="go(\'directory\',{q:this.value},true)">' +
    (bd.length && !q ? '<div class="hint">이번 달 생일: <b>' + bd.map(function (x) { return esc(x.t.이름) + ' (' + shortD(x.n) + (isLunar(x.t) ? ' · 음력' : '') + ')'; }).join(', ') + '</b></div>' : '') +
    vmodeBar('dir', list.length + '명') +
    (vmode('dir') === 'name' ? '<div class="dlist">' + list.map(function (t) {
      return '<div class="drow"><span><b>' + esc(t.이름) + '</b><small>' + esc(t.직분 || '') + '</small></span>' + dAct(t) + '</div>';
    }).join('') + '</div>' : '<div class="cols">' + list.map(card).join('') + '</div>') +
    (isAdmin() ? '<button class="btn light" style="margin-top:.6rem" onclick="go(\'admTeachers\')">' + ic('people') + ' 선생님 정보 · 권한 고치기</button>' : '');
};

/** 주소록 오른쪽 작은 전화 · 문자 아이콘 */
/** 정보 줄 + 작은 전화 · 문자 아이콘 (실수로 누르지 않게 작게) */
function phRow(label, num, who) {
  if (!num) return '';
  return '<div class="irow"><span class="muted">' + label + '</span><b>' + esc(num) + '</b><span class="dact sm"><a class="tel" href="tel:' + tel(num) + '" aria-label="' + esc(who) + ' 전화">' + ic('phone') + '</a><a href="sms:' + tel(num) + '" aria-label="' + esc(who) + ' 문자">' + ic('chat') + '</a></span></div>';
}
function dAct(t) {
  if (!t.연락처 || t.이름 === S.user) return '';
  return '<span class="dact"><a class="tel" href="tel:' + tel(t.연락처) + '" aria-label="' + esc(t.이름) + ' 전화">' + ic('phone') + '</a><a href="sms:' + tel(t.연락처) + '" aria-label="' + esc(t.이름) + ' 문자">' + ic('chat') + '</a></span>';
}
/* ---------- 조직표 ---------- */
VIEWS.org = function () {
  if (!S.params._data) { callLive('getTab', { tab: '조직' }, function (d) { S.params._data = d; render(); }); return loadingView('조직표'); }
  var rows = S.params._data.slice().sort(byOrder), ed = canEdit('조직');
  var groups = [], gmap = {};
  rows.forEach(function (r) { var g = r.구분 || '기타'; if (!gmap[g]) { gmap[g] = []; groups.push(g); } gmap[g].push(r); });
  var names = function (s) { return String(s || '').split(/[,，、/]+/).map(function (x) { return x.trim(); }).filter(Boolean); };
  var person = function (r, one, lb) {   // one = 이 분만 (교역자 칸은 한 분씩 나눔) · lb = 칸 이름
    var L = one ? [one] : names(r.담당);
    return '<button class="node" ' + (ed ? 'onclick="orgForm(\'' + r.ID + '\')"' : '') + '><small>' + esc(lb || r.역할) + '</small><b>' + (L.map(function (n) { return lb ? orgName(n) : esc(n); }).join(', ') || '<span class="muted">미정</span>') + '</b>' + (r.비고 ? '<em>' + esc(r.비고) + '</em>' : '') + '</button>';
  };
  // 맨 위: 섬김이(교역자·부장·총무…) — 선생님 정보와 이어져 있음 (서버 syncOrgFromTeachers_)
  var lead = gmap['섬김이'] || [];
  var chief = lead.filter(function (r) { return /교장/.test(r.역할); });
  var top = lead.filter(function (r) { return chief.indexOf(r) < 0 && /교역자|목사|전도사/.test(r.역할); });
  var mid = lead.filter(function (r) { return chief.indexOf(r) < 0 && top.indexOf(r) < 0; });
  var html = '';
  if (lead.length) {
    // 위에서부터: 교장 → 교육부 총괄 → 담당교역자 → 부장 → 총무(부총무) · 회계(부회계) · 팀장
    var tops = [], ln = '<div class="org-line"></div>', roleOf = function (r) { return String(r.역할 || '').trim(); };
    chief.forEach(function (r) { tops.push([0, person(r, '', roleOf(r))]); });
    top.forEach(function (r) { var L = names(r.담당); if (!L.length) tops.push([2, person(r)]); L.forEach(function (n) { var k = clergyJob(n); tops.push([/총괄/.test(k) ? 1 : 2, person(r, n, k)]); }); });
    var lv = [0, 1, 2].map(function (k) { return tops.filter(function (x) { return x[0] === k; }).map(function (x) { return x[1]; }).join(''); });
    var subOf = function (r) { var m = /^부(.+)$/.exec(roleOf(r)); return m && mid.filter(function (x) { return roleOf(x) === m[1]; })[0]; };
    var head = mid.filter(function (r) { return roleOf(r) === '부장'; }), cols = mid.filter(function (r) { return head.indexOf(r) < 0 && !subOf(r); });
    lv.push(head.map(function (r) { return person(r); }).join(''));
    html += '<div class="org-lead">' + lv.filter(Boolean).map(function (h, i, A) { return '<div class="org-row' + (h === lv[3] && head.length ? '' : ' top') + '">' + h + '</div>' + (i < A.length - 1 || cols.length ? ln : ''); }).join('') +
      '<div class="org-row cols4">' + cols.map(function (r) { return '<div class="org-col">' + person(r) + mid.filter(function (x) { return subOf(x) === r; }).map(function (x) { return ln + person(x); }).join('') + '</div>'; }).join('') + '</div></div>';
  }
  // 담임 (반 편성에서)
  var cls = S.boot.classes.filter(function (c) { return c.담임교사 || CLS_RE.test(c.반); });
  cls = cls.filter(function (c) { return CLS_RE.test(c.반); }).concat(cls.filter(function (c) { return !CLS_RE.test(c.반); }));   // 새신자반은 맨 뒤
  html += '<h3 class="org-h">반 선생님</h3><div class="org-grid cls">' + cls.map(function (c) {
    // 담임 · 부담임 · 보조교사 이름은 모두 같은 크기로
    var tt = S.boot.teachers.filter(function (t) { return t.담당반 === c.반; }), ps = ['담당'].concat(T_SEATS);
    var nm = tt.length ? ps.map(function (p) { var L = tt.filter(function (t) { return tPos(t) === p; }); return L.length ? '<span class="seat"><i>' + p + '</i><span>' + L.map(function (t) { return '<span class="nw">' + esc(t.이름) + '</span>'; }).join(', ') + '</span></span>' : ''; }).join('') : esc(c.담임교사 || '');
    return '<button class="node" ' + (canAdm() ? 'onclick="clsSeat(\'' + esc(c.반) + '\')"' : '') + '><small>' + (CLS_RE.test(c.반) ? cLabel(c.반) : cN(c.반)) + (c.성별 && !c.통합 ? ' · ' + esc(c.성별) : '') + '</small><b>' + (nm || '<span class="muted">미배정</span>') + '</b></button>';
  }).join('') + '</div>';
  // 팀들
  groups.filter(function (g) { return g !== '섬김이'; }).forEach(function (g) {
    html += '<h3 class="org-h">' + esc(g) + '</h3><div class="org-grid">' + gmap[g].map(function (r) { return person(r); }).join('') + '</div>';
  });
  var known = {}; S.boot.teachers.forEach(function (t) { known[t.이름] = 1; });
  var odd = []; rows.forEach(function (r) { names(r.담당).forEach(function (n) { if (!known[n] && odd.indexOf(n) < 0) odd.push(n); }); });
  if (ed && odd.length) html = '<div class="hint warn" style="margin-top:.6rem"><b>' + esc(S.boot.year) + '년 선생님 명단에 없는 이름</b><br><small>지난해 분이면 빼고, 새로 오신 분이면 선생님으로 추가해 주세요. 오타라면 칸을 눌러 고쳐 주세요.</small>' +
    odd.map(function (n) {
      var cl = rows.some(function (r) { return r.역할 === '교역자' && names(r.담당).indexOf(n) >= 0; });
      return '<div class="row" style="align-items:center;margin-top:.4rem;gap:.4rem"><b style="flex:1">' + esc(n) + '</b>' +
        '<button class="btn light small" style="width:auto" onclick="go(\'admTeachers\',{add:\'' + esc(n) + '\'' + (cl ? ',clergy:1' : '') + '})">선생님으로 추가</button>' +
        '<button class="btn light small" style="width:auto" onclick="orgDropName(\'' + esc(n) + '\')">조직표에서 빼기</button></div>';
    }).join('') + '</div>' + html;
  return topbar('조직표') + '<p class="muted" style="margin:.7rem 0 0">' + esc(S.boot.year) + '년 고등부 섬김 · 역할 분담' + (ed ? ' · 칸을 누르면 고칠 수 있어요' : '') + '</p>' +
    (lead.length ? '<p class="muted" style="margin:.3rem 0 0;font-size:.8rem">' + ic('org') + ' 교역자 · 부장 · 총무 · 회계 · 서기 같은 섬김이 칸은 선생님 정보와 이어져 있어요. 한쪽을 고치면 다른 쪽도 바뀌어요.</p>' : '') + html +
    (ed ? '<button class="btn" style="margin-top:1rem" onclick="orgForm(\'\')">+ 역할 추가</button>' : '');
};
/** 교역자 자리 이름: 선생님 정보의 역할에 '총괄'이 있으면 교육부 총괄, 아니면 담당교역자 */
function clergyJob(n) {
  var t = S.boot.teachers.filter(function (x) { return x.이름 === n; })[0] || {}; return /총괄/.test(t.역할 || '') ? '교육부 총괄' : '담당교역자';
}
/** 교역자 이름은 직분을 붙여서 (김지형 목사님) */
function orgName(n) {
  var t = S.boot.teachers.filter(function (x) { return x.이름 === n; })[0] || {}, m = /(목사|강도사|전도사)$/.exec(t.직분 || ''); return esc(n) + (m ? ' ' + m[1] + '님' : '');
}
/** 조직표 '반 담임' 칸: 담임 · 부담임 바꾸기 (반 편성과 같은 저장) */
function clsSeat(cls) {
  var tt = S.boot.teachers.filter(function (t) { return t.담당반 === cls; });
  modal('<h2>' + cLabel(cls) + ' 선생님</h2>' + (tt.map(function (t) {
    return '<button class="list-item" onclick="tSeatMenu(\'' + esc(t.이름) + '\',\'' + esc(cls) + '\')"><span class="av">' + esc(t.이름.charAt(0)) + '</span><span class="grow"><b>' + esc(t.이름) + '</b><br><span class="muted">' + tPos(t) + ' · 눌러서 바꾸기 · 해제</span></span></button>';
  }).join('') || '<p class="muted">아직 배정한 선생님이 없어요</p>') +
    '<button class="btn" style="margin-top:.8rem" onclick="pickTeacherFor(\'' + esc(cls) + '\')">+ 선생님 배정</button>');
}
/** 명단에 없는 이름을 조직표 모든 칸에서 뺌 */
function orgDropName(n) {
  if (!confirm(n + ' 님을 ' + S.boot.year + '년 조직표에서 뺄까요?')) return;
  var nl = function (s) { return String(s || '').split(/[,，、/]+/).map(function (x) { return x.trim(); }).filter(Boolean); };
  var jobs = [];
  S.params._data.forEach(function (r) {
    var L = nl(r.담당); if (L.indexOf(n) < 0) return;
    jobs.push(call('saveTabRow', { tab: '조직', row: { ID: r.ID, 담당: L.filter(function (x) { return x !== n; }).join(', ') } }));
  });
  var P = S.params;
  Promise.all(jobs).then(function () { toast('뺐어요'); orgReload(P); }).catch(function () { orgReload(P); });
}
var ORG_LEAD = ['교역자', '부장', '총무', '부총무', '회계', '부회계', '서기'];
function orgForm(id) {
  var r = id ? S.params._data.filter(function (x) { return x.ID === id; })[0] : { 구분: '', 순서: String(S.params._data.length + 1) };
  var groups = S.params._data.map(function (x) { return x.구분; }).filter(function (g, i, a) { return g && a.indexOf(g) === i; });
  rowForm('조직', r, [
    { k: '구분', label: '구분 (예: 섬김이, 예배팀, 홍보팀)', list: groups.length ? groups : ['섬김이', '예배팀', '홍보팀'] },
    { k: '역할', label: '역할', ph: '예) 음향, 헌금계수' },
    { k: '담당', label: '담당 선생님 (여러 명은 쉼표로)' + ((r.구분 === '섬김이' || ORG_LEAD.indexOf(r.역할) >= 0) && !/교장/.test(r.역할 || '') ? (r.역할 === '교역자' ? ' · 교역자는 선생님 정보의 직분(목사 · 전도사 · 강도사)으로 채워져요' : ' · 선생님 정보의 \'역할\'에도 함께 들어가요') : ''), ph: '예) 김성현, 왕현우', list: S.boot.teachers.map(function (t) { return t.이름; }) },
    { k: '비고', label: '비고' },
    { k: '순서', label: '보이는 순서 (숫자)', type: 'number' }
  ], id ? '역할 고치기' : '역할 추가');
}

/* ---------- 기도 · 봉헌 ---------- */
VIEWS.prayer = function () {
  if (!S.params._data) { callLive('getTab', { tab: '기도봉헌' }, function (d) { S.params._data = d; render(); }); return loadingView('대표기도 · 봉헌'); }
  var rows = S.params._data.slice().sort(function (a, b) { return a.날짜 < b.날짜 ? -1 : 1; }), ns = nextSunday(), ed = isAdmin(), mc = homeClass();
  var cur = rows.filter(function (r) { return r.날짜 >= ns; })[0];
  var hero = cur ? '<div class="hero" style="margin-top:.7rem"><div class="eyebrow">' + (cur.날짜 === ns ? '이번 주일' : '다음 순서') + ' · ' + esc(fmtD(cur.날짜)) + '</div>' +
    '<div class="row" style="margin-top:.6rem"><div><div class="meta">대표기도</div><div class="hi">' + (esc(cur.기도자) || '미정') + '</div></div><div><div class="meta">봉헌</div><div class="hi">' + (esc(cur.봉헌) || '미정') + '</div></div></div>' +
    (cur.학년반 ? '<div class="meta">' + cN(cur.학년반) + ' 순서</div>' : '') + '</div>' : '';
  var months = {}, order = [];
  rows.forEach(function (r) { var m = r.날짜.slice(0, 7); if (!months[m]) { months[m] = []; order.push(m); } months[m].push(r); });
  var list = order.map(function (m) {
    return '<h3 class="org-h">' + (m.slice(0, 4) === viewYear() ? '' : m.slice(0, 4) + '년 ') + (+m.slice(5)) + '월</h3>' + months[m].map(function (r) {
      var past = r.날짜 < ns;
      return '<button class="list-item"' + (r === cur ? ' id="pcur"' : '') + ' style="' + (past ? 'opacity:.92' : '') + (r === cur ? ';border-color:var(--ci-sky);background:var(--p-sky)' : '') + '" ' + (canPrayer(r) ? 'onclick="prayerForm(\'' + r.ID + '\')"' : '') + '>' +
        '<span style="width:3.2rem;font-weight:900">' + shortD(r.날짜) + '</span><span class="grow"><b>' + (esc(r.기도자) || '<span class="muted">기도 미정</span>') + '</b>' + (r.학년반 ? ' <span class="badge">' + cN(r.학년반) + '</span>' : '') +
        '<br><span class="muted">봉헌 ' + (esc(r.봉헌) || '-') + (r.비고 ? ' · ' + esc(r.비고) : '') + '</span></span>' + lcTag(r.날짜) + '</button>';
    }).join('');
  }).join('');
  var mine = !ed && canWrite();
  if (cur && !S.params._sc) { S.params._sc = 1; setTimeout(prayerScroll, 30); }
  return topbar('대표기도 · 봉헌') + lcStrip(cur ? cur.날짜 : ns) + (hero ? '<div class="psticky" id="psticky">' + hero + '</div>' : '') +
    (mine ? '<div class="hint">주일을 누르면 대표기도 · 봉헌 · 비고를 고칠 수 있어요.' + (mc ? ' 우리 반(' + cN(mc) + ') 순서도 확인해 주세요.' : '') + '</div>' : '') +
    (ed ? '<div class="row" style="margin-top:.7rem"><button class="btn light small" onclick="prayerForm(\'\')">+ 주일 추가</button><button class="btn light small" onclick="fillSundays()">' + esc(S.boot.year) + '년 주일 모두 만들기</button></div>' : '') +
    (list || '<div class="empty">아직 순서가 없어요</div>');
};
/** 기도 · 봉헌: 고정 칸 바로 아래에 이번 주가 오도록 내리기 */
function prayerScroll() {
  var top = document.querySelector('.top'), st = $('psticky'), el = $('pcur'); if (!el) return;
  var th = top ? top.offsetHeight : 0; if (st) st.style.setProperty('--toph', th + 'px');
  var y = el.getBoundingClientRect().top + window.scrollY - th - (st ? st.offsetHeight : 0) - 10;
  window.scrollTo(0, Math.max(0, y));
}
/** 기도봉헌 한 줄을 고칠 수 있는지: 관리자는 모두, 선생님은 기도자 · 봉헌 · 비고 */
function canPrayer(r) { return isAdmin() || (!!r && canWrite()); }
function prayerForm(id) {
  var r = id ? S.params._data.filter(function (x) { return x.ID === id; })[0] : { 날짜: nextSunday() };
  if (!isAdmin()) {   // 선생님: 기도자 · 봉헌 · 비고만, 삭제 없음
    if (!r || !canPrayer(r)) { toast('지금은 고칠 수 없어요'); return; }
    rowForm('기도봉헌', r, [
      { k: '기도자', label: '대표기도', list: S.boot.teachers.map(function (t) { return t.이름; }).concat(students().map(function (s) { return s.이름; })) },
      { k: '봉헌', label: '봉헌 (반·팀·이름)', ph: '예) 1-1반, 서기팀' },
      { k: '비고', label: '비고' }
    ], fmtD(r.날짜) + (r.학년반 ? ' · ' + cN(r.학년반) : '') + ' 순서');
    var del = document.querySelector('#modal .btn.danger'); if (del) del.remove();
    return;
  }
  rowForm('기도봉헌', r, [
    { k: '날짜', label: '날짜', type: 'date' },
    { k: '기도자', label: '대표기도', list: S.boot.teachers.map(function (t) { return t.이름; }).concat(students().map(function (s) { return s.이름; })) },
    { k: '봉헌', label: '봉헌 (반·팀·이름)', ph: '예) 1-1반, 서기팀' },
    { k: '학년반', label: '순서 반 (선택)', ph: '예) 2-1' },
    { k: '비고', label: '비고' }
  ], id ? fmtD(r.날짜) + ' 순서' : '주일 추가');
}
function fillSundays() {
  if (!confirm(S.boot.year + '년의 빈 주일을 모두 목록에 넣을까요?')) return;
  call('fillSundays').then(forP(function (d) { S.params._data = d; render(); toast('주일을 채웠어요'); }));
}

/* ---------- 찬양팀 ---------- */
var WT = ['찬양팀', '찬양인도', '찬양콘티'];
VIEWS.worship = function (p) {
  if (!S.params._data) { callLive('getTab', { tabs: WT }, function (d) { S.params._data = d; render(); }); return loadingView('찬양팀'); }
  var d = S.params._data, t = p.t || '콘티', ed = canEdit('찬양콘티');
  var chips = lcStrip(nextSunday()) + ptabs('t', ['콘티', '인도 순서', '팀원'].map(function (x) { return [x, x]; }), t);
  var body = '';
  if (t === '콘티') {
    var cs = d['찬양콘티'].slice().sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; });
    body = (ed ? '<button class="btn" onclick="contiForm(\'\')">+ 콘티 쓰기</button>' : '') + '<div class="cols">' + (cs.map(function (c) {
      return '<div class="card"><div style="display:flex;align-items:center;gap:.5rem;flex-wrap:wrap"><h3 style="flex:1 0 auto;margin:0">' + esc(fmtD(c.날짜)) + '</h3>' + lcTag(c.날짜) + (function () { var ld = contiLead(c.날짜) || c.인도; return ld ? '<span class="badge">인도 ' + esc(ld) + '</span>' : ''; })() +
        (ed ? '<button class="btn light small" onclick="contiForm(\'' + c.ID + '\')">고치기</button>' : '') + '</div><div class="pre" style="margin-top:.5rem">' + linkify(c.내용) + '</div>' +
        ((c.묵상 || c.비고) ? '<div class="pre" style="font-size:.86rem;margin:.5rem 0 0;padding-top:.45rem;border-top:1px dashed var(--line);color:var(--sub)"><b>묵상</b> ' + esc(c.묵상 || c.비고) + '</div>' : '') + '</div>';
    }).join('') || '<div class="empty">콘티가 없어요</div>') + '</div>';
  } else if (t === '인도 순서') {
    var mon = d['찬양인도'], ms = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];
    var get = function (m) { return mon.filter(function (r) { return r.월 === m; })[0] || { 월: m }; };
    body = '<p class="muted" style="margin:0 0 .3rem">' + (ed ? '칸을 누르면 고칠 수 있어요' : '') + '</p><div class="tblwrap"><table class="tbl"><thead><tr><th class="c1">월</th><th>1주</th><th>2주</th><th>3주</th><th>4주</th><th>5주</th></tr></thead><tbody>' +
      mon.filter(function (r) { return /^\d{4}-12월$/.test(r.월); }).concat(ms, mon.filter(function (r) { return /^\d{4}-1월$/.test(r.월); })).map(function (m) {
        if (m.월) return ['1주', '2주', '3주', '4주', '5주'].some(function (w) { return m[w]; }) ? '<tr style="opacity:.92"><td class="c1"><b>' + esc(m.월.replace('-', '년 ')) + '</b></td>' + ['1주', '2주', '3주', '4주', '5주'].map(function (w) { return '<td>' + esc(m[w] || '') + '</td>'; }).join('') + '</tr>' : '';
        var r = get(m); return '<tr ' + (ed ? 'class="clk" onclick="leadForm(\'' + m + '\')"' : '') + '><td class="c1"><b>' + m + '</b></td>' + ['1주', '2주', '3주', '4주', '5주'].map(function (w) { return '<td>' + esc(r[w] || '') + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div>';
  } else {
    var mem = d['찬양팀'], parts = {}, po = [];
    mem.forEach(function (m) { (m.파트 || '기타').split(/[,，(]/)[0].trim().split('/').forEach(function (pp) { pp = pp || '기타'; if (!parts[pp]) { parts[pp] = []; po.push(pp); } parts[pp].push(m); }); });
    body = (ed ? '<button class="btn" onclick="memberForm(\'\')">+ 팀원 추가</button>' : '') + '<div class="cols">' + po.map(function (pp) {
      return '<div class="card"><h3>' + esc(pp) + ' <span class="muted">' + parts[pp].length + '명</span></h3>' + parts[pp].map(function (m) {
        return '<div class="list-item" ' + (ed ? 'onclick="memberForm(\'' + m.ID + '\')"' : '') + '><span class="grow"><b>' + esc(m.이름) + '</b> <span class="muted">' + (m.구분 === '교사' ? '선생님' : (m.학년 ? '고' + esc(m.학년) : '학생')) + (m.파트 && m.파트.indexOf(pp) < 0 ? '' : '') + '</span>' +
          (m.비고 ? '<br><span class="muted">' + esc(m.비고) + '</span>' : '') + '</span>' + (m.연락처 ? '<a class="call" href="tel:' + tel(m.연락처) + '" onclick="event.stopPropagation()">' + ic('phone') + '</a>' : '') + '</div>';
      }).join('') + '</div>';
    }).join('') + '</div>';
  }
  return topbar('찬양팀') + chips + body;
};
/** 그 주일 찬양 인도자: 보고 있는 해가 아니면 서버가 붙여 준 '2027-1월' 줄에서 찾음 (작년 1월을 잘못 쓰지 않게) */
function leadOf(rows, date) {
  if (!date) return '';
  var k = (date.slice(0, 4) === viewYear() ? '' : date.slice(0, 4) + '-') + (+date.slice(5, 7)) + '월';
  return ((rows || []).filter(function (x) { return x.월 === k; })[0] || {})[weekOf(date) + '주'] || '';
}
function weekOf(dateStr) { var d = parseD(dateStr); return Math.ceil(d.getDate() / 7); }
/** 그 주일 찬양 인도자 (인도 순서 표에서) */
function contiLead(date) {
  return leadOf((S.params._data || {})['찬양인도'], date);
}
function contiForm(id) {
  var d = S.params._data, r = id ? d['찬양콘티'].filter(function (x) { return x.ID === id; })[0] : null;
  if (!r) r = { 날짜: nextSunday(), 내용: '1. \n\n2. \n\n3. \n\n<헌금>\n' };
  else if (!r.묵상 && r.비고) r = Object.assign({}, r, { 묵상: r.비고 });
  rowForm('찬양콘티', r, [
    { k: '날짜', label: '날짜', type: 'date' },
    { k: '내용', label: '콘티 (곡 제목, 키, 유튜브 링크를 줄마다)', type: 'textarea', tall: true },
    { k: '묵상', label: '묵상 (이 곡들을 고른 마음 · 함께 묵상할 내용)', type: 'textarea' }
  ], id ? '콘티 고치기' : '콘티 쓰기');
  var f = $('rf_묵상');
  if (f) f.insertAdjacentHTML('afterend', '<p class="muted" style="font-size:.8rem;margin:.3rem 0 0">인도자는 [인도 순서] 표에서 자동으로 들어가요. 주보 [AI로 초안 만들기]를 누르면 AI가 콘티와 이 묵상을 보고 주보 \'찬양으로 묵상\'을 써요.</p>');
}
function leadForm(m) {
  var r = S.params._data['찬양인도'].filter(function (x) { return x.월 === m; })[0] || { 월: m };
  rowForm('찬양인도', r, ['1주', '2주', '3주', '4주', '5주'].map(function (w) { return { k: w, label: m + ' ' + w + ' 인도' }; }), m + ' 찬양 인도');
}
function memberForm(id) {
  var r = id ? S.params._data['찬양팀'].filter(function (x) { return x.ID === id; })[0] : { 구분: '학생' };
  rowForm('찬양팀', r, [
    { k: '이름', label: '이름', list: students().map(function (s) { return s.이름; }).concat(S.boot.teachers.map(function (t) { return t.이름; })) },
    { k: '구분', label: '구분', type: 'select', opts: ['학생', '교사'] },
    { k: '학년', label: '학년 (학생)', type: 'number' },
    { k: '파트', label: '파트 (예: 싱어, 건반, 드럼)' },
    { k: '연락처', label: '연락처', type: 'tel' },
    { k: '비고', label: '비고' }
  ], id ? '팀원 정보' : '팀원 추가');
}

/* ---------- 임역원 ---------- */
VIEWS.officers = function (p) {
  if (!S.params._data) { callLive('getTab', { tabs: ['임역원', '임역원회의'] }, function (d) { S.params._data = d; render(); }); return loadingView('임역원'); }
  var d = S.params._data, edO = canEdit('임역원'), edM = canEdit('임역원회의');
  var offs = d['임역원'].slice().sort(byOrder);
  var stuOf = function (n) { return students().filter(function (s) { return s.이름 === n; })[0] || {}; };
  var cards = offs.map(function (o) {
    var st = stuOf(o.이름), phone = o.연락처 || st.연락처, cls = o.반 || st.반;
    return '<div class="node officer" ' + (edO ? 'onclick="officerForm(\'' + o.ID + '\')"' : '') + '><small>' + esc(o.직책) + '</small><b>' + esc(o.이름) + '</b><em>' + (cls ? cN(cls) : '') + (o.비고 ? ' · ' + esc(o.비고) : '') + '</em>' +
      (phone ? '<a class="call" href="tel:' + tel(phone) + '" onclick="event.stopPropagation()" style="margin-top:.4rem">' + ic('phone') + '전화</a>' : '') + '</div>';
  }).join('');
  var meets = d['임역원회의'].slice().sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; }).map(function (m) {
    return '<div class="card" ' + (edM ? 'onclick="meetForm(\'' + m.ID + '\')"' : '') + '><div class="muted"><b>' + esc(fmtD(m.날짜)) + '</b>' + (m.기록자 ? ' · ' + esc(m.기록자) : '') + '</div><h3 style="margin-top:.2rem">' + esc(m.제목) + '</h3><div class="pre">' + linkify(m.내용) + '</div></div>';
  }).join('');
  var t = p.t || '임역원', nM = d['임역원회의'].length;
  return topbar('임역원') + ptabs('t', [['임역원', esc(S.boot.year) + '년 임역원'], ['회의', '회의 · 논의 기록', nM]], t) + (t === '회의'
    ? (edM ? '<button class="btn" style="margin-top:.3rem" onclick="meetForm(\'\')">+ 회의 기록</button>' : '') + '<div class="cols">' + (meets || '<div class="empty">기록이 없어요</div>') + '</div>'
    : '<div class="org-grid" style="margin-top:.4rem">' + (cards || '<span class="muted">아직 없어요</span>') + '</div>' +
      (edO ? '<button class="btn light" style="margin-top:.6rem" onclick="officerForm(\'\')">+ 임역원 추가</button>' : ''));
};
function officerForm(id) {
  var r = id ? S.params._data['임역원'].filter(function (x) { return x.ID === id; })[0] : { 직책: '임원', 순서: String(S.params._data['임역원'].length + 1) };
  rowForm('임역원', r, [
    { k: '직책', label: '직책', list: ['회장', '부회장', '총무', '서기', '회계', '임원'] },
    { k: '이름', label: '이름 (학생)', list: students().map(function (s) { return s.이름; }) },
    { k: '반', label: '반 (비우면 학생 명단에서 자동)' },
    { k: '연락처', label: '연락처 (비우면 학생 명단에서 자동)', type: 'tel' },
    { k: '비고', label: '비고' },
    { k: '순서', label: '보이는 순서', type: 'number' }
  ], id ? '임역원 정보' : '임역원 추가');
}
function meetForm(id) {
  var r = id ? S.params._data['임역원회의'].filter(function (x) { return x.ID === id; })[0] : { 날짜: todayStr(), 기록자: S.user };
  rowForm('임역원회의', r, [
    { k: '날짜', label: '날짜', type: 'date' },
    { k: '제목', label: '제목', ph: '예) 12월 생일파티 논의' },
    { k: '내용', label: '내용', type: 'textarea', tall: true },
    { k: '기록자', label: '기록자' }
  ], id ? '회의 기록' : '회의 기록하기');
}

/* ---------- 출석 체크 ---------- */
function openAttend() { S.att = null; go('attend'); }
VIEWS.attend = function () {
  if (!S.att) S.att = { date: attStartDate(), cls: homeClass(), marks: {}, reasons: {}, touched: {}, showAll: false, loaded: false };
  var a = S.att, xd = attDayOf(a.date);
  var datebar = '<div class="datebar' + (xd ? ' xd' : '') + '"><button onclick="attStep(-1)" aria-label="앞 날짜">' + ic('back') + '</button><div class="d">' + fmtD(a.date) + '<small>' + (xd ? '<b class="xdn">' + esc(xd.이름) + '</b>' + (a.date.slice(0, 10) === todayStr() ? ' · 오늘' : isFutureDay(a.date) ? ' · 다가올 날' : '') : a.date === attSunday() ? (isFutureDay(a.date) ? '이번 주일 · 출석 대기' : '이번 주일') : a.date === firstSundayOf(viewYear()) ? viewYear() + '년 첫 주일' : isFutureDay(a.date) ? '다가올 주일' : '화살표로 날짜 바꾸기') + '</small></div><button onclick="attStep(1)" aria-label="다음 날짜">' + ic('next') + '</button></div>' + xdBar(a.date);
  if (!a.loaded && ATT[a.date]) { applyAtt(ATT[a.date]); refreshAtt(a.date); }
  if (!a.loaded) { loadAttendance(); return topbar('출석 체크') + datebar + '<div class="empty load">불러오는 중…</div>'; }

  stuChk(60e3); var chk = chkOf(a.date);
  // 담임이 아니면 반부터 고르기
  if (!a.cls) {
    var pick = classNames().map(function (c) {
      var mem = students().filter(function (s) { return s.반 === c && s.상태 === '재적'; });
      var pc = students().filter(function (s) { return s.반 === c && a.marks[s.ID] === '출석'; }).length;
      var t = (S.boot.classes.filter(function (x) { return x.반 === c; })[0] || {}).담임교사 || '';
      return '<button onclick="attClass(\'' + c + '\')"><b>' + cN(c) + '</b><span>' + esc(t) + '<br>재적 ' + mem.length + '명' + (pc ? ' · 출석 ' + pc : '') + '</span></button>';
    }).join('');
    return topbar('출석 체크') + datebar + '<h3 style="margin:1rem 0 0">어느 반 출석을 체크할까요?</h3><div class="pick">' + pick + '</div>';
  }

  var list = students().filter(function (s) { return s.반 === a.cls && (a.showAll || s.상태 === '재적' || a.marks[s.ID] === '출석'); });
  var hiddenCnt = students().filter(function (s) { return s.반 === a.cls && s.상태 !== '재적'; }).length;
  var chips = classNames().map(function (c) {
    return '<button class="chip ' + (c === a.cls ? 'on' : '') + '" onclick="attClass(\'' + c + '\')">' + cLabel(c, 1) + (a.touched[c] ? ' *' : '') + '</button>';
  }).join('');
  var nb = notesBy(), fu = isFutureDay(a.date), blank = fu || attBlank(a.cls);   // 아직 오지 않은 날은 '결석'이 아니라 '대기'
  var rows = list.map(function (s) {
    var on = a.marks[s.ID] === '출석', r = a.reasons[s.ID] || '';
    var sub = r || (s.상태 !== '재적' ? s.상태 : '') || (cInfo(s.반).통합 && s.성별 ? s.성별 : '');
    if (chk[s.ID]) sub = '앱 체크 ' + chk[s.ID] + (sub ? ' · ' + sub : '');
    return '<div class="stu ' + (on ? 'p' : blank ? 'yet' : '') + '"><button class="tg" onclick="mark(\'' + s.ID + '\')"><span class="ck">' + ic('tick') + '</span><b>' + esc(s.이름) + '</b><small>' + esc(sub) + '</small><span class="st">' + (on ? '출석' : fu ? '대기' : blank ? '아직' : '결석') + '</span></button>' +
      ((nb[s.ID] || []).length ? '<button class="memo nt" onclick="noteModal(\'' + s.ID + '\')">면담</button>' : '') +
      '<button class="memo" onclick="reasonSheet(\'' + s.ID + '\')">메모</button></div>';
  }).join('') || '<div class="empty">이 반에 학생이 없어요</div>';
  var nP = list.filter(function (s) { return a.marks[s.ID] === '출석'; }).length;

  var nc = list.filter(function (s) { return chk[s.ID] && a.marks[s.ID] !== '출석'; }).length;
  return topbar(cN(a.cls) + ' 출석') + datebar +
    '<div class="chips">' + chips + '</div>' +
    (fu ? '<div class="hint warm" style="margin:0 0 .6rem">' + ic('calendar') + '<span><b>' + fmtD(a.date) + '</b>은 아직 오지 않은 ' + (xd ? '날' : '주일') + '이에요.<br>그날 친구들을 만나고 체크해 주세요. 지금은 명단만 볼 수 있어요.</span></div>'
      : '<p class="muted" style="margin:0 0 .3rem">' + (blank ? '<b>아직 출석을 넣지 않았어요.</b> ' : '') + '온 친구의 이름을 누르고, 다 누르면 아래 <b>[저장하기]</b>를 눌러 주세요. 누르지 않은 친구는 결석이 돼요.</p>') +
    (nc && !fu ? '<div class="hint" style="display:flex;align-items:center;gap:.5rem;margin:0 0 .4rem"><span style="flex:1">학생 앱으로 체크한 <b>' + nc + '명</b>이 아직 출석이 아니에요</span><button class="btn small" style="width:auto;flex:none" onclick="chkFill()">출석으로</button></div>' : '') +
    '<div class="stulist">' + rows + '</div>' +
    '<div class="row" style="margin-top:.6rem">' + (fu ? '' : '<button class="btn light small" onclick="allPresent()">모두 출석</button>') +
    '<button class="btn light small" onclick="S.att.showAll=!S.att.showAll;render()">' + (a.showAll ? '재적만 보기' : '재적 아닌 학생 (' + hiddenCnt + ')') + '</button>' +
    '<button class="btn light small" onclick="studentForm(null,\'' + a.cls + '\')">학생 추가</button></div>' +
    '<div class="savebar"><div class="in"><div class="sum">' + (fu ? '<span class="muted">재적<br>' + list.length + '명</span>' : blank ? '<span class="muted">아직<br>안 넣음</span>' : '<span class="g">출석 ' + nP + '</span><br><span class="r">결석 ' + (list.length - nP) + '</span>') + '</div>' +
    '<button class="btn ' + (S.dirty || blank ? 'ok' : 'light') + '" onclick="saveAtt()"' + (fu ? ' disabled' : '') + '>' + (fu ? (xd ? '그날 체크' : '주일에 체크') : S.dirty || blank ? '저장하기' : '저장됨') + '</button></div></div>';
};
function applyAtt(rows) {
  S.att.marks = {}; S.att.reasons = {}; S.att.touched = {}; S.att.mine = {};
  rows.forEach(function (r) { S.att.marks[r.학생ID] = r.상태; if (r.사유) S.att.reasons[r.학생ID] = r.사유; });
  S.att.loaded = true; S.dirty = false; attDraftIn();
}
function loadAttendance() {
  var date = S.att.date;
  call('getAttendance', { date: date, _st: 1 }, false, function () { refreshAtt(date, 1); }).then(function (rows) {
    ATT[date] = rows;
    if (S.att && S.att.date === date) { applyAtt(rows); render(); }
  });
}
/** 다른 선생님이 그사이 저장했을 수 있으니 조용히 확인 (내가 고치는 중이면 건드리지 않음) */
function refreshAtt(date, fresh) {
  var a = S.att, end = function () {   // 확인 끝 → 기다리던 저장이 있으면 이제 저장
    if (!a || a !== S.att || a.date !== date || !a.chk) return;
    a.chk = 0; if (a.wait) { a.wait = 0; if (S.dirty) saveAtt(); }
  };
  if (OUT.q.length) { end(); return; }
  if (a && a.date === date) { a.chk = 1; setTimeout(end, 8000); }   // 인터넷이 약해도 8초 뒤에는 저장
  rcv(call('getAttendance', fresh ? { date: date, _fresh: 1 } : { date: date }, true, fresh ? null : function () { refreshAtt(date, 1); }), '다른 선생님이 넣은 출석을 확인하는 중').then(function (rows) {
    if (OUT.q.length) { end(); return; }
    var changed = JSON.stringify(rows) !== JSON.stringify(ATT[date]);
    ATT[date] = rows;
    if (changed && S.att && S.att === a && a.date === date && a.loaded) {
      if (S.dirty) mergeAtt(rows); else applyAtt(rows);
      if (S.view === 'attend' && !$('modal').innerHTML) render();
    }
    end();
  }).catch(end);
}
/** 고치는 중에 최신 기록이 오면: 내가 누른 학생만 내 것, 나머지는 최신 기록 */
function mergeAtt(rows) {
  var a = S.att, m = {}, w = {};
  rows.forEach(function (r) { m[r.학생ID] = r.상태; if (r.사유) w[r.학생ID] = r.사유; });
  Object.keys(a.mine || {}).forEach(function (id) {
    if (a.marks[id]) m[id] = a.marks[id]; else delete m[id];
    if (a.reasons[id]) w[id] = a.reasons[id]; else delete w[id];
  });
  a.marks = m; a.reasons = w;
}
function attClass(c) { S.att.cls = c; render(); window.scrollTo(0, 0); }
function attDate(n) { attStep(n > 0 ? 1 : -1); }
/* ---------- 특별 출석일: 주일 말고 출석을 받는 날 (특별새벽기도회 · 수련회 …) ----------
   시트 '특별출석' 탭(ID · 날짜 · 이름 · 만든이). 화살표는 주일과 이 날들을 차례로 오감. 주일 출석 통계에는 넣지 않음 */
function attDays() { return ((S.boot && S.boot.attDays) || []).slice().sort(function (a, b) { return a.날짜 < b.날짜 ? -1 : 1; }); }
/** 주일에 하는 다른 모임은 날짜를 '2026-12-27-2' 처럼 적음 (주일예배 출석과 따로 쌓임). 비어 있는 번호를 줌 */
function xdKey(d) { for (var i = 2; i <= 9; i++) if (!attDayOf(d + '-' + i)) return d + '-' + i; return ''; }
function attDayOf(d) { return attDays().filter(function (x) { return x.날짜 === d; })[0] || null; }
/** 출석 체크를 열 때 날짜: 오늘이 특별 출석일이면 오늘, 아니면 예전처럼 주일 */
function attStartDate() { var t = todayStr(); return viewYear() === t.slice(0, 4) && attDayOf(t) ? t : yearSunday(); }
function attStep(dir) {
  var cur = S.att.date, wd = parseD(cur).getDay();
  var sun = dir > 0 ? addDays(cur, 7 - wd) : cur.length > 10 ? cur.slice(0, 10) : addDays(cur, wd ? -wd : -7);
  var xs = attDays().map(function (x) { return x.날짜; }).filter(function (d) { return dir > 0 ? d > cur && d < sun : d < cur && d > sun; });
  attGo(xs.length ? (dir > 0 ? xs[0] : xs[xs.length - 1]) : sun);
}
function attGo(nd) {
  if (nd.slice(0, 4) !== viewYear()) { toast(viewYear() + '년 날짜만 볼 수 있어요. 다른 해는 위에서 연도를 바꿔 주세요'); return; }
  if (S.dirty) { attAsk(function () { attGo(nd); }); return; }
  closeModal(); S.att.date = nd; S.att.loaded = false; S.dirty = false; render();
}
/** 날짜 줄 아래: 가까운 특별 출석일 칩 + [다른 날 출석] */
function xdBar(cur) {
  var L = attDays(), pv = L.filter(function (x) { return x.날짜 < cur && x.날짜 >= addDays(cur, -7); }).pop(), nx = L.filter(function (x) { return x.날짜 > cur && x.날짜 <= addDays(cur, 7); })[0];
  var near = [pv, nx].filter(Boolean);   // 앞 · 뒤 가장 가까운 날만 (나머지는 화살표 · [다른 날 출석])
  if (!near.length && !canWrite() && !attDays().length) return '';
  return '<div class="xdbar">' + (cur.length > 10 ? '<button class="chip" onclick="attGo(\'' + cur.slice(0, 10) + '\')">주일예배로</button>' : cur !== attStartDate() && parseD(cur).getDay() !== 0 ? '<button class="chip" onclick="attGo(attStartDate())">주일로</button>' : '') +
    near.map(function (x) { return '<button class="chip xd" onclick="attGo(\'' + x.날짜 + '\')">' + shortD(x.날짜) + ' ' + esc(x.이름) + '</button>'; }).join('') +
    '<button class="chip add" onclick="xdSheet()">' + ic('calendar') + ' 다른 날 · 모임 출석' + (attDays().length ? ' (' + attDays().length + ')' : '') + '</button></div>';
}
var XD_NAMES = ['특별새벽기도회', '수련회', '부흥회', '절기 예배', '오후 모임', '행사'];
function xdSheet() {
  var t = todayStr(), d0 = t.slice(0, 4) === viewYear() ? t : '', mineOk = function (x) { return isAdmin() || (canWrite() && x.만든이 === S.user); };
  var list = attDays().map(function (x) {
    return '<div class="xdrow"><button class="xdgo" onclick="attGo(\'' + x.날짜 + '\')"><b>' + fmtD(x.날짜) + '</b><span>' + esc(x.이름) + (x.만든이 ? ' · ' + esc(x.만든이) : '') + '</span></button>' +
      (mineOk(x) ? '<button class="btn light small" onclick="xdDel(\'' + x.ID + '\')">지우기</button>' : '') + '</div>';
  }).join('') || '<p class="muted">아직 만든 날이 없어요.</p>';
  var form = canWrite() ? '<div class="card" style="margin:.6rem 0"><h3 style="margin-top:0">날 만들기</h3>' +
    '<label>이름</label><input id="xd_n" placeholder="예) 특별새벽기도회"><div class="wchips" style="margin:.3rem 0">' + XD_NAMES.map(function (n) { return '<button type="button" onclick="$(\'xd_n\').value=\'' + n + '\'">' + n + '</button>'; }).join('') + '</div>' +
    '<div class="row"><div style="flex:1"><label>날짜</label><input id="xd_d" type="date" value="' + d0 + '" min="' + viewYear() + '-01-01" max="' + viewYear() + '-12-31"></div>' +
    '<div style="flex:1"><label>끝날 (여러 날이면)</label><input id="xd_e" type="date" min="' + viewYear() + '-01-01" max="' + viewYear() + '-12-31"></div></div>' +
    '<p class="muted" style="font-size:.8rem;margin:.3rem 0">주일을 고르면 주일예배와 따로 받는 모임이 돼요. 끝날을 넣으면 그 사이 날마다 만들고, 그때 주일은 빼요.</p>' +
    '<button class="btn" onclick="xdAdd()">만들기</button></div>' : '';
  modal('<h2>다른 날 · 모임 출석</h2><p class="muted" style="margin-top:0;font-size:.85rem">주일예배 말고 학생 출석을 받는 날이나 모임이에요. 만들면 출석 체크에서 화살표로 갈 수 있어요. 주일 출석 통계(최근 4주 · 12주 · 출석률)에는 들어가지 않아요.</p>' + form + '<h4>' + esc(viewYear()) + '년 만든 날</h4>' + list);
}
function xdAdd() {
  var n = ($('xd_n').value || '').trim() || '특별 출석', d = $('xd_d').value, e = $('xd_e').value || d;
  if (!d) { toast('날짜를 골라 주세요'); return; }
  if (e < d) { var tmp = d; d = e; e = tmp; }
  var have = {}, days = []; attDays().forEach(function (x) { have[x.날짜] = 1; });
  if (d === e && !parseD(d).getDay()) {   // 주일의 다른 모임
    if (attDays().some(function (x) { return x.날짜.slice(0, 10) === d && x.이름 === n; })) { toast('그 주일에 같은 이름의 모임이 이미 있어요'); return; }
    var xk = xdKey(d); if (!xk) { toast('그 주일에는 더 만들 수 없어요'); return; } days.push(xk);
  } else for (var x = d; x <= e && days.length < 31; x = addDays(x, 1)) if (parseD(x).getDay() && !have[x]) days.push(x);
  if (!days.length) { toast('이미 만든 날이에요'); return; }
  if (days[0].slice(0, 4) !== viewYear() || days[days.length - 1].slice(0, 4) !== viewYear()) { toast(viewYear() + '년 날짜만 넣을 수 있어요'); return; }
  call('batch', { ops: days.map(function (dd) { return { opId: newId('xd'), action: 'saveTabRow', p: { tab: '특별출석', row: { 날짜: dd, 이름: n } } }; }) }).then(function (res) {
    var ok = 0, err = '';
    (res || []).forEach(function (r) { if (r.ok && r.data) { S.boot.attDays = (S.boot.attDays || []).concat([r.data]); ok++; } else if (!r.ok) err = r.error; });
    saveSnapSoon();
    if (!ok) { toast(err || '만들지 못했어요'); return; }
    toast(n + (days[0].length > 10 ? ' 출석을 만들었어요' : ' ' + ok + '일을 만들었어요') + (err ? ' · ' + err : ''));
    if (S.view === 'attend' && S.att) attGo(days[0].length > 10 || days[0] >= todayStr() || !attDayOf(todayStr()) ? days.filter(function (dd) { return attDayOf(dd); })[0] : todayStr()); else closeModal();
  }).catch(function () {});
}
function xdDel(id) {
  var x = attDays().filter(function (r) { return r.ID === id; })[0]; if (!x) return;
  var n = ATT[x.날짜] ? ATT[x.날짜].length : -1;
  if (!confirm(fmtD(x.날짜) + ' \'' + x.이름 + '\'을 지울까요?\n' + (n === 0 ? '아직 넣은 출석은 없어요.' : '그날 넣은 학생 출석' + (n > 0 ? ' ' + n + '명' : '') + '도 함께 지워져요.'))) return;
  call('deleteTabRow', { tab: '특별출석', id: id }).then(function () {
    S.boot.attDays = (S.boot.attDays || []).filter(function (r) { return r.ID !== id; }); delete ATT[x.날짜]; saveSnapSoon();
    toast('지웠어요');
    attDraftDel(x.날짜); if (S.att && S.att.date === x.날짜) { S.dirty = false; attGo(attStartDate()); } else xdSheet();
  }).catch(function () {});
}
/** 이 반 출석을 아직 한 번도 안 넣은 날 (모두 '결석'으로 보이지 않게) */
function attBlank(c) {
  var a = S.att; if (a.touched[c] || !canWrite() || isFutureDay(a.date)) return false;
  var L = students().filter(function (s) { return s.반 === c; });
  return L.some(function (s) { return s.상태 === '재적'; }) && !L.some(function (s) { return a.marks[s.ID]; });
}
/** 담임 반에서 출석이 빠진 지난 주일 (최근 4주) */
function attMiss() {
  var hc = homeClass(), st = CACHE.stats, t = todayStr(); if (!hc || !st || !canWrite() || viewYear() !== t.slice(0, 4)) return [];
  if (!students().some(function (s) { return s.반 === hc && s.상태 === '재적'; })) return [];
  var W = st.weekly || [], by = {}, out = [], d = lastSunday(); W.forEach(function (w) { by[w.날짜] = w; });
  if (W.length && !W[W.length - 1].기록) return [];   // 옛 자료
  for (var i = 0; i < 4; i++, d = addDays(d, -7)) {
    if (d >= t || d < firstSundayOf(viewYear())) continue;
    if (by[d] && (by[d].기록 || {})[hc]) continue;
    if ((S._attOk || {})[hc + d] || (ATT[d] || []).some(function (r) { return r.반 === hc; })) continue;
    out.push(d);
  }
  return out;
}
function missCard() {
  var dr = attDrafts(), L = attMiss().filter(function (d) { return !dr[d]; }); if (!L.length) return '';   // 이어서 할 것이 있는 날은 위 알림에만
  return '<div class="missbox mhome"><b>' + cN(homeClass()) + ' 출석이 비어 있는 주일이 있어요</b><div class="wchips">' + L.map(function (d) { return '<button onclick="attOpen(\'' + d + '\')">' + shortD(d) + ' 넣기</button>'; }).join('') + '</div></div>';
}
function attOpen(d) { S.att = { date: d, cls: (attDrafts()[d] || {}).cls || homeClass(), marks: {}, reasons: {}, touched: {}, showAll: false, loaded: false }; go('attend'); }
/* 누른 출석은 [저장하기] 전에도 이 기기에 적어 둠: 앱이 꺼져도 다시 열면 이어서 (hs_att_이름_연도 = {날짜: {…}}) */
function attDKey() { return S.auth && S.boot && !S.boot.student ? 'hs_att_' + S.auth.name + '_' + S.boot.year : ''; }
function attDrafts() {
  var o = (attDKey() && storeO(attDKey())) || {};
  for (var d in o) if (!o[d] || Date.now() - (o[d].t || 0) > 30 * 864e5) delete o[d];
  return o;
}
function attDraft() {
  var a = S.att, o = attDrafts(), m = {}, r = {}; if (!a || !attDKey()) return;
  Object.keys(a.mine || {}).forEach(function (id) { m[id] = a.marks[id] || ''; if (a.reasons[id]) r[id] = a.reasons[id]; });
  o[a.date] = { t: Date.now(), cls: a.cls, touched: a.touched, m: m, r: r }; storeHard(attDKey(), o);
}
function attDraftDel(d) { var k = attDKey(), o = attDrafts(); if (!k) return; delete o[d]; if (Object.keys(o).length) store(k, o); else unstore(k); }
/** 시트에서 받은 기록 위에 이 기기에서 누른 것만 다시 얹음 */
function attDraftIn() {
  var a = S.att, f = attDrafts()[a.date]; if (!f || S.viewOnly) return;
  Object.keys(f.m || {}).forEach(function (id) {
    if (!stuById(id)) return;
    if (f.m[id]) a.marks[id] = f.m[id]; else delete a.marks[id];
    if ((f.r || {})[id]) a.reasons[id] = f.r[id]; else delete a.reasons[id];
    a.mine[id] = 1;
  });
  a.touched = f.touched || {}; S.dirty = true;
  if (S._attTold !== a.date + f.t) { S._attTold = a.date + f.t; setTimeout(function () { toast('저장하지 않은 출석을 이어서 보여 드려요. 확인하고 [저장하기]를 눌러 주세요', 6000); }, 100); }
}
function attDraftCard() {
  if (S.viewOnly) return '';
  var o = attDrafts(), L = Object.keys(o).sort(); if (!L.length) return '';
  return '<div class="missbox mhome"><b>저장하지 않은 출석이 있어요</b><div class="wchips">' + L.map(function (d) {
    return '<button onclick="attOpen(\'' + d + '\')">' + esc(shortD(d)) + ' ' + Object.keys(o[d].touched || {}).map(function (c) { return cN(c); }).join(', ') + ' 이어서 하기</button><button onclick="attDraftNo(\'' + d + '\')">지우기</button>';
  }).join('') + '</div></div>';
}
function attDraftNo(d) { if (!confirm(shortD(d) + ' 출석에서 누른 것을 지울까요?')) return; attDraftDel(d); S.att = null; render(); }
function touch(id) { var s = stuById(id); if (s) S.att.touched[s.반] = 1; (S.att.mine = S.att.mine || {})[id] = 1; S.dirty = true; attDraft(); }
function attFutureBlock() { if (S.att && isFutureDay(S.att.date)) { toast('아직 오지 않은 ' + (attDayOf(S.att.date) ? '날' : '주일') + '이에요. 그날 체크해 주세요'); return true; } return false; }
function mark(id) { if (attFutureBlock()) return; S.att.marks[id] = S.att.marks[id] === '출석' ? '결석' : '출석'; touch(id); render(); }
function allPresent() {
  if (attFutureBlock()) return;
  students().forEach(function (s) { if (s.반 === S.att.cls && s.상태 === '재적') { S.att.marks[s.ID] = '출석'; (S.att.mine = S.att.mine || {})[s.ID] = 1; } });
  S.att.touched[S.att.cls] = 1; S.dirty = true; attDraft(); render();
}
function reasonSheet(id) {
  var s = stuById(id), cur = S.att.reasons[id] || '';
  var quick = ['늦잠', '학원', '아픔', '가족행사', '여행', '다른 예배', '연락안됨', '시험'].map(function (q) {
    return '<button class="chip" onclick="setReason(\'' + id + '\',\'' + q + '\')">' + q + '</button>';
  }).join('');
  var opt = function (L, v) { return L.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === v ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join(''); };
  var sts = optWith('학생상태', s.상태);
  var fix = canAdm() ? '<div class="row"><div><label>상태</label><select id="rs_st">' + opt(sts.map(function (x) { return [x, x]; }), s.상태) + '</select></div><div><label>반</label><select id="rs_cls">' +
    opt(classNames().map(function (x) { return [x, /통합$/.test(x) ? cLabel(x) : cN(x)]; }), s.반) + '</select></div></div><p class="muted" style="margin:.3rem 0 0;font-size:.8rem">상태와 반은 학생 명단에서도 바뀌어요.</p>' : '';
  modal('<h2>' + esc(s.이름) + ' 메모</h2><p class="muted">결석 이유나 특이사항을 남겨 주세요</p><div class="chips wrap">' + quick + '</div>' +
    '<label>직접 쓰기</label><input id="rsn" value="' + esc(cur) + '" placeholder="예) 3부 예배 드림">' + fix +
    '<div class="row" style="margin-top:.8rem"><button class="btn light" onclick="setReason(\'' + id + '\',\'\')">지우기</button><button class="btn" onclick="setReason(\'' + id + '\',$(\'rsn\').value)">확인</button></div>' +
    (s.연락처 ? '<a class="btn light" style="margin-top:.5rem" href="tel:' + tel(s.연락처) + '">' + esc(s.이름) + '에게 전화</a>' : ''));
}
function setReason(id, v) {
  v = (v || '').trim();
  var old = S.att.reasons[id] || '', said = '';
  if (v !== old || v === '다른 예배') {
    if (v) S.att.reasons[id] = v; else delete S.att.reasons[id];
    if (v === '다른 예배') S.att.marks[id] = '출석';
    touch(id);
  }
  // 상태 · 반을 바꿨으면 바로 저장 (출석은 [저장]을 눌러야 저장됨)
  var s = stuById(id), st = $('rs_st'), cl = $('rs_cls'), it = { ID: id }, say = [];
  if (s && st && st.value !== s.상태) { it.상태 = st.value; say.push(st.value); }
  if (s && cl && cl.value && cl.value !== s.반) { it.반 = cl.value; say.push(cN(cl.value)); }
  if (say.length) {
    if (it.상태) s.상태 = it.상태; if (it.반) s.반 = it.반;
    enqueue('bulkStudents', { items: [it] }); delete CACHE.stats; said = s.이름 + ' → ' + say.join(' · ') + ' (학생 명단에 저장)';
  }
  closeModal(); render(); if (said) toast(said, 4000);
}
function saveAtt() {
  var a = S.att;
  if (attFutureBlock()) return;
  if (attBlank(a.cls) && !Object.keys(a.touched).length) {   // 아무도 안 온 날도 넣을 수 있게
    if (!confirm(cN(a.cls) + '에 출석으로 누른 친구가 없어요.\n모두 결석으로 저장할까요?')) return;
    a.touched[a.cls] = 1; S.dirty = true;
  }
  if (!Object.keys(a.touched).length) { toast('바뀐 내용이 없어요'); return; }
  if (a.chk) { if (!a.wait) { a.wait = 1; toast('다른 선생님 기록을 확인하고 저장할게요'); } return; }
  // 손댄 반의 재적 학생은 모두 저장: 출석을 누르지 않은 학생은 결석
  var recs = students().filter(function (s) { return (a.touched[s.반] && (s.상태 === '재적' || a.marks[s.ID])) || (a.mine || {})[s.ID]; }).map(function (s) {
    return { 학생ID: s.ID, 이름: s.이름, 반: s.반, 상태: a.marks[s.ID] === '출석' ? '출석' : '결석', 사유: a.reasons[s.ID] || '' };
  });
  enqueue('saveAttendance', { date: a.date, teacher: S.user, records: recs }); S._attOk = S._attOk || {}; recs.forEach(function (x) { S._attOk[x.반 + a.date] = 1; });
  recs.forEach(function (r) { a.marks[r.학생ID] = r.상태; });
  ATT[a.date] = Object.keys(a.marks).map(function (id) { var st = stuById(id) || {}; return { 날짜: a.date, 학생ID: id, 이름: st.이름, 반: st.반, 상태: a.marks[id], 사유: a.reasons[id] || '' }; });
  delete CACHE.stats;
  a.touched = {}; a.mine = {}; S.dirty = false; attDraftDel(a.date); render();
  var nP = recs.filter(function (r) { return r.상태 === '출석'; }).length;
  toast(nP && nP === recs.length ? '모두 출석! 기쁜 주일이에요. 수고하셨어요' : nP ? '저장했어요. ' + nP + '명의 친구와 함께 예배했어요' : '저장했어요. 못 온 친구들도 기억해 주세요');
}

/* ---------- 학생 명단 / 상세 ---------- */
VIEWS.students = function (p) {
  var cls = p.cls || myClass(), q = (p.q || '').trim();
  var chips = ['전체'].concat(classNames()).map(function (c) {
    return '<button class="chip ' + (c === cls ? 'on' : '') + '" onclick="go(\'students\',{cls:\'' + c + '\'},true)">' + (c === '전체' ? c : cN(c)) + '</button>';
  }).join('');
  var base = students().filter(function (s) {
    return (q ? s.이름.indexOf(q) >= 0 : (cls === '전체' || s.반 === cls));
  }), bf = p.b || '', bchip = baptChips(base, bf);
  var list = base.filter(function (s) { return !bf || baptOf(s) === bf; }).sort(function (a, b) { return (a.상태 === '재적' ? 0 : 1) - (b.상태 === '재적' ? 0 : 1); });
  var nb = notesBy();
  var rows = list.map(function (s) {
    var st = s.상태 === '재적' ? '' : ' <span class="badge ' + (s.상태 === '장결' ? 'w' : 'r') + '">' + esc(s.상태) + '</span>';
    var br = stuBrief(s);
    return '<div class="list-item"><div class="grow" onclick="go(\'student\',{id:\'' + s.ID + '\'})"><b>' + esc(s.이름) + '</b> <span class="muted">' + cLabel(s.반) + (s.성별 ? ' · ' + esc(s.성별) : '') + '</span>' + (s.신급 && s.신급 !== '받지 않음' ? ' <span class="badge">' + esc(s.신급) + '</span>' : '') + st +
      (br ? '<span class="sinfo">' + esc(br) + '</span>' : '') + (s.특이사항 ? '<span class="sinfo ex">' + esc(oneLine(s.특이사항)) + '</span>' : '') + notePrev(s, nb) + '</div>' +
      (s.연락처 ? '<a class="call" href="tel:' + tel(s.연락처) + '">' + ic('phone') + '전화</a>' : '') + '</div>';
  }).join('') || '<div class="empty">학생이 없어요</div>';
  return topbar('학생 명단') +
    '<input style="margin-top:.8rem" placeholder="이름으로 찾기" value="' + esc(q) + '" onchange="go(\'students\',{cls:\'' + cls + '\',q:this.value},true)">' +
    '<div class="chips">' + chips + '</div>' + bchip + vmodeBar('stu', list.length + '명') + (vmode('stu') === 'name' ? stuNames(list, cls === '전체' && !q) : isWide() ? studentTable(list, nb) : rows) +
    (isAdmin() || Object.keys(myClassSet()).length ? '<button class="btn light" style="margin-top:.6rem" onclick="studentForm(null,\'' + (cls === '전체' || !canEditStu(cls) ? '' : cls) + '\')">+ 학생 추가</button>' : '') +
    (isAdmin() ? '<button class="btn light" style="margin-top:.5rem" onclick="go(\'admStudents\')">' + ic('check') + ' 학생 반 · 상태 한꺼번에 바꾸기</button>' : '');
};

/* ---------- 세례 여부 (시트 '신급' 칸) ---------- */
var BAPT = ['세례', '입교', '유아세례', '아동세례', '받지 않음'];   // 서버 BAPT_ 와 같게
function baptOf(s) { return s.신급 || '모름'; }
/** 학생 명단 위: 세례별 인원 (누르면 그 학생만) */
function baptChips(L, on) {
  var n = {}; L.forEach(function (s) { var k = baptOf(s); n[k] = (n[k] || 0) + 1; });
  var ks = BAPT.concat(Object.keys(n).filter(function (k) { return BAPT.indexOf(k) < 0 && k !== '모름'; }), ['모름']).filter(function (k) { return n[k] || k === on; });
  if (!L.length || (ks.length === 1 && ks[0] === '모름' && !on)) return '';
  return '<div class="chips bapt"><span class="muted">세례</span>' + ks.map(function (k) { return '<button class="chip ' + (k === on ? 'on' : '') + '" onclick="S.params.b=\'' + (k === on ? '' : esc(k)) + '\';render()">' + (k === '모름' ? '확인 필요' : esc(k)) + ' ' + (n[k] || 0) + '</button>'; }).join('') + '</div>';
}
/* ---------- 가족 (시트 '가족' 탭: 한 사람이 한 줄) ---------- */
var FAM_F = [['이름', '이름', 'text'], ['관계', '관계 (부 · 모 · 형 …)', 'text'], ['출석교회·직분', '교회 · 직분', 'text'], ['연락처', '010-0000-0000', 'tel']];
function famCard(d) {
  var L = d.fam || []; if (!L.length) return '';
  return '<div class="card"><h3>가족 <span class="muted">' + L.length + '명</span></h3>' + L.map(function (f) {
    var who = f.이름 || f.관계 || '가족';
    return '<div class="fmr"><span class="fmk">' + esc(f.관계 || '-') + '</span><div class="grow"><b>' + esc(f.이름) + '</b>' + (f['출석교회·직분'] ? ' <span class="muted">' + esc(f['출석교회·직분']) + '</span>' : '') + (f.연락처 ? '<small>' + esc(f.연락처) + '</small>' : '') + '</div>' +
      (f.연락처 ? '<span class="dact sm"><a class="tel" href="tel:' + tel(f.연락처) + '" aria-label="' + esc(who) + ' 전화">' + ic('phone') + '</a><a href="sms:' + tel(f.연락처) + '" aria-label="' + esc(who) + ' 문자">' + ic('chat') + '</a></span>' : '') + '</div>';
  }).join('') + '</div>';
}
function famRow(i, f) {
  f = f || {};
  return '<div class="fme">' + FAM_F.map(function (x, j) { return '<input id="fm_' + i + '_' + j + '" type="' + x[2] + '" value="' + esc(f[x[0]] || '') + '" placeholder="' + x[1] + '" aria-label="가족 ' + (i + 1) + ' ' + x[0] + '">'; }).join('') + '</div>';
}
function famEdit(L) {
  var h = ''; for (var i = 0; i < Math.max(L.length, 2); i++) h += famRow(i, L[i]);
  return '<label>가족</label><div id="fm_box">' + h + '</div><button type="button" class="btn light small" onclick="famMore()">+ 가족 더 넣기</button><p class="muted" style="font-size:.8rem;margin:.3rem 0 0">이름과 연락처를 모두 지우고 저장하면 그 가족은 빠져요.</p>';
}
function famMore() { var b = $('fm_box'), n = b.children.length; if (n >= 12) { toast('가족은 12명까지 넣을 수 있어요'); return; } b.insertAdjacentHTML('beforeend', famRow(n)); $('fm_' + n + '_0').focus(); }
function famRead() {
  var b = $('fm_box'), L = []; if (!b) return null;
  for (var i = 0; i < b.children.length; i++) { var o = {}; FAM_F.forEach(function (x, j) { o[x[0]] = $('fm_' + i + '_' + j).value.trim(); }); if (o.이름 || o.연락처) L.push(o); }
  return L;
}
/* ---------- 신앙기록 (학생 신앙기록 카드: 학년마다 한 장) ---------- */
var REC_F = ['현장예배', '온라인예배', '참여도', '친한친구', '교육2부활동', '꿈·비전·취미', '가정환경', '성격유형', '건강상태', '종합소견', '비고'], REC_G = ['중1', '중2', '중3', '고1', '고2', '고3'];
function recCards(d, can) {
  var L = (d.recs || []).slice().sort(function (a, b) { return REC_G.indexOf(b.학년) - REC_G.indexOf(a.학년); });
  if (!L.length && !can) return '';
  return '<h3 style="margin:1rem 0 .2rem">신앙기록</h3>' + (L.map(function (r) {
    return '<div class="card"><h3>' + esc(r.학년) + (r.담당교사 ? ' <span class="muted">담당 ' + esc(r.담당교사) + (r.담당연락처 ? ' · <a href="tel:' + tel(r.담당연락처) + '">' + esc(r.담당연락처) + '</a>' : '') + '</span>' : '') + '</h3>' +
      REC_F.filter(function (k) { return r[k]; }).map(function (k) { return '<div class="rcr"><span class="muted">' + k + '</span><div class="pre">' + esc(r[k]) + '</div></div>'; }).join('') +
      (can ? '<button class="btn light small" style="margin-top:.6rem" onclick="recForm(\'' + esc(r.ID) + '\')">고치기</button>' : '') + '</div>';
  }).join('') || '<p class="muted">아직 기록이 없어요</p>') + (can ? '<button class="btn light" onclick="recForm()">' + ic('pen') + ' 신앙기록 쓰기</button>' : '');
}
function recForm(id) {
  var d = S.params._data, s = d.student, L = d.recs || [], r = id ? L.filter(function (x) { return x.ID === id; })[0] : { 학년: '고' + (/^\d/.test(s.반 || '') ? s.반.charAt(0) : '1') };
  if (!r) return;
  var gs = REC_G.indexOf(r.학년) < 0 ? [r.학년].concat(REC_G) : REC_G;
  if (!id) { var has = {}; L.forEach(function (x) { has[x.학년] = 1; }); gs = gs.filter(function (g) { return !has[g]; }); if (!gs.length) { toast('모든 학년에 기록이 있어요. 고치기를 눌러 주세요'); return; } }
  modal('<h2>' + esc(s.이름) + ' 신앙기록</h2><label>학년</label><select id="rc_g">' + gs.map(function (g) { return '<option' + (g === r.학년 ? ' selected' : '') + '>' + esc(g) + '</option>'; }).join('') + '</select>' +
    REC_F.map(function (k, i) { var v = esc(r[k] || ''), lb = '<label>' + k + '</label>'; return i < 3 || k === '건강상태' ? lb + '<input id="rc_' + i + '" value="' + v + '">' : lb + '<textarea id="rc_' + i + '" rows="2">' + v + '</textarea>'; }).join('') +
    '<label>담당교사</label><input id="rc_t" value="' + esc(id ? r.담당교사 || '' : S.user) + '"><label>담당교사 연락처</label><input id="rc_p" type="tel" value="' + esc(r.담당연락처 || '') + '">' +
    '<button class="btn" style="margin-top:1rem" onclick="recSave(\'' + (id || '') + '\')">저장</button>' + (id ? '<button class="btn light" style="margin-top:.5rem" onclick="recDel(\'' + id + '\')">이 기록 지우기</button>' : ''));
}
function recSave(id) {
  var P = S.params, o = { 학생ID: P._data.student.ID, 학년: $('rc_g').value, 담당교사: $('rc_t').value.trim(), 담당연락처: $('rc_p').value.trim() }; if (id) o.ID = id;
  REC_F.forEach(function (k, i) { o[k] = $('rc_' + i).value.trim(); });
  if (!REC_F.some(function (k) { return o[k]; })) { toast('내용을 하나 이상 써 주세요'); return; }
  call('saveStuRec', o).then(function (r) { closeModal(); delete CACHE['student:' + o.학생ID]; if (P._data) { P._data.recs = (P._data.recs || []).filter(function (x) { return x.ID !== r.ID; }).concat([r]); } if (S.params === P) render(); toast('저장했어요'); }).catch(function () {});
}
function recDel(id) {
  if (!confirm('이 신앙기록을 지울까요? 되돌릴 수 없어요.')) return;
  var P = S.params;
  call('deleteStuRec', { id: id }).then(function () { closeModal(); delete CACHE['student:' + P.id]; if (P._data) P._data.recs = (P._data.recs || []).filter(function (x) { return x.ID !== id; }); if (S.params === P) render(); toast('지웠어요'); }).catch(function () {});
}

/** 학생 명단 줄여 보기: 이름만 (전체 반이면 반마다 묶음) */
function stuNames(list, grp) {
  if (!list.length) return '<div class="empty">학생이 없어요</div>';
  var b = function (s) { return '<button class="' + (s.상태 === '재적' ? '' : 'off') + '" onclick="go(\'student\',{id:\'' + s.ID + '\'})"><b>' + esc(s.이름) + '</b>' + (s.상태 !== '재적' ? '<small>' + esc(s.상태) + '</small>' : grp ? '' : '<small>' + cN(s.반) + '</small>') + '</button>'; };
  if (!grp) return '<div class="nmgrid">' + list.map(b).join('') + '</div>';
  var order = classNames(), by = {};
  list.forEach(function (s) { (by[s.반] = by[s.반] || []).push(s); });
  return Object.keys(by).sort(function (a, c) { return order.indexOf(a) - order.indexOf(c); }).map(function (c) {
    return '<h4 class="nmh">' + cN(c) + ' · ' + by[c].length + '명</h4><div class="nmgrid">' + by[c].map(b).join('') + '</div>';
  }).join('');
}
function studentTable(list, nb) {
  if (!list.length) return '<div class="empty">학생이 없어요</div>';
  nb = nb || {};
  var H = ['반', '이름', '상태', '세례', '학교', '연락처', '보호자', '보호자연락처', '생년월일', '특이사항', '최근 면담'];
  return '<div class="tblwrap"><table class="tbl"><thead><tr>' + H.map(function (h, i) { return '<th class="' + (i === 0 ? 'c1' : i === 1 ? 'c2' : '') + '">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
    list.map(function (s) {
      return '<tr class="clk" onclick="go(\'student\',{id:\'' + s.ID + '\'})"><td class="c1">' + esc(s.반) + '</td><td class="c2">' + esc(s.이름) + '</td><td>' + esc(s.상태) + '</td><td>' + esc(s.신급) + '</td><td class="l">' + esc(s.학교) +
        '</td><td>' + esc(s.연락처) + '</td><td class="l">' + esc(s.보호자) + '</td><td>' + esc(s.보호자연락처) + '</td><td>' + esc(s.생년월일) + '</td><td class="note">' + esc(s.특이사항) + '</td>' +
        (function () { var n = (nb[s.ID] || [])[0]; return n ? '<td class="nt" onclick="event.stopPropagation();noteModal(\'' + s.ID + '\')"><b>' + shortD(n.날짜) + '</b> ' + esc(oneLine(n.내용)) + '</td>' : '<td></td>'; })() + '</tr>';
    }).join('') + '</tbody></table></div>';
}

VIEWS.student = function (p) {
  if (!S.params._data) {
    callLive('getStudent', { id: p.id }, function (d) { S.params._data = d; render(); });
    return topbar('학생 정보') + '<div class="empty load">불러오는 중…</div>';
  }
  var d = S.params._data, s = d.student;
  if (!s) return topbar('학생 정보') + '<div class="empty">명단에서 지워진 학생이에요</div><button class="btn light" onclick="go(\'students\')">학생 명단 보기</button>';   // 다른 선생님이 지웠거나 다른 해의 학생
  var can = canEditStu(s.반);
  var info = [['세례 여부', s.신급 || '확인 필요'], ['반', cInfo(s.반).통합 ? cLabel(s.반) : cN(s.반)], ['성별', s.성별], ['상태', s.상태], ['생년월일', s.생년월일 ? s.생년월일 + (isLunar(s) ? ' (음력' + (lunFmt() && /^\d{4}-\d{2}-\d{2}/.test(s.생년월일) ? ' · 다음 생일 ' + shortD(nextBday(s.생년월일.slice(5, 10), true, todayStr())) : '') + ')' : '') : ''], ['학교', s.학교], ['출신중학교', s.출신중학교], ['주소', s.주소], ['이메일', s.이메일], ['보호자', s.보호자], ['등록일', s.등록일]]
    .filter(function (x) { return x[1]; }).map(function (x) { return '<div class="irow"><span class="muted">' + x[0] + '</span><b>' + esc(x[1]) + '</b></div>'; }).join('');
  info = phRow('학생 연락처', s.연락처, s.이름) + phRow('보호자 연락처', s.보호자연락처, (s.보호자 || s.이름 + ' 보호자')) + info;
  var att = d.attendance.slice(0, 20).reverse();
  var dots = att.map(function (r) { return '<i class="' + (r.상태 === '출석' ? 'p' : 'a') + '" title="' + r.날짜 + '"></i>'; }).join('');
  var pc = d.attendance.filter(function (r) { return r.상태 === '출석'; }).length;
  var past = (d.past || []).map(function (y) {
    return '<p class="muted" style="margin:.7rem 0 .2rem"><b>' + esc(y.연도) + '년</b> ' + (y.반 ? cN(y.반) + ' · ' : '') + (y.횟수 ? y.횟수 + '번 기록 중 출석 ' + y.출석 + '번' : '기록 없음') + '</p>' +
      (y.횟수 ? '<div class="dots">' + y.최근.slice().reverse().map(function (r) { return '<i class="' + (r.상태 === '출석' ? 'p' : 'a') + '" title="' + r.날짜 + '"></i>'; }).join('') + '</div>' : '');
  }).join('');
  var notes = d.notes.slice(0, 10).map(noteCard).join('') || '<p class="muted">아직 기록이 없어요</p>';
  return topbar(s.이름) + '<div class="split"><div>' +
    '<div class="card" style="margin-top:.8rem">' + info + (s.특이사항 ? '<div class="hint pre" style="margin-top:.7rem">' + esc(s.특이사항) + '</div>' : '') + '</div>' + famCard(d) +
    '<div class="card"><h3>최근 출석 <span class="muted">(진한 칸 = 출석)</span></h3><div class="dots">' + (dots || '<span class="muted">기록 없음</span>') + '</div>' +
    '<p class="muted" style="margin:.5rem 0 0">' + (past ? viewYear() + '년 ' : '전체 ') + d.attendance.length + '번 기록 중 출석 ' + pc + '번' + (d.attendance[0] ? ' · 마지막 기록 ' + fmtD(d.attendance[0].날짜) : '') + '</p>' + past + '</div>' +
    memoList(d.memos, can) +
    (can ? '<button class="btn light" onclick="studentForm(\'' + s.ID + '\')">학생 정보 고치기</button>' + (d.pin && canWrite() ? '<button class="btn light" style="margin-top:.4rem" onclick="pinTemp({id:\'' + s.ID + '\'},\'' + esc(s.이름) + '\')">학생 앱 임시 번호 만들기</button><p class="muted" style="margin:.35rem 0 0;text-align:center;font-size:.8rem">' + (d.pin === 'Y' ? '학생 앱 번호를 정했어요. 잊어버렸을 때만 눌러 주세요' : d.pin === 'T' ? '임시 번호를 준 상태예요' : '아직 학생 앱 번호를 정하지 않았어요') + '</p>' : '')
      : '<button class="btn light" onclick="memoForm(\'' + s.ID + '\')">' + ic('pen') + ' 정보 메모 남기기</button><p class="muted" style="margin:.35rem 0 0;text-align:center">다른 반 학생이라 메모로 남기면 담임 선생님이 반영해요</p>') + '</div><div>' +
    '<button class="btn" style="margin-top:.8rem" onclick="noteForm(\'' + s.ID + '\')">면담 기록하기</button>' +
    '<h3 style="margin:1rem 0 .2rem">면담·심방 기록</h3>' + notes + recCards(d, can && canWrite()) + '</div></div>';
};

/** 두 해 시트가 있을 때: 함께 저장되는 칸 안내 */
function shareHint(t) { return (S.boot.years || []).length > 1 ? '<p class="muted" style="font-size:.8rem;margin:.7rem 0 0">' + t + ' 다른 해 명단에도 함께 저장돼요.</p>' : ''; }
function studentForm(id, cls) {
  var s = id ? (S.params._data && S.params._data.student) || stuById(id) : { 반: cls || myClass(), 상태: '재적' };
  var mine = myClassSet(), cl = isAdmin() ? classNames() : classNames().filter(function (c) { return mine[c]; });
  if (!cl.length) { toast('담당반이 있는 선생님만 학생을 추가할 수 있어요'); return; }
  var clsOpts = cl.map(function (c) { return '<option ' + (c === s.반 ? 'selected' : '') + '>' + c + '</option>'; }).join('');
  var stOpts = optWith('학생상태', s.상태).map(function (c) { return '<option ' + (c === s.상태 ? 'selected' : '') + '>' + c + '</option>'; }).join('');
  var f = function (k, ph, type) { return '<label>' + (k === '보호자연락처' ? '보호자 연락처' : k) + '</label><input id="f_' + k + '" type="' + (type || 'text') + '" value="' + esc(s[k] || '') + '" placeholder="' + (ph || '') + '">'; };
  var sd = S.params._data, fam = !id ? [] : sd && sd.student && sd.student.ID === id && sd.fam ? sd.fam : null;   // 가족을 아직 못 받았으면 칸을 내지 않음 (빈 목록으로 덮지 않게)
  modal('<h2>' + (id ? '학생 정보 고치기' : '새 학생 추가') + '</h2>' +
    f('이름') + '<div class="row"><div><label>반</label><select id="f_반">' + clsOpts + '</select></div><div><label>상태</label><select id="f_상태">' + stOpts + '</select></div></div>' +
    '<label>성별</label><select id="f_성별"><option value="">-</option><option' + (s.성별 === '여' ? ' selected' : '') + '>여</option><option' + (s.성별 === '남' ? ' selected' : '') + '>남</option></select>' +
    '<label>세례 여부</label><select id="f_신급"><option value="">확인 필요</option>' + BAPT.concat(s.신급 && BAPT.indexOf(s.신급) < 0 ? [s.신급] : []).map(function (b) { return '<option' + (b === s.신급 ? ' selected' : '') + '>' + esc(b) + '</option>'; }).join('') + '</select>' +
    f('연락처', '010-0000-0000', 'tel') + f('학교') + f('출신중학교') + '<div class="row"><div>' + f('생년월일', '2010-01-01') + '</div><div style="flex:0 0 7rem">' + luSel('f_양음력', s.양음력) + '</div></div>' + f('주소') + f('이메일', '', 'email') + (fam ? famEdit(fam) : '') + f('보호자', '대표로 연락할 분') + f('보호자연락처', '', 'tel') +
    '<label>특이사항</label><textarea id="f_특이사항">' + esc(s.특이사항 || '') + '</textarea>' + (id ? shareHint('이름 · 세례 · 연락처 · 생일 · 학교 · 가족 · 보호자는') : '') +
    '<button class="btn" style="margin-top:1rem" onclick="saveStudent(\'' + (id || '') + '\')">저장</button>');
}
function saveStudent(id) {
  var o = { ID: id || undefined };
  ['이름', '반', '상태', '성별', '신급', '연락처', '학교', '출신중학교', '생년월일', '양음력', '주소', '이메일', '보호자', '보호자연락처', '특이사항'].forEach(function (k) { o[k] = $('f_' + k).value.trim(); });
  if (!o.이름) { toast('이름을 써 주세요'); return; }
  var fam = famRead(), d0 = S.params._data, had = id ? d0 && d0.fam || [] : [], ch = fam && JSON.stringify(fam) !== JSON.stringify(had.map(function (f) { var x = {}; FAM_F.forEach(function (k) { x[k[0]] = f[k[0]] || ''; }); return x; }));
  if (fam && !o.보호자 && !o.보호자연락처) { var g0 = fam.filter(function (f) { return f.연락처; })[0]; if (g0) { o.보호자 = g0.이름; o.보호자연락처 = g0.연락처; } }   // 대표 보호자가 비었으면 가족 가운데 첫 연락처
  if (!o.ID) { o.ID = newId('S' + (S.boot.year !== (S.boot.years || [])[0] ? S.boot.year.slice(2) + '-' : '')); o.등록일 = todayStr(); }
  var was = (id && stuById(id) || {}).이름;
  var saved = upsertLocal(S.boot.students, o);
  if (was && was !== o.이름) renameLocal(was, o.이름);
  if (S.params._data && S.params._data.student) { S.params._data.student = saved; if (ch) S.params._data.fam = fam; }
  if (ch) { o = JSON.parse(JSON.stringify(o)); o.가족 = fam; }   // 명단 목록에는 가족을 섞지 않음
  enqueue('saveStudent', o);
  closeModal(); render(); toast('저장했어요');
}

/** 학생 이름을 고치면 기기에 받아 둔 찬양팀 · 임역원 · 기도 순서에서도 (시트는 서버 renameStudent_ 가). 다음에 열 때 시트와 다시 맞춤 */
function renameLocal(a, b) {
  if (S.boot.students.some(function (s) { return s.이름 === a; }) || S.boot.teachers.some(function (t) { return t.이름 === a; })) return;
  var F = ['이름', '1주', '2주', '3주', '4주', '5주', '인도', '기도자', '봉헌', '기록자'], re = new RegExp('(^|[,，、/\\s])' + a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=$|[,，、/\\s])', 'g');
  ['worship', 'officers', 'prayer', 'bulletin'].forEach(function (k) {
    var d = CACHE[k]; if (!d) return; delete CACHEV[k];
    (Array.isArray(d) ? [d] : Object.keys(d).map(function (t) { return d[t]; })).forEach(function (L) {
      (Array.isArray(L) ? L : []).forEach(function (r) { F.forEach(function (f) { if (typeof r[f] === 'string' && r[f].indexOf(a) >= 0) r[f] = r[f].replace(re, function (m, p) { return p + b; }); }); });
    });
  });
}

/* ---------- 새신자 ---------- */
VIEWS.newcomers = function (p) {
  if (!S.params._data) { callLive('getNewcomers', {}, function (d) { S.params._data = d; render(); }); return topbar('새신자') + '<div class="empty load">불러오는 중…</div>'; }
  var filt = p.f || '정착중';
  var all = S.params._data;
  var chips = ['정착중', '등반완료', '전체'].map(function (c) { return '<button class="chip ' + (c === filt ? 'on' : '') + '" onclick="S.params.f=\'' + c + '\';render()">' + c + '</button>'; }).join('');
  var list = all.filter(function (n) { return filt === '전체' || (n.상태 || '정착중') === filt; });
  // 이미 학생 명단에 같은 이름이 있는데 아직 정착중인 새신자 → 등반 완료로 정리
  var same = all.filter(function (n) { return n.상태 !== '등반완료' && students().some(function (s) { return s.이름 === n.이름 && s.상태 !== '졸업'; }); });
  var fix = isAdmin() && same.length ? '<div class="hint warm" style="margin:.6rem 0">' + ic('check') + '<span>학생 명단에 이미 있는 새신자 <b>' + same.length + '명</b>: ' + same.map(function (n) { return esc(n.이름); }).join(', ') +
    '<br><button class="btn small" style="margin-top:.4rem" onclick="ncLinkAll()">등반 완료로 정리하고 면담에 연결</button></span></div>' : '';
  var cards = list.map(function (n) {
    var wks = optWeeks(n).map(function (w) {
      return '<button class="wk ' + (n[w] ? 'on' : '') + '" onclick="toggleWeek(\'' + n.ID + '\',\'' + w + '\')">' + w + '' + '</button>';
    }).join('');
    return '<div class="card"><div style="display:flex;gap:.6rem;align-items:center"><div style="flex:1"><h3>' + esc(n.이름) + ' <span class="badge">' + (n.배정반 ? cN(n.배정반) : '반 미정') + '</span>' +
      (n.상태 === '등반완료' ? ' <span class="badge g">등반완료</span>' : '') + (/@\d{4}$/.test(n.ID) ? ' <span class="badge w">' + n.ID.slice(-4) + '년에서 이어짐</span>' : '') + '</h3>' +
      (function () { var s = n.학생ID ? stuById(n.학생ID) : null; return s ? '<a class="muted" style="font-size:.82rem" href="javascript:void 0" onclick="go(\'student\',{id:\'' + s.ID + '\'})">학생 명단 ' + cN(s.반) + ' · 학생 정보 보기 ›</a>' : ''; })() +
      '<div class="muted">' + esc(fmtD(n.등록일)) + ' 등록 · ' + esc(n['학교/학년'] || '') + (n.전도자 ? ' · 전도: ' + esc(n.전도자) : '') + '</div></div>' +
      (n.연락처 ? '<a class="call" href="tel:' + tel(n.연락처) + '">' + ic('phone') + '전화</a>' : '') + '</div>' +
      '<div class="muted" style="margin-top:.6rem;font-weight:700">새신자 교육 (눌러서 체크)</div><div class="weeks">' + wks + '</div>' +
      (n.메모 ? '<div class="hint pre">' + esc(n.메모) + '</div>' : '') +
      '<div class="row" style="margin-top:.7rem"><button class="btn light small" onclick="newcomerForm(\'' + n.ID + '\')">고치기</button>' +
      (n.상태 !== '등반완료' ? '<button class="btn light small" onclick="promote(\'' + n.ID + '\')">학생 명단에 올리기</button>' : '') + '</div></div>';
  }).join('') || '<div class="empty">해당하는 새신자가 없어요</div>';
  return topbar('새신자') + '<button class="btn" style="margin-top:.8rem" onclick="newcomerForm()">+ 새신자 등록하기</button>' + (canAdm() ? '<div style="margin-top:.5rem;text-align:right">' + optBtn('새신자교육주', '교육 ' + opt('새신자교육주') + '주 · 고치기') + '</div>' : '') + fix +
    '<div class="chips">' + chips + '</div><div class="cols">' + cards + '</div>';
};
function ncLinkAll() {
  if (!confirm('학생 명단에 이미 있는 새신자를 등반 완료로 바꾸고, 새신자 정보를 그 학생 면담 기록에 남길까요?')) return;
  call('fillNewcomerLinks', {}).then(forP(function (r) {
    S.params._data = null; delete CACHE.newcomers; delete CACHE.notes; NOTE_REQ = false; render();
    modal('<h2>등반 완료 정리</h2><p><b>' + r.done.length + '명</b>을 정리했어요.</p>' +
      (r.done.length ? '<div class="chips wrap">' + r.done.map(function (x) { return '<span class="chip">' + esc(x.이름) + ' · ' + cN(x.반) + '</span>'; }).join('') + '</div>' : '') +
      (r.left.length ? '<h3 style="margin-top:1rem">그대로 둔 새신자 ' + r.left.length + '명</h3><p class="muted">' + r.left.map(function (x) { return esc(x.이름) + ' (' + esc(x.이유) + ')'; }).join(', ') + '</p>' : '') +
      '<button class="btn" style="margin-top:.8rem" onclick="closeModal()">확인</button>');
  }));
}
function ncById(id) { return S.params._data.filter(function (n) { return n.ID === id; })[0]; }
function toggleWeek(id, w) {
  var n = ncById(id), o = { ID: id }; o[w] = n[w] ? '' : 'O';
  enqueue('saveNewcomer', o);
  n[w] = o[w]; render();
}
function newcomerForm(id) {
  var n = id ? ncById(id) : { 등록일: todayStr() };
  var clsOpts = ['<option value="">아직 미정</option>'].concat(classNames().concat(['새신자반']).map(function (c) { return '<option ' + (c === n.배정반 ? 'selected' : '') + '>' + c + '</option>'; })).join('');
  var f = function (k, ph, type) { return '<label>' + k + '</label><input id="n_' + k + '" type="' + (type || 'text') + '" value="' + esc(n[k] || '') + '" placeholder="' + (ph || '') + '">'; };
  modal('<h2>' + (id ? '새신자 정보 고치기' : '새신자 등록') + '</h2>' + f('이름') + f('등록일', '', 'date') +
    '<label>배정반</label><select id="n_배정반">' + clsOpts + '</select>' +
    f('학교/학년', '예) 화곡고1') + f('연락처', '010-', 'tel') + f('전도자', '데려온 친구 이름') + f('생년월일') +
    '<label>메모</label><textarea id="n_메모" placeholder="가족, 신앙배경, 관심사 등">' + esc(n.메모 || '') + '</textarea>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveNewcomer(\'' + (id || '') + '\')">저장</button>');
}
function saveNewcomer(id) {
  var o = { ID: id || undefined };
  ['이름', '등록일', '배정반', '학교/학년', '연락처', '전도자', '생년월일', '메모'].forEach(function (k) { o[k] = $('n_' + k).value.trim(); });
  if (!o.이름) { toast('이름을 써 주세요'); return; }
  if (!o.ID) { o.ID = newId('N'); o.상태 = '정착중'; }
  if (!o.등록일) o.등록일 = todayStr();
  if (S.params._data) upsertLocal(S.params._data, o);
  enqueue('saveNewcomer', o);
  closeModal(); render(); toast('저장했어요');
}
function promote(id) {
  if (!needSynced()) return;
  var n = ncById(id);
  var L = classNames(), pre = L.indexOf(n.배정반) >= 0 ? n.배정반 : '';
  modal('<h2>학생 명단에 올리기</h2><p class="muted" style="margin:.2rem 0 0"><b>' + esc(n.이름) + '</b> 학생을 어느 반에 올릴까요?</p><label>반</label><select id="pm_cls"><option value="">반을 골라 주세요</option>' +
    L.map(function (c) { return '<option value="' + esc(c) + '"' + (c === pre ? ' selected' : '') + '>' + (/통합$/.test(c) ? cLabel(c) : cN(c)) + '</option>'; }).join('') +
    '</select><button class="btn" style="margin-top:1rem" onclick="promoteGo(\'' + id + '\')">명단에 올리기</button>');
}
function promoteGo(id) {
  var cls = $('pm_cls').value; if (!cls) { toast('반을 골라 주세요'); return; }
  call('promoteNewcomer', { id: id, 반: cls }).then(forP(function (s) { closeModal(); S.boot.students.push(s); S.params._data = null; render(); toast(cN(cls) + ' 명단에 올렸어요'); })).catch(function () {});
}

/* ---------- 면담 기록 ---------- */
function noteCard(n) {
  return '<div class="card"><div class="muted"><b>' + esc(fmtD(n.날짜, !!n.연도)) + '</b> · <span class="badge">' + esc(n.유형) + '</span>' + (n.교사 ? ' · ' + esc(n.교사) : '') + (n.장소 ? ' · ' + esc(n.장소) : '') + '</div>' +
    '<h3 style="margin-top:.3rem">' + esc(n.이름) + (n.반 ? ' <span class="muted">' + cN(n.반) + '</span>' : '') + '</h3><div class="pre">' + esc(n.내용) + '</div></div>';
}
/* ---------- 면담: 학생마다 최근 기록 (출석 체크 · 출석부 · 학생 명단 · 면담 화면에서 같이 씀) ---------- */
var NOTE_REQ = false;
function notesBy() {
  if (!CACHE.notes) {
    if (!NOTE_REQ) { NOTE_REQ = true; call('getNotes', { limit: 120 }, 'silent').then(function (d) { CACHE.notes = d; if (!typedIn()) render(); }).catch(function () { NOTE_REQ = false; }); }
    return {};
  }
  var m = {};
  CACHE.notes.forEach(function (n) { if (n.학생ID) (m[n.학생ID] = m[n.학생ID] || []).push(n); });
  Object.keys(m).forEach(function (k) { m[k].sort(function (a, b) { return (a.날짜 || '') < (b.날짜 || '') ? 1 : -1; }); });
  return m;
}
function oneLine(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }
/** 학생 간단 정보 한 줄: 학교 · 생일 · 보호자 */
function stuBrief(s) {
  var b = String(s.생년월일 || ''), bd = /^\d{4}-\d{2}-\d{2}/.test(b) ? '생일 ' + (+b.slice(5, 7)) + '/' + (+b.slice(8, 10)) + (isLunar(s) ? '(음)' : '') : b ? '생일 ' + b : '';
  return [s.학교, bd, s.보호자 ? '보호자 ' + s.보호자 : ''].filter(Boolean).join(' · ');
}
/** 최근 면담 미리보기 (누르면 크게) */
function notePrev(s, nb) {
  var n = (nb[s.ID] || [])[0]; if (!n) return '';
  return '<button class="nprev" onclick="event.stopPropagation();noteModal(\'' + s.ID + '\')">' + ic('chat') + '<span><em>' + shortD(n.날짜) + ' ' + esc(n.유형 || '') + '</em>' + esc(oneLine(n.내용)) + '</span></button>';
}
/** 크게 보기: 학생 정보 + 최근 면담 전체 */
function noteModal(id) {
  if (!CACHE.notes) { call('getNotes', { limit: 120 }).then(function (d) { CACHE.notes = d; noteModal(id); }); return; }
  var s = stuById(id) || {}, list = notesBy()[id] || [], n = list[0];
  var info = [s.반 ? cN(s.반) : '', s.상태 && s.상태 !== '재적' ? s.상태 : '', stuBrief(s)].filter(Boolean).join(' · ');
  modal('<h2>' + esc(s.이름 || '') + ' <span class="muted" style="font-size:.85rem">최근 면담</span></h2>' +
    (info ? '<p class="muted" style="margin:.1rem 0 0">' + esc(info) + '</p>' : '') +
    (s.특이사항 ? '<div class="hint pre" style="margin-top:.5rem">' + esc(s.특이사항) + '</div>' : '') +
    (n ? '<div class="muted" style="margin-top:.8rem"><b>' + esc(fmtD(n.날짜)) + '</b> · <span class="badge">' + esc(n.유형) + '</span>' + (n.교사 ? ' · ' + esc(personOf(n.교사) ? callName(n.교사) : n.교사) : '') + (n.장소 ? ' · ' + esc(n.장소) : '') + '</div><div class="nbig">' + esc(n.내용) + '</div>'
      : '<p class="muted" style="margin-top:.8rem">아직 면담 기록이 없어요</p>') +
    (list.length > 1 ? '<p class="muted" style="margin:0 0 .4rem">지난 기록 ' + (list.length - 1) + '개는 학생 정보에서 볼 수 있어요</p>' : '') +
    '<div class="row"><button class="btn light" onclick="closeModal();go(\'student\',{id:\'' + id + '\'})">학생 정보 · 전체 기록</button><button class="btn" onclick="closeModal();noteForm(\'' + id + '\')">면담 기록하기</button></div>');
}
VIEWS.notes = function (p) {
  if (!S.params._data) { callLive('getNotes', { limit: 120 }, function (d) { S.params._data = d; CACHE.notes = d; render(); }); return topbar('면담 기록') + '<div class="empty load">불러오는 중…</div>'; }
  if (!CACHE.notes) CACHE.notes = S.params._data;
  // 반별로 나누고, 학생마다 가장 최근 면담 하나만 (지난 기록은 학생 정보에서)
  var cls = p.cls || homeClass() || '전체', nb = notesBy(), all = classNames();
  var chips = ['전체'].concat(all).map(function (c) { return '<button class="chip ' + (c === cls ? 'on' : '') + '" onclick="S.params.cls=\'' + c + '\';render()">' + (c === '전체' ? c : cN(c)) + '</button>'; }).join('');
  var show = cls === '전체' ? all : [cls];
  var html = show.map(function (c) {
    var mem = students().filter(function (s) { return s.반 === c && (s.상태 === '재적' || nb[s.ID]); });
    var has = mem.filter(function (s) { return nb[s.ID]; }).sort(function (a, b) { return nb[a.ID][0].날짜 < nb[b.ID][0].날짜 ? 1 : -1; });
    var none = mem.filter(function (s) { return !nb[s.ID] && s.상태 === '재적'; });
    var t = (S.boot.classes.filter(function (x) { return x.반 === c; })[0] || {}).담임교사 || '';
    return '<div class="ncls"><h3>' + cN(c) + '</h3><span class="muted">' + esc(t) + (t ? ' · ' : '') + '면담 ' + has.length + ' / ' + mem.length + '명</span></div>' +
      has.map(function (s) {
        var n = nb[s.ID][0], more = nb[s.ID].length - 1;
        return '<button class="nrow" onclick="noteModal(\'' + s.ID + '\')"><div class="nr-h"><b>' + esc(s.이름) + '</b><span class="muted">' + esc(shortD(n.날짜)) + ' · ' + esc(n.유형 || '') + (n.교사 ? ' · ' + esc(n.교사) : '') + (more ? ' · 지난 기록 ' + more + '개' : '') + '</span></div>' +
          '<div class="nr-t">' + esc(oneLine(n.내용)) + '</div></button>';
      }).join('') +
      (none.length ? '<p class="nnone">아직 면담 기록 없음: ' + none.map(function (s) { return '<a href="javascript:void 0" onclick="noteForm(\'' + s.ID + '\')">' + esc(s.이름) + '</a>'; }).join(', ') + '</p>' : '');
  }).join('');
  return topbar('면담 기록') + '<button class="btn" style="margin-top:.8rem" onclick="noteForm()">+ 새 면담 기록하기</button>' + (canAdm() ? '<div style="margin-top:.5rem;text-align:right">' + optBtn('면담종류') + '</div>' : '') +
    '<div class="chips">' + chips + '</div><p class="muted" style="margin:0">학생마다 가장 최근 면담만 보여요 · 누르면 크게 볼 수 있어요</p>' + (html || '<div class="empty">기록이 없어요</div>');
};
var NF = {};
function noteForm(sid) {
  NF = { sid: sid || '', cls: sid ? stuById(sid).반 : myClass(), type: opt('면담종류')[0] };
  drawNoteForm();
}
function drawNoteForm() {
  var keep = $('nt_c') ? { c: $('nt_c').value, d: $('nt_d').value, pl: $('nt_p').value } : { c: '', d: todayStr(), pl: '' };
  var picked = NF.sid ? stuById(NF.sid) : null;
  var who;
  if (picked) {
    who = '<div class="list-item"><span class="grow"><b>' + esc(picked.이름) + '</b> <span class="muted">' + cN(picked.반) + '</span></span><button class="btn light small" onclick="NF.sid=\'\';drawNoteForm()">바꾸기</button></div>';
  } else {
    who = '<div class="chips">' + classNames().map(function (c) { return '<button class="chip ' + (c === NF.cls ? 'on' : '') + '" onclick="NF.cls=\'' + c + '\';drawNoteForm()">' + cN(c) + '</button>'; }).join('') + '</div>' +
      '<div class="chips wrap">' + students().filter(function (s) { return s.반 === NF.cls; }).map(function (s) {
        return '<button class="chip" onclick="NF.sid=\'' + s.ID + '\';drawNoteForm()">' + esc(s.이름) + '</button>';
      }).join('') + '</div>';
  }
  var on = MD.on;
  modal('<h2>면담 기록하기</h2><label>누구를 만났나요?</label>' + who +
    '<label>어떻게 만났나요?</label><div class="chips wrap">' + opt('면담종류').map(function (t) {
      return '<button class="chip ' + (t === NF.type ? 'on' : '') + '" onclick="NF.type=\'' + esc(t) + '\';drawNoteForm()">' + esc(t) + '</button>';
    }).join('') + '</div>' +
    '<div class="row"><div><label>날짜</label><input id="nt_d" type="date" value="' + esc(keep.d) + '"></div><div><label>장소</label><input id="nt_p" placeholder="예) 카페"></div></div>' +
    '<label>내용</label><textarea id="nt_c" placeholder="나눈 이야기, 기도제목 등"></textarea>' +
    '<div class="hint">키보드의 마이크 버튼을 누르면 말로 입력할 수 있어요</div>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveNote()">저장</button>');
  $('nt_c').value = keep.c; $('nt_p').value = keep.pl;
  if (on) { MD.on = 1; var mo = $('md_of'); if (mo) mo.remove(); mdSave(); }   // 사람 · 종류를 바꿔도 쓰던 글은 그대로
}
function saveNote() {
  if (!$('nt_c')) return;   // 두 번 눌림
  var s = NF.sid ? stuById(NF.sid) : null, c = $('nt_c').value.trim();
  if (!s) { toast('학생을 골라 주세요'); return; }
  if (!c) { toast('내용을 써 주세요'); return; }
  var note = { 날짜: $('nt_d').value, 학생ID: s.ID, 이름: s.이름, 반: s.반, 유형: NF.type, 교사: S.user, 장소: $('nt_p').value.trim(), 내용: c };
  enqueue('saveNote', note);
  if (CACHE.notes) CACHE.notes.unshift(note);
  if (CACHE['student:' + s.ID]) CACHE['student:' + s.ID].notes.unshift(note);
  if (S.view === 'notes' && S.params._data && S.params._data !== CACHE.notes) S.params._data.unshift(note);
  if (S.view === 'student' && S.params._data && S.params._data !== CACHE['student:' + s.ID]) S.params._data.notes.unshift(note);
  closeModal(); render(); toast('기록했어요');
}

/* ---------- 통계 ---------- */
VIEWS.stats = function (p) {
  if (!S.params._data) { callLive('getStats', {}, function (d) { S.params._data = d; render(); }); return topbar('출석 통계') + '<div class="empty">계산하는 중…</div>'; }
  var d = S.params._data, tab = p.t || '한눈에', all = p.per === '전체', f4 = p.per === '4';
  // 예전에 받아 둔 자료(전체 기간 숫자 없음)면 새로 받기
  if (d.r4Weeks === undefined && !S.params._re) { S.params._re = 1; call('getStats', {}, 'silent').then(function (nd) { CACHE.stats = nd; if (S.view === 'stats') { S.params._data = nd; render(); } }); }
  var allN = d.allWeeks || d.weekly.length, nW = all ? allN : f4 ? (d.r4Weeks || 0) : d.recentWeeks;
  var w = all ? d.weekly : d.weekly.slice(f4 ? -4 : -12), last = d.weekly[d.weekly.length - 1] || { 합계: 0, 반별: {} }, prev = d.weekly[d.weekly.length - 2];
  var max = Math.max.apply(null, w.map(function (x) { return x.합계; }).concat([1]));
  var avg = w.length ? Math.round(w.reduce(function (a, x) { return a + x.합계; }, 0) / w.length) : 0;
  var top = w.reduce(function (m, x) { return !m || x.합계 > m.합계 ? x : m; }, null);
  var diff = prev ? last.합계 - prev.합계 : 0;
  var cnt = function (s) { return all ? (s.전체 || 0) : f4 ? (s.최근4주 || 0) : s.최근12주; };
  var perL = all ? '전체 ' + allN + '주' : f4 ? '최근 ' + nW + '주' : '최근 ' + d.recentWeeks + '주';
  var careN = d.needCare.length;
  var tabs = ptabs('t', [['한눈에', '한눈에'], ['반별', '반별 · 학생별'], ['연락', '연락 필요', careN, 1]], tab);
  var per = '<div class="chips">' + [['4', '최근 4주'], ['', '최근 12주'], ['전체', '전체 ' + allN + '주']].map(function (x) {
    return '<button class="chip ' + ((p.per || '') === x[0] ? 'on' : '') + '" onclick="S.params.per=\'' + x[0] + '\';render()">' + x[1] + '</button>';
  }).join('') + '</div>';
  var body = '';
  if (tab === '반별') {
    body = per + '<p class="muted" style="margin:0 0 .3rem">반을 누르면 그 반 학생별 출석이 바로 아래에 펼쳐져요</p>' +
      d.classes.filter(function (c) { return CLS_RE.test(c.반); }).map(function (c) {
        var rate = all ? (c.전체출석률 || 0) : f4 ? (c.출석률4 || 0) : c.평균출석률, open = p.c === c.반;
        var item = '<button class="list-item" onclick="S.params.c=' + (open ? 'null' : '\'' + c.반 + '\'') + ';render()" style="display:block;width:100%"><div style="display:flex;justify-content:space-between"><b>' + cN(c.반) + ' <span class="muted" style="font-weight:600">' + (open ? '▲ 접기' : '▼ 학생별') + '</span></b>' +
          '<span><b>' + (last.반별[c.반] || 0) + '명</b> <span class="muted">/ 재적 ' + c.재적 + '</span></span></div>' +
          '<div class="meter"><i style="width:' + rate + '%"></i></div><div class="muted">' + perL + ' 평균 출석률 ' + rate + '%</div></button>';
        if (!open) return item;
        return item + '<div class="card" style="margin-top:-.2rem">' + d.perStudent.filter(function (s) { return s.반 === c.반; })
          .sort(function (a, b) { return cnt(b) - cnt(a); }).map(function (s) {
            var pct = nW ? Math.round(cnt(s) / nW * 100) : 0;
            return '<div style="margin:.6rem 0" onclick="go(\'student\',{id:\'' + s.ID + '\'})"><div style="display:flex;justify-content:space-between"><b>' + esc(s.이름) + '</b><span>' + cnt(s) + '/' + nW + '주</span></div><div class="meter"><i style="width:' + pct + '%;background:' + (pct >= 70 ? 'var(--ok)' : pct >= 30 ? 'var(--pri)' : 'var(--no)') + '"></i></div></div>';
          }).join('') + '</div>';
      }).join('') +
      '<button class="btn light" style="margin-top:.6rem" onclick="go(\'sheet\',{per:\'' + (all ? '올해' : f4 ? '4주' : '12주') + '\'})">' + ic('grid') + ' 날짜별 O · X 표로 보기 (출석부)</button>';
  } else if (tab === '연락') {
    body = '<p class="muted" style="margin:.2rem 0 .3rem">3주 이상 출석하지 못한 재적 학생이에요 · 이름을 누르면 학생 정보</p>' + (d.needCare.slice(0, 30).map(function (s) {
      return '<div class="list-item"><div class="grow" onclick="go(\'student\',{id:\'' + s.ID + '\'})"><b>' + esc(s.이름) + '</b> <span class="muted">' + cN(s.반) + '</span><br><span class="badge w">' + s.결석주수 + '주째 못 나옴</span> <span class="muted">마지막 ' + shortD(s.최근출석) + '</span></div>' +
        (s.연락처 ? '<a class="call" href="tel:' + tel(s.연락처) + '">' + ic('phone') + '전화</a>' : '') + '</div>';
    }).join('') || '<div class="empty">모두 잘 나오고 있어요</div>');
  } else {
    var many = w.length > 12;
    var bars = w.map(function (x) { return '<div class="b"><span>' + x.합계 + '</span><i style="height:' + Math.round(x.합계 / max * 100) + '%"></i><em>' + shortD(x.날짜) + '</em></div>'; }).join('');
    if (many) setTimeout(function () { var el = $('barwrap'); if (el) el.scrollLeft = el.scrollWidth; }, 0);
    body = per +
      '<div class="stat-big"><div><b>' + last.합계 + '</b><span>최근 주일 출석</span></div><div><b class="' + (diff >= 0 ? 'g' : 'r') + '">' + (diff >= 0 ? '+' : '') + diff + '</b><span>전주 대비</span></div><div><b>' + avg + '</b><span>' + (all ? '전체 평균' : f4 ? '4주 평균' : '12주 평균') + '</span></div></div>' +
      '<div class="card"><h3>주일별 출석 인원 <span class="muted" style="font-size:.8rem">' + (all ? '전체 ' + w.length + '주' + (many ? ' · 옆으로 밀어 보기' : '') : f4 ? '최근 4주' : '최근 12주') + '</span></h3>' +
      (many ? '<div class="barwrap" id="barwrap"><div class="bars" style="width:' + (w.length * 34) + 'px">' + bars + '</div></div>' : '<div class="bars">' + bars + '</div>') +
      (all && top ? '<p class="muted" style="margin:.4rem 0 0">가장 많이 온 날: <b>' + shortD(top.날짜) + ' ' + top.합계 + '명</b></p>' : '') + '</div>' +
      '<div class="jumps">' +
      '<button onclick="S.params.t=\'반별\';render()">' + ic('chart') + '<span><b>반별 · 학생별 출석</b><small>반마다 출석률, 누르면 학생별</small></span>' + ic('arrow') + '</button>' +
      '<button onclick="S.params.t=\'연락\';render()">' + ic('phone') + '<span><b>연락이 필요한 친구 ' + careN + '명</b><small>3주 이상 못 나온 학생</small></span>' + ic('arrow') + '</button>' +
      '<button onclick="go(\'sheet\')">' + ic('grid') + '<span><b>출석부 전체표</b><small>날짜별 O · X 한눈에</small></span>' + ic('arrow') + '</button></div>';
  }
  return topbar('출석 통계') +
    '<p class="muted" style="margin:.7rem 0 0">' + (d.lastDate ? fmtD(d.lastDate) + ' 기준' : '아직 출석 기록이 없어요') + ' · 재적 ' + d.totalActive + '명</p>' + tabs + body;
};
/** 보기 방식 (자세히 / 이름만) · 이 폰에만 기억 */
function vmode(k) { return store('hs_vm_' + k) === 'name' ? 'name' : 'full'; }
function vmodeBar(k, label) {
  var m = vmode(k);
  return '<div class="vbar">' + (label ? '<span>' + label + '</span>' : '') + '<div class="vmode">' + [['full', '자세히'], ['name', '이름만']].map(function (x) {
    return '<button class="' + (m === x[0] ? 'on' : '') + '" onclick="store(\'hs_vm_' + k + '\',\'' + x[0] + '\');render()">' + x[1] + '</button>';
  }).join('') + '</div></div>';
}
/** 교사 출석 통계에서 뺄 분: 교역자(목사 · 전도사 등)와 '출석 통계 빼기' 체크한 분 */
function tNoStat(t) { return !!(t.보기 || t.제외 || /교역자|목사|전도사|강도사/.test((t.역할 || '') + ' ' + (t.직분 || ''))); }
/** 화면 위 탭: 아래에 숨은 기능도 한눈에 보이게. items = [[값, 이름, 숫자(선택)]] */
function ptabs(key, items, cur) {
  return '<div class="ptabs noprint" role="tablist">' + items.map(function (it) {
    return '<button role="tab" class="' + (it[0] === cur ? 'on' : '') + '" onclick="S.params.' + key + '=\'' + it[0] + '\';window.scrollTo(0,0);render()">' + it[1] + (it[2] ? '<i' + (it[3] ? ' class="w"' : '') + '>' + it[2] + '</i>' : '') + '</button>';
  }).join('') + '</div>';
}
/** 홈 메뉴 묶음으로 바로 내려가기 */
function mJump(i) { var g = $('mg' + i); if (!g) return; var hd = document.querySelector('.hd'); window.scrollTo({ top: g.getBoundingClientRect().top + window.scrollY - (hd ? hd.offsetHeight : 0) - 8, behavior: 'smooth' }); }

/* ---------- 출석부 전체표 (PC에서 넓게) ---------- */
/** 저장했지만 아직 서버로 보내는 중인 출석을 출석부 자료에 얹음 (저장하자마자 열어도 빠지지 않게) */
function sheetPending(rows, ops, from, to) {
  var L = rows.slice(), at = {}; L.forEach(function (r, i) { at[r[1] + '|' + r[0]] = i; });
  ops.forEach(function (o) {
    if (o.action !== 'saveAttendance' || o.p.date < from || o.p.date.slice(0, 10) > to) return;
    o.p.records.forEach(function (r) {
      var k = r.학생ID + '|' + o.p.date, v = [o.p.date, r.학생ID, r.상태, r.사유 || ''];
      if (at[k] === undefined) { at[k] = L.length; L.push(v); } else L[at[k]] = v;
    });
  });
  return L;
}
/** 다른 선생님이 그사이 추가한 날도 출석부에 보이게 조용히 새로 받음 */
function sheetDays(P) {
  call('getTab', { tab: '특별출석' }, 'silent').then(function (L) {
    if (!S.boot || S.params !== P || !Array.isArray(L)) return;
    var ch = JSON.stringify(L) !== JSON.stringify(S.boot.attDays || []);
    S.boot.attDays = L.slice();
    if (ch) { saveSnapSoon(); if (P._data) render(); }
  }).catch(function () {});
}
/** 출석부 끝 주일: 지난 해를 보고 있으면 그 해 마지막 주일, 아니면 지난 주일 */
function sheetLast() { var y = viewYear(); return y < todayStr().slice(0, 4) ? lastSundayOf(y) : lastSunday(); }
function sheetRange(per) {
  var y = +viewYear(), last = sheetLast();
  return { from: per === '4주' ? addDays(last, -21) : per === '12주' ? addDays(last, -77) : per === '올해' ? y + '-01-01' : (y - 1) + '-01-01', to: (per === '작년' ? y - 1 : y) + '-12-31' };
}
VIEWS.sheet = function (p) {
  var per = p.per || '4주', cls = p.cls || '전체', y = +viewYear(), oldY = function (d) { return d.slice(0, 4) < String(y); };
  var head = topbar('출석부') +
    '<div class="chips">' + ['4주', '12주', '올해', '작년'].map(function (x) {
      return '<button class="chip ' + (x === per ? 'on' : '') + '" onclick="go(\'sheet\',{per:\'' + x + '\',cls:\'' + cls + '\'},true)">' + (x === '4주' ? '최근 4주' : x === '12주' ? '최근 12주' : x === '올해' ? y + '년' : (y - 1) + '년') + '</button>';
    }).join('') + '<span style="width:.6rem"></span>' + ['전체'].concat(classNames()).map(function (c) {
      return '<button class="chip ' + (c === cls ? 'on' : '') + '" onclick="S.params.cls=\'' + c + '\';render()">' + (c === '전체' ? '전체 반' : cN(c)) + '</button>';
    }).join('') + '</div>';
  var rg = sheetRange(per), from = rg.from;
  if (!S.params._data) {
    var to = rg.to, P = S.params, pend = OUT.q.slice();
    callLive('getAttendanceRange', rg, function (d) { P._data = sheetPending(d, pend.concat(OUT.q), from, to); if (S.params === P) render(); });
    sheetDays(P);
    return head + '<div class="empty load">불러오는 중…</div>';
  }
  var recs = S.params._data, dates = {}, map = {}, has = {};
  recs.forEach(function (r) { dates[r[0]] = 1; map[r[1] + '|' + r[0]] = r; has[r[1]] = 1; });
  var dl0 = Object.keys(dates).sort();
  // [다른 날 출석]으로 추가한 날은 아직 출석을 안 넣었어도 (다가올 날도) 칸을 만듦
  attDays().forEach(function (x) { if (x.날짜 >= from && (per !== '작년' || x.날짜.slice(0, 4) === String(y - 1)) && (per !== '올해' || x.날짜.slice(0, 4) === String(y))) dates[x.날짜] = 1; });
  if (!Object.keys(dates).length) return head + '<div class="empty">이 기간에는 출석 기록이 없어요</div>';
  // 기록이 하나도 없는 주일도 칸을 만들어 둠 (첫 기록 주일 ~ 지난 주일) → 통째로 빠진 주도 보이게
  var lastS = per === '작년' ? lastSundayOf(y - 1) : sheetLast(), sd = parseD(dl0[0] || todayStr());
  sd.setDate(sd.getDate() + (7 - sd.getDay()) % 7);
  for (var dd = ymd(sd); dl0.length && dd <= lastS && dd < todayStr(); dd = addDays(dd, 7)) dates[dd] = 1;
  var dl = Object.keys(dates).sort();
  var order = classNames();
  var list = students().filter(function (s) { return (cls === '전체' || s.반 === cls) && (s.상태 === '재적' || has[s.ID]); })
    .sort(function (a, b) { return order.indexOf(a.반) - order.indexOf(b.반); });
  // 반 · 날짜별로 기록이 하나도 없으면 = 출석을 안 넣은 날 (누락)
  var clsHas = {}, clsIn = {};
  list.forEach(function (s) { clsIn[s.반] = 1; dl.forEach(function (d) { if (map[s.ID + '|' + d]) clsHas[s.반 + '|' + d] = 1; }); });
  var tdy = todayStr(), miss = function (c, d) { return d < tdy && d.length === 10 && !oldY(d) && parseD(d).getDay() === 0 && !clsHas[c + '|' + d]; };   // 오늘(아직 넣는 중)과 주일 아닌 날은 빼고
  var missL = [], missD = {};
  dl.forEach(function (d) {
    var cs = order.filter(function (c) { return clsIn[c] && miss(c, d); });
    if (cs.length) { missD[d] = 1; missL.push('<b>' + shortD(d) + '</b> ' + cs.map(function (c) { return cN(c); }).join(' · ')); }
  });
  var tot = dl.map(function () { return 0; });
  var curCls = '', body = '', nb = notesBy();
  list.forEach(function (s) {
    if (cls === '전체' && s.반 !== curCls) {
      curCls = s.반;
      body += '<tr class="grp"><td class="c1">' + esc(s.반) + '</td><td class="c2">' + cN(s.반) + '</td>' +
        dl.map(function (d) { return miss(s.반, d) ? '<td class="ms">누락</td>' : '<td></td>'; }).join('') + '<td colspan="2"></td></tr>';
    }
    var cnt = 0, days = 0;
    var cells = dl.map(function (d, i) {
      var r = map[s.ID + '|' + d], sp = !!attDayOf(d) || d.length > 10 || (oldY(d) && parseD(d).getDay() !== 0);
      if (miss(s.반, d)) return '<td class="ms" title="이 반은 이날 출석을 안 넣었어요">?</td>';
      if (!sp && (r || !oldY(d))) days++;   // 지난해에 명단에 없던 학생(새 고1)은 그 주를 세지 않음
      if (!r) return '<td' + (sp ? ' class="xdc"' : '') + '></td>';
      var t = r[3] ? ' title="' + esc(r[3]) + '"' : '';
      if (r[2] === '출석') { if (!sp) cnt++; tot[i]++; return '<td class="o' + (sp ? ' xdc' : '') + '"' + t + '>O</td>'; }
      return '<td class="x"' + t + '>' + (r[3] ? '·' : '') + '</td>';
    }).join('');
    body += '<tr class="clk" onclick="go(\'student\',{id:\'' + s.ID + '\'})"><td class="c1">' + esc(s.반) + '</td><td class="c2">' + esc(s.이름) + (s.상태 !== '재적' ? ' <span class="muted">(' + esc(s.상태) + ')</span>' : '') +
      ((nb[s.ID] || []).length ? '<button class="nbtn" title="최근 면담" onclick="event.stopPropagation();noteModal(\'' + s.ID + '\')">' + ic('chat') + '</button>' : '') + '</td>' + cells +
      '<td><b>' + cnt + '</b></td><td>' + (days ? Math.round(cnt / days * 100) + '%' : '-') + '</td></tr>';
  });
  var thead = '<tr><th class="c1">반</th><th class="c2">이름</th>' + dl.map(function (d) { var sp = attDayOf(d); return '<th' + (missD[d] ? ' class="ms" title="출석을 안 넣은 반이 있어요"' : sp ? ' class="xdc" title="' + esc(sp.이름) + ' (출석률에는 안 넣음)"' : '') + '>' + shortD(d) + (missD[d] ? ' ⚠' : sp ? '<small>' + esc(String(sp.이름 || '').slice(0, 4)) + (isFutureDay(d) ? ' 예정' : '') + '</small>' : '') + '</th>'; }).join('') + '<th>출석</th><th>출석률</th></tr>';
  var tfoot = '<tr><td class="c1"></td><td class="c2">출석 합계</td>' + tot.map(function (n) { return '<td>' + n + '</td>'; }).join('') + '<td colspan="2">' + list.length + '명</td></tr>';
  var ab = dsg() === 'classic' ? '빈 칸' : '빨간 칸';
  return head + '<details class="lgd"><summary>O 출석 · ' + ab + ' 결석 · <span class="lg-ms"></span> ? 안 넣음 <u>설명 더 보기</u></summary><ul><li>' + ab + '에 · 이 있으면 결석 이유가 있어요. 이름을 누르면 학생 정보에서 볼 수 있어요</li><li>? 는 그 반이 그날 출석을 아직 안 넣은 칸이에요</li><li>보라 칸은 다른 날 · 모임 출석이고, 출석률에는 넣지 않아요</li><li>말풍선을 누르면 최근 면담이 보여요</li></ul></details>' +
    (missL.length ? '<div class="missbox">⚠ <b>출석을 안 넣은 주일 ' + missL.length + '번</b> (반 전체가 비어 있어요 · 출석률에서는 빼고 셈)<br>' + missL.join('<br>') + '</div>' : '') +
    (isWide() ? '' : '<div class="hint">PC나 태블릿에서 [PC 넓게 보기]로 보면 한눈에 보여요. 휴대폰에서는 옆으로 밀어서 보세요.</div>') +
    '<div class="tblwrap"><table class="tbl"><thead>' + thead + '</thead><tbody>' + body + '</tbody><tfoot>' + tfoot + '</tfoot></table></div>';
};

/* ========================= 교회력 (예장통합) =========================
   대림절 → 성탄절 → 주현절 → 사순절 → 부활절 → 성령강림절 → 성령강림절 후 → 그리스도 왕 주일
   + 한국 교회 특별 주일 (신년 · 어린이 · 어버이 · 맥추감사 · 세계성찬 · 종교개혁 · 추수감사 · 성서) */
var LC_COLOR = { 보라: '#6b3fa0', 흰색: '#c9a227', 녹색: '#2f8f4e', 빨강: '#c62828' };
var LC = {
  대림절: { color: '보라', en: 'ADVENT', 짧게: '오신 예수님을 기억하고 다시 오실 예수님을 기다리는 4주예요. 교회력은 대림절로 새해를 시작해요.',
    역사: '대림절(待臨節)은 "오심을 기다린다"는 뜻이에요(라틴어 Adventus = 오심). 4~6세기 갈리아와 스페인 교회에서 성탄을 준비하는 기간으로 시작되었고, 6세기 무렵 로마 교회에서 성탄 전 네 주일로 자리 잡았어요. 그래서 교회의 한 해는 1월이 아니라 대림절 첫째 주일에 시작해요.',
    성경: '이사야는 "한 아기가 우리에게 났고"(사 9:6), "광야에서 여호와의 길을 예비하라"(사 40:3)고 메시아를 약속했어요. 세례 요한은 회개를 외치며 주님의 길을 준비했고(마 3:1-3), 예수님은 "깨어 있으라 어느 날에 너희 주가 임할는지 너희가 알지 못함이니라"(마 24:42)고 하셨어요.',
    신학: '대림절은 두 번의 오심을 함께 바라봐요. 이미 아기로 오신 예수님(성육신)을 감사하고, 영광 중에 다시 오실 예수님(재림)을 기다려요. 하나님 나라는 "이미" 시작되었지만 "아직" 완성되지 않았기에, 기다림은 가만히 있는 것이 아니라 회개하고 소망하며 준비하는 믿음이에요.',
    실천: '대림절 초를 한 주에 하나씩 밝히며 기다림을 새겨요. 성탄 선물 목록보다 먼저, 내 마음에서 예수님을 맞을 자리를 비워 두는 한 가지를 정해 봐요.' },
  성탄절: { color: '흰색', en: 'CHRISTMAS', 짧게: '하나님이 사람이 되어 우리에게 오셨어요. 12월 25일부터 1월 5일까지 12일 동안 성탄의 기쁨을 이어 가요.',
    역사: '12월 25일에 성탄을 기념한 가장 이른 기록은 336년 로마의 교회 달력이에요. 이후 동방과 서방 교회로 퍼졌고, 성탄절부터 주현절 전날(1월 5일)까지를 "성탄 12일"로 지켜 왔어요.',
    성경: '목자들에게 "오늘 다윗의 동네에 너희를 위하여 구주가 나셨으니"(눅 2:11)라는 소식이 전해졌어요. 요한은 "말씀이 육신이 되어 우리 가운데 거하시매"(요 1:14)라고 고백해요.',
    신학: '성탄의 핵심은 성육신이에요. 영원하신 하나님의 아들이 참 사람이 되셨지만 참 하나님이심을 잃지 않으셨어요. 하나님이 멀리서 구경하지 않으시고 우리 삶 한가운데로 들어오셨기에, 십자가와 부활로 우리를 구원하실 수 있었어요.',
    실천: '가장 낮은 곳에 오신 예수님처럼, 이번 성탄에는 외롭거나 소외된 친구 한 명에게 먼저 기쁜 소식을 나눠 봐요.' },
  주현절: { color: '흰색', en: 'EPIPHANY', 짧게: '예수님이 온 세상의 빛으로 나타나신 것을 기념해요. 동방 박사의 경배, 예수님의 세례, 가나의 첫 표적을 묵상해요.',
    역사: '주현절(主顯節, Epiphany = 나타나심)은 1월 6일이에요. 3세기 무렵 동방 교회에서 시작된, 성탄절보다도 오래된 절기예요. 서방 교회는 동방 박사들의 경배를, 동방 교회는 예수님의 세례를 중심으로 지켜 왔어요. 주현절 후 첫 주일은 주님 수세주일, 사순절 직전 주일은 산상변모주일이에요.',
    성경: '이방인인 동방 박사들이 별을 따라와 아기 예수께 경배했어요(마 2:1-12). 요단강에서 세례받으실 때 "이는 내 사랑하는 아들이요"라는 음성이 들렸고(마 3:17), 가나 혼인 잔치에서 첫 표적으로 영광을 나타내셨어요(요 2:11).',
    신학: '예수님은 이스라엘만이 아니라 모든 민족의 구주이세요. 주현절은 복음이 온 세상을 향한다는 선교의 절기이고, 우리도 세상에 그 빛을 비추는 사람으로 부르심을 받았다는 것을 기억하게 해요(마 5:14).',
    실천: '박사들이 가장 귀한 것을 드렸듯, 이번 주 나의 시간이나 재능 하나를 예수님께 드리고, 아직 예수님을 모르는 친구를 위해 이름을 불러 기도해 봐요.' },
  사순절: { color: '보라', en: 'LENT', 짧게: '부활절 전 40일(주일 제외), 예수님의 고난과 십자가를 묵상하며 회개하고 절제하는 기간이에요.',
    역사: '초대교회는 부활절에 세례를 베풀었고, 세례받을 사람들이 금식과 기도로 준비하던 기간이 사순절이 되었어요. 4세기 무렵 40일로 자리 잡았고, 재의 수요일에 시작해 종려주일과 고난주간을 지나 부활절 전날에 끝나요. 주일은 "작은 부활절"이라 40일에 세지 않아요.',
    성경: '예수님은 광야에서 40일 금식하시며 시험을 이기셨어요(마 4:1-11). 모세와 엘리야의 40일도 하나님을 만나는 준비의 시간이었어요. 예수님은 "누구든지 나를 따라오려거든 자기를 부인하고 자기 십자가를 지고 나를 따를 것이니라"(마 16:24)고 하셨어요.',
    신학: '사순절의 금식과 절제는 구원을 얻기 위한 공로가 아니라, 이미 받은 은혜에 대한 응답이에요(개혁교회의 강조). 십자가에서 나를 대신해 죽으신 사랑 앞에서 죄를 돌아보고, 자기 중심의 삶을 내려놓는 훈련이에요.',
    실천: '하루 30분 휴대폰 줄이기, 간식 하나 참기 같은 작은 절제를 정하고, 그 시간과 돈을 기도와 이웃 사랑에 써 봐요.' },
  고난주간: { color: '보라', en: 'HOLY WEEK', 짧게: '종려주일부터 부활절 전날까지, 예루살렘에 들어가신 예수님의 마지막 한 주와 십자가를 따라가요.',
    역사: '4세기 예루살렘 교회는 예수님의 마지막 한 주를 날마다 그 장소를 따라 걸으며 기념했어요. 이 전통이 퍼져 종려주일 · 성목요일(성찬 제정) · 성금요일(십자가) · 성토요일로 이어지는 고난주간이 되었어요.',
    성경: '사람들은 종려나무 가지를 들고 "호산나"를 외치며 예수님을 맞았지만(요 12:13), 며칠 뒤 같은 무리가 "십자가에 못 박으라"고 외쳤어요. 예수님은 마지막 만찬에서 떡과 잔을 나누시고(눅 22:19-20), 십자가에서 "다 이루었다"(요 19:30) 하셨어요.',
    신학: '예수님은 정치적 왕이 아니라 겸손히 나귀를 타신 평화의 왕이세요(슥 9:9). 십자가는 실패가 아니라, 죄 없으신 분이 우리 죄를 대신 지신 하나님의 구원 계획의 중심이에요.',
    실천: '이번 주에는 매일 복음서의 고난 이야기를 한 장씩 읽고, 금요일에는 십자가 앞에서 내 죄를 고백하는 기도를 드려 봐요.' },
  부활절: { color: '흰색', en: 'EASTER', 짧게: '죽음을 이기고 살아나신 예수님을 기뻐하는 교회력의 가장 큰 절기예요. 성령강림주일까지 50일 동안 이어져요.',
    역사: '부활절은 교회의 가장 오래되고 중요한 절기예요. 날짜를 두고 논쟁이 있었는데, 325년 니케아 공의회 무렵부터 "춘분 뒤 첫 보름달 다음 주일"로 지키게 되어 해마다 날짜가 바뀌어요. 부활절부터 50일을 기쁨의 절기로 지키고, 40일째에 승천을 기념해요.',
    성경: '천사는 "그가 여기 계시지 않고 그가 말씀하시던 대로 살아나셨느니라"(마 28:6)고 전했어요. 바울은 "그리스도께서 죽은 자 가운데서 다시 살아나사 잠자는 자들의 첫 열매가 되셨도다"(고전 15:20)라고 고백해요. 예수님은 40일 동안 제자들에게 나타나신 뒤 하늘로 오르셨어요(행 1:3, 9).',
    신학: '부활은 예수님이 하나님의 아들이심을 확증하고, 죄와 죽음이 끝이 아님을 보여 줘요. 예수님을 믿는 사람도 새 생명으로 살고, 마지막 날 몸의 부활을 소망해요. 교회가 토요일이 아니라 일요일(주일)에 예배하는 것도 부활의 날이기 때문이에요.',
    실천: '"예수님이 살아 계시다면 오늘 내가 다르게 할 일은?" 하나를 정해 보고, 부활의 소식을 친구에게 한 문장으로 전해 봐요.' },
  성령강림절: { color: '빨강', en: 'PENTECOST', 짧게: '약속하신 성령님이 오셔서 교회가 태어난 날이에요. 성령의 불처럼 빨간색으로 지켜요.',
    역사: '오순절(五旬節)은 유월절 뒤 50일째 지키던 유대인의 칠칠절(맥추절)이에요. 그날 성령님이 오셨기에 교회는 부활절 뒤 50일째 주일을 성령강림주일로 지켜요. 그다음 주일은 삼위일체주일이에요.',
    성경: '제자들이 모여 있을 때 "불의 혀처럼 갈라지는 것"이 임하고 모두 성령의 충만함을 받아 여러 언어로 복음을 전했어요(행 2:1-4). 그날 3,000명이 세례를 받았어요(행 2:41).',
    신학: '성령님은 예수님이 약속하신 "또 다른 보혜사"(요 14:16)로, 우리를 예수님께 연결하시고 말씀을 깨닫게 하시며 교회를 세우세요. 성부 · 성자 · 성령 한 하나님(삼위일체)이 구원을 함께 이루신다는 것이 장로교 신앙고백의 중심이에요.',
    실천: '"성령님, 오늘 제가 만날 사람에게 예수님의 사랑을 보여 주게 해 주세요" 하고 아침마다 한 문장 기도로 하루를 시작해 봐요.' },
  성령강림절후: { color: '녹색', en: 'ORDINARY TIME', 짧게: '성령님과 함께 자라 가는 교회의 시간이에요. 자라나는 생명을 뜻하는 녹색으로 지켜요.',
    역사: '삼위일체주일 다음부터 그리스도 왕 주일까지, 교회력에서 가장 긴 반년이에요. 큰 절기가 없는 "평범한 시간"이지만, 예수님의 가르침과 사역을 따라 제자로 자라 가는 시간으로 지켜 왔어요. 이 기간에 예장통합 교회는 맥추감사 · 종교개혁 · 추수감사 주일과 여러 총회 제정주일을 지켜요.',
    성경: '"오직 우리 주 곧 구주 예수 그리스도의 은혜와 그를 아는 지식에서 자라 가라"(벧후 3:18). 성령의 열매는 사랑과 희락과 화평과 오래 참음과 자비와 양선과 충성과 온유와 절제예요(갈 5:22-23).',
    신학: '구원은 한순간의 사건이면서 평생 자라 가는 길이기도 해요(성화). 특별한 날만이 아니라 학교 · 집 · 친구 관계 같은 평범한 하루하루가 하나님을 예배하는 자리라는 것이 개혁교회의 강조예요.',
    실천: '이번 주 성령의 열매 아홉 가지 중 내게 가장 부족한 하나를 골라, 매일 한 번씩 의식하며 연습해 봐요.' },
  그리스도왕: { color: '흰색', en: 'CHRIST THE KING', 짧게: '교회력의 마지막 주일이에요. 온 세상의 참 왕이신 예수님을 고백하며 한 해를 마무리하고 대림절을 준비해요.',
    역사: '1925년에 처음 제정된 비교적 새로운 절기로, 이후 여러 개신교 교회도 교회력에 받아들여 대림절 바로 전 주일에 지켜요. 한 해 교회력을 "예수님이 왕이시다"는 고백으로 끝맺어요.',
    성경: '"그는 보이지 아니하는 하나님의 형상이시요 모든 피조물보다 먼저 나신 이시니"(골 1:15). "세상 나라가 우리 주와 그의 그리스도의 나라가 되어 그가 세세토록 왕 노릇 하시리로다"(계 11:15).',
    신학: '예수님의 왕권은 군림이 아니라 섬김과 십자가로 드러난 사랑의 다스림이에요. 성적 · 인기 · 돈이 아니라 예수님이 내 삶의 주인이시라는 고백이 신앙의 중심이에요.',
    실천: '올해를 돌아보며 내 삶에서 예수님보다 앞자리에 있던 것 하나를 적고, 다가오는 새 교회력에는 무엇을 바꿀지 기도해 봐요.' }
};
var LC_SP = {
  신년주일: { 짧게: '새해 첫 주일, 한 해를 하나님께 맡기며 시작해요.', 성경: '"너는 마음을 다하여 여호와를 신뢰하고 네 명철을 의지하지 말라"(잠 3:5)', 설명: '한국 교회는 새해 첫 주일을 신년주일로 지키며, 한 해의 계획과 소망을 하나님께 올려 드려요.' },
  어린이주일: { 짧게: '5월 첫 주일, 어린이를 축복하신 예수님을 기억해요.', 성경: '"어린 아이들이 내게 오는 것을 용납하고 금하지 말라"(막 10:14)', 설명: '한국 교회는 5월 첫 주일을 어린이주일로 지키며 다음 세대를 축복하고 신앙 교육을 다짐해요.' },
  어버이주일: { 짧게: '5월 둘째 주일, 부모님을 공경하라는 말씀을 새겨요.', 성경: '"네 부모를 공경하라 그리하면 … 네 생명이 길리라"(출 20:12)', 설명: '십계명 가운데 약속이 있는 첫 계명(엡 6:2)을 기억하며 부모님과 어르신께 감사를 표현하는 주일이에요.' },
  맥추감사주일: { 짧게: '7월 첫 주일, 한 해의 첫 열매(상반기)를 감사해요.', 성경: '"맥추절을 지키라 이는 네가 수고하여 밭에 뿌린 것의 첫 열매를 거둠이니라"(출 23:16)', 설명: '이스라엘은 밀 첫 수확 때 칠칠절(맥추절)을 지켰어요. 예장통합 교회는 7월 첫 주일을 맥추감사주일로 지키며 지난 반년의 은혜를 감사해요.' },
  종교개혁주일: { 짧게: '10월 마지막 주일, "오직 성경 · 오직 은혜 · 오직 믿음"을 새겨요.', 성경: '"오직 의인은 믿음으로 말미암아 살리라"(롬 1:17)', 설명: '1517년 10월 31일 루터가 95개 논제를 내걸며 종교개혁이 시작되었고, 칼뱅의 개혁 신앙은 장로교의 뿌리가 되었어요. "개혁된 교회는 계속 개혁되어야 한다"는 정신을 이어 가요.' },
  추수감사주일: { 짧게: '11월 셋째 주일, 한 해 거둔 모든 것이 하나님의 은혜임을 감사해요.', 성경: '"네 하나님 여호와께서 너와 네 집에 주신 모든 복으로 말미암아 … 즐거워할지니라"(신 26:11)', 설명: '이스라엘은 첫 열매를 드리고 초막절을 지키며 감사했어요(신 16:13-15). 미국 청교도 전통이 선교사들을 통해 한국 교회에 전해졌고, 예장통합은 11월 셋째 주일에 지켜요.' },
  성서주일: { 짧게: '12월 둘째 주일, 우리말 성경을 주신 은혜를 감사해요.', 성경: '"주의 말씀은 내 발에 등이요 내 길에 빛이니이다"(시 119:105)', 설명: '대한성서공회와 한국 교회가 함께 지키는 주일로, 성경 번역과 보급을 위해 수고한 이들을 기억하고 말씀 읽기를 다짐해요.' }
};
var LC_ORD = ['', '첫째', '둘째', '셋째', '넷째', '다섯째', '여섯째', '일곱째', '여덟째', '아홉째'];
/** 총회 목회달력처럼: 열한째 · 스무째 · 스물여섯째 */
function lcOrd(n) { if (n < 10) return LC_ORD[n]; if (n === 20) return '스무째'; var r = n % 10; return (n < 20 ? '열' : '스물') + (r === 0 ? '째' : r === 1 ? '한째' : r === 2 ? '두째' : LC_ORD[r]); }
/* 총회 제정주일 · 주간 (출처: 대한예수교장로회총회 '교회력 및 총회제정주일' 페이지 · 해마다 총회가 발표. 2027년 주일은 총회 국내선교부 '2027 목회달력' PDF와 하나씩 맞춰 봄. LC_WEEK 주간은 그 달력에 없음) */
var LC_SRC = [['2027년 목회달력 (예장통합 총회 국내선교부)', 'https://www.pck.or.kr/bbs/board.php?bo_table=SM02_03_12&wr_id=472'], ['교회력 및 총회제정주일 (예장통합 총회)', 'https://www.pck.or.kr/church_history.php?wr_id=8'], ['총회 주일 및 헌금 (예장통합 총회)', 'https://www.pck.or.kr/bbs/board.php?bo_table=SM01_07&wr_id=1'], ['헌법 제4편 예배와 예식 (예장통합 총회)', 'https://www.pck.or.kr/law.php?sca=%EC%A0%9C4%ED%8E%B8%20%EC%98%88%EB%B0%B0%EC%99%80%20%EC%98%88%EC%8B%9D']];
var LC_PCK = {
  '2026-01-18': '여전도회주일', '2026-01-25': '해외 한인교회를 위한 기도주일', '2026-02-15': '세계선교주일', '2026-02-22': '청소년주일', '2026-03-01': '사회봉사주일', '2026-03-08': '남선교회주일',
  '2026-04-05': '총동원전도주일', '2026-04-12': '한국기독공보주일', '2026-04-19': '장애인주일', '2026-04-26': '노동주일', '2026-05-17': '청년주일', '2026-06-07': '경건절제 및 환경주일',
  '2026-06-14': '순교·순직자기념주일', '2026-06-21': '군선교주일', '2026-06-28': '북한선교주일', '2026-07-12': '교회학교 교사주일', '2026-08-02': '이단경계주일', '2026-08-09': '기독교학교주일 · 나라를 위한 기도주일',
  '2026-09-06': '총회주일', '2026-09-20': '외국인 근로자 선교주일', '2026-09-27': '단군상 문제 대책 기도주일', '2026-10-04': '신학교주일', '2026-10-18': '직장선교주일', '2026-10-25': '세계교회 일치와 연대주일',
  '2026-11-01': '학원선교주일 · 교단연합 기독교교육주일', '2026-11-08': '경찰교정선교주일', '2026-11-15': '농어촌주일', '2026-12-06': '인권주일', '2026-12-13': '총회연금재단주일',
  '2027-01-17': '여전도회주일', '2027-01-24': '해외 한인교회를 위한 기도주일', '2027-02-21': '세계선교주일', '2027-02-28': '청소년주일', '2027-03-07': '사회봉사주일', '2027-03-14': '남선교회주일',
  '2027-03-28': '총동원전도주일', '2027-04-11': '한국기독공보주일', '2027-04-18': '장애인주일', '2027-04-25': '노동주일', '2027-05-16': '청년주일', '2027-06-06': '경건절제 및 환경주일',
  '2027-06-13': '순교·순직자기념주일', '2027-06-20': '군선교주일', '2027-06-27': '북한선교주일', '2027-07-11': '교회학교 교사주일', '2027-08-01': '이단경계주일', '2027-08-08': '기독교학교주일 · 나라를 위한 기도주일',
  '2027-09-05': '총회주일', '2027-09-19': '외국인 근로자 선교주일', '2027-10-03': '신학교주일 · 단군상 문제 대책 기도주일', '2027-10-17': '직장선교주일', '2027-10-31': '세계교회 일치와 연대주일',
  '2027-11-07': '학원선교주일 · 교단연합 기독교교육주일', '2027-11-14': '경찰교정선교주일', '2027-11-21': '농어촌주일', '2027-12-05': '인권주일', '2027-12-12': '총회연금재단주일'
};
var LC_WEEK = [['2026-05-04', '2026-05-09', '가정주간'], ['2026-07-06', '2026-07-11', '다음세대특별기도회주간'], ['2026-10-19', '2026-10-24', '기독교교육주간'],
  ['2027-05-03', '2027-05-08', '가정주간'], ['2027-07-05', '2027-07-10', '다음세대특별기도회주간'], ['2027-10-18', '2027-10-23', '기독교교육주간']];
var LC_YEARS = ['2026', '2027'];   // 처음부터 들어 있는 해. 다른 해는 교회력 화면에서 넣음(pckForm)
/* 앱에서 넣은 총회 제정주일(S.boot.pck: {연도: '2028-01-16 여전도회주일' 줄들})이 있으면 그 해는 그것을 씀 */
var PCK_M = {};
function pckText(y) { return String((((S && S.boot) || {}).pck || {})[y] || ''); }
function pckOf(y) {
  var t = pckText(y), k = y + '|' + t; if (PCK_M[k]) return PCK_M[k];
  var o = { d: {}, w: [], any: !!t || LC_YEARS.indexOf(y) >= 0 };
  if (t) t.split('\n').forEach(function (x) {
    var m = /^(\d{4}-\d{2}-\d{2})(?:~(\d{4}-\d{2}-\d{2}))? (.+)$/.exec(x); if (!m) return;
    if (m[2]) o.w.push([m[1], m[2], m[3]]); else o.d[m[1]] = (o.d[m[1]] ? o.d[m[1]] + ' · ' : '') + m[3];
  });
  else { for (var d in LC_PCK) if (d.slice(0, 4) === y) o.d[d] = LC_PCK[d]; o.w = LC_WEEK.filter(function (w) { return w[0].slice(0, 4) === y; }); }
  return (PCK_M[k] = o);
}
/** 고치는 칸에 보일 글: '1/16 여전도회주일' · '5/1~5/6 가정주간' */
function pckLines(y) {
  var P = pckOf(y), L = Object.keys(P.d).map(function (d) { return [d, shortD(d) + ' ' + P.d[d]]; }).concat(P.w.map(function (w) { return [w[0], shortD(w[0]) + '~' + shortD(w[1]) + ' ' + w[2]]; }));
  return L.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }).map(function (x) { return x[1]; }).join('\n');
}
/** 쓴 글 → { text } 또는 { err } */
function pckParse(y, s) {
  var out = [], err = '', D = '(\\d{1,2})\\s*(?:\\/|\\.|월)\\s*(\\d{1,2})\\s*(?:일|\\.)?(?:\\s*\\([^)]*\\))?', re = new RegExp('^' + D + '(?:\\s*[~∼–-]\\s*' + D + ')?\\s*[:：]?\\s*(\\S.*)$');
  var mk = function (a, b) { var d = new Date(+y, a - 1, +b); return d.getMonth() === a - 1 && d.getDate() === +b ? ymd(d) : ''; };
  s.split(/\r?\n/).forEach(function (x) {
    x = x.trim(); if (!x || err) return;
    var m = re.exec(x), a = m && mk(+m[1], m[2]), b = m && m[3] ? mk(+m[3], m[4]) : '';
    if (!m || !a || (m[3] && (!b || b < a))) { err = '이 줄을 확인해 주세요: ' + x; return; }
    if (!m[3] && parseD(a).getDay()) { err = shortD(a) + '은 ' + y + '년에 주일이 아니에요: ' + x; return; }
    if (m[5].length > 60) { err = '이름이 너무 길어요: ' + x; return; }
    out.push(a + (b ? '~' + b : '') + ' ' + m[5]);
  });
  return err ? { err: err } : { text: out.sort().join('\n') };
}
function pckForm(y) {
  modal('<h2>' + y + '년 총회 제정주일</h2><p class="muted" style="margin:.2rem 0 0">총회 발표를 보고 한 줄에 하나씩 적어 주세요. 날짜는 월/일이에요.</p>' +
    '<div class="hint" style="margin-top:.5rem">1/16 여전도회주일<br>5/1~5/6 가정주간</div>' +
    '<label>제정주일</label><textarea id="pck_t" style="min-height:14rem">' + esc(pckLines(y)) + '</textarea>' +
    '<a class="btn light small" style="margin-top:.5rem" href="' + LC_SRC[1][1] + '" target="_blank" rel="noopener">' + ic('share') + ' 총회 페이지 보기</a>' +
    '<button class="btn" style="margin-top:.8rem" onclick="savePckForm(\'' + y + '\')">저장</button>');
}
function savePckForm(y) {
  var r = pckParse(y, $('pck_t').value); if (r.err) { toast(r.err, 7000, 1); return; }
  if (!r.text && !confirm(LC_YEARS.indexOf(y) >= 0 ? '비워 두면 앱에 처음부터 있던 ' + y + '년 표로 돌아가요. 그렇게 할까요?' : y + '년 제정주일을 비울까요?')) return;
  call('savePck', { year: y, text: r.text }).then(function (o) { S.boot.pck = o; saveSnapSoon(); closeModal(); render(); toast(y + '년 제정주일을 저장했어요'); }).catch(function () {});
}
function lcEaster(y) {   // 부활주일 (그레고리력)
  var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  var h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  var mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return ymd(new Date(y, mo - 1, da));
}
function lcAdvent1(y) { var d = new Date(y, 11, 24); d.setDate(d.getDate() - d.getDay()); d.setDate(d.getDate() - 21); return ymd(d); }
function lcDiff(a, b) { return Math.round((parseD(a) - parseD(b)) / 864e5); }
/** 날짜 → { key(LC), name, color, hex, sp: [특별 주일 이름] } */
function lcInfo(date) {
  var d = parseD(date), y = d.getFullYear(), sun = d.getDay() === 0, E = lcEaster(y), adv = lcAdvent1(y), key, name;
  var ord = lcOrd;
  if (date >= adv) {
    if (date < y + '-12-25') { key = '대림절'; name = '대림절 ' + ord(Math.floor(lcDiff(date, adv) / 7) + 1) + (sun ? ' 주일' : ''); }
    else { key = '성탄절'; name = date === y + '-12-25' ? '성탄절' : '성탄절 후' + (sun ? ' 첫째 주일' : ''); }
  } else if (date <= y + '-01-05') { key = '성탄절'; name = '성탄절 후' + (sun ? ' ' + ord(Math.ceil(lcDiff(date, (y - 1) + '-12-25') / 7)) + ' 주일' : ''); }
  else {
    var ash = addDays(E, -46), pent = addDays(E, 49);
    if (date < ash) {
      key = '주현절'; var j6 = y + '-01-06';
      if (date === j6) name = '주현절';
      else if (!sun) name = '주현절 후';
      else { var n = Math.floor((lcDiff(date, j6) - 1) / 7) + 1; name = n === 1 ? '주님 수세주일' : date === addDays(ash, -3) ? '산상변모주일' : '주현절 후 ' + ord(n) + ' 주일'; }
    } else if (date < E) {
      var hw = lcDiff(E, date);
      if (hw <= 7) { key = '고난주간'; name = hw === 7 ? '종려주일(고난주일)' : hw === 2 ? '성금요일' : hw === 3 ? '성목요일' : '고난주간'; }
      else { key = '사순절'; name = date === ash ? '재의 수요일' : '사순절 ' + ord(Math.floor(lcDiff(date, ash) / 7) + 1) + (sun ? ' 주일' : ''); }
    } else if (date < pent) {
      key = '부활절'; var w = Math.floor(lcDiff(date, E) / 7) + 1;
      name = date === E ? '부활주일' : date === addDays(E, 39) ? '주님 승천일' : sun ? '부활절 ' + ord(w) + ' 주일' : '부활절기';
    } else if (date === pent) { key = '성령강림절'; name = '성령강림주일'; }
    else if (sun && date === addDays(adv, -7)) { key = '그리스도왕'; name = '왕이신 그리스도 주일'; }
    else {
      key = '성령강림절후'; var k = Math.floor((lcDiff(date, pent) - 1) / 7) + 1;
      name = date === addDays(pent, 7) ? '삼위일체주일' : '성령강림절 후 ' + ord(k) + ' 주일';
    }
  }
  var sp = [];
  if (sun) {
    var mo = d.getMonth() + 1, nth = Math.ceil(d.getDate() / 7), last = addDays(date, 7).slice(5, 7) !== date.slice(5, 7);
    if (mo === 1 && nth === 1) sp.push('신년주일');
    if (mo === 5 && nth === 1) sp.push('어린이주일');
    if (mo === 5 && nth === 2) sp.push('어버이주일');
    if (mo === 7 && nth === 1) sp.push('맥추감사주일');
    if (mo === 10 && last) sp.push('종교개혁주일');
    if (mo === 11 && nth === 3) sp.push('추수감사주일');
    if (mo === 12 && nth === 2) sp.push('성서주일');
  }
  var color = name === '삼위일체주일' ? '흰색' : name === '주님 수세주일' || name === '산상변모주일' || name === '주현절' ? '흰색' : key === '주현절' ? '녹색' : LC[key].color;
  var pck = [];
  if (sun) {
    var PK = pckOf(String(y)); if (PK.d[date]) pck = PK.d[date].split(' · ');
    PK.w.forEach(function (w) { if (w[0] > date && w[0] <= addDays(date, 6)) pck.push('이번 주 ' + w[2] + ' (' + shortD(w[0]) + '~' + shortD(w[1]) + ')'); });
  }
  return { key: key, name: name, color: color, hex: LC_COLOR[color], sp: sp, pck: pck, label: name + (sp.length ? ' · ' + sp.join(' · ') : '') };
}
/** 교회력 화면: 이 주일의 절기 자세히 + 다가오는 주일 */
function lcPage(date) {
  var L = lcInfo(date), C = LC[L.key];
  var chip = function (I) { return '<span class="lc-chip" style="--lc:' + I.hex + '"><i></i>' + esc(I.color) + '</span>'; };
  var blk = function (t, x) { return x ? '<div class="lc-b"><b>' + t + '</b><p>' + esc(x) + '</p></div>' : ''; };
  var sp = L.sp.map(function (s) { var X = LC_SP[s]; return '<div class="card lc-sp"><h3>' + esc(s) + '</h3><p class="muted" style="margin:.1rem 0 .4rem">' + esc(X.짧게) + '</p>' + blk('역사 · 의미', X.설명) + blk('말씀', X.성경) + '</div>'; }).join('');
  var pck = L.pck.length ? '<div class="card lc-pck"><b>총회 제정주일</b><p>' + L.pck.map(esc).join('<br>') + '</p></div>' : '';
  var up = [], s = date;
  for (var i = 0; i < 10; i++) { var I = lcInfo(s); up.push('<button class="list-item" onclick="S.params.date=\'' + s + '\';render()"><span class="grow"><b>' + shortD(s) + '</b> &nbsp;' + esc(I.label) + (I.pck.length ? '<br><span class="muted" style="font-size:.8rem">' + esc(I.pck.join(' · ')) + '</span>' : '') + '</span>' + chip(I) + '</button>'); s = addDays(s, 7); }
  var nx = lcNext(date);
  return '<p class="muted" style="margin:.2rem 0 .5rem">예장통합 교회력 기준 · 날짜를 바꾸면 그 주일의 절기가 나와요</p>' +
    '<div class="card lc-card" style="--lc:' + L.hex + '"><div class="lc-top"><small>' + C.en + '</small>' + chip(L) + '</div><h2>' + esc(L.name) + '</h2>' +
    '<p class="lc-short">' + esc(C.짧게) + '</p>' + blk('역사', C.역사) + blk('성경', C.성경) + blk('신학', C.신학) + blk('이번 주 함께해요', C.실천) + '</div>' + sp + pck +
    (nx ? '<button class="list-item lc-nx" style="--lc:' + LC_COLOR[LC[nx.key].color] + '" onclick="S.params.date=\'' + nx.date + '\';render();window.scrollTo(0,0)"><span class="grow"><small class="muted">다음 절기 · ' + (date === nextSunday() ? 'D-' + lcDiff(nx.date, todayStr()) : lcDiff(nx.date, date) + '일 뒤') + '</small><br><b>' + esc(nx.name) + '</b> ' + shortD(nx.date) + '<br><span class="muted">' + esc(LC[nx.key].짧게) + '</span></span>' + ic('arrow') + '</button>' : '') +
    '<h3 class="rp-eh">다가오는 주일</h3>' + up.join('') +
    '<p class="muted" style="margin-top:.6rem;font-size:.82rem">절기 색: 보라(기다림 · 회개) · 흰색(기쁨 · 영광) · 빨강(성령) · 녹색(성장).' + (!pckOf(date.slice(0, 4)).any ? ' ' + date.slice(0, 4) + '년 총회 제정주일은 아직 앱에 없어요 (아래 총회 페이지에서 확인).' : '') + '</p>' +
    (!S.boot.student && canAdm() ? '<button class="btn light small" onclick="pckForm(\'' + date.slice(0, 4) + '\')">' + ic('pen') + ' ' + date.slice(0, 4) + '년 총회 제정주일 ' + (pckOf(date.slice(0, 4)).any ? '고치기' : '넣기') + '</button>' : '') +
    '<h3 class="rp-eh">출처 · 더 보기</h3><div class="lc-src">' + LC_SRC.map(function (x) { return '<a class="btn light small" href="' + x[1] + '" target="_blank" rel="noopener">' + ic('share') + ' ' + esc(x[0]) + '</a>'; }).join('') + '</div>' +
    '<p class="muted" style="font-size:.8rem">절기 날짜 · 총회 제정주일은 대한예수교장로회총회(pck.or.kr) 발표를 따랐어요. 절기 설명은 교회사 · 성경을 바탕으로 앱에서 정리한 글이에요.</p>';
}
/** 다음 큰 절기 (date 다음부터): 대림절 · 성탄절 · 주현절 · 사순절 · 고난주간 · 부활주일 · 성령강림주일 · 왕이신 그리스도 주일 */
function lcNext(date) {
  var cur = lcInfo(date).key, s = addDays(date, 1);
  for (var i = 0; i < 400; i++, s = addDays(s, 1)) {
    var I = lcInfo(s);
    if (I.key !== cur && I.key !== '성령강림절후' && (I.key !== '주현절' || I.name === '주현절')) return { key: I.key, name: I.key === '사순절' ? '사순절 (재의 수요일)' : I.name, date: s };
    if (I.key !== '성령강림절후') cur = I.key;
  }
  return null;
}
/** 홈 · 예배 화면에 넣는 한 줄 (누르면 교회력 화면) */
function lcStrip(date) {
  var L = lcInfo(date);
  return '<button class="lc-strip noprint" style="--lc:' + L.hex + '" onclick="go(\'churchyear\',{date:\'' + date + '\'})"><i></i><span class="grow"><small>' + shortD(date) + ' 주일 교회력</small><b>' + esc(L.label) + '</b>' + (L.pck.length ? '<em>' + esc(L.pck.join(' · ')) + '</em>' : '') + '</span>' + ic('arrow') + '</button>';
}
/** 목록 옆 작은 절기 표시 (주일만) */
function lcTag(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || parseD(date).getDay()) return '';
  var L = lcInfo(date); return '<span class="lc-chip lc-tag" style="--lc:' + L.hex + '" title="' + esc(L.label + (L.pck.length ? ' · ' + L.pck.join(' · ') : '')) + '"><i></i>' + esc(L.label) + '</span>';
}
function lcHomeCard() {
  var sun = nextSunday(), L = lcInfo(sun), C = LC[L.key], nx = lcNext(sun);
  return '<button class="lc-home" style="--lc:' + L.hex + '" onclick="go(\'churchyear\',{date:\'' + sun + '\'})" title="' + esc(C.짧게) + '">' +
    '<small><i></i>' + shortD(sun) + ' 교회력 · ' + esc(L.color) + '</small>' +
    '<b>' + esc(L.name) + '</b>' +
    '<p>' + esc(L.sp.length || L.pck.length ? L.sp.concat(L.pck).join(' · ') : C.짧게) + '</p>' +
    (nx ? '<em>다음 ' + esc(nx.name) + ' · D-' + lcDiff(nx.date, todayStr()) + '</em>' : '') + '</button>';
}
VIEWS.churchyear = function (p) {
  var date = p.date || nextSunday();
  var nav = '<div class="rp-nav noprint"><button class="btn light small" onclick="lcGo(\'' + addDays(date, -7) + '\')">‹ 지난주</button>' +
    '<input type="date" value="' + date + '" onchange="lcGo(this.value)"><button class="btn light small" onclick="lcGo(\'' + addDays(date, 7) + '\')">다음 주 ›</button></div>';
  return topbar('교회력 · 절기') + nav + lcPage(date);
};
function lcGo(date) { if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return; var d = parseD(date); if (d.getDay()) date = addDays(date, 7 - d.getDay()); S.params.date = date; render(); window.scrollTo(0, 0); }

/* ========================= 주보 (고등부 주간 소식) =========================
   자동: 찬양 콘티 · 찬양 인도 · 기도봉헌(대표기도 · 봉헌) · 공지 · 생일
   입력(주보 탭): 설교 · 본문 · 묵상 도움글(AI 초안) · 지난주 요약 · 광고 · 기도제목 */
var BL_W = 540, BL_TABS = ['주보', '찬양콘티', '찬양인도', '기도봉헌'];
var BL_MD = [['성경', '성경', '본문 이야기'], ['신학', '배경 · 의미', '그때 그곳, 이 말씀이 알려 주는 것']];   // 적용은 뺌 (반별 나눔 질문이 있음)   // 신학 + 역사는 한 칸 (예전 역사 글은 앞에 붙여 보여 줌)
// 샘플 (아직 이번 주 주보를 쓰지 않았을 때 디자인 · 내용 확인용)
var BL_SAMPLE = {
  설교제목: '내 안의 성전을 깨끗하게', 본문: '요한복음 2:13-22', 설교자: '고등부 교역자',
  본문말씀: '예수께서 대답하여 이르시되 너희가 이 성전을 헐라 내가 사흘 동안에 일으키리라 (요 2:19)',
  한마디: '예수님이 오늘 내 마음에서 엎으실 "상"은 무엇일까?', 사회: '고등부 회장',
  묵상_성경: '유월절에 성전에 가신 예수님은 장사하는 사람들을 내쫓으시고, "이 성전을 헐라 내가 사흘 동안에 일으키리라"고 하셨어요.',
  묵상_신학: '당시 성전 뜰은 제물 장사와 환전으로 붐벼 기도하는 곳이 아니었어요. 예수님은 이제 당신 자신이 하나님을 만나는 참 성전이라고 알려 주세요.',
  묵상_역사: '',
  묵상_적용: '하나님과의 시간을 밀어내는 것(쇼츠, 비교하는 마음…) 하나를 치우고 그 자리에 하루 5분 기도를 넣어 봐요.',
  묵상_찬양: '왕이신 예수님을 "호산나"로 맞이하며, 내 마음의 가장 좋은 자리를 내어 드리는 마음으로 불러 봐요.',
  광고: '겨울 수련회: 2월 셋째 주 금~토 · 참석 여부를 반 선생님께 알려 주세요\n예배 후 임원 모임이 있어요 (교육관)\n다음 주는 성탄 찬양 연습을 시작해요',
  기도제목: '수능을 마친 고3 친구들의 새 출발을 위해\n기말고사를 준비하는 친구들의 건강과 지혜를 위해',
  나눔질문: '요즘 내 마음을 가장 많이 차지하고 있는 것은 무엇인가요?\n예수님께서 성전에서 상을 엎으신 이유는 무엇인가요?\n이번 한 주 내 마음에서 치우고 싶은 것 한 가지를 나누어 봅시다.',
  _songs: [['예수 우리 왕이여', ''], ['호산나', ''], ['나 같은 죄인 살리신', '헌금']], _인도: '찬양팀', _기도: '2학년 대표', _봉헌: '1-1반',
  _prev: { 날짜: '', 설교제목: '물이 포도주가 되었어요', 본문: '요한복음 2:1-11', 설교요약: '가나의 혼인 잔치에서 포도주가 떨어졌을 때, 마리아는 하인들에게 "무엇을 말씀하시든지 그대로 하라"고 했어요. 하인들이 말씀대로 항아리에 물을 채우자 예수님은 그것을 좋은 포도주로 바꾸셨어요.', 설교묵상: '내가 가진 평범한 "물"도 말씀에 순종할 때 예수님이 기쁨으로 바꾸세요. 이번 주, 미뤄 둔 순종 하나를 실천해 봐요.' }
};
function blRows(d) { return (d['주보'] || []).slice().sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; }); }
function blRow(d, date) { return (d['주보'] || []).filter(function (r) { return r.날짜 === date; })[0]; }
/** 콘티 내용 → [곡 제목, '헌금' 이면 헌금 찬양] */
function blSongs(txt) {
  var out = [], offer = false;
  String(txt || '').split('\n').forEach(function (l) {
    l = l.trim(); if (!l) return;
    if (/^<\s*헌금\s*>|^\[?헌금\]?$|^헌금\s*찬양/.test(l)) { offer = true; return; }
    if (/^https?:\/\//.test(l)) return;
    var m = /^\d+\s*[.)]\s*(.+)$/.exec(l), t = m ? m[1] : (offer ? l : '');
    if (!t) return;
    t = t.replace(/https?:\/\/\S+/g, '').replace(/\(\s*[A-G][#b♭]?m?\s*(?:key|키)?\s*\)\s*$/i, '').replace(/[-–·]\s*$/, '').trim();
    if (t) { out.push([t, offer ? '헌금' : '']); if (offer) offer = false; }
  });
  return out;
}
function blName(n) { n = String(n || '').trim(); if (!n) return ''; return personOf(n) ? callName(n) : n; }
/** 주보 번호: 그 해 몇 번째 주일인지. 2026년 것은 이미 하나 큰 번호(1/4이 No.2)로 나가서 그대로 둠 */
function blWeekNo(date) { var d = parseD(date), j = new Date(d.getFullYear(), 0, 1); return Math.ceil((Math.round((d - j) / 864e5) + 1 + (d.getFullYear() < 2027 ? j.getDay() : 0)) / 7); }
/** 한 주 주보에 들어갈 내용 모으기. 이번 주 주보를 아직 안 썼으면 샘플 */
function blData(d, date) {
  var r = blRow(d, date), sample = !r, S0 = BL_SAMPLE;
  var c = (d['찬양콘티'] || []).filter(function (x) { return x.날짜 === date; })[0];
  var lead = leadOf(d['찬양인도'], date);
  var pr = (d['기도봉헌'] || []).filter(function (x) { return x.날짜 === date; })[0] || {};
  var src = r || S0, B = { date: date, sample: sample, no: blWeekNo(date) };
  ['설교제목', '본문', '설교자', '본문말씀', '한마디', '사회', '광고', '기도제목', '묵상_성경', '묵상_신학', '묵상_역사', '묵상_적용', '묵상_찬양', '나눔질문', '나눔도움'].forEach(function (k) { B[k] = String(src[k] || '').trim(); });
  B.lc = lcInfo(date);
  B.songs = c ? blSongs(c.내용) : sample ? S0._songs : [];
  if (!B.묵상_찬양 && c && c.묵상) B.묵상_찬양 = String(c.묵상).trim();   // 주보에 안 썼으면 찬양팀 콘티의 묵상
  B.인도 = blName((c && c.인도) || lead) || (sample ? S0._인도 : '');
  B.기도 = blName(pr.기도자) || (sample ? S0._기도 : '');
  B.봉헌 = String(pr.봉헌 || pr.학년반 || '').trim() || (sample ? S0._봉헌 : '');
  B.설교자 = blName(B.설교자);
  var pv = (d['주보'] || []).filter(function (x) { return x.날짜 < date && (x.설교제목 || x.설교요약); }).sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; })[0];
  B.prev = pv || (sample ? S0._prev : null);
  // 광고 · 기도제목은 직접 쓴 것만 (안 쓰면 빈 칸 · 공지나 샘플로 채우지 않음)
  B.광고 = r ? String(r.광고 || '').trim() : '';
  B.기도제목 = r ? String(r.기도제목 || '').trim() : '';
  var bd = [];
  if (!isPastYear()) students().forEach(function (s) {
    if (s.상태 !== '재적' || !/^\d{4}-\d{2}-\d{2}/.test(s.생년월일 || '')) return;
    var n = nextBday(s.생년월일.slice(5, 10), isLunar(s), date);
    if (n && n <= addDays(date, 6)) bd.push(s.이름);
  });
  B.bdays = bd;
  return B;
}
function blLines(t) { return String(t || '').split('\n').map(function (x) { return x.replace(/^[\s·•\-*]+/, '').trim(); }).filter(Boolean); }
function blPara(t) { return esc(t).replace(/\n/g, '<br>'); }
var BL_IC = { 'WORSHIP': ['pray', '기도·봉헌'], 'CHURCH YEAR': ['calendar', '교회력'], 'WORD': ['book'], 'SHARING': ['chat', '은혜나눔'], 'PRAISE': ['music', '찬양팀'], 'LAST WEEK': ['star'], 'NEWS': ['megaphone'], 'PRAY': ['pray'], 'BDAY': ['cake'] };
/** 주보 한 장 (이미지로도 보이는 그대로 나감) */
function blHtml(B) {
  var K = dsg(), cute = K === 'cute', news = K === 'classic';   // 주보도 고른 디자인대로 (모양은 CSS b-orig · b-cute · b-classic)
  var d = parseD(B.date), no = 0, tic = function (en) { var x = BL_IC[en]; return cute && x ? ic(x[0], x[1]) : ''; };
  var sec = function (en, ko, body, cls) { return body ? '<div class="bl-sec' + (cls ? ' ' + cls : '') + '"><div class="bl-h">' + (cute ? tic(en) : '<em>' + (news ? en.charAt(0) + en.slice(1).toLowerCase() : ('0' + (++no)).slice(-2) + ' ' + en) + '</em>') + '<b>' + ko + '</b></div>' + body + '</div>' : ''; };
  var L = B.lc || lcInfo(B.date), LCx = LC[L.key];
  var lcBody = '<div class="bl-lc-b" style="--lc:' + L.hex + '"><b>' + esc(L.name) + '</b><small>' + esc(L.color) + '</small></div><p>' + esc(LCx.짧게) + '</p>' +
    L.sp.map(function (s) { return '<p class="bl-lc-sp"><b>' + esc(s) + '</b> ' + esc(LC_SP[s].짧게) + '<br><span>' + esc(LC_SP[s].성경) + '</span></p>'; }).join('') +
    (L.pck.length ? '<p class="bl-lc-pk">총회 제정 · ' + L.pck.map(esc).join(' · ') + '</p>' : '');
  var share = blLines(B.나눔질문).map(function (x, i) { return '<li><i>' + (i + 1) + '</i>' + esc(x.replace(/^\d+\s*[.)]\s*/, '')) + '</li>'; }).join('');
  var role = function (k, v) { return v ? '<div><small>' + k + '</small><b>' + esc(v) + '</b></div>' : ''; };
  var roles = role('찬양 인도', B.인도) + role('대표 기도', B.기도) + role('말씀', B.설교자) + role('봉헌', B.봉헌) + role('사회', B.사회);
  var md = BL_MD.map(function (m) { var t = m[0] === '신학' ? [B.묵상_역사, B.묵상_신학].filter(function (x) { return String(x || '').trim(); }).join(' ') : B['묵상_' + m[0]]; return t ? '<div class="bl-md ' + 'm' + m[0] + '"><span>' + m[1] + '<i>' + m[2] + '</i></span><p>' + (news && m[0] === '성경' && /^[가-힣]/.test(t) ? '<b class="bl-dc">' + t.charAt(0) + '</b>' + blPara(t.slice(1)) : blPara(t)) + '</p></div>' : ''; }).join('');
  if (news && md) md = '<div class="bl-mds">' + md + '</div>';
  var songs = B.songs.map(function (s, i) { return '<div class="bl-song"><i>' + (s[1] ? '♪' : i + 1) + '</i><b>' + esc(s[0]) + '</b>' + (s[1] ? '<small>' + s[1] + ' 찬양</small>' : '') + '</div>'; }).join('');
  var ad = blLines(B.광고).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var pray = blLines(B.기도제목).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  var pv = B.prev;
  var dt = (d.getMonth() + 1) + '월 ' + d.getDate() + '일 주일', lcTag = '<div class="bl-lc" style="--lc:' + L.hex + '"><i></i>' + esc(L.label) + '</div>', yr = B.sample ? '<span class="bl-smp">샘플</span>' : '<span>' + d.getFullYear() + '</span>';
  return '<div class="bl b-' + K + '"><div class="bl-hd">' +
      (cute ? '<i class="bl-cl c1"></i><i class="bl-cl c2"></i><i class="bl-shp"></i><i class="bl-shp s2"></i>' : '') +
      (news ? '<div class="bl-top"><span>제' + B.no + '호</span><span>목민교회 고등부 주보</span>' + yr + '</div><div class="bl-logo">HERE<i>.</i></div><div class="bl-dl"><div class="bl-date">' + d.getFullYear() + '년 ' + dt + '</div>' + lcTag + '</div>'
        : '<div class="bl-top"><span>MOKMIN HIGH SCHOOL · No.' + B.no + '</span>' + yr + '</div><div class="bl-logo">HERE<i>.</i> <span>WEEKLY</span></div><div class="bl-date">' + dt + ' · 목민교회 고등부</div>' + lcTag) +
      (B.설교제목 ? '<div class="bl-ttl"><small>오늘의 말씀</small><h1>' + esc(B.설교제목) + '</h1><p>' + esc(B.본문) + (B.설교자 ? ' &nbsp;·&nbsp; ' + esc(B.설교자) : '') + '</p></div>' : '') +
      (B.한마디 ? '<div class="bl-q">' + blPara(B.한마디) + '</div>' : '') + '</div>' +
    sec('WORSHIP', '오늘의 예배', roles ? '<div class="bl-roles">' + roles + '</div>' : '') +
    sec('CHURCH YEAR', '이번 주 교회력', lcBody, 'bl-lcs" style="--lc:' + L.hex) +
    sec('WORD', '말씀 미리 보기', (B.본문말씀 ? '<div class="bl-vs">' + blPara(B.본문말씀) + '</div>' : '') + md) +
    sec('SHARING', '반별 나눔', share ? '<ol class="bl-ol">' + share + '</ol>' : '') +
    sec('PRAISE', '찬양으로 묵상', songs || B.묵상_찬양 ? songs + (B.묵상_찬양 ? '<p class="bl-pm">' + blPara(B.묵상_찬양) + '</p>' : '') : '') +
    (pv ? sec('LAST WEEK', '지난주 말씀 다시 보기', '<div class="bl-prev"><b>' + esc(pv.설교제목 || '') + '</b><small>' + esc(pv.본문 || '') + (pv.날짜 ? ' · ' + shortD(pv.날짜) : '') + '</small>' + (pv.설교요약 ? '<p>' + blPara(pv.설교요약) + '</p>' : '') + '</div>' +
      (pv.설교묵상 ? '<div class="bl-md m적용 bl-pmd"><span>묵상<i>한 주 동안 되새겨요</i></span><p>' + blPara(pv.설교묵상) + '</p></div>' : '')) : '') +
    sec('NEWS', '광고', ad ? '<ul class="bl-ul">' + ad + '</ul>' : '') +
    (pray || B.bdays.length ? '<div class="bl-two">' +
      (pray ? '<div class="bl-sec"><div class="bl-h">' + tic('PRAY') + '<b>함께 기도해요</b></div><ul class="bl-ul">' + pray + '</ul></div>' : '') +
      (B.bdays.length ? '<div class="bl-sec bl-bd"><div class="bl-h">' + tic('BDAY') + '<b>이번 주 생일 축하해요</b></div><div>' + B.bdays.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('') + '</div></div>' : '') + '</div>' : '') +
    '<div class="bl-ft"><b>HERE<i>.</i></b><span>여기, 우리가 함께 예배해요 · 대한예수교장로회 목민교회 고등부</span></div></div>';
}
function fitBl() {
  var w = $('blWrap'), s = $('blSheet'); if (!w || !s) return;
  var k = Math.min(1, w.clientWidth / BL_W);
  s.style.transform = 'scale(' + k + ')'; w.style.height = Math.ceil(s.offsetHeight * k) + 'px';
}
window.addEventListener('resize', fitBl);
if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', fitBl);   // 글꼴이 늦게 오면 길이가 달라짐
VIEWS.bulletin = function (p) {
  if (!S.params._data) {   // 처음 한 번만 기다림 (로그인 때 미리 받아 두고, 다음부터는 지난 자료로 바로 열고 뒤에서 맞춤)
    if (!S.params._loading) {
      var bP = S.params; bP._loading = true;
      Promise.all([call('getTab', { tabs: BL_TABS }, true), CACHE.notices ? Promise.resolve(CACHE.notices) : call('getNotices', {}, 'silent').catch(function () { return []; })])
        .then(function (a) { CACHE.notices = CACHE.notices || a[1]; CACHE.bulletin = a[0]; bP._loading = false; bP._data = a[0]; if (S.view === 'bulletin') { S.params._data = S.params._data || a[0]; render(); } })
        .catch(function () { bP._loading = false; });
    }
    return loadingView('주보');
  }
  var d = S.params._data, date = p.date || nextSunday(), t = p.t || '보기', ed = canWrite();
  var tabs = [['보기', '주보 보기'], ['입력', '내용 입력'], ['절기', '교회력'], ['설교', '설교 기록', blRows(d).length]];
  if (!ed) tabs = [tabs[0], tabs[2], tabs[3]];
  var nav = '<div class="rp-nav noprint"><button class="btn light small" onclick="blGo(\'' + addDays(date, -7) + '\')">‹ 지난주</button>' +
    '<input type="date" value="' + date + '" onchange="blGo(this.value)"><button class="btn light small" onclick="blGo(\'' + addDays(date, 7) + '\')">다음 주 ›</button></div>';
  var body;
  if (t === '입력' && ed) body = nav + blForm(d, date);
  else if (t === '설교') body = blList(d);
  else if (t === '절기') body = nav + lcPage(date);
  else {
    var B = blData(d, date);
    setTimeout(fitBl, 0); setTimeout(fitBl, 400);
    body = nav + (B.sample ? '<div class="hint warm">' + fmtD(date) + ' 주보는 아직 쓰지 않아서 <b>샘플</b>로 보여요. ' + (ed ? '[내용 입력]에서 설교 · 묵상을 넣으면 바뀌어요.' : '') + ' 찬양 · 기도 · 봉헌이 등록돼 있으면 그대로 들어가요.</div>' : '') +
      '<div class="row noprint" style="margin:.5rem 0 .6rem"><button class="btn" onclick="blImage()">' + ic('download') + ' 저장 · 공유</button>' + (ed ? '<button class="btn light" onclick="S.params.t=\'입력\';render()">' + ic('pen') + ' 내용 입력</button>' : '') + '</div>' +
      '<div class="bl-wrap" id="blWrap"><div id="blSheet" style="width:' + BL_W + 'px;transform-origin:0 0">' + blHtml(B) + '</div></div>' +
      (B.나눔도움 && !B.sample && !(S.boot && S.boot.guest) ? '<details class="card bl-guide noprint"><summary><b>반별 나눔 인도자용 도움말</b> <span class="muted">선생님만 보여요 · 주보 이미지에는 안 들어가요</span></summary><div>' + blPara(B.나눔도움) + '</div></details>' : '') +
      '<p class="muted" style="margin-top:.6rem">찬양은 [찬양팀] 콘티 · 인도 순서, 대표기도 · 봉헌은 [기도 · 봉헌], 광고 · 기도제목은 [내용 입력]에 쓴 것만 들어가요 (안 쓰면 빈 칸).</p>';
  }
  return topbar('주보') + ptabs('t', tabs, t) + body;
};
function blGo(date) { if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return; blKeep(); var d = parseD(date); if (d.getDay()) date = addDays(date, 7 - d.getDay()); S.params.date = date; render(); }
function blList(d) {
  var rows = blRows(d).filter(function (r) { return r.설교제목 || r.본문; });
  if (!rows.length) return '<div class="empty">아직 쓴 설교가 없어요' + (canWrite() ? ' · [내용 입력]에서 넣어 주세요' : '') + '</div>';
  return '<p class="muted" style="margin:.2rem 0 .3rem">누르면 그 주 주보로 가요</p>' + rows.map(function (r) {
    return '<button class="list-item" onclick="S.params.date=\'' + r.날짜 + '\';S.params.t=\'보기\';render()"><span class="grow"><b>' + esc(r.설교제목 || '(제목 없음)') + '</b><br><span class="muted">' + shortD(r.날짜) + ' · ' + esc(r.본문 || '') + (r.설교자 ? ' · ' + esc(r.설교자) : '') + '</span></span>' +
      '<span class="badge' + (r.묵상_성경 || r.묵상_신학 ? ' g' : '') + '">' + (r.묵상_성경 || r.묵상_신학 ? '묵상 있음' : '묵상 없음') + '</span>' + (r.설교요약 ? '<span class="badge">요약</span>' : '') + '</button>';
  }).join('');
}
/* ---------- 주보 내용 입력 ---------- */
function blForm(d, date) {
  var r = Object.assign({}, blRow(d, date) || {}, ((S.params._draft || {})[date]) || {}), A = blAuto(d, date), aip = BL_AIP[date];
  if (aip) for (var ak in aip) if (ak !== '_ow' && (aip._ow || !String(r[ak] || '').trim())) r[ak] = aip[ak];   // 쓴 칸은 그대로, 빈 칸만 (다시 쓰기를 고른 때만 바꿈)
  if (aip) { delete BL_AIP[date]; setTimeout(blKeep, 0); }   // 다른 화면에 있는 동안 끝난 AI 초안
  var pv = (d['주보'] || []).filter(function (x) { return x.날짜 < date; }).sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; })[0];
  var I = function (k, label, ph) { return '<label>' + label + '</label><input id="bl_' + k + '" value="' + esc(r[k] || '') + '" placeholder="' + (ph || '') + '">'; };
  var T = function (k, label, ph, rows) { return '<label>' + label + '</label><textarea id="bl_' + k + '" rows="' + (rows || 3) + '" placeholder="' + (ph || '') + '">' + esc(r[k] || '') + '</textarea>'; };
  var auto = function (k, v, where) { return '<div class="bl-auto"><small>' + k + '</small><b>' + (v ? esc(v) : '<span class="muted">비어 있음</span>') + '</b><em>' + where + '</em></div>'; };
  if (S.params._ai === undefined) { S.params._ai = null; call('aiStatus', {}, 'silent').then(function (x) { S.params._ai = x; if (S.view === 'bulletin' && S.params.t === '입력' && !$('modal').innerHTML && !typedIn()) { blKeep(); render(); } }).catch(function () {}); }
  var ai = S.params._ai || { has: true }, L = lcInfo(date);   // 아직 모르면 연결된 것으로 (누르면 서버가 알려 줌)
  return '<p class="muted" style="margin:.2rem 0 0">' + fmtD(date) + ' 주보 · 비워 둔 칸은 주보에 안 나와요</p>' +
    '<div class="bl-lcline" style="--lc:' + L.hex + '"><i></i><b>' + esc(L.label) + '</b><span class="muted">교회력 · 주보에 자동으로 들어가요</span></div>' +
    '<div class="bl-aibox bl-doc"><b style="flex:1 1 100%">' + ic('doc') + ' 설교 · 공과 자료로 채우기</b>' +
      '<button class="btn" onclick="blDocPick()">' + ic('download') + ' PDF · 사진 올리기</button><button class="btn light" onclick="blDocPaste()">' + ic('doc') + ' 글 붙여넣기</button>' +
      '<p class="muted" style="margin:.2rem 0 0;font-size:.82rem">교역자가 나눠 준 반별 나눔지(학생용 · 인도자용)를 올리면 <b>AI가 직접 읽어</b> 날짜 · 제목 · 본문 · 나눔 질문 · 인도자 도움말을 채워요 (20~40초). 파일은 구글 AI로 보내니 <b>학생 이름이나 연락처가 있는 자료는 올리지 마세요.</b></p>' +
      '<input type="file" id="bl_files" accept="image/*,application/pdf,.pdf,.txt,text/plain" multiple style="display:none" onchange="blDocRead(this)"></div>' +
    '<h3 class="rp-eh">1. 이번 주 설교</h3>' + I('설교제목', '설교 제목', '예) 내 안의 성전을 깨끗하게') +
    '<div class="row"><div>' + I('본문', '성경 본문', '예) 요한복음 2:13-22') + '</div><div>' + I('설교자', '설교자', '예) 이한빈 목사님') + '</div></div>' +
    T('본문말씀', '핵심 구절 (선택)', '주보에 크게 들어갈 한 구절', 2) + I('한마디', '이번 주 질문 · 한마디 (선택)', '예) 예수님이 내 마음에서 엎으실 상은?') +
    T('나눔질문', '반별 나눔 질문 (줄마다 하나 · 주보에 나와요)', '학생용 나눔지 질문', 4) +
    T('나눔도움', '인도자용 도움말 (선생님들만 앱에서 봐요 · 주보 이미지에는 안 나와요)', '인도자용 나눔지의 답 · 도움말', 4) +
    '<h3 class="rp-eh">2. 예배 담당 <span class="muted" style="font-size:.8rem">다른 메뉴에서 자동으로 들어와요</span></h3>' +
    '<div class="bl-autos">' + auto('찬양 인도', A.인도, '찬양팀') + auto('대표 기도', A.기도, '기도 · 봉헌') + auto('봉헌', A.봉헌, '기도 · 봉헌') + auto('찬양 곡', A.곡, '찬양팀 콘티') + '</div>' +
    '<div class="row" style="margin-top:.3rem"><button class="btn light small" onclick="go(\'worship\')">찬양팀 열기</button><button class="btn light small" onclick="go(\'prayer\')">기도 · 봉헌 열기</button></div>' +
    I('사회', '사회 (선택)', '예) 고등부 회장 김수아') +
    '<h3 class="rp-eh">3. 말씀 묵상 도움글 <span class="muted" style="font-size:.8rem">AI 초안을 받아서 고쳐 쓰세요</span></h3>' +
    '<div class="bl-aibox">' + (ai.has ? (BL_AIBUSY ? '<button class="btn" disabled>' + ic('bulb') + ' AI가 쓰는 중… (다른 화면을 써도 돼요)</button>' : '<button class="btn" onclick="blAi()">' + ic('bulb') + ' AI로 초안 만들기</button>') : '') +
      '<button class="btn light" onclick="blAiCopy()">' + ic('share') + ' AI에게 부탁할 글 복사</button>' +
      '<button class="btn light" onclick="blAiPaste()">' + ic('doc') + ' AI 답 붙여넣기</button>' +
      '<p class="muted" style="margin:.2rem 0 0;font-size:.82rem">' + (ai.has ? '[AI로 초안 만들기]를 누르면 설교 제목 · 본문 · 찬양 콘티 · 절기(글만)로 말씀 묵상 두 칸(본문 이야기 · 배경과 의미)과 찬양 묵상, 그리고 비어 있는 지난주 설교 요약 · 묵상까지 짧게 채워요 (구글 Gemini). 이미 쓴 칸은 바꾸기 전에 물어봐요.' : '복사한 글을 ChatGPT · Gemini · Claude 앱에 붙여넣고, 받은 답을 [AI 답 붙여넣기]에 넣으면 칸이 채워져요.') +
      (ai.admin ? ' <a href="#" onclick="blAiSetup();return false">' + (ai.has ? 'AI 연결 설정' : 'AI 자동 연결하기') + '</a>' : '') + '</p></div>' +
    '<p class="muted" style="margin:.5rem 0 0;font-size:.8rem">성경 2~3문장, 배경 · 의미 3~4문장이면 좋아요. 적용은 반별 나눔 질문으로 대신해요.</p>' +
    T('묵상_성경', '성경 · 본문 이야기', '무슨 일이 있었는지 2~3문장') + T('묵상_신학', '배경 · 의미 (신학 · 역사)', '역사 · 문화 배경 + 신학적 의미, 3~4문장') +
    (String(r.묵상_역사 || '').trim() ? T('묵상_역사', '역사 (예전 글 · 비우면 위 칸만 나와요)', '') : '<textarea id="bl_묵상_역사" hidden></textarea>') + '<textarea id="bl_묵상_적용" hidden>' + esc(r.묵상_적용 || '') + '</textarea>' +
    T('묵상_찬양', '찬양으로 묵상', A.곡 ? '이번 주 콘티 곡 · 묵상과 말씀을 이어서 (AI 초안에 함께 들어가요)' : '찬양팀에 이번 주 콘티를 쓰면 AI 초안에 곡이 함께 들어가요') +
    '<h3 class="rp-eh">4. 지난주 말씀 요약 · 묵상 ' + (pv ? '<span class="muted" style="font-size:.8rem">' + shortD(pv.날짜) + ' · ' + esc(pv.설교제목 || '제목 없음') + '</span>' : '') + '</h3>' +
    (pv ? '<label>지난주 설교 요약</label><textarea id="bl_prevsum" rows="3" placeholder="지난주 설교 핵심 3~4줄">' + esc(r._prevsum !== undefined ? r._prevsum : pv.설교요약 || '') + '</textarea>' +
      '<label>지난주 말씀 묵상 (한 주 동안 되새길 글 + 실천 한 가지)</label><textarea id="bl_prevmed" rows="3">' + esc(r._prevmed !== undefined ? r._prevmed : pv.설교묵상 || '') + '</textarea>'
      : '<p class="muted" style="margin:0">지난주 주보가 없어요. 지난 설교도 [‹ 지난주]로 가서 넣으면 여기에 이어져요.</p>') +
    // 이번 주 요약 · 묵상 칸은 안 보임 (다음 주에 '지난주' 칸에서 씀) · 나눔지 읽기로 채운 값은 그대로 저장되도록 숨겨 둠
    '<textarea id="bl_설교요약" hidden>' + esc(r.설교요약 || '') + '</textarea><textarea id="bl_설교묵상" hidden>' + esc(r.설교묵상 || '') + '</textarea>' +
    '<h3 class="rp-eh">5. 광고 · 기도제목</h3>' + T('광고', '광고 (줄마다 하나, 선택)', '안 쓰면 주보에서 빈칸이에요', 4) + T('기도제목', '함께 기도해요 (줄마다 하나, 선택)', '', 3) +
    '<button class="btn" style="margin-top:1rem" onclick="blSave()">저장하고 주보 보기</button>';
}
/** 다른 메뉴에서 자동으로 오는 것 (샘플 없이 실제 값만) */
function blAuto(d, date) {
  var c = (d['찬양콘티'] || []).filter(function (x) { return x.날짜 === date; })[0];
  var lead = leadOf(d['찬양인도'], date);
  var pr = (d['기도봉헌'] || []).filter(function (x) { return x.날짜 === date; })[0] || {};
  return { 인도: blName((c && c.인도) || lead), 기도: blName(pr.기도자), 봉헌: String(pr.봉헌 || pr.학년반 || '').trim(), 곡: c ? blSongs(c.내용).map(function (x) { return x[0]; }).join(', ') : '', 묵상: c ? String(c.묵상 || '').trim() : '' };
}
/** 화면을 다시 그리기 전에 쓰던 칸을 기억 (날짜별) */
function blKeep() {
  var date = S.params.date || nextSunday(), o = {};
  BL_F.concat(['prevsum', 'prevmed']).forEach(function (k) { var el = $('bl_' + k); if (el) o[/^prev/.test(k) ? '_' + k : k] = el.value; });
  if (Object.keys(o).length) { S.params._draft = S.params._draft || {}; S.params._draft[date] = o; }
}
var BL_F = ['설교제목', '본문', '설교자', '본문말씀', '한마디', '나눔질문', '나눔도움', '사회', '묵상_성경', '묵상_신학', '묵상_역사', '묵상_적용', '묵상_찬양', '설교요약', '설교묵상', '광고', '기도제목'];
function blSave() {
  var d = S.params._data, date = S.params.date || nextSunday(), o = { 날짜: date };
  BL_F.forEach(function (k) { var el = $('bl_' + k); if (el) o[k] = el.value.trim(); });
  var pv = (d['주보'] || []).filter(function (x) { return x.날짜 < date; }).sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; })[0];
  var ps = $('bl_prevsum'), pm = $('bl_prevmed'), jobs = [call('saveTabRow', { tab: '주보', row: o })], prow = {};
  if (pv && ps && ps.value.trim() !== String(pv.설교요약 || '')) prow.설교요약 = ps.value.trim();
  if (pv && pm && pm.value.trim() !== String(pv.설교묵상 || '')) prow.설교묵상 = pm.value.trim();
  if (pv && Object.keys(prow).length) { prow.날짜 = pv.날짜; jobs.push(call('saveTabRow', { tab: '주보', row: prow })); }
  Promise.all(jobs).then(forP(function (res) {
    var L = d['주보'] = d['주보'] || [];
    res.forEach(function (x) { var f = L.filter(function (r) { return r.날짜 === x.날짜; })[0]; if (f) { for (var k in x) f[k] = x[k]; } else L.push(x); });
    if (S.params._draft) delete S.params._draft[date];
    S.params.t = '보기'; render(); window.scrollTo(0, 0); toast('주보를 저장했어요');
  }));
}
function blAiIn() {
  var v = function (k) { var el = $('bl_' + k); return el ? el.value.trim() : ''; };
  var d = S.params._data, date = S.params.date || nextSunday(), c = (d['찬양콘티'] || []).filter(function (x) { return x.날짜 === date; })[0];
  var pv = (d['주보'] || []).filter(function (x) { return x.날짜 < date; }).sort(function (a, b) { return a.날짜 < b.날짜 ? 1 : -1; })[0], prev = null;
  if (pv) prev = { title: pv.설교제목 || '', verse: pv.본문 || '', word: pv.본문말씀 || '', one: pv.한마디 || '', qs: pv.나눔질문 || '', help: pv.나눔도움 || '',
    sum: $('bl_prevsum') ? v('prevsum') : String(pv.설교요약 || '').trim(), med: $('bl_prevmed') ? v('prevmed') : String(pv.설교묵상 || '').trim() };
  return { prev: prev, title: v('설교제목'), verse: v('본문'), memo: v('본문말씀'), help: [v('나눔도움'), v('설교요약')].filter(Boolean).join('\n'), season: lcInfo(date).label, songs: c ? blSongs(c.내용).map(function (s) { return s[0] + (s[1] ? '(헌금 찬양)' : ''); }).join(', ') : '', note: c ? String(c.묵상 || c.비고 || '').trim() : '' };
}
/* ---------- 설교 · 공과 자료(PDF · 사진 · 글) → 칸 채우기: AI가 바로 읽음 (서버 aiReadDoc) ----------
   사진은 알맞은 크기로 줄여서, PDF 는 그대로(큰 것은 쪽마다 사진으로) 보냄. 이 기기에서 글자를 알아맞히는 일은 하지 않음 */
var PDFJS_URL = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  PDFJS_CMAP = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/';
function loadJsOnce(url, ready) {
  if (ready()) return Promise.resolve();
  return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = url; s.onload = ok; s.onerror = function () { no(new Error('글자 읽기 도구를 받지 못했어요. 인터넷 연결을 확인해 주세요')); }; document.head.appendChild(s); });
}
function loadPdfJs() { return loadJsOnce(PDFJS_URL, function () { return !!window.pdfjsLib; }).then(function () { pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; }); }
/** 사진 파일 → 보내기 좋은 크기 */
function imgCanvas(file) {
  return new Promise(function (ok, no) {
    var url = URL.createObjectURL(file), im = new Image();
    im.onload = function () {
      var long = Math.max(im.width, im.height), k = long > 2400 ? 2400 / long : 1, cv = document.createElement('canvas');
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
      var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url); ok(cv);
    };
    im.onerror = function () { URL.revokeObjectURL(url); no(new Error(file.name + ': 이 사진 형식은 읽을 수 없어요 (JPG · PNG로 저장해 주세요)')); };
    im.src = url;
  });
}
function cvPart(cv) { return { m: 'image/jpeg', d: cv.toDataURL('image/jpeg', .88).split(',')[1] }; }
function filePart(f, m) {
  return new Promise(function (ok, no) {
    var r = new FileReader(); r.onload = function () { ok({ m: m, d: String(r.result).split(',')[1] || '' }); };
    r.onerror = function () { no(new Error(f.name + ': 파일을 열지 못했어요')); }; r.readAsDataURL(f);
  });
}
/** 큰 PDF → 쪽마다 사진 (12쪽까지) */
function pdfParts(file) {
  return loadPdfJs().then(function () { return file.arrayBuffer(); })
    .then(function (buf) { return pdfjsLib.getDocument({ data: buf, cMapUrl: PDFJS_CMAP, cMapPacked: true }).promise; })
    .then(function (pdf) {
      var out = [], chain = Promise.resolve();
      for (var i = 1; i <= Math.min(pdf.numPages, 12); i++) (function (pn) {
        chain = chain.then(function () { return pdf.getPage(pn); }).then(function (pg) {
          var v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: Math.min(3, 2000 / Math.max(v1.width, v1.height)) }), cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
          return pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () { out.push(cvPart(cv)); cv.width = 1; });
        });
      })(i);
      return chain.then(function () { return out; });
    });
}
/** AI가 연결돼 있는지: 아니면 연결 방법을 알려 줌 */
function blAiNeed() {
  var ai = S.params._ai; if (!ai || ai.has) return false;
  if (ai.admin) blAiSetup(); else toast('AI가 아직 연결되지 않았어요. 구성 관리 선생님께 [주보 → AI 연결]을 부탁해 주세요', 6000);
  return true;
}
function blDocPick() { if (blAiNeed() || blDocBusy()) return; var el = $('bl_files'); if (el) { el.value = ''; el.click(); } }
function blDocBusy() { if (!BL_DOCB) return false; toast('AI가 아직 앞의 자료를 읽는 중이에요'); return true; }
function blDocRead(inp) {
  var fs = Array.prototype.slice.call(inp.files || []); if (!fs.length || blDocBusy()) return;
  if (fs.length > 8) { toast('한 번에 8개까지 읽을 수 있어요. 앞의 8개만 읽어요'); fs = fs.slice(0, 8); }
  var parts = [], texts = [], chain = Promise.resolve();
  blDocWait('파일을 준비하는 중…');
  fs.forEach(function (f) {
    chain = chain.then(function () {
      if (f.type === 'application/pdf' || /\.pdf$/i.test(f.name)) return f.size <= 6e6 ? filePart(f, 'application/pdf').then(function (x) { parts.push(x); }) : pdfParts(f).then(function (L) { parts = parts.concat(L); });
      if (/^text\//.test(f.type) || /\.txt$/i.test(f.name)) return f.text().then(function (t) { texts.push(t); });
      if (/^image\//.test(f.type)) return imgCanvas(f).then(function (cv) { parts.push(cvPart(cv)); });
      throw new Error(f.name + ': PDF · 사진 · 글(.txt) 파일만 읽을 수 있어요. 한글(HWP) 파일은 PDF로 저장하거나 글을 복사해 [글 붙여넣기]에 넣어 주세요');
    });
  });
  chain.then(function () {
    if (parts.length > 12) throw new Error('쪽이 너무 많아요 (12쪽까지). 나눔지 쪽만 골라 올려 주세요');
    if (parts.reduce(function (n, x) { return n + x.d.length; }, 0) > 18e6) throw new Error('파일이 너무 커요. 나눠서 올리거나 필요한 쪽만 사진으로 찍어 올려 주세요');
    blDocSend(parts, texts.join('\n\n'));
  }).catch(function (e) { blDocFail(e, ''); });
}
function blDocPaste(t) {
  if (blAiNeed() || blDocBusy()) return;
  modal('<h2>나눔지 글 붙여넣기</h2><p class="muted" style="margin:.1rem 0 .4rem">교역자가 보낸 글(카톡 · 한글 · 워드)을 복사해서 붙여넣으세요. 학생용 · 인도자용을 함께 넣어도 돼요.</p>' +
    '<textarea id="bl_doctext" rows="14">' + esc(t || '') + '</textarea><button class="btn" style="margin-top:.7rem" onclick="blDocGo()">' + ic('bulb') + ' AI로 읽어서 채우기</button>');
}
function blDocGo() {
  var t = (($('bl_doctext') || {}).value || '').trim(); if (t.length < 20) { toast('나눔지 글을 넣어 주세요'); return; }
  blDocWait(''); blDocSend([], t);
}
var BL_DOCB = false;
function blDocWait(t) {
  MD.on = 0;
  modal('<h2>AI가 나눔지를 읽고 있어요</h2><div class="hint" id="bl_docst">' + (t || '20~40초쯤 걸려요') + '</div><p class="muted" style="font-size:.85rem">이 창을 닫고 다른 일을 해도 돼요. 다 읽으면 알려 드려요. (앱은 닫지 마세요)</p><button class="btn light" onclick="closeModal()">닫고 기다리기</button>');
}
function blDocWaiting() { return !!$('bl_docst'); }
function blDocHere(date) { return S.view === 'bulletin' && S.params.t === '입력' && (S.params.date || nextSunday()) === date && !!$('bl_설교제목'); }
function blDocSend(parts, text) {
  var date = S.params.date || nextSunday(), st = $('bl_docst'), who = S.user; if (st) st.textContent = '20~40초쯤 걸려요';
  BL_DOCB = true;
  call('aiReadDoc', { files: parts, text: text, date: date, season: lcInfo(date).label }, 'silent').then(function (o) {
    BL_DOCB = false; if (S.user !== who) return;
    var mine = blDocWaiting(); if (mine) closeModal();
    if (!blDocHere(date)) {   // 다른 화면에 있음: 두었다가 [내용 입력]을 열 때 빈 칸에 넣음
      var m = {}; Object.keys(BL_DOC).forEach(function (k) { if (o[k]) m[k] = o[k]; }); BL_AIP[date] = Object.assign(BL_AIP[date] || {}, m);
      toast('✓ 나눔지를 다 읽었어요 · ' + shortD(date) + ' 주보 [내용 입력]을 열면 빈칸에 들어가 있어요' + (o.날짜 && o.날짜 !== date ? ' (자료에 적힌 날짜는 ' + shortD(o.날짜) + ')' : ''), 8000); return;
    }
    var n = blDocFill(o, date); if (!$('modal').innerHTML) blDocDone(o, n);
  }).catch(function (e) { BL_DOCB = false; if (S.user === who) blDocFail(e, text); });
}
function blDocFail(e, text) {
  var m = (e && (e.error || (e instanceof Error && !/늦음|fetch|network|load failed/i.test(e.message) && e.message))) || '인터넷이 약하거나 AI가 바빠서 답을 받지 못했어요. 잠시 후 다시 해 주세요';
  if (!blDocWaiting()) { toast('⚠ 나눔지를 읽지 못했어요: ' + m, 9000); return; }
  closeModal();
  modal('<h2>나눔지를 읽지 못했어요</h2><div class="hint warn">' + esc(m) + '</div><button class="btn" id="bl_docre" style="margin-top:.7rem">다시 하기</button>');
  $('bl_docre').onclick = function () { closeModal(); if (text) blDocPaste(text); else blDocPick(); };
}
/** 다 읽은 뒤: 무엇을 찾았는지 한눈에 · 못 찾은 것과 확인할 곳 */
function blDocDone(o, n) {
  $('toast').style.display = 'none';   // 알림이 단추를 가리지 않게
  var q = blLines(o.나눔질문).length, row = function (k, v) { return '<div class="list-item"><span class="grow"><span class="muted">' + k + '</span><br>' + (v ? '<b>' + esc(v) + '</b>' : '<b style="color:var(--warn)">자료에서 못 찾았어요</b>') + '</span></div>'; };
  modal('<h2>AI가 읽은 내용</h2><p class="muted" style="margin:.1rem 0 .3rem">' + (n ? n + '칸을 채웠어요. ' : '새로 채울 칸이 없었어요. ') + '원본과 맞는지 보고 고친 뒤 맨 아래 [저장]을 눌러 주세요.</p>' +
    row('제목', o.설교제목) + row('본문', o.본문) + row('나눔 질문', q ? q + '개' : '') + row('인도자 도움말', o.나눔도움 ? '있음' : '') +
    ((o.확인 || []).length ? '<div class="hint warn" style="margin-top:.6rem"><b>꼭 확인해 주세요</b><br>' + o.확인.map(esc).join('<br>') + '</div>' : '') +
    (BL_AIBUSY || !(o.설교제목 || o.본문) ? '' : '<button class="btn" style="margin-top:.8rem" onclick="closeModal();blAi()">' + ic('bulb') + ' 말씀 묵상 빈칸도 AI로 채우기</button>') +
    '<button class="btn light" style="margin-top:.5rem" onclick="closeModal()">확인</button>');
}
/** 읽은 내용 → 칸. 자료 날짜가 다르면 그 주일로 옮길지 묻고, 이미 쓴 칸은 물어보고 바꿈. 채운 칸 수를 돌려줌 */
var BL_DOC = { 설교제목: '설교제목', 본문: '본문', 설교자: '설교자', 본문말씀: '본문말씀', 한마디: '한마디', 나눔질문: '나눔질문', 나눔도움: '나눔도움', 설교요약: '설교요약', 설교묵상: '설교묵상' };
function blDocFill(o, date) {
  if (o.날짜 && o.날짜 !== date) {
    var dd = parseD(o.날짜); if (dd.getDay()) o.날짜 = addDays(o.날짜, 7 - dd.getDay());
    if (o.날짜 !== date && confirm('자료에 적힌 날짜는 ' + fmtD(o.날짜) + '이에요.\n그 주일 주보에 넣을까요?\n(취소 = 지금 보는 ' + fmtD(date) + ' 주보에 넣기)')) { S.params.date = o.날짜; render(); }
  }
  var fill = [], clash = [];
  Object.keys(BL_DOC).forEach(function (k) {
    var v = String(o[k] || '').trim(), el = $('bl_' + BL_DOC[k]); if (!v || !el) return;
    if (el.value.trim() && el.value.trim() !== v) clash.push([el, v]); else if (!el.value.trim()) fill.push([el, v]);
  });
  if (clash.length && confirm('이미 쓴 칸 ' + clash.length + '개가 있어요. 자료 내용으로 바꿀까요?\n(취소 = 빈칸만 채우기)')) fill = fill.concat(clash);
  fill.forEach(function (x) { x[0].value = x[1]; });
  blKeep();
  toast(fill.length ? fill.length + '칸을 채웠어요 · 꼭 읽고 고친 뒤 [저장]을 눌러 주세요' : '새로 채울 칸이 없었어요');
  return fill.length;
}
/** AI 답 정리: [배경]은 신학 칸으로, 신학을 새로 채우면 예전 역사 칸은 비움 */
function blAiNorm(o) {
  o = o || {};
  if (o.배경) o.신학 = o.배경;
  else if (o.역사 && o.신학) o.신학 = o.역사 + ' ' + o.신학;
  else if (o.역사 && !o.신학) o.신학 = o.역사;
  return o;
}
/** AI 초안의 칸 → 화면 칸 */
var BL_AIK = [['성경', '묵상_성경'], ['신학', '묵상_신학'], ['역사', '묵상_역사'], ['적용', '묵상_적용'], ['찬양', '묵상_찬양'], ['지난요약', 'prevsum'], ['지난묵상', 'prevmed']];
/** ow = 쓴 칸도 바꾸기 (지난주 칸은 늘 빈 칸만) · was = 부탁할 때의 글: 그사이 손으로 고친 칸은 건드리지 않음. 채운 칸 수 */
function blAiFill(o, ow, was) {
  o = blAiNorm(o); var n = 0;
  BL_AIK.forEach(function (x) {
    var el = $('bl_' + x[1]), v = o[x[0]]; if (!el || !v) return;
    var now = el.value.trim(); if (now && (!ow || /^prev/.test(x[1]) || (was && now !== was[x[1]]))) return;
    el.value = v; n++;
    if (x[0] === '신학' && ow && $('bl_묵상_역사')) $('bl_묵상_역사').value = '';
  });
  return n;
}
/* 주보 AI 초안: 뒤에서 만들고(앱은 계속 쓸 수 있음), 끝나면 알림. 다른 화면에 있으면 BL_AIP 에 두었다가 [내용 입력]을 열 때 넣음 */
var BL_AIBUSY = false, BL_AIP = {};
function blAiBtn() { if (S.view === 'bulletin' && S.params.t === '입력') { blKeep(); render(); } }
/** 못 받은 묵상 칸 이름 */
function blAiMiss(o) { return [['성경', '본문 이야기'], ['신학', '배경 · 의미'], ['찬양', '찬양 묵상']].filter(function (x) { return !(o || {})[x[0]]; }).map(function (x) { return x[1]; }).join(', '); }
function blAi() {
  if (BL_AIBUSY) { toast('AI가 아직 쓰는 중이에요'); return; }
  var p = blAiIn(); if (!p.title && !p.verse) { toast('설교 제목이나 본문을 먼저 써 주세요'); return; }
  if (blAiNeed()) return;
  var date = S.params.date || nextSunday(), was = {}, ow = false;
  BL_AIK.forEach(function (x) { var el = $('bl_' + x[1]); was[x[1]] = el ? el.value.trim() : ''; });
  var have = ['묵상_성경', '묵상_신학', '묵상_찬양'].filter(function (k) { return was[k]; }).length;
  if (have) {
    ow = confirm('이미 쓴 묵상 칸이 ' + have + '개 있어요. 그 칸도 AI 글로 새로 바꿀까요?\n(취소 = 쓴 글은 그대로 두고 빈칸만 채우기)');
    if (!ow && have === 3 && !(p.prev && (p.prev.title || p.prev.verse) && (!p.prev.sum || !p.prev.med))) { toast('채울 빈칸이 없어요'); return; }
  }
  BL_AIBUSY = true; blAiBtn();
  toast('AI가 묵상 초안을 쓰고 있어요 · 20~40초쯤 걸려요 · 그동안 다른 화면을 써도 돼요', 5000);
  call('aiMeditate', p, 'silent').then(function (o) {
    BL_AIBUSY = false;
    var here = S.view === 'bulletin' && S.params.t === '입력' && (S.params.date || nextSunday()) === date && $('bl_묵상_성경');
    if (here) {
      var n = blAiFill(o, ow, was), no = blAiMiss(o); blKeep(); blAiBtn();
      toast(n ? '✓ AI가 ' + n + '칸을 채웠어요 · 꼭 읽고 고친 뒤 [저장]을 눌러 주세요' + (no ? ' · ' + no + '은 못 받았어요' : '') : '⚠ AI 답을 칸에 맞추지 못했어요 · 다시 눌러 주세요', 6000);
      return;
    }
    var m = {}, n2 = 0; o = blAiNorm(o); if (ow) { m._ow = 1; if (o.신학) m.묵상_역사 = ''; }
    if (p.prev && !p.prev.sum && o.지난요약) { m._prevsum = o.지난요약; n2++; }
    if (p.prev && !p.prev.med && o.지난묵상) { m._prevmed = o.지난묵상; n2++; }
    [['성경', '묵상_성경'], ['신학', '묵상_신학'], ['역사', '묵상_역사'], ['적용', '묵상_적용'], ['찬양', '묵상_찬양']].forEach(function (x) { if (o && o[x[0]] && (ow || !was[x[1]])) { m[x[1]] = o[x[0]]; n2++; } });
    if (!n2) { toast('⚠ 주보 AI 답을 칸에 맞추지 못했어요 · 다시 눌러 주세요', 6000); return; }
    BL_AIP[date] = Object.assign(BL_AIP[date] || {}, m);
    toast('✓ ' + shortD(date) + ' 주보 AI 초안이 다 됐어요 · 주보 [내용 입력]을 열면 들어가 있어요 (저장은 직접)', 7000);
  }).catch(function (e) {
    BL_AIBUSY = false; blAiBtn();
    toast('⚠ 주보 AI 초안을 못 만들었어요: ' + ((e && e.error) || '인터넷 연결을 확인해 주세요'), 9000);
  });
}
/** 키 없이도: ChatGPT · Gemini · Claude 에 붙여넣을 부탁 글 */
function blAiPrompt(p) {
  return ['너는 한국 장로교회 고등부 주보에 들어갈 "묵상 도움글"을 쓰는 사역자야. 독자는 고등학생이야.',
    '이번 주 설교 제목: ' + (p.title || '(없음)'), '성경 본문: ' + (p.verse || '(없음)'), p.memo ? '핵심 구절: ' + p.memo : '', p.help ? '교역자 나눔지 내용(설교 방향 · 여기에 어긋나지 않게): ' + String(p.help).slice(0, 2000) : '', p.season ? '교회력(예장통합): ' + p.season + ' (배경 칸에 절기와 오늘 말씀의 연결을 짧게)' : '', p.songs ? '이번 주 찬양 곡 제목: ' + p.songs : '', p.note ? '찬양 인도자의 묵상: ' + p.note : '', '',
    '아래 세 칸을 써 줘. 고등학생이 말씀을 깊이 이해하도록, 그래도 휴대폰으로 읽기 좋게. 쉬운 말, 존댓말(~해요체). 적용 · 나눔은 목사님 나눔 질문이 따로 있으니 쓰지 마.',
    '[성경] 본문에서 무슨 일이 있었는지 2~3문장. 앞뒤 흐름(누가 · 어디서 · 왜)과 핵심 구절의 뜻이 보이게.', '[배경] 3~4문장. 그때 그곳의 역사 · 문화 배경(시대, 장소, 풍습, 원래 듣던 사람들)과, 이 말씀이 하나님 · 예수님 · 복음에 대해 알려 주는 신학적 의미를 함께 (개혁주의 장로교 관점). 성경 전체 흐름(구약 약속 → 예수님)과 이어지면 한 구절 넣어 줘. 어려운 용어는 풀어서. 확실한 사실만 쓰고 불확실하면 "~로 알려져 있어요"처럼 써.',
    '[찬양] ' + (p.songs ? '찬양 곡들이 어떤 고백인지 오늘 말씀과 이어서 1~2문장 (가사 인용 없이).' + (p.note ? ' 찬양 인도자의 묵상을 중심으로 짧게 다듬어 줘.' : '') : '말씀을 기억하며 찬양하는 마음을 1문장.'), '',
    '형식: 각 칸을 [성경] [배경] [찬양] 으로 시작하고 다른 말은 붙이지 마. 이 세 칸은 합쳐서 400자 안쪽으로.'].concat(blAiPrevPart(p)).filter(function (x, i, a) { return x !== '' || (a[i - 1] !== ''); }).join('\n');
}
/** 지난주 설교 → [지난요약] [지난묵상] 부탁 (빈 칸만 · Code.gs aiPrevPart_ 와 같은 내용) */
function blAiPrevPart(p) {
  var v = p.prev || {}; if ((!v.title && !v.verse) || (v.sum && v.med)) return [];
  return ['', '--- 지난주 설교 (주보 "지난주 말씀 다시 보기"용) ---', '지난주 설교 제목: ' + (v.title || '(없음)'), '지난주 성경 본문: ' + (v.verse || '(없음)'),
    v.word ? '지난주 본문 말씀: ' + v.word : '', v.one ? '지난주 오늘의 한마디: ' + v.one : '', v.qs ? '지난주 나눔 질문: ' + v.qs : '', v.help ? '지난주 나눔 도움말(설교 내용): ' + String(v.help).slice(0, 1500) : '',
    v.sum ? '지난주 설교 요약(이미 있음): ' + v.sum : '',
    !v.sum ? '[지난요약] 지난주 설교의 핵심을 2~3문장으로 요약 (자료에 있는 내용만).' : '', !v.med ? '[지난묵상] 지난주 말씀을 한 주 동안 되새길 짧은 글 1문장 + 실천 한 가지 1문장.' : '',
    '', '지난주 칸도 [지난요약] [지난묵상] 으로 시작해 줘 (부탁한 칸만).'];
}
function blAiCopy() {
  var p = blAiIn(); if (!p.title && !p.verse) { toast('설교 제목이나 본문을 먼저 써 주세요'); return; }
  copyText(blAiPrompt(p), '복사했어요 · ChatGPT · Gemini · Claude 에 붙여넣으세요');
}
function blAiPaste() {
  modal('<h2>AI 답 붙여넣기</h2><p class="muted">AI가 준 답을 통째로 붙여넣으세요. [성경] [배경] [찬양] 칸으로 나눠서 넣어요.</p>' +
    '<textarea id="bl_paste" rows="10" placeholder="[성경] ...\n[배경] ...\n[찬양] ..."></textarea>' +
    '<button class="btn" style="margin-top:.7rem" onclick="blAiPasteGo()">칸에 넣기</button>');
}
function blAiPasteGo() {
  var t = ($('bl_paste') || {}).value || '', keys = ['성경', '배경', '신학', '역사', '적용', '찬양', '지난요약', '지난묵상', '설교제목', '본문', '한마디', '나눔질문', '나눔도움', '설교요약', '설교묵상'], o = {};
  keys.forEach(function (k) {
    var re = new RegExp('\\[\\s*' + k + '\\s*\\]([\\s\\S]*?)(?=\\[\\s*(?:' + keys.join('|') + ')\\s*\\]|$)');
    var m = re.exec(t); o[k] = m ? m[1].replace(/^[\s:：\-]+/, '').replace(/\*\*/g, '').trim() : '';
  });
  closeModal(); var n = blAiFill(o, true);
  ['설교제목', '본문', '한마디', '나눔질문', '나눔도움', '설교요약', '설교묵상'].forEach(function (k) {
    var el = $('bl_' + k), v = o[k]; if (!el || !v) return;
    if (k === '나눔질문') v = v.split('\n').map(function (x) { return x.replace(/^[\s·•\-*]*\d*\s*[.)]?\s*/, '').trim(); }).filter(Boolean).join('\n');
    el.value = v; n++;
  });
  toast(n ? n + '칸을 채웠어요 · 읽고 고쳐 주세요' : '[성경] 같은 칸 이름을 찾지 못했어요');
}
function blAiSetup() {
  var ai = S.params._ai || {};
  modal('<h2>AI 자동 연결 (구글 Gemini)</h2>' +
    '<div class="hint">구글 계정만 있으면 무료로 쓸 수 있어요. AI에는 설교 제목 · 본문 · 찬양 제목과, 올린 <b>나눔지 사진 · PDF · 글</b>을 보내요. 학생 이름이나 연락처가 있는 자료는 올리지 마세요.</div>' +
    '<ol class="steps" style="margin:.6rem 0"><li><i>1</i><div><b>aistudio.google.com</b> 에 구글 계정으로 들어가요</div></li><li><i>2</i><div><b>Get API key</b> → <b>API 키 만들기</b> → 키 복사</div></li>' +
    '<li><i>3</i><div>아래 칸에 붙여넣고 [저장] (키는 서버에만 저장되고 화면에 다시 보이지 않아요)</div></li><li><i>4</i><div><b>처음 한 번만:</b> Apps Script 편집기에서 <b>aiAuthorize</b> 를 골라 [실행] → 권한 허용</div></li></ol>' +
    '<label>API 키 ' + (ai.has ? '<span class="badge g">연결돼 있어요</span>' : '') + '</label><input id="bl_key" type="password" autocomplete="off" placeholder="' + (ai.has ? '바꿀 때만 새 키를 넣으세요' : 'AIza 로 시작하는 키') + '">' +
    '<div class="row" style="margin-top:.7rem"><button class="btn" onclick="blAiKeySave()">저장</button>' + (ai.has ? '<button class="btn light" onclick="blAiKeySave(1)">연결 끊기</button>' : '') + '</div>' +
    '<p class="muted" style="font-size:.8rem;margin-top:.6rem">무료 사용은 하루 사용량 제한이 있고, 보낸 자료가 구글 서비스 개선에 쓰일 수 있어요. 학생 명단 · 출석 · 상담 내용은 보내지 않아요.</p>');
}
function blAiKeySave(off) {
  var k = off ? '' : (($('bl_key') || {}).value || '').trim();
  if (!off && !k) { toast('키를 붙여넣어 주세요'); return; }
  call('saveAiKey', { key: k }).then(function (x) { S.params._ai = { has: x.has, admin: true }; closeModal(); blKeep(); render(); toast(x.has ? 'AI를 연결했어요' : '연결을 끊었어요'); });
}
function blImage() {
  var d = S.params._data; if (!d) return;
  var date = S.params.date || nextSunday(), B = blData(d, date);
  if (B.sample && !confirm(fmtD(date) + ' 주보는 아직 쓰지 않았어요. 지금 보이는 것은 샘플이에요.\n그래도 샘플을 이미지로 만들까요?')) return;
  loading(true);
  loadH2C().then(function () {
    var box = document.createElement('div');
    box.style.cssText = 'position:fixed;left:-10000px;top:0;width:' + BL_W + 'px';
    box.innerHTML = blHtml(B); document.body.appendChild(box);
    return html2canvas(box.firstChild, { scale: 2, backgroundColor: { cute: '#fff7e8', classic: '#fbfaf6' }[dsg()] || '#eef2f8', logging: false, useCORS: true, onclone: plainDoc }).then(function (cv) {
      document.body.removeChild(box);
      cv.toBlob(function (blob) { loading(false); rpSaveBlob(blob, '고등부_주보_' + (B.sample ? '샘플_' : '') + date + '.png', 'image/png', '주보 이미지를 저장했어요'); }, 'image/png');
    }).catch(function (e) { try { document.body.removeChild(box); } catch (x) {} throw e; });
  }).catch(function () { loading(false); toast('이미지를 만들지 못했어요. 인터넷 연결을 확인해 주세요'); });
}

VIEWS.about = function () { return topbar('앱 소개') + aboutPage(false); };

/* ---------- 공지 ---------- */
VIEWS.notices = function () {
  if (!S.params._data) { callLive('getNotices', {}, function (d) { S.params._data = d; render(); }); return topbar('공지') + '<div class="empty load">불러오는 중…</div>'; }
  // 중요 공지는 맨 위에 고정, 그 안에서도 나머지도 최신 날짜부터 (같은 날이면 나중에 쓴 것 먼저)
  var rows = S.params._data.map(function (n, i) { return [n, i]; }).sort(function (a, b) {
    var x = a[0], y = b[0];
    if ((x.중요 === 'Y') !== (y.중요 === 'Y')) return x.중요 === 'Y' ? -1 : 1;
    if ((x.날짜 || '') !== (y.날짜 || '')) return (x.날짜 || '') < (y.날짜 || '') ? 1 : -1;
    var nx = /^Gt/.test(x.ID || ''), ny = /^Gt/.test(y.ID || '');   // 방금 이 기기에서 쓴 공지가 먼저
    if (nx !== ny) return nx ? -1 : 1;
    return nx ? b[1] - a[1] : a[1] - b[1];
  }).map(function (r) { return r[0]; });
  // 이 화면에 들어온 순간 안 읽었던 공지는 '안 읽은 공지' 칸에 모아 보여 주고, 읽은 것으로 기억 (다음부터 빨간 점 없음)
  var NEW = S.params._new = S.params._new || {}, un = unreadNotices(rows);
  if (un.length) { un.forEach(function (n) { NEW[n.ID] = 1; }); nMark(un.map(function (n) { return n.ID; })); }
  var card = function (n) {
    return '<div class="card' + (n.중요 === 'Y' ? ' nimp' : '') + '" style="' + (n.중요 === 'Y' ? 'border-left:4px solid var(--warn-c)' : '') + '"><div class="muted">' + (NEW[n.ID] ? '<span class="nbadge">새 공지</span>' : '') + (n.중요 === 'Y' ? '<b>[중요]</b> · ' : '') + esc(fmtD(n.날짜)) + ' · ' + esc(n.작성자) + '</div>' +
      '<h3 style="margin-top:.3rem">' + esc(n.제목) + '</h3><div class="pre">' + esc(n.내용) + '</div>' +
      (isAdmin() || (n.작성자 === S.user && canWrite()) ? '<div class="row" style="margin-top:.6rem"><button class="btn light small" onclick="noticeForm(\'' + n.ID + '\')">고치기</button><button class="btn danger small" onclick="delNotice(\'' + n.ID + '\')">삭제</button></div>' : '') + '</div>';
  };
  var fresh = rows.filter(function (n) { return NEW[n.ID]; }), seen = rows.filter(function (n) { return !NEW[n.ID]; });
  var sec = function (title, cnt, cls) { return '<div class="sec-h"><h2>' + title + '</h2><span class="ncount' + (cls || '') + '">' + cnt + '</span></div>'; };
  var html = !rows.length ? '<div class="empty">공지가 없어요</div>' :
    (fresh.length ? sec('안 읽은 공지', fresh.length) + '<div class="cols">' + fresh.map(card).join('') + '</div>' : '<div class="hint" style="margin-top:.9rem">새 공지를 모두 읽었어요. 꼼꼼히 챙겨 주셔서 고마워요.</div>') +
    (seen.length ? sec('읽은 공지', seen.length, ' g') + '<div class="cols">' + seen.map(card).join('') + '</div>' : '');
  return topbar('공지') + (canWrite() ? '<button class="btn" style="margin-top:.8rem" onclick="noticeForm()">+ 공지 쓰기</button>' : '') + html;
};
function noticeForm(id) {
  var n = id ? S.params._data.filter(function (x) { return x.ID === id; })[0] : { 날짜: todayStr(), 작성자: S.user };
  modal('<h2>' + (id ? '공지 고치기' : '공지 쓰기') + '</h2><label>제목</label><input id="g_t" value="' + esc(n.제목 || '') + '">' +
    '<label>날짜</label><input id="g_d" type="date" value="' + esc(n.날짜) + '">' +
    '<label>내용</label><textarea id="g_c" style="min-height:12rem">' + esc(n.내용 || '') + '</textarea>' +
    '<label style="display:flex;align-items:center;gap:.5rem"><input id="g_i" type="checkbox" style="width:1.6rem;height:1.6rem" ' + (n.중요 === 'Y' ? 'checked' : '') + '> 중요 공지 (맨 위에 고정)</label>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveNotice(\'' + (id || '') + '\')">저장</button>');
}
function saveNotice(id) {
  var o = { ID: id || undefined, 제목: $('g_t').value.trim(), 날짜: $('g_d').value, 내용: $('g_c').value.trim(), 중요: $('g_i').checked ? 'Y' : '', 작성자: S.user };
  if (!o.제목) { toast('제목을 써 주세요'); return; }
  if (!o.ID) o.ID = newId('G');
  nMark([o.ID]);
  if (S.params._data) upsertLocal(S.params._data, o);
  if (!S.boot.latestNotice || o.날짜 >= S.boot.latestNotice.날짜) S.boot.latestNotice = o;
  enqueue('saveNotice', o);
  closeModal(); render(); toast('공지를 올렸어요');
}
function delNotice(id) { if (!confirm('이 공지를 삭제할까요?')) return; removeLocal(S.params._data, id); enqueue('deleteNotice', { id: id }); render(); }


/* ========================= 접수: 앱 수정 요청 · 고등부 건의 · 사역 기안 =========================
   누구나 씀 → 담당 선생님이 상태(접수 → 검토 중 → 승인/보류 → 완료)와 답변. 의견은 볼 수 있는 사람 누구나 */
var RQ_KIND = { '앱 수정': { icon: 'wrench', cls: 't-sky', label: '앱 수정 요청', ph: '예) 출석부에서 사유를 고를 때 "시험"도 있으면 좋겠어요' },
  '건의': { icon: 'bulb', cls: 't-peach', label: '고등부 건의', ph: '예) 여름수련회 전에 교사 기도 모임을 따로 했으면 해요' },
  '기안': { icon: 'doc', cls: 't-lilac', label: '사역 기안', ph: '이 행사를 왜 하는지, 기대하는 것' } };
var RQ_ST = ['접수', '검토 중', '승인', '보류', '완료'];
var RQ_TPL = {
  '졸업여행': '· 일정: 1일차 / 2일차\n· 이동: (차량 · 기차 등)\n· 숙소: \n· 프로그램: \n· 준비물 · 안전: \n· 예산 내역: 교통 / 숙박 / 식비 / 기타',
  '교사 회식': '· 장소 · 메뉴: \n· 참석 예정: \n· 1인 예상 비용: \n· 예산 내역: ',
  '수련회 · 행사': '· 일정 · 순서: \n· 맡은 사람: \n· 준비물: \n· 예산 내역: ',
  '기타': ''
};
function rqBadge(st) { var c = st === '승인' || st === '완료' ? 'g' : st === '검토 중' ? 'w' : st === '보류' ? 'r' : ''; return '<span class="badge ' + c + '">' + esc(st || '접수') + '</span>'; }
function rqSeenKey() { return 'hs_rqseen_' + (S.boot && S.boot.year); }
function rqSeen(r) { var m = storeO(rqSeenKey()) || {}; m[r.ID] = r.sig; store(rqSeenKey(), m); }
/** 내 접수 중 답변 · 상태 · 의견이 바뀐 것 */
function rqChanged() {
  var m = storeO(rqSeenKey()) || {}, L = ((S.boot.requests || {}).mine || []);
  return L.filter(function (r) { return m[r.ID] !== undefined ? m[r.ID] !== r.sig : r.상태 !== '접수'; });
}
function rqCard() {
  if (isPastYear()) return '';
  var R = S.boot.requests || {}, fresh = R.fresh || [], ch = rqChanged(), rows = [];
  fresh.slice(0, 3).forEach(function (r) { rows.push('<button class="mmrow" onclick="go(\'requests\',{open:\'' + r.ID + '\'})"><span><b>' + esc(r.제목) + '</b> <span class="muted">' + esc(r.종류) + ' · ' + esc(r.작성자) + '</span></span></button>'); });
  ch.slice(0, 3).forEach(function (r) { rows.push('<button class="mmrow" onclick="go(\'requests\',{open:\'' + r.ID + '\'})"><span><b>' + esc(r.제목) + '</b> <span class="muted">' + esc(r.종류) + '</span></span><em>' + rqBadge(r.상태) + ' 새 소식이 있어요</em></button>'); });
  if (!rows.length) return '';
  var h = (fresh.length ? '새로 들어온 접수 ' + fresh.length + '건' : '') + (fresh.length && ch.length ? ' · ' : '') + (ch.length ? '내 접수 소식 ' + ch.length + '건' : '');
  return '<div class="card memo-home rq-home"><b>' + ic('inbox') + ' ' + h + '</b>' + rows.join('') + '</div>';
}
VIEWS.reqApp = function () { S.params.kind = '앱 수정'; return VIEWS.requests(S.params); };
VIEWS.reqIdea = function () { S.params.kind = '건의'; return VIEWS.requests(S.params); };
VIEWS.reqPlan = function () { S.params.kind = '기안'; return VIEWS.requests(S.params); };
VIEWS.requests = function (p) {
  if (!p._data) {
    call('getRequests').then(function (d) { CACHE.requests = d; if (/^req|^requests$/.test(S.view)) { S.params._data = d; render(); } });
    return topbar('요청 · 건의') + '<div class="empty load">불러오는 중…</div>';
  }
  if (p.open) { var oid = p.open; p.open = ''; setTimeout(function () { reqView(oid); }, 0); }
  var k = p.kind || '', mine = !!p.mine, L = p._data.filter(function (r) { return (!k || r.종류 === k) && (!mine || r.작성자 === S.user); });
  var C = function (lbl, on, js) { return '<button class="chip ' + (on ? 'on' : '') + '" onclick="' + js + ';render()">' + lbl + '</button>'; };
  var chips = C('전체', !k, "S.params.kind=''") + REQ_KINDS().map(function (x) { return C(esc(x === '앱 수정' ? '앱 수정' : x), k === x, "S.params.kind='" + x + "'"); }).join('') +
    C('내가 쓴 것', mine, 'S.params.mine=' + (!mine));
  var seen = storeO(rqSeenKey()) || {};
  var list = L.map(function (r) {
    var K = RQ_KIND[r.종류] || RQ_KIND['건의'], nw = r.작성자 === S.user && seen[r.ID] !== undefined && seen[r.ID] !== r.sig;
    return '<button class="list-item rq-item" onclick="reqView(\'' + r.ID + '\')"><span class="rq-ic ' + K.cls + '">' + ic(K.icon) + '</span>' +
      '<span class="rq-t"><b>' + esc(r.제목) + (nw ? ' <i class="rq-new">새 소식</i>' : '') + '</b><small>' + esc(r.종류) + ' · ' + esc(shortD(r.날짜)) + ' · ' + esc(r.작성자) +
      (r.공개 === '관리자만' ? ' · 🔒' : '') + (r.의견 ? ' · 의견 ' + String(r.의견).split('\n').length : '') + '</small></span>' + rqBadge(r.상태) + '</button>';
  }).join('');
  var W = function (kind) { var K = RQ_KIND[kind]; return '<button class="rq-w ' + K.cls + '" onclick="reqForm(\'\',\'' + kind + '\')"><span class="ib">' + ic(K.icon) + '</span><b>' + K.label + '</b></button>'; };
  return topbar('요청 · 건의') +
    '<div class="rq-ws">' + W('앱 수정') + W('건의') + W('기안') + '</div>' +
    '<div class="hint" style="margin-top:.45rem">앱이 불편한 점, 고등부에 바라는 점, 졸업여행 · 회식 같은 사역 계획을 올려 주세요. 담당 선생님이 확인하고 답해요.</div>' +
    '<div class="chips">' + chips + '</div>' + (list || '<div class="empty">' + (mine ? '내가 쓴 접수가 없어요' : '아직 접수된 것이 없어요') + '</div>');
};
function REQ_KINDS() { return ['앱 수정', '건의', '기안']; }
function rqById(id) { return ((S.params._data) || CACHE.requests || []).filter(function (r) { return r.ID === id; })[0]; }
function rqPut(r) {
  var L = S.params._data || CACHE.requests; if (!L) return;
  var f = L.filter(function (x) { return x.ID === r.ID; })[0];
  if (f) { for (var k in r) f[k] = r[k]; } else L.unshift(r);
  var mine = ((S.boot.requests = S.boot.requests || { fresh: [], mine: [] }).mine), m = mine.filter(function (x) { return x.ID === r.ID; })[0];
  if (r.작성자 === S.user) { if (m) { m.상태 = r.상태; m.sig = r.sig; m.제목 = r.제목; } else mine.push({ ID: r.ID, 종류: r.종류, 제목: r.제목, 상태: r.상태, sig: r.sig }); }
  if (r.상태 !== '접수') S.boot.requests.fresh = (S.boot.requests.fresh || []).filter(function (x) { return x.ID !== r.ID; });
}
function rqCanEdit(r) { return isAdmin() || (r.작성자 === S.user && r.상태 !== '승인' && r.상태 !== '완료'); }
function reqForm(id, kind) {
  var r = id ? rqById(id) : { 종류: kind || '건의', 공개: '전체' }, K = RQ_KIND[r.종류] || RQ_KIND['건의'], plan = r.종류 === '기안';
  var f = function (k, label, ph, type) { return '<label>' + label + '</label><input id="rq_' + k + '"' + (type ? ' inputmode="' + type + '"' : '') + ' value="' + esc(r[k] || '') + '" placeholder="' + esc(ph || '') + '">'; };
  modal('<h2>' + (id ? '고치기 · ' : '') + K.label + '</h2>' +
    (plan && !id ? '<label>어떤 기안인가요?</label><div class="chips wrap">' + Object.keys(RQ_TPL).map(function (t) { return '<button class="chip" onclick="rqTpl(this,\'' + t + '\')">' + t + '</button>'; }).join('') + '</div>' : '') +
    f('제목', plan ? '행사 이름' : '제목', plan ? '예) 2027 고3 졸업여행' : '한 줄로') +
    (plan ? f('행사일', '일시', '예) 2027-02-10 ~ 02-11 (1박 2일)') + f('장소', '장소', '예) 강릉') + f('대상', '대상 · 인원', '예) 고3 12명 + 교사 3명') + f('예산', '예산 (원)', '예) 1200000', 'numeric') : '') +
    '<label>' + (plan ? '목적 · 기대' : '내용') + '</label><textarea id="rq_내용" placeholder="' + esc(K.ph) + '" style="min-height:' + (plan ? '5' : '8') + 'rem">' + esc(r.내용 || '') + '</textarea>' +
    (plan ? '<label>세부 계획</label><textarea id="rq_세부" style="min-height:9rem" placeholder="일정, 준비물, 예산 내역 등">' + esc(r.세부 || '') + '</textarea>' : '') +
    '<label class="rq-lock"><input type="checkbox" id="rq_공개"' + (r.공개 === '관리자만' ? ' checked' : '') + '> 담당 선생님만 보기 <span class="muted">(안 고르면 선생님 모두 볼 수 있어요)</span></label>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveReq(\'' + (id || '') + '\',\'' + r.종류 + '\')">' + (id ? '저장' : '올리기') + '</button>');
}
function rqTpl(el, t) {
  [].forEach.call(el.parentNode.children, function (c) { c.classList.toggle('on', c === el); });
  var n = $('rq_제목'), d = $('rq_세부');
  if (n && !n.value.trim() && t !== '기타') n.value = t;
  if (d && !d.value.trim()) d.value = RQ_TPL[t];
}
function saveReq(id, kind) {
  var g = function (k) { var e = $('rq_' + k); return e ? e.value.trim() : undefined; };
  var o = { ID: id || undefined, 종류: kind, 제목: g('제목'), 내용: g('내용'), 공개: $('rq_공개').checked ? '관리자만' : '전체', 행사일: g('행사일'), 장소: g('장소'), 대상: g('대상'), 예산: g('예산'), 세부: g('세부') };
  if (!o.제목) { toast('제목을 써 주세요'); return; }
  call('saveRequest', o).then(function (r) { rqPut(r); rqSeen(r); closeModal(); render(); toast(id ? '고쳤어요' : '올렸어요. 담당 선생님께 전해져요'); });
}
function reqView(id) {
  var r = rqById(id); if (!r) return;
  if (r.작성자 === S.user) { rqSeen(r); }
  var K = RQ_KIND[r.종류] || RQ_KIND['건의'], plan = r.종류 === '기안';
  var row = function (k, v) { return v ? '<div class="rq-kv"><span>' + k + '</span><b>' + esc(v) + '</b></div>' : ''; };
  var ops = String(r.의견 || '').split('\n').filter(Boolean).map(function (l) {
    var m = l.match(/^(\d{4}-\d{2}-\d{2}) ([^:]+): ([\s\S]*)$/);
    return m ? '<div class="mm"><p>' + esc(m[3]) + '</p><small>' + esc(shortD(m[1])) + ' · ' + esc(m[2]) + '</small></div>' : '<div class="mm"><p>' + esc(l) + '</p></div>';
  }).join('');
  modal('<div class="rq-hd"><span class="rq-ic ' + K.cls + '">' + ic(K.icon) + '</span><span>' + esc(K.label) + '</span>' + rqBadge(r.상태) + '</div>' +
    '<h2 style="margin-top:.35rem">' + esc(r.제목) + '</h2><p class="muted" style="margin:.1rem 0 .5rem">' + esc(r.날짜) + ' · ' + esc(r.작성자) + (r.고친날 ? ' · ' + esc(shortD(r.고친날)) + ' 고침' : '') + (r.공개 === '관리자만' ? ' · 🔒 담당 선생님만 보기' : '') + '</p>' +
    (plan ? '<div class="card rq-plan">' + row('일시', r.행사일) + row('장소', r.장소) + row('대상', r.대상) + row('예산', r.예산 ? Number(r.예산).toLocaleString() + '원' : '') + '</div>' : '') +
    (r.내용 ? (plan ? '<h3 class="mg-h" style="margin-top:.6rem">목적 · 기대</h3>' : '') + '<p class="pre rq-body">' + esc(r.내용) + '</p>' : '') +
    (plan && r.세부 ? '<h3 class="mg-h" style="margin-top:.6rem">세부 계획</h3><p class="pre rq-body">' + esc(r.세부) + '</p>' : '') +
    (r.답변 || r.처리자 ? '<div class="card rq-ans"><b>' + ic('chat') + ' 답변</b>' + (r.답변 ? '<p class="pre">' + esc(r.답변) + '</p>' : '') + '<small class="muted">' + esc(r.처리자 || '') + (r.처리일 ? ' · ' + esc(shortD(r.처리일)) : '') + ' · ' + esc(r.상태) + '</small></div>' : '') +
    (isAdmin() ? '<div class="card rq-adm"><b>답하기 · 상태</b><div class="chips wrap" id="rq_st">' + RQ_ST.map(function (s) { return '<button class="chip ' + (s === (r.상태 || '접수') ? 'on' : '') + '" data-s="' + s + '" onclick="[].forEach.call(this.parentNode.children,function(c){c.classList.toggle(\'on\',c===this)},this)">' + s + '</button>'; }).join('') + '</div>' +
      '<textarea id="rq_ans" placeholder="답변 (쓴 선생님께 보여요)" style="min-height:4.5rem">' + esc(r.답변 || '') + '</textarea>' +
      '<button class="btn ok" style="margin-top:.5rem" onclick="replyReq(\'' + r.ID + '\')">답변 저장</button>' +
      (plan && r.상태 === '승인' ? '<button class="btn light" style="margin-top:.5rem" onclick="rqToMinistry(\'' + r.ID + '\')">' + ic('calendar') + ' 일정에 올리기</button>' : '') + '</div>' : '') +
    '<h3 class="mg-h" style="margin-top:.8rem">의견 ' + (ops ? String(r.의견).split('\n').filter(Boolean).length : '') + '</h3><div class="memo">' + (ops || '<p class="muted" style="margin:0">아직 의견이 없어요</p>') + '</div>' +
    '<div class="rq-cm"><input id="rq_cm" placeholder="의견 남기기" onkeydown="if(event.key===\'Enter\')commentReq(\'' + r.ID + '\')"><button class="btn small" onclick="commentReq(\'' + r.ID + '\')">남기기</button></div>' +
    '<div class="row" style="margin-top:.7rem">' + (plan ? '<button class="btn light small" onclick="rqCopy(\'' + r.ID + '\')">' + ic('share') + ' 기안문 복사</button>' : '') +
    (rqCanEdit(r) ? '<button class="btn light small" onclick="reqForm(\'' + r.ID + '\')">' + ic('pen') + ' 고치기</button>' : '') +
    ((isAdmin() || (r.작성자 === S.user && r.상태 === '접수')) ? '<button class="btn light small" style="color:var(--no)" onclick="delReq(\'' + r.ID + '\')">지우기</button>' : '') + '</div>');
}
function replyReq(id) {
  var on = document.querySelector('#rq_st .chip.on'), st = on ? on.getAttribute('data-s') : '';
  call('replyRequest', { id: id, 상태: st, 답변: $('rq_ans').value }).then(function (r) { rqPut(r); render(); reqView(id); toast('답변을 저장했어요'); });
}
function commentReq(id) {
  var v = $('rq_cm').value.trim(); if (!v) { toast('의견을 써 주세요'); return; }
  call('commentRequest', { id: id, text: v }).then(function (r) { rqPut(r); if (r.작성자 === S.user) rqSeen(r); render(); reqView(id); });
}
function delReq(id) {
  if (!confirm('이 접수를 지울까요?')) return;
  call('deleteRequest', { id: id }).then(function () {
    removeLocal(S.params._data || [], id);
    if (S.boot.requests) { S.boot.requests.mine = (S.boot.requests.mine || []).filter(function (x) { return x.ID !== id; }); S.boot.requests.fresh = (S.boot.requests.fresh || []).filter(function (x) { return x.ID !== id; }); }
    closeModal(); render(); toast('지웠어요');
  });
}
function rqText(r) {
  var L = ['[사역 기안] ' + r.제목, '기안: ' + r.작성자 + ' (' + r.날짜 + ')' + (r.상태 && r.상태 !== '접수' ? ' · ' + r.상태 : ''), ''];
  if (r.행사일) L.push('■ 일시: ' + r.행사일); if (r.장소) L.push('■ 장소: ' + r.장소); if (r.대상) L.push('■ 대상: ' + r.대상);
  if (r.예산) L.push('■ 예산: ' + Number(r.예산).toLocaleString() + '원');
  if (r.내용) L.push('', '■ 목적 · 기대', r.내용); if (r.세부) L.push('', '■ 세부 계획', r.세부);
  return L.join('\n');
}
function rqCopy(id) { copyText(rqText(rqById(id)), '기안문을 복사했어요. 단톡방에 붙여넣을 수 있어요'); }
function rqToMinistry(id) {
  var r = rqById(id), mo = (String(r.행사일 || '').match(/\d{4}-\d{2}/) || [todayStr().slice(0, 7)])[0];
  if (!confirm('"' + r.제목 + '" 을(를) 일정에 올릴까요?\n(' + mo.replace('-', '년 ') + '월 · 담당 ' + r.작성자 + ')')) return;
  var dd = (String(r.행사일 || '').match(/\d{4}-\d{2}-\d{2}/) || [''])[0];
  var o = { ID: newId('M'), 사역명: r.제목, 시기: mo, 날짜: dd, 담당: r.작성자, 진행상태: '준비전', 메모: '기안에서 옮김' + (r.장소 ? ' · ' + r.장소 : '') + (r.예산 ? ' · 예산 ' + Number(r.예산).toLocaleString() + '원' : '') };
  if (CACHE.ministry) CACHE.ministry.push(o);
  enqueue('saveMinistry', o); toast('일정에 올렸어요');
}

/* ---------- 사역 준비 ---------- */
var MIN_ST = ['준비전', '준비중', '완료'];
VIEWS.ministry = function (p) {
  if (!S.params._data) { callLive('getMinistry', {}, function (d) { S.params._data = d; render(); }); return topbar('일정') + '<div class="empty load">불러오는 중…</div>'; }
  var t = p.t || '달력', book = S.boot.ministryBookUrl;
  var tools = '<div class="row noprint" style="margin-top:.6rem"><button class="btn" onclick="ministryForm()">+ 일정 추가</button>' +
    (book ? '<a class="btn light" href="' + esc(book) + '" target="_blank">사역준비 시트 열기</a>' : '') + '</div>';
  return topbar('일정') + ptabs('t', [['달력', '달력'], ['목록', '목록', S.params._data.length]], t) +
    (t === '목록' ? minList() : minCal(p)) + tools +
    '<p class="muted" style="font-size:.8rem;margin-top:.6rem">사역마다 <b>사역준비 구글시트</b>에 탭을 만들어 준비할 일 · 예산 · 명단을 함께 정리해요. 링크만 있으면 로그인 없이 같이 편집할 수 있어요.</p>';
};
/** 사역 하나가 걸친 날들 (날짜 ~ 끝날, 최대 31일) */
function minDays(m) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(m.날짜 || '')) return [];
  var out = [], d = m.날짜, end = /^\d{4}-\d{2}-\d{2}$/.test(m.끝날 || '') && m.끝날 >= d ? m.끝날 : d;
  for (var i = 0; i < 31 && d <= end; i++, d = addDays(d, 1)) out.push(d);
  return out;
}
function minWhen(m) {
  if (/^\d{4}-\d{2}-\d{2}$/.test(m.날짜 || '')) return shortD(m.날짜) + '(' + WD[parseD(m.날짜).getDay()] + ')' + (m.끝날 && m.끝날 > m.날짜 ? ' ~ ' + shortD(m.끝날) + '(' + WD[parseD(m.끝날).getDay()] + ')' : '');
  return /^\d{4}-\d{2}$/.test(m.시기 || '') ? (+m.시기.slice(5)) + '월 중 (날짜 미정)' : '날짜 미정';
}
function minCls(m) { return m.진행상태 === '완료' ? 'done' : m.진행상태 === '준비중' ? 'ing' : 'pre'; }
/** 달력: 한 달 · 날짜를 누르면 아래에 그날 일정 · 주일은 교회력 색 점 */
function minCal(p) {
  var today = todayStr(), mon = /^\d{4}-\d{2}$/.test(p.m || '') ? p.m : today.slice(0, 7);
  var first = parseD(mon + '-01'), y = first.getFullYear(), mo = first.getMonth();
  var nDays = new Date(y, mo + 1, 0).getDate(), lead = first.getDay();
  var byDay = {}, undated = [];
  S.params._data.forEach(function (m) {
    var ds = minDays(m);
    if (!ds.length) { if ((m.시기 || '') === mon) undated.push(m); return; }
    ds.forEach(function (d, i) { (byDay[d] = byDay[d] || []).push({ m: m, first: i === 0, last: i === ds.length - 1 }); });
  });
  var sel = p.d && p.d.slice(0, 7) === mon ? p.d : (today.slice(0, 7) === mon ? today : '');
  var prevM = ymd(new Date(y, mo - 1, 1)).slice(0, 7), nextM = ymd(new Date(y, mo + 1, 1)).slice(0, 7);
  var cells = '';
  for (var i = 0; i < lead; i++) cells += '<div class="cal-c out"></div>';
  for (var dn = 1; dn <= nDays; dn++) {
    var ds = mon + '-' + ('0' + dn).slice(-2), wd = (lead + dn - 1) % 7, ev = byDay[ds] || [];
    var L = wd === 0 ? lcInfo(ds) : null;
    var chips = ev.slice(0, 3).map(function (e) { return '<span class="cal-e ' + minCls(e.m) + (e.first ? ' f' : '') + (e.last ? ' l' : '') + '">' + (e.first || wd === 0 ? esc(e.m.사역명) : '&nbsp;') + '</span>'; }).join('') + (ev.length > 3 ? '<span class="cal-more">+' + (ev.length - 3) + '</span>' : '');
    cells += '<button class="cal-c' + (wd === 0 ? ' sun' : wd === 6 ? ' sat' : '') + (ds === today ? ' today' : '') + (ds === sel ? ' sel' : '') + '" onclick="calPick(\'' + ds + '\')">' +
      '<b>' + dn + '</b>' + (L ? '<i class="cal-lc" style="--lc:' + L.hex + '" title="' + esc(L.label) + '"></i>' : '') + chips + '</button>';
  }
  var tail = (7 - (lead + nDays) % 7) % 7; for (var j = 0; j < tail; j++) cells += '<div class="cal-c out"></div>';
  var head = '<div class="cal-nav"><button class="btn light small" onclick="calGo(\'' + prevM + '\')" aria-label="지난달">‹</button><b>' + y + '년 ' + (mo + 1) + '월</b>' +
    '<button class="btn light small" onclick="calGo(\'' + nextM + '\')" aria-label="다음달">›</button>' + (mon !== today.slice(0, 7) ? '<button class="btn light small" onclick="calGo(\'' + today.slice(0, 7) + '\')">오늘</button>' : '') + '</div>';
  var grid = '<div class="cal"><div class="cal-w">' + ['일', '월', '화', '수', '목', '금', '토'].map(function (w, i) { return '<span class="' + (i === 0 ? 'sun' : i === 6 ? 'sat' : '') + '">' + w + '</span>'; }).join('') + '</div><div class="cal-g">' + cells + '</div></div>';
  var day = '';
  if (sel) {
    var L2 = parseD(sel).getDay() === 0 ? lcInfo(sel) : null, evs = byDay[sel] || [];
    day = '<div class="card cal-day"><h3>' + esc(fmtD(sel)) + '</h3>' +
      (L2 ? '<button class="lc-strip" style="--lc:' + L2.hex + ';margin:.3rem 0" onclick="go(\'churchyear\',{date:\'' + sel + '\'})"><i></i><span class="grow"><small>교회력</small><b>' + esc(L2.label) + '</b>' + (L2.pck.length ? '<em>' + esc(L2.pck.join(' · ')) + '</em>' : '') + '</span>' + ic('arrow') + '</button>' : '') +
      (evs.length ? evs.map(function (e) { return minRow(e.m); }).join('') : '<p class="muted" style="margin:.3rem 0">이날 일정이 없어요</p><button class="btn light small" onclick="ministryForm(\'\',\'' + sel + '\')">+ 이날 일정 추가</button>') + '</div>';
  }
  var monthList = S.params._data.filter(function (m) { var ds = minDays(m); return ds.length ? ds.some(function (d) { return d.slice(0, 7) === mon; }) : (m.시기 || '') === mon; })
    .sort(function (a, b) { return (a.날짜 || '9') < (b.날짜 || '9') ? -1 : 1; });
  return head + grid + '<div class="cal-key"><span class="cal-e pre f l">준비 전</span><span class="cal-e ing f l">준비 중</span><span class="cal-e done f l">완료</span><span><i class="cal-lc" style="--lc:#6b3fa0;position:static;display:inline-block"></i> 주일 교회력</span></div>' + day +
    '<h3 class="rp-eh">' + (mo + 1) + '월 일정 ' + (monthList.length ? '<span class="muted" style="font-size:.85rem">' + monthList.length + '개</span>' : '') + '</h3>' +
    (monthList.length ? monthList.map(minRow).join('') : '<div class="empty">이번 달 일정이 없어요</div>') +
    (undated.length ? '<p class="muted" style="font-size:.8rem">날짜 미정인 일정은 달력에 안 보여요. 눌러서 날짜를 넣으면 달력에 나와요.</p>' : '');
}
function minRow(m) {
  return '<button class="list-item min-row ' + minCls(m) + '" onclick="minDetail(\'' + m.ID + '\')"><span class="grow"><b>' + esc(m.사역명) + '</b><br><span class="muted">' + esc(minWhen(m)) + (m.담당 ? ' · ' + esc(m.담당) : '') + '</span></span>' +
    '<span class="badge ' + (m.진행상태 === '완료' ? 'g' : m.진행상태 === '준비중' ? 'w' : '') + '">' + esc(m.진행상태 || '준비전') + '</span></button>';
}
function calGo(m) { S.params.m = m; S.params.d = ''; render(); }
function calPick(d) { S.params.d = d; S.params.m = d.slice(0, 7); render(); var el = document.querySelector('.cal-day'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
/** 목록 (예전 화면): 월별 카드 */
function minList() {
  var groups = {};
  S.params._data.forEach(function (m) { var k = (m.날짜 || '').slice(0, 7) || m.시기 || '날짜 미정'; (groups[k] = groups[k] || []).push(m); });
  return Object.keys(groups).sort().map(function (k) {
    var lbl = /^\d{4}-\d{2}$/.test(k) ? k.slice(0, 4) + '년 ' + (+k.slice(5)) + '월' : k;
    return '<h3 style="margin:1.2rem 0 0">' + esc(lbl) + '</h3><div class="cols">' + groups[k].sort(function (a, b) { return (a.날짜 || '9') < (b.날짜 || '9') ? -1 : 1; }).map(function (m) { return '<div class="card">' + minCard(m) + '</div>'; }).join('') + '</div>';
  }).join('') || '<div class="empty">등록된 사역이 없어요</div>';
}
/** 사역 한 개 자세히 (목록 카드 · 달력에서 누른 창 공통) */
function minCard(m) {
  var bc = m.진행상태 === '완료' ? 'g' : m.진행상태 === '준비중' ? 'w' : '';
  return '<h3>' + esc(m.사역명) + ' <span class="badge ' + bc + '">' + esc(m.진행상태 || '준비전') + '</span></h3>' +
    '<div class="muted">' + esc(minWhen(m)) + ' · ' + (m.담당 ? '담당: ' + esc(m.담당) : '담당 미정') + '</div>' + (m.메모 ? '<div class="muted pre" style="margin-top:.3rem">' + esc(m.메모) + '</div>' : '') +
    (m.구글시트링크 ? '<a class="btn ok" style="margin-top:.7rem" href="' + esc(m.구글시트링크) + '" target="_blank">이 사역 준비 탭 열기</a>'
      : '<button class="btn light" style="margin-top:.7rem" onclick="makeSheet(\'' + m.ID + '\')">사역준비 시트에 탭 만들기</button>') +
    '<div class="row" style="margin-top:.5rem"><button class="btn light small" onclick="cycleMin(\'' + m.ID + '\')">상태 바꾸기</button><button class="btn light small" onclick="ministryForm(\'' + m.ID + '\')">고치기</button></div>';
}
function minDetail(id) { var m = minById(id); if (m) modal('<div class="min-dt">' + minCard(m) + '</div>'); }
function minById(id) { return S.params._data.filter(function (m) { return m.ID === id; })[0]; }
function cycleMin(id) {
  var m = minById(id), nx = MIN_ST[(MIN_ST.indexOf(m.진행상태 || '준비전') + 1) % MIN_ST.length];
  m.진행상태 = nx; enqueue('saveMinistry', { ID: id, 진행상태: nx });
  if (document.querySelector('#modal .min-dt')) minDetail(id); render();
}
function makeSheet(id) {
  if (!needSynced()) return;
  if (!confirm('사역준비 구글시트에 이 사역의 탭을 만들까요?' + (S.boot.ministryBookUrl ? '' : '\n(처음 한 번은 사역준비 구글시트가 새로 만들어지고, 링크가 있는 사람은 편집할 수 있게 공유됩니다)'))) return;
  call('createMinistrySheet', { id: id }).then(function (url) {
    minById(id).구글시트링크 = url;
    if (!S.boot.ministryBookUrl) S.boot.ministryBookUrl = url.split('#')[0];
    render(); toast('탭을 만들었어요');
  });
}
/* 일정에서 만든 출석 날: 선생님(교사모임 '한 번' · 구성 관리만) · 학생(특별출석). ID에 일정 ID를 넣어 이어 둠 */
function minLinks(mid) {
  var on = function (pre) { return function (x) { return String(x.ID || '').indexOf(pre + mid + '_') === 0; }; };
  return { t: ((CACHE.tatt || {})['교사모임'] || []).filter(on('TM_')), s: ((S.boot && S.boot.attDays) || []).filter(on('SA_')) };
}
function minAttBox(m) {
  if (!canWrite()) return '';
  var L = m.ID ? minLinks(m.ID) : { t: [], s: [] };
  var box = function (k, on, title, desc, off) { return '<label class="perm' + (on ? ' on' : '') + '" style="margin-top:.4rem!important"><input type="checkbox" id="' + k + '"' + (on ? ' checked' : '') + (off ? ' disabled' : '') + ' onchange="this.parentNode.classList.toggle(\'on\',this.checked)"><span><b>' + title + '</b><small>' + desc + '</small></span></label>'; };
  return '<label>이날 출석도 받나요?</label>' + (canAdm() && CACHE.tatt ? box('m_at', L.t.length, '선생님 출석도 받기', '교사 출석에 이날 칸이 생겨요') : '') +
    box('m_as', L.s.length, '학생 출석도 받기', '출석 체크에 이날이 생겨요 (주일이면 주일예배와 따로)', L.s.some(function (x) { return !isAdmin() && x.만든이 !== S.user; }));
}
/** 무엇을 새로 만들고 지울지. 못 하면 { err } */
function minAttPlan(o, old) {
  var L = minLinks(o.ID), oldD = old ? minDays(old) : [], days = minDays(o), yr = viewYear(), R = { add: [], del: [], name: [] }, err = '';
  [['m_at', 't'], ['m_as', 's']].forEach(function (z) {
    var el = $(z[0]); if (!el || el.disabled) return;   // 다른 선생님이 만든 출석 날은 그대로 둠
    var cur = L[z[1]], want = el.checked, ok = days.filter(function (d) { return d.slice(0, 4) === yr && (z[1] === 't' || parseD(d).getDay()); });
    // 주일 하루짜리 일정은 주일예배와 따로 받는 모임으로 (이미 만든 것이 있으면 그 번호 그대로)
    if (z[1] === 's' && days.length === 1 && !ok.length && days[0].slice(0, 4) === yr) { var sd = cur.filter(function (x) { return x.날짜.slice(0, 10) === days[0]; })[0], sk = sd ? sd.날짜 : xdKey(days[0]); if (sk) ok = [sk]; }
    if (want && !days.length) { err = '출석을 받으려면 날짜를 넣어 주세요'; return; }
    if (want && !cur.length && !ok.length) { err = days.some(function (d) { return d.slice(0, 4) === yr; }) ? '그 주일에는 모임을 더 만들 수 없어요' : '출석은 보고 있는 ' + yr + '년 날짜만 받을 수 있어요. 연도를 바꾼 뒤 넣어 주세요'; return; }
    var dayOf = function (x) { return x.날짜; }, have = cur.map(dayOf), all = z[1] === 't' ? ((CACHE.tatt || {})['교사모임'] || []).filter(function (x) { return x.반복 === '한 번' && x.이름 === o.사역명; }).map(dayOf) : attDays().map(dayOf);
    cur.forEach(function (x) { if (!want || ok.indexOf(x.날짜) < 0) R.del.push([z[1], x]); else if (x.이름 !== o.사역명) R.name.push([z[1], x]); });
    if (want) ok.forEach(function (d) { if (have.indexOf(d) < 0 && all.indexOf(d) < 0 && (!cur.length || oldD.indexOf(d.slice(0, 10)) < 0)) R.add.push([z[1], d]); });   // 따로 지운 날은 다시 만들지 않음
  });
  if (err) R.err = err;
  return R;
}
function minAttAsk(del, head) {
  if (!del.length) return true;
  var f = function (k) { return del.filter(function (x) { return x[0] === k; }).map(function (x) { return shortD(x[1].날짜); }).join(', '); }, t = f('t'), s = f('s');
  return confirm(head + '\n' + (t ? '· 선생님 출석: ' + t + '\n' : '') + (s ? '· 학생 출석: ' + s + ' (그날 넣은 학생 출석도 함께 지워져요)\n' : ''));
}
function minAttRun(R, o) {
  var tl = (CACHE.tatt || {})['교사모임'] || [], sl = S.boot.attDays = S.boot.attDays || [];
  R.del.forEach(function (x) { removeLocal(x[0] === 't' ? tl : sl, x[1].ID); if (x[0] === 's') delete ATT[x[1].날짜]; enqueue('deleteTabRow', { tab: x[0] === 't' ? '교사모임' : '특별출석', id: x[1].ID }); });
  R.name.forEach(function (x) { x[1].이름 = o.사역명; enqueue('saveTabRow', { tab: x[0] === 't' ? '교사모임' : '특별출석', row: { ID: x[1].ID, 이름: o.사역명, 날짜: x[1].날짜 } }); });
  R.add.forEach(function (x) {
    var row = { ID: (x[0] === 't' ? 'TM_' : 'SA_') + o.ID + '_' + x[1].replace(/-/g, ''), 이름: o.사역명, 날짜: x[1] }, loc = {};
    if (x[0] === 't') { row.반복 = '한 번'; row.요일 = WD[parseD(x[1]).getDay()]; row.순서 = '50'; }
    for (var k in row) loc[k] = row[k]; if (x[0] === 's') loc.만든이 = S.user;
    (x[0] === 't' ? tl : sl).push(loc); enqueue('saveTabRow', { tab: x[0] === 't' ? '교사모임' : '특별출석', row: row });
  });
}
function ministryForm(id, day) {
  if (canAdm() && !CACHE.tatt && !S._tattTry) {   // 이미 만든 선생님 출석 날을 알아야 하므로 먼저 받음
    S._tattTry = 1; call('getTab', { tabs: ['교사모임', '교사출석'] }).then(function (d) { CACHE.tatt = d; }).catch(function () {}).then(function () { if (S.view === 'ministry') ministryForm(id, day); S._tattTry = 0; }); return;
  }
  var m = id ? minById(id) : { 날짜: day || '', 시기: (day || todayStr()).slice(0, 7), 진행상태: '준비전' };
  modal('<h2>' + (id ? '일정 고치기' : '일정 추가') + '</h2><label>이름</label><input id="m_n" value="' + esc(m.사역명 || '') + '" placeholder="예) 여름수련회, 교사 기도회">' +
    '<div class="row"><div><label>날짜 (달력에 나와요)</label><input id="m_d" type="date" value="' + esc(m.날짜 || '') + '" onchange="if(this.value)$(\'m_s\').value=this.value.slice(0,7)"></div>' +
    '<div><label>끝나는 날 (여러 날일 때)</label><input id="m_e" type="date" value="' + esc(m.끝날 || '') + '"></div></div>' +
    '<label>날짜가 아직 안 정해졌으면: 몇 월쯤</label><input id="m_s" type="month" value="' + esc(m.시기 || '') + '">' +
    minAttBox(m) +
    '<label>담당</label><input id="m_w" value="' + esc(m.담당 || '') + '">' +
    '<label>준비 시트 링크 <span class="muted">(비워 두면 [탭 만들기]로 자동 생성)</span></label><input id="m_l" value="' + esc(m.구글시트링크 || '') + '" placeholder="https://docs.google.com/...">' +
    '<label>메모 (장소 · 시간 · 준비물 등)</label><textarea id="m_m">' + esc(m.메모 || '') + '</textarea>' +
    '<button class="btn" style="margin-top:1rem" onclick="saveMin(\'' + (id || '') + '\')">저장</button>' +
    (id && (isAdmin() || (canWrite() && String(m.담당 || '').split(/[,，、\/\n]+/).map(function (x) { return x.trim(); }).indexOf(S.user) >= 0)) ? '<button class="btn danger" style="margin-top:.6rem" onclick="delMin(\'' + id + '\')">삭제</button>' : ''));
}
function saveMin(id) {
  var o = { ID: id || undefined, 사역명: $('m_n').value.trim(), 날짜: $('m_d').value, 끝날: $('m_e').value, 시기: $('m_s').value, 담당: $('m_w').value.trim(), 구글시트링크: $('m_l').value.trim(), 메모: $('m_m').value.trim() };
  if (!id) o.진행상태 = '준비전';
  if (!o.사역명) { toast('이름을 써 주세요'); return; }
  if (o.끝날 && !o.날짜) { toast('시작하는 날짜를 먼저 넣어 주세요'); return; }
  if (o.끝날 && o.끝날 < o.날짜) { toast('끝나는 날이 시작보다 빨라요'); return; }
  if (o.끝날 === o.날짜) o.끝날 = '';
  if (o.날짜) o.시기 = o.날짜.slice(0, 7);
  if (!o.ID) o.ID = newId('M');
  var plan = minAttPlan(o, id ? minById(id) : null);
  if (plan.err) { toast(plan.err, 4000); return; }
  if (!minAttAsk(plan.del, '이 출석 날을 지울까요?')) return;
  if (S.params._data) upsertLocal(S.params._data, o);
  enqueue('saveMinistry', o); minAttRun(plan, o);
  if (o.날짜) { S.params.m = o.날짜.slice(0, 7); S.params.d = o.날짜; }
  closeModal(); render(); toast(plan.add.length ? '저장했어요. 출석 받는 날도 만들었어요' : '저장했어요');
}
function delMin(id) {
  var L = minLinks(id), del = (canAdm() ? L.t : []).map(function (x) { return ['t', x]; }).concat(L.s.filter(function (x) { return isAdmin() || x.만든이 === S.user; }).map(function (x) { return ['s', x]; }));
  if (!(del.length ? minAttAsk(del, '이 일정을 삭제할까요? 함께 만든 출석 날도 지워져요.') : confirm('이 일정을 삭제할까요?'))) return;
  minAttRun({ del: del, name: [], add: [] }, {}); removeLocal(S.params._data, id); enqueue('deleteMinistry', { id: id }); closeModal(); render(); }

/* ========================= 홈 화면에 추가 (아이폰 · 안드로이드 따로) ========================= */
var BUILD = window.HERE_B || '__BUILD__';   // 배포할 때 web.ps1 이 배포 시각으로 바꿈 → version.json 과 비교해 새 버전이면 새로고침
var UA = navigator.userAgent || '';
var PLAT = (function () {
  var ios = /iPhone|iPad|iPod/.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var android = /Android/i.test(UA);
  var inapp = /KAKAOTALK/i.test(UA) ? 'kakao' : /NAVER\(inapp|Line\/|BAND\/|Instagram|FBAN|FBAV|DaumApps|everytime/i.test(UA) ? 'other' : '';
  var standalone = !!((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true);
  return { ios: ios, android: android, mobile: ios || android, inapp: inapp, standalone: standalone,
    samsung: /SamsungBrowser/i.test(UA), crios: /CriOS|FxiOS|EdgiOS/.test(UA) };
})();
function devName() { return (PLAT.ios ? 'iPhone' : PLAT.android ? 'Android' : 'PC') + (PLAT.standalone ? '·앱' : ''); }
function sessGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
function sessSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
function sessDel(k) { try { sessionStorage.removeItem(k); } catch (e) {} }
function copyText(t, msg) {
  var ok = function () { toast(msg || '복사했어요'); };
  var old = function () { var a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px'; document.body.appendChild(a); a.select(); var did = false; try { a.setSelectionRange(0, t.length); did = document.execCommand('copy'); } catch (e) {} a.remove();
    if (did) ok(); else modal('<h2>글을 길게 눌러 복사해 주세요</h2><p class="muted" style="margin:.3rem 0">이 휴대폰에서는 자동으로 복사하지 못했어요.</p><textarea readonly style="min-height:12rem" onfocus="this.select()">' + esc(t) + '</textarea>'); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, old); else old();
}
/** 카카오톡 등 앱 안 브라우저 → Safari / Chrome 으로 */
function openExternal() {
  var u = location.href.split('#')[0];
  if (PLAT.inapp === 'kakao') { location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(u); return; }
  if (PLAT.android) { location.href = 'intent://' + u.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end'; return; }
  copyText(u, '주소를 복사했어요. Safari 주소창에 붙여넣어 주세요');
}
if (PLAT.ios && navigator.storage && navigator.storage.persist) { try { navigator.storage.persist().catch(function () {}); } catch (e) {} }   // 아이폰: 기기에 적은 것을 지우지 말아 달라고 부탁
var INSTALL = { evt: null };
window.addEventListener('beforeinstallprompt', function (e) {   // 안드로이드 크롬·삼성 인터넷: 버튼 한 번으로 추가
  e.preventDefault(); INSTALL.evt = e;
  if ((!S.user || S.view === 'home') && !$('modal').innerHTML && !LOGIN.busy) render();
});
window.addEventListener('appinstalled', function () { INSTALL.evt = null; store('hs_installed', Date.now()); closeModal(); toast('홈 화면에 HERE. 아이콘이 생겼어요'); render(); });
function canShowInstall() { return PLAT.mobile && !PLAT.standalone && !store('hs_installed'); }
function installNow() {
  if (INSTALL.evt) {
    var e = INSTALL.evt; INSTALL.evt = null;
    e.prompt();
    (e.userChoice || Promise.resolve({})).then(function (c) { if (c && c.outcome === 'accepted') store('hs_installed', Date.now()); render(); });
    return;
  }
  installGuide();
}
function skipInstall() { store('hs_inst_skip', Date.now() + 14 * 864e5); render(); toast('2주 뒤에 다시 알려 드릴게요'); }
/** 홈: 한 줄 안내 */
function installBanner() {
  if (!canShowInstall() || (store('hs_inst_skip') || 0) > Date.now()) return '';
  return '<div class="inst"><button class="inst-go" onclick="installNow()"><span class="ib">' + ic('plusapp') + '</span><b>' + (INSTALL.evt ? '한 번 눌러 홈 화면에 앱 추가' : '홈 화면에 앱으로 추가하기') + '</b><small>' + (PLAT.ios ? '아이폰' : '안드로이드') + '</small></button>' +
    '<button class="inst-x" onclick="skipInstall()" aria-label="닫기">✕</button></div>';
}
/** 첫 화면(로그인): 앱 설명 + 추가 버튼 */
function appIntro(part) {   // part: 'in' = 카카오톡 안내만 · 'app' = 앱 설명만
  var where = PLAT.ios ? 'Safari' : 'Chrome';
  var inapp = PLAT.inapp && PLAT.mobile ? '<div class="hint warn">' + (PLAT.inapp === 'kakao' ? '카카오톡' : '다른 앱') + ' 안에서 열려 있어요. ' + where + '에서 열어야 로그인이 유지되고 홈 화면에 추가할 수 있어요.' +
    '<button class="btn small" style="margin-top:.4rem;width:100%" onclick="openExternal()">' + where + '로 열기</button></div>' : '';
  var btn = canShowInstall() && !PLAT.inapp ? '<button class="btn ' + (INSTALL.evt ? 'ok' : 'light') + ' small" onclick="installNow()">' + ic('plusapp') +
    (INSTALL.evt ? ' 홈 화면에 앱 추가 (한 번 누르기)' : ' ' + (PLAT.ios ? '아이폰' : '안드로이드') + ' 홈 화면에 추가하는 법') + '</button>' : '';
  if (part === 'in') return inapp;
  return '<div class="intro"><p><b>HERE.</b>는 목민교회 고등부 <b>모두를 위한 앱</b>이에요. 학생은 주보 · 출석 체크 · 은혜나눔을, 선생님은 출석 · 새신자 · 면담 · 공지를 함께해요.' +
    (canShowInstall() ? ' 홈 화면에 추가하면 아이콘을 눌러 앱처럼 바로 열려요.' : '') + '</p>' + btn + '</div>' + (part ? '' : inapp);
}
function installGuide(os, br) {
  os = os || (PLAT.android ? 'android' : 'ios');
  br = br || (PLAT.samsung ? 'samsung' : 'chrome');
  var tab = function (k, l) { return '<button class="chip ' + (k === os ? 'on' : '') + '" onclick="installGuide(\'' + k + '\')">' + l + '</button>'; };
  var step = function (n, html) { return '<li><i>' + n + '</i><div>' + html + '</div></li>'; };
  var K = function (t) { return '<span class="key">' + t + '</span>'; };
  var here = os === 'ios' ? PLAT.ios : PLAT.android, body = '';
  if (here && PLAT.inapp) body += '<div class="hint warn">지금은 ' + (PLAT.inapp === 'kakao' ? '카카오톡' : '다른 앱') + ' 안이라 추가할 수 없어요.' +
    '<button class="btn small" style="margin-top:.4rem;width:100%" onclick="openExternal()">' + (os === 'ios' ? 'Safari' : 'Chrome') + '로 열기</button></div>';
  if (os === 'ios') {
    body += '<ol class="steps">' +
      step(1, here && PLAT.crios ? '주소창 오른쪽의 ' + K(ic('share') + '공유') + ' 를 누르세요'
        : '화면 <b>아래쪽 가운데</b> ' + K(ic('share') + '공유') + ' 를 누르세요<br><span class="muted">안 보이면 오른쪽 아래 ' + K('···') + ' 를 먼저 누르세요</span>') +
      step(2, '목록을 위로 밀어 ' + K(ic('plusapp') + '홈 화면에 추가') + ' 를 누르세요') +
      step(3, '오른쪽 위 ' + K('추가') + ' 를 누르면 끝!') + '</ol>' +
      '<div class="hint">홈 화면의 <b>HERE.</b> 아이콘으로 <b>처음 열 때 한 번만</b> 이름과 번호를 다시 눌러 주세요. (아이폰은 Safari와 홈 화면 앱이 따로 기억해요)</div>';
  } else {
    // 안드로이드: 크롬 / 삼성 인터넷 따로 자세히
    var bt = function (k, l) { return '<button class="chip ' + (k === br ? 'on' : '') + '" onclick="installGuide(\'android\',\'' + k + '\')">' + l + '</button>'; };
    var H3 = function (t) { return '<h3 style="margin:.9rem 0 .2rem;font-size:.95rem">' + t + '</h3>'; };
    if (here && INSTALL.evt) body += '<button class="btn ok" style="margin-top:.4rem" onclick="installNow()">' + ic('plusapp') + ' 지금 홈 화면에 추가 (한 번 누르기)</button><p class="muted" style="text-align:center;margin:.3rem 0">누른 뒤 ' + K('설치') + ' 또는 ' + K('추가') + ' 만 누르면 끝! 아래 순서는 안 될 때 보세요.</p>';
    body += H3('0. 먼저: 인터넷 앱에서 열기') +
      '<p class="muted" style="margin:0">카카오톡에서 주소를 누르면 카톡 안에서 열려서 추가가 안 돼요. 오른쪽 위 ' + K('⋮') + ' → ' + K('다른 브라우저로 열기') + ' 를 누르고 ' + K('Chrome') + ' 이나 ' + K('삼성 인터넷') + ' 을 고르세요.</p>' +
      H3('쓰는 인터넷 앱을 고르세요') + '<div class="chips">' + bt('chrome', 'Chrome (크롬)') + bt('samsung', '삼성 인터넷') + '</div>';
    if (br === 'samsung') {
      body += '<ol class="steps">' +
        step(1, '삼성 인터넷에서 HERE. 를 열고 로그인하세요') +
        step(2, '화면 <b>아래쪽 오른쪽</b> ' + K('≡') + ' (줄 세 개) 를 누르세요<br><span class="muted">아래 막대가 안 보이면 화면을 살짝 아래로 내리면 나와요</span>') +
        step(3, K('+ 현재 페이지 추가') + ' (또는 ' + K('페이지 추가') + ') 를 누르세요') +
        step(4, K('홈 화면') + ' 을 고르세요') +
        step(5, K('추가') + ' 를 누르면 끝!<br><span class="muted">주소창 오른쪽에 ' + K('⬇ 설치') + ' 표시가 보이면 그걸 눌러도 돼요</span>') + '</ol>';
    } else {
      body += '<ol class="steps">' +
        step(1, '크롬에서 HERE. 를 열고 로그인하세요') +
        step(2, '화면 <b>오른쪽 위</b> ' + K('⋮') + ' (점 세 개) 를 누르세요') +
        step(3, K(ic('plusapp') + '홈 화면에 추가') + ' 를 누르세요<br><span class="muted">크롬 버전에 따라 ' + K('앱 설치') + ' 로 보이기도 해요. 목록을 조금 내려야 보일 수 있어요</span>') +
        step(4, '창이 뜨면 ' + K('설치') + ' 를 누르세요<br><span class="muted">' + K('바로가기 만들기') + ' 와 ' + K('설치') + ' 가 함께 나오면 ' + K('설치') + ' 를 고르세요</span>') +
        step(5, K('추가') + ' 또는 ' + K('자동으로 추가') + ' 를 누르면 끝!<br><span class="muted">아이콘을 길게 눌러 원하는 자리로 옮길 수 있어요</span>') + '</ol>';
    }
    body += '<div class="hint">홈 화면의 <b>HERE.</b> 아이콘을 누르면 주소창 없이 앱처럼 열리고, 로그인도 그대로 이어져요.</div>' +
      H3('안 될 때') + '<ul class="muted" style="margin:.2rem 0 0;padding-left:1.1rem;line-height:1.6">' +
      '<li>메뉴에 <b>홈 화면에 추가</b>가 없어요 → <b>시크릿 모드</b>가 아닌지 보고, Play 스토어에서 크롬(삼성 인터넷)을 <b>업데이트</b>해 주세요</li>' +
      '<li>추가했는데 아이콘이 안 보여요 → 홈 화면을 <b>옆으로 넘겨</b> 보거나, 앱 목록(위로 밀기)에서 <b>HERE</b> 를 찾아 길게 눌러 <b>홈에 추가</b></li>' +
      '<li>갤럭시: <b>설정 → 홈 화면 → 새 앱을 홈 화면에 추가</b> 를 켜 두면 바로 홈에 생겨요</li>' +
      '<li>아이콘으로 열었는데 로그인 화면이 나와요 → 이름과 내 번호 4자리를 한 번만 다시 넣어 주세요</li></ul>';
  }
  modal('<h2>홈 화면에 앱 추가</h2><a class="btn ok small" style="width:100%;margin:.1rem 0 .5rem" href="' + GUIDE_URL + '" target="_blank" rel="noopener">' + ic('doc') + ' 그림으로 자세히 보기 (설치 안내서)</a><div class="chips">' + tab('ios', '아이폰') + tab('android', '안드로이드') + '</div>' + body +
    (S.user && isAdmin() ? '<button class="btn light small" style="margin-top:.6rem;width:100%" onclick="copyInviteText()">선생님들께 보낼 안내 문자 복사</button>' : '') +
    '<div class="row" style="margin-top:.6rem"><button class="btn light small" onclick="store(\'hs_installed\',Date.now());closeModal();render()">이미 추가했어요</button><button class="btn light small" onclick="closeModal()">닫기</button></div>' +
    (os === 'ios' && PLAT.ios && !PLAT.crios && !PLAT.inapp ? '<div style="height:3.2rem"></div><div class="ios-arrow">' + ic('down') + '</div>' : ''));
}
/** 학생 · 학부모 단톡방에 보낼 안내 (학생 탭이 바로 열리는 주소) */
function copyStuInvite() {
  var u = location.href.split(/[?#]/)[0] + '?stu';
  copyText('[HERE. 목민교회 고등부 앱]\n' + u + '\n\n주보 · 출석 체크 · 은혜나눔을 볼 수 있는 고등부 모두의 앱이에요.\n\n' +
    '주소를 누르고 → [학생] → 내 이름 → 번호 4자리 (처음에는 내 휴대폰 번호 뒷자리. 들어온 뒤 내 번호를 새로 정해요)\n\n' +
    '[아이폰] Safari에서 열고 [공유] → [홈 화면에 추가]\n[안드로이드] 크롬 오른쪽 위 ⋮ → [홈 화면에 추가](또는 [앱 설치])\n(카카오톡 안에서 열리면 ··· → [다른 브라우저로 열기])\n\n그림으로 보는 설치 안내서\n' + GUIDE_URL, '학생 안내 문자를 복사했어요. 단톡방에 붙여넣으세요');
}
function copyInviteText() {
  var u = location.href.split(/[?#]/)[0];
  copyText('[HERE. 목민교회 고등부 앱 · 선생님 안내]\n' + u + '\n\n' +
    '주소를 누르고 → [선생님] → 내 이름 → 내 번호 4자리 (처음이면 전화번호 뒷자리 → 나만 아는 새 번호 정하기)\n학생들도 쓰는 앱이라, 새 번호는 되도록 전화번호 뒷자리가 아닌 번호로 정해 주세요.\n\n' +
    '[아이폰] Safari에서 열고 아래쪽 [공유] → [홈 화면에 추가] → [추가]\n(카카오톡 안에서 열리면 오른쪽 아래 ··· → [다른 브라우저로 열기])\n\n' +
    '[안드로이드 · 크롬] 오른쪽 위 ⋮ → [홈 화면에 추가](또는 [앱 설치]) → [설치]\n[안드로이드 · 삼성 인터넷] 아래쪽 ≡ → [현재 페이지 추가] → [홈 화면] → [추가]\n(카카오톡 안에서 열리면 오른쪽 위 ⋮ → [다른 브라우저로 열기])\n\n' +
    '다음부터는 홈 화면의 HERE. 아이콘을 누르면 바로 열립니다.\n\n[학생 앱 미리 보기] 첫 화면에서 [학생] → [김학생으로 둘러보기] (이름: 김학생 · 번호: 0000)\n이름과 연락처는 모두 예시이고, 눌러 본 것은 저장되지 않아요.\n\n그림으로 보는 설치 안내서 (어려우시면 이걸 보세요)\n' + GUIDE_URL, '안내 문자를 복사했어요. 단톡방에 붙여넣으세요');
}
var GUIDE_URL = IS_GAS ? 'https://liebjesu.github.io/here/guide.html' : location.href.split(/[?#]/)[0].replace(/[^\/]*$/, '') + 'guide.html';   // 그림 설치 안내서 (GitHub Pages)

/* ========================= 자동 새로고침 (새 버전 · 오래 쉰 뒤) =========================
   - 새로 배포하면: 열려 있는 앱이 version.json 을 보고 스스로 새로고침 (저장 중·입력 중이면 끝날 때까지 기다림)
   - 오래 쉬었다 다시 열면: 아이폰 2시간 / 안드로이드 4시간 → 새로고침 (오늘 날짜·새 자료로)
     (아이폰 홈 화면 앱은 새로고침 버튼이 없어서 더 자주)
   - 새로고침하면 기기에 있는 로그인 열쇠로 자동으로 다시 들어옴 */
var UPD = { last: 0, hiddenAt: 0, openedAt: Date.now(), t: null }, SWREG = null;
var STALE_MS = (PLAT.ios ? 2 : 4) * 36e5;
function checkVersion(force) {
  if (IS_GAS || !window.APP_API || BUILD.charAt(0) === '_') return;
  if (!force && Date.now() - UPD.last < 3 * 60e3) return;
  UPD.last = Date.now();
  fetch('version.json?_=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.json(); })
    .then(function (j) {
      if (!j || !j.v || j.v === BUILD) return;
      if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) { safeReload('update'); return; }
      if (UPD.get) return; UPD.get = true;
      // 새 화면을 끝까지 받아 둔 뒤에 새로고침 (느린 인터넷에서 옛 화면으로 되풀이해 새로고침하지 않게)
      return fetch('./', { cache: 'no-store', headers: { 'X-Here-Full': '1' } }).then(function (r) { return r.text(); })
        .then(function (t) { UPD.get = false; if (t.indexOf(j.v) >= 0) safeReload('update'); }, function () { UPD.get = false; });
    }).catch(function () {});
}
function busyNow() {
  var a = document.activeElement;
  return OUT.q.length || OUT.busy || S.dirty || LOGIN.busy || !!$('modal').innerHTML || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName));
}
function safeReload(why) {
  clearTimeout(UPD.t);
  if (why !== 'manual' && busyNow()) { if (OUT.q.length) flushOut(); UPD.t = setTimeout(function () { safeReload(why); }, 20000); return; }
  // 새 버전은 이미 다 받아 둠: 다른 화면을 보는 중이면 홈으로 오거나 앱을 잠깐 닫을 때 바꿈 (보던 화면이 갑자기 홈으로 가지 않게)
  if (why === 'update' && S.user && !/^(home|stuHome)$/.test(S.view) && document.visibilityState === 'visible') { UPD.t = setTimeout(function () { safeReload(why); }, 5000); return; }
  if (why === 'manual' && (OUT.q.length || S.dirty)) { flushOut(); toast('저장을 마치고 새로 고칠게요'); UPD.t = setTimeout(function () { safeReload('update'); }, 3000); return; }
  sessSet('hs_reload', why);
  if (why !== 'manual' || !('serviceWorker' in navigator) || !navigator.serviceWorker.controller) { location.reload(); return; }
  // 직접 누른 새로 고침: 새 버전이 있으면 받아 둔 뒤에 (늦으면 기다리지 않음)
  loading(true); var go = function () { if (go) { go = null; location.reload(); } }; setTimeout(function () { if (go) go(); }, 6000);
  fetch('./', { cache: 'no-store', headers: { 'X-Here-Full': '1' } }).then(function (x) { return x.text(); }).then(function () { if (go) go(); }, function () { if (go) go(); });
}
function onVisible() {
  var away = UPD.hiddenAt ? Date.now() - UPD.hiddenAt : 0;
  UPD.hiddenAt = 0;
  if (away > STALE_MS || Date.now() - UPD.openedAt > 12 * 36e5) { safeReload('stale'); return; }
  checkVersion(); fillSoon(4000); baseQuiet(dayOver() ? 5e3 : 60e3); stuQuiet(dayOver() ? 5e3 : 300e3); if (S.view === 'attend' && S.user) stuChk(20e3);
  if (SWREG) { try { SWREG.update(); } catch (e) {} }
}
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') UPD.hiddenAt = Date.now(); else onVisible(); });
window.addEventListener('pageshow', function (e) { if (e.persisted) onVisible(); });   // 아이폰: 뒤로가기 캐시에서 돌아올 때
setInterval(function () { if (document.visibilityState === 'visible') checkVersion(); }, 10 * 60e3);
function verText() { var b = BUILD; return /^\d{12}/.test(b) ? b.slice(2, 4) + '.' + b.slice(4, 6) + '.' + b.slice(6, 8) + ' ' + b.slice(8, 10) + ':' + b.slice(10, 12) : '미리보기'; }

/* ========================= 로그인 유지 (열쇠) ========================= */
function loadLogin() { var v = storeO('hs_login'); if (!v) { try { v = JSON.parse(sessGet('hs_login') || 'null'); } catch (e) { v = null; } } return v && typeof v.name === 'string' ? v : null; }
function clearLogin() { unstore('hs_login'); sessDel('hs_login'); }
/** 번호 대신 서버가 준 열쇠를 보관 (keep=false 면 이 창을 닫으면 사라짐) */
function saveLogin(name, keep) {
  if (keep === undefined) keep = LOGIN.keep !== false;
  var tok = S._token || (S.auth && S.auth.token) || '';
  var v = { name: name, token: tok, code: tok ? '' : (S.auth && S.auth.code) || '', at: Date.now() };
  clearLogin();
  if (keep) store('hs_login', v); else sessSet('hs_login', JSON.stringify(v));
  if (tok && S.auth) { S.auth.token = tok; delete S.auth.code; }
  S._token = null;
}
/** 컴퓨터 미리보기(예시 데이터)에서만: ?shot=화면이름 → 김선생으로 들어가 그 화면을 엶 (tools/capture_pages.py 가 화면 캡처에 씀) */
function shotMode() {
  var q = new URLSearchParams(location.search), v = q.get('shot');
  if (!window.MOCK || !v) return false;
  if (v === 'login') { render(); return true; }
  if (/^stu[A-Z]/.test(v)) {
    LOGIN.mode = 'stu'; S.auth = { stu: 1, name: '윤예준', code: '5601' };
    call('stuBoot', {}, 'silent').then(function (b) { stuPut(stuTake(b)); stuEnter(b); if (v !== 'stuHome') go(v, {}); });
    return true;
  }
  S.auth = { name: q.get('as') || '김선생', code: q.get('code') || '1001' };
  call('boot', {}, 'silent').then(function (b) {
    afterBoot(b);
    if (v !== 'home') setTimeout(function () { var p = {}; try { p = JSON.parse(q.get('p') || '{}'); } catch (e) {} go(v, p); }, 400);
  });
  return true;
}
function autoLogin() {
  if (shotMode()) return;
  var saved = loadLogin();
  if (!(saved && saved.name && (saved.token || saved.code))) { if (stuAuto()) return; render(); return; }
  LOGIN.keep = !!store('hs_login');
  S.auth = { name: saved.name };
  if (saved.token) S.auth.token = saved.token; else S.auth.code = saved.code;
  var snap = loadSnap(saved.name);
  // 새해 첫날: 지난해가 '올해'이던 때의 보관 자료면, 연도를 정하지 않고 물어서 서버가 정한 올해로 (지난해에 머물지 않게)
  var newYr = !!(snap && snap.boot.editYear === snap.y && snap.y < String(new Date().getFullYear()) && (snap.boot.years || []).indexOf(String(new Date().getFullYear())) >= 0);
  if (snap) try {
    // 지난번 자료로 바로 첫 화면 → 뒤에서 최신 자료로 맞춤
    S.auth.year = snap.y; S.boot = snap.boot; S.user = snap.n; S.role = snap.role; S.isSuper = !!snap.isSuper; S.fin = !!snap.fin;
    CACHE = snap.cache || {}; ATT = {}; CACHEV = snap.cv || {}; S._ver = snap.v || ''; S._warm = true; S._warmBusy = true; S._snapOpen = true;
    S.view = 'home'; S.params = {}; histHome();
    render(); loadOut();
  } catch (e) { snap = null; unstore(SNAP_KEY); S.boot = S.user = null; CACHE = {}; CACHEV = {}; S._ver = ''; S._warm = S._warmBusy = S._snapOpen = false; delete S.auth.year; if (window.console) console.warn('보관 자료를 버리고 새로 받음', e); }
  if (newYr && snap) S.auth.year = '';
  if (!snap) {
    $('app').innerHTML = toolStrip() + '<div class="login-hero">' + wordmark(true) + '</div><div class="empty load"><span style="text-align:center">' + esc(callName(saved.name)) + ', 여는 중이에요<br><small class="muted">자료를 받고 있어요. 처음에는 10초쯤 걸릴 수 있어요.</small></span></div>';
  }
  // 보관 자료가 있으면 boot + prefetch 를 요청 한 번(start)으로. 가진 버전(_v)과 같으면 서버는 '같음'만 보냄
  var useStart = !!(snap && !newYr && snap.v && Object.keys(snap.cache || {}).length), sun0 = useStart ? yearSunday() : '';
  var again = function () {   // 빠른 길이 조금 지난 답을 줬으면 뒤에서 한 번 더 확인
    call('start', { dev: devName(), date: sun0, _v: S._ver, _fresh: 1 }, 'silent').then(function (r) {
      if (r.same || !r.data.pre || !S.boot || S.user !== saved.name || r.data.boot.year !== S.boot.year || OUT.q.length || S.dirty) return;
      S.boot = r.data.boot; applyPre(r.data.pre, sun0, r.ver, true);
    }).catch(function () {});
  };
  rcv(useStart ? call('start', { dev: devName(), date: sun0, _v: snap.v }, 'silent', again)
    : call('boot', { dev: devName() }, 'silent').then(function (b) { return { boot: b }; })).then(function (r) {
    if (S._token) saveLogin(saved.name);   // 예전처럼 번호로 기억하던 기기 → 열쇠로 바꿔 보관
    S._snapOpen = false;
    if (r.same) { S._warm = true; S._warmBusy = false; var w = $('warmbar'); if (w) w.remove(); saveSnapSoon(); fillSoon(1200 + Math.random() * 1500); return; }
    var b = useStart ? r.data.boot : r.boot, pre = useStart ? r.data.pre : null;
    if (snap && S.user && pre && S.boot && b.year === S.boot.year && b.me.이름 === S.user) {
      S.boot = b; S.auth.year = b.year; store('hs_about', b.about || ''); S._warm = true;
      applyPre(pre, sun0, r.ver, true);
    }
    else if (snap && S.user) softBoot(b); else afterBoot(b);
  }).catch(function (e) {
    S._snapOpen = false;
    if (snap && S.user && !(e && e.auth)) { S.auth.year = S.boot.year; S._warm = false; S._warmBusy = false; render(); toast('인터넷이 약해서 지난번 자료를 보여 드려요'); return; }
    if (snap && !S.user) return;   // 열쇠가 풀려 이미 로그인 화면으로 감
    S.auth = null;
    if (e && e.auth) {   // 30일이 지났거나 연락처가 바뀜 → 이름은 그대로, 번호만 다시
      clearLogin(); LOGIN.mode = 't'; LOGIN.err = lgWhy(e.error); LOGIN.name = saved.name; LOGIN.code = ''; LOGIN.step = 'code';
      render(); toast(e.error || '다시 로그인해 주세요'); return;
    }
    $('app').innerHTML = toolStrip() + '<div class="login-hero">' + wordmark(true) + '</div><div class="empty">인터넷 연결을 확인해 주세요</div>' +
      '<button class="btn" onclick="autoLogin()">다시 시도</button>' + sigFooter();
  });
}


/* ========================= 학생 앱 =========================
   첫 화면 [학생] 탭 → 이름 + 내 번호 → 주보 보기 · 교회 출석 체크(교회 근처에서만) · 다른 예배 기록.
   가볍게: 선생님 화면 자료는 받지 않고, 학생 화면 3개만. 로그인 유지 기기는 지난 자료로 바로 열고 뒤에서 맞춤 */
function stuLoginView() {
  var dup = LOGIN.sdup ? '<label>내 반 고르기</label><div class="wchips">' + LOGIN.sdup.map(function (d) {
    return '<button class="' + (LOGIN.sid === d.id ? 'on' : '') + '" onclick="stuKeepIn();LOGIN.sid=\'' + esc(d.id) + '\';render()">' + (cN(d.반) || '반 없음') + '</button>';
  }).join('') + '</div>' : '';
  return appIntro('in') + '<div class="card" style="margin-top:.6rem"><h3 style="margin:0 0 .2rem">학생으로 들어가기</h3>' +
    '<p class="muted" style="margin:0 0 .4rem;font-size:.86rem">주보 보기 · 출석 체크 · 다른 예배 기록을 할 수 있어요</p>' +
    '<label>이름</label><input id="sl_name" value="' + esc(LOGIN.sname || '') + '" autocomplete="name" placeholder="예: 김하나" oninput="LOGIN.sname=this.value;if(LOGIN.sdup){LOGIN.sdup=null;LOGIN.sid=\'\'}">' + dup +
    '<label>내 번호 (숫자 4자리)</label><input id="sl_pw" type="password" inputmode="numeric" maxlength="4" autocomplete="off" value="' + esc(LOGIN.spw || '') + '" onkeydown="if(event.key===\'Enter\')stuLogin()">' + lgErr() +
    '<label class="keep"><input type="checkbox" ' + (LOGIN.skeep !== false ? 'checked' : '') + ' onchange="LOGIN.skeep=this.checked">이 기기에 로그인 유지</label>' +
    '<button class="btn" style="margin-top:.5rem" onclick="stuLogin()"' + (LOGIN.busy ? ' disabled' : '') + '>' + (LOGIN.busy ? '들어가는 중…' : '들어가기') + '</button>' +
    '<p class="muted" style="font-size:.8rem;margin:.5rem 0 0"><b>처음이면 내 전화번호 뒷자리 4자리</b>를 넣어 주세요.<br>안 되거나 번호를 잊었으면 담임 선생님께 말씀해 주세요.</p></div>' +
    '<div class="card" style="margin-top:.6rem"><b>학생 앱이 궁금하세요?</b><p class="muted" style="margin:.15rem 0 .5rem;font-size:.86rem">선생님 · 학부모님도 예시 학생으로 들어가 볼 수 있어요. <b>이름 김학생 · 번호 0000</b>을 넣거나 아래 단추를 누르세요. 이름과 연락처는 모두 예시이고, 눌러 본 것은 저장되지 않아요.</p>' +
    '<button class="btn light" onclick="stuDemo()"' + (LOGIN.busy ? ' disabled' : '') + '>김학생으로 둘러보기</button></div>' + appIntro('app') + verLine('margin-top:1.2rem') + sigFooter();
}
function stuKeepIn() { var n = $('sl_name'), w = $('sl_pw'); if (n) LOGIN.sname = n.value; if (w) LOGIN.spw = w.value; }
/** 예시 학생으로 둘러보기: 번호 정하기 없이 바로, 이 기기에 로그인을 남기지 않음 */
function stuDemo() {
  if (LOGIN.busy) return;
  LOGIN._demo = [LOGIN.sname || '', LOGIN.skeep]; LOGIN.sname = '김학생'; LOGIN.spw = '0000'; LOGIN.skeep = false; LOGIN.sdup = null; LOGIN.sid = '';
  var n = $('sl_name'), w = $('sl_pw'); if (n) n.value = LOGIN.sname; if (w) w.value = LOGIN.spw;   // stuLogin 이 칸의 글을 먼저 읽음
  stuLogin();
}
function stuDemoEnd() { var d = LOGIN._demo; LOGIN._demo = null; if (d) { LOGIN.sname = d[0]; LOGIN.spw = ''; LOGIN.skeep = d[1]; } return !!d; }
function stuLogin() {
  if (LOGIN.busy) return;
  stuKeepIn();
  var nm = String(LOGIN.sname || '').trim(), pw = String(LOGIN.spw || '');
  if (!nm) { toast('이름을 써 주세요'); return; }
  if (!/^\d{4}$/.test(pw)) { toast('번호 숫자 4자리를 넣어 주세요'); return; }
  if (LOGIN.sdup && !LOGIN.sid) { toast('내 반을 골라 주세요'); return; }
  S.auth = { stu: 1, name: nm, code: pw }; if (LOGIN.sid) S.auth.id = LOGIN.sid;
  LOGIN.busy = true; LOGIN.err = ''; S._pinDone = S._pinSkip = 0; render(); ldLogin();
  call('stuBoot', {}, 'silent').then(function (b) {
    LOGIN.busy = false; loading(false); LOGIN.spw = ''; LOGIN.sdup = null; LOGIN.sid = '';
    var tok = S._token; S._token = null;
    S.auth = { stu: 1, name: b.me.이름, id: b.me.ID, token: tok };
    var keep = LOGIN.skeep !== false; if (stuDemoEnd()) b.pinNeed = 0; else store('hs_lmode', 'stu');
    var x = stuTake(b), v = { name: b.me.이름, id: b.me.ID, token: tok, b: b, keep: keep };
    stuClear(); stuStore(v); stuPut(x); stuEnter(b);
    toast(b.me.이름 + ', 반가워요!');
  }).catch(function (e) {
    LOGIN.busy = false; loading(false); S.auth = null; stuDemoEnd(); LOGIN.err = (e && e.error) || '인터넷 연결을 확인하고 다시 눌러 주세요';
    if (e && e.dup) { LOGIN.sdup = e.dup; LOGIN.sid = ''; }
    var no = e && e.auth && /번호가 맞지/.test(LOGIN.err); if (no) LOGIN.spw = '';   // 4자리가 차 있으면 새로 눌러도 안 들어가므로 비움
    render(); if (no && $('sl_pw')) $('sl_pw').focus();
  });
}
function stuStore(v) {   // 로그인 정보만 바꿈 (보관한 주보 · 은혜나눔은 그대로 둠)
  unstore('hs_slogin'); sessDel('hs_slogin');
  try { if (v.keep) store('hs_slogin', v); else sessSet('hs_slogin', JSON.stringify(v)); } catch (e) {}
}
function stuLoad() { var v = storeO('hs_slogin'); if (!v) { try { v = JSON.parse(sessGet('hs_slogin') || 'null'); } catch (e) { v = null; } } return v; }
function stuClear() { unstore('hs_slogin'); sessDel('hs_slogin'); unstore('hs_sbl'); unstore('hs_sx'); }
/** 은혜나눔(최근 3주) · 우리 고등부를 이 기기에 보관 → 다음에 열면 기다리지 않고 바로. 친구 · 선생님 전화번호는 빼고, '로그인 유지'한 기기에만 */
function stuKeepX() {
  if (!S.stu || !store('hs_slogin')) { unstore('hs_sx'); return; }
  var P = S.stuPpl, np = P && JSON.parse(JSON.stringify(P)), g = {}, ds = Object.keys(S.GR || {}).sort().slice(-3);
  if (np) ['mine', 'myT'].forEach(function (k) { (np[k] || []).forEach(function (x) { delete x.연락처; }); });
  ds.forEach(function (d) { g[d] = S.GR[d]; });
  store('hs_sx', { id: S.stu.me.ID, y: S.stu.year, gr: S.grace && S.grace.date, g: g, ppl: np });
}
function stuLoadX(id, y) {
  var x = storeO('hs_sx'); if (!x || x.id !== id || x.y !== y || S.stuPpl) return;
  S.GR = x.g || {}; S.grace = S.GR[x.gr] || null; if (x.ppl) { x.ppl._c = 1; S.stuPpl = stuSafe(x.ppl, 1); }   // _c: 전화번호가 아직 없는 것
}
/** 앱을 여는 중이라 기본 자료(stuBoot)가 오고 있으면, 따로 묻지 않고 그것을 기다림 */
function stuGet(action, got) {
  var P0 = S._stP || Promise.resolve(), au = S.auth;
  return P0.then(function () { if (S.auth !== au) return new Promise(function () {}); var v = got(); return v || call(action, {}, 'silent'); });
}
/** stuBoot에 같이 온 주보(bl) · 우리 고등부(ppl) · 내 정보(meInfo)를 떼어 둠 (로그인 정보와 따로 보관) */
function stuTake(b) { var x = { c: b.me && b.me.반, bl: b.bl, ppl: b.ppl, mi: b.meInfo, gr: b.grace, gp: b.graceOld }; delete b.graceOld; delete b.bl; delete b.ppl; delete b.meInfo; delete b.grace; return x; }
/** 빠른 길에 남은 옛 답에도 목사님 번호 · 다른 반 자료가 보이지 않게 (서버 stuHide_ 와 같은 뜻) */
function stuSafe(P, c) {
  if (!c) { P.mine = []; P.myT = []; }
  P.myT = (P.myT || []).filter(function (t) { return !/목사/.test(t.직분 || ''); });
  return P;
}
function stuPut(x) {
  if (x.bl) { S.stuBl = x.bl; S._stuBlAt = Date.now(); try { store('hs_sbl', x.bl); } catch (e) {} }
  if (x.ppl) S.stuPpl = stuSafe(x.ppl, x.c);   // 친구 연락처가 있어서 기기에는 저장하지 않음
  if (x.mi) S.stuMeD = x.mi;
  if (x.gr) grPut(x.gr, 1);
  (x.gp || []).forEach(function (d) { if (d) grPut(d); });
  setTimeout(stuKeepX, 0);
}
function stuSaveBoot() { var v = stuLoad(); if (v) { v.b = S.stu; stuStore(v); } }
function stuEnter(b) {
  S.stu = b; S.user = b.me.이름; S.role = ''; S.isSuper = false; S.fin = false; S.viewOnly = false;
  S.boot = { student: true, pinNeed: b.pinNeed || 0, year: b.year, today: b.today, title: b.title, teachers: b.teachers || [], students: [], classes: [], pck: b.pck || {} };
  CACHE = {}; ATT = {}; CACHEV = {}; S._ver = ''; S.view = 'stuHome'; S.params = {}; histHome();
  applyFont(); render(); SCK.err = ''; setTimeout(stuChkKick, 300);   // 지난번에 못 보낸 출석
  if (window.APP_API) setTimeout(function () { if (!window.L) loadLeaflet().catch(function () {}); }, 6000);   // 출석 체크 지도도 미리
}
/** 로그인 유지한 학생 기기: 지난 자료로 바로 열고 뒤에서 새로 */
function stuAuto() {
  var v = stuLoad();
  if (!v || !v.token || !v.name) return false;
  S.auth = { stu: 1, name: v.name, id: v.id, token: v.token }; LOGIN.mode = 'stu';
  if (v.b) try { S.stuBl = storeO('hs_sbl'); stuLoadX(v.id, v.b.year); S._snapOpen = true; stuEnter(v.b); } catch (e) { unstore('hs_sbl'); unstore('hs_sx'); S.grace = S.stuPpl = null; S.GR = {}; v.b = null; S.user = S.boot = S.stu = S.stuBl = null; }   // 보관해 둔 자료가 깨졌으면 버리고 새로
  S._snapOpen = false;
  if (!v.b) $('app').innerHTML = toolStrip() + '<div class="login-hero">' + wordmark(true) + '</div><div class="empty load">여는 중…</div>';
  S._stAt = Date.now();
  var take = S._stTake = function (b) {
    if (S.auth && S.auth.token) v.token = S.auth.token;   // 그사이 번호를 새로 정함
    var x = stuTake(b); v.b = b; stuStore(v); stuPut(x);
    if (!S.boot || !S.boot.student) { stuEnter(b); return; }
    stuNew(b);
    if (/^stu(Home|Check|Log|People)$/.test(S.view) && !S.params.busy && !typedIn()) render(); else if (b.pinNeed) pinAsk();
    else if (/^stu(Grace|Me|Bulletin)$/.test(S.view) && /불러오는 중/.test($('app').textContent)) render();   // 기다리던 화면이면 바로
  };
  var pz = S._stP = rcv(call('stuBoot', {}, 'silent', function () {
    call('stuBoot', { _fresh: 1 }, 'silent').then(function (b) { if (S.auth && S.auth.stu && S.auth.id === v.id) take(b); }).catch(function (e) { if (e && e.auth) stuGone(e.error); });
  })).then(take).catch(function (e) {
    if (e && e.auth) { stuGone(e.error); return; }
    if (v.b) toast('인터넷이 약해서 지난번 자료를 보여 드려요');
    if (!v.b) $('app').innerHTML = toolStrip() + '<div class="login-hero">' + wordmark(true) + '</div><div class="empty">인터넷 연결을 확인해 주세요</div><button class="btn" onclick="autoLogin()">다시 시도</button>';
  }).then(function () { if (S._stP === pz) S._stP = null; });
  return true;
}
/** 새로 받은 기본 자료 (해가 바뀌면 연도 · 교회력도) */
function stuNew(b) { S.stu = b; var o = S.boot; o.pinNeed = b.pinNeed || 0; o.teachers = b.teachers || []; o.today = b.today; o.year = b.year; o.title = b.title; o.pck = b.pck || {}; }
/** 학생 앱: 쉬었다 돌아왔거나 날이 바뀌면 조용히 새 자료로 (어제 화면이 남지 않게) */
function stuQuiet(gap) {
  if (!S.stu || !S.auth || !S.auth.stu || !S.auth.token || baseBusy() || Date.now() - (S._stAt || 0) < gap) return;
  S._stAt = Date.now(); var au = S.auth;
  call('stuBoot', { _fresh: 1 }, 'silent').then(function (b) {
    if (S.auth !== au || !S.stu || baseBusy()) return;
    if (S._stTake) { S._stTake(b); return; }
    stuPut(stuTake(b)); stuNew(b); stuSaveBoot();
    if (/^stu(Home|Check|Log|People)$/.test(S.view) && !S.params.busy) render();
  }).catch(function () {});
}
function dayOver() { return !!(S.boot && S.boot.today && S.boot.today !== ymd(new Date())); }
function stuGone(msg) {
  var nm = S.auth && S.auth.name;
  stuClear(); S.user = null; S.boot = null; S.stu = null; S.stuBl = null; S.stuPpl = null; S.stuMeD = null; S.grace = null; S.GR = {}; S._stP = null; S._stuBlAt = 0; S._stuBlHome = 0; S.auth = null;
  closeModal(); histHome(); S._pinDone = S._pinSkip = 0;
  LOGIN.mode = 'stu'; LOGIN.sname = nm === '김학생' ? '' : nm || LOGIN.sname; LOGIN.spw = ''; LOGIN.busy = false; LOGIN.err = msg ? lgWhy(msg) : '';
  applyFont(); render(); if (msg) toast(msg, 4000);
}
function stuLogout(silent, why) {
  if (!silent && !confirm('로그아웃 할까요?')) return;
  stuGone(silent ? why || '다시 로그인해 주세요' : '');
}
function stuMineList(rows, title) {
  if (!rows.length) return '';
  return '<h3 style="margin:1rem 0 .3rem">' + title + '</h3><div class="card" style="padding:.15rem .8rem">' + rows.slice(0, 12).map(function (r) {
    return '<div class="list-item"><span class="grow"><b>' + esc(shortD(r.날짜)) + '</b> ' + esc(r.종류 === '다른 예배' ? r.예배 : r.종류) + (r.메모 ? ' <span class="muted">· ' + esc(r.메모) + '</span>' : '') + '</span><span class="muted">' + esc(r.시각 || '') + '</span></div>';
  }).join('') + '</div>';
}
VIEWS.stuHome = function () {
  var b = S.stu, me = b.me, mine = b.mine || [], today = todayStr(), sun = nextSunday();
  var done = mine.filter(function (r) { return r.날짜 === today && r.종류 !== '다른 예배'; })[0];
  if (!S.stuBl) S.stuBl = storeO('hs_sbl');
  if (!S.stuBl && !S._stuBlHome) { S._stuBlHome = 1; stuBlLoad(); }
  var mon = today.slice(0, 7), main = mine.filter(function (r) { return r.종류 !== '다른 예배'; });
  var cnt = main.filter(function (r) { return r.날짜.slice(0, 7) === mon; }).length;
  var other = mine.filter(function (r) { return r.종류 === '다른 예배'; }).length;
  // 연속 출석 (주일 기준): 오늘이 주일인데 아직 안 했으면 지난 주일부터 셈
  var got = {}; main.forEach(function (r) { got[r.날짜] = 1; });
  var d0 = parseD(today).getDay() ? addDays(today, -parseD(today).getDay()) : today, streak = 0;
  if (d0 === today && !got[today]) d0 = addDays(today, -7);
  while (got[d0]) { streak++; d0 = addDays(d0, -7); }
  // 출석 체크 + 숫자 3줄 (옆에)
  var att = '<div class="sh-att"><button class="main-att' + (done ? ' did' : '') + '" onclick="go(\'stuCheck\')"><span class="tx"><small>' + ic('calendar') + (parseD(today).getDay() ? shortD(today) : shortD(today) + ' 주일') + '</small>' +
    '<b>' + (done ? '출석 완료 ✓' : stuChkQ() ? '보내는 중…' : '출석 체크') + '</b><p>' + (done ? esc(done.시각) + ' · ' + esc(done.종류) : stuChkQ() ? '저절로 체크돼요' : '교회 근처에서 한 번') + '</p></span><span class="go">' + ic('arrow') + '</span></button>' +
    '<div class="sh-stat"><button onclick="go(\'stuCheck\')"><small>이번 달</small><b>' + cnt + '번</b></button>' +
    '<button onclick="go(\'stuCheck\')"><small>연속 주일</small><b>' + streak + '주</b></button>' +
    '<button onclick="go(\'stuLog\')"><small>다른 예배</small><b>' + other + '번</b></button></div></div>';
  // 이번 주일: 절기 띠 + 설교 제목 · 본문 · 한마디 + 기도 · 봉헌 · 찬양 인도 · 콘티 (카드 전체가 주보 열기)
  var L = lcInfo(sun), C = LC[L.key] || {}, dd = lcDiff(sun, today), bl = S.stuBl || {};
  var bd = S.stuBl ? stuBlDate(bl) : sun, r = S.stuBl ? blRow(bl, bd) : null, old = r && bd !== sun;
  var pr = (bl['기도봉헌'] || []).filter(function (x) { return x.날짜 === sun; })[0];
  var cl = (bl['찬양콘티'] || []).filter(function (x) { return x.날짜 === sun; })[0];
  var lead = cl && cl.인도 ? cl.인도 : leadOf(bl['찬양인도'], sun);
  var songs = cl && cl.내용 ? grSongs(cl.내용).join(' · ') : '';
  var s1 = r ? String(r.설교요약 || '').split('\n')[0] : '', one = r ? (r.한마디 || (s1.match(/^.*?[.!?](\s|$)/) || [s1])[0].trim()) : '';
  var who = [];
  if (pr && pr.기도자) who.push('<span>' + ic('pray') + '기도 <b>' + esc(pr.기도자) + '</b></span>');
  if (pr && pr.봉헌) who.push('<span>' + ic('star') + '봉헌 <b>' + esc(pr.봉헌) + '</b></span>');
  if (lead) who.push('<span>' + ic('music') + '찬양 <b>' + esc(lead) + '</b></span>');
  var week = '<section class="sh-week" style="--lc:' + L.hex + '" role="button" tabindex="0" onclick="go(\'stuBulletin\')" onkeydown="if(event.key===\'Enter\')go(\'stuBulletin\')" aria-label="이번 주 주보 열기">' +
    '<div class="band"><i></i><span>' + shortD(sun) + ' ' + esc(L.name) + ' · ' + (dd > 0 ? 'D-' + dd : '오늘') + '</span><em>' + ic('layers') + '주보 열기</em></div>' +
    '<div class="bd">' + (old ? '<div class="lb">' + shortD(bd) + ' 주보예요 · 이번 주 주보는 준비 중</div>' : '') +
    '<h3>' + esc(r && r.설교제목 ? r.설교제목 : '주보를 준비하고 있어요') + '</h3>' +
    '<div class="ref">' + esc(r ? [r.본문, r.설교자].filter(Boolean).join(' · ') : '선생님이 올리면 여기에 바로 보여요') + '</div>' +
    (one ? '<p class="one">' + esc(one) + '</p>' : '') +
    (who.length ? '<div class="who">' + who.join('') + '</div>' : '') +
    (songs ? '<div class="songs">' + ic('music') + esc(songs) + '</div>' : '') + '</div></section>';
  // 교회력 한 줄 + 짧은 뜻
  var nx = lcNext(sun);
  var sea = '<button class="sh-sea" style="--lc:' + L.hex + '" onclick="go(\'stuYear\',{date:\'' + sun + '\'})"><span class="t"><i></i><b>' + esc(L.key) + (L.sp && L.sp.length ? ' · ' + esc(L.sp.join(' · ')) : '') + '</b><em>' + esc({ 빨강: '빨간색' }[L.color] || (/색$/.test(L.color) ? L.color : L.color + '색')) + '</em>' +
    '<span class="nx">' + (nx ? esc(nx.name) + ' D-' + lcDiff(nx.date, today) : '') + ' ›</span></span>' + (C.짧게 ? '<p>' + esc(C.짧게) + '</p>' : '') + '</button>';
  // 우리 반: 담임 · 친구 수 · 이번 달 생일 (로그인할 때 같이 받은 자료)
  var P = S.stuPpl, cls = '';
  if (P) {
    var m2 = today.slice(5, 7), T = P.myT || [], all = P.mine || [], fr = all.filter(function (x) { return x.이름 !== me.이름; });
    var tA = T.filter(function (t) { return t.자리 !== '부담임' && t.자리 !== '보조교사'; }).map(function (t) { return esc(t.이름); }), tB = T.filter(function (t) { return t.자리 === '부담임'; }).map(function (t) { return esc(t.이름); }), tC = T.filter(function (t) { return t.자리 === '보조교사'; }).map(function (t) { return esc(t.이름); });
    var bds = all.filter(function (x) { return x.생일 && x.생일.slice(0, 2) === m2; }).map(function (x) { return { n: x.이름, d: x.생일 }; })
      .concat(T.filter(function (t) { return t.생일 && t.생일.slice(0, 2) === m2; }).map(function (t) { return { n: t.이름 + ' 선생님', d: t.생일 }; }))
      .sort(function (x, y) { return x.d < y.d ? -1 : 1; });
    cls = '<button class="sh-cls" onclick="go(\'stuPeople\')"><span class="t">' + ic('people') + '우리 반' + (me.반 ? ' · ' + (esc(me.반이름 || '') || cN(me.반)) + '<em>친구 ' + fr.length + '명 ›</em></span>' : '<em>우리 고등부 ›</em></span><span class="ln">아직 반이 정해지지 않았어요</span>') +
      (T.length ? '<span class="ln"><i>담임</i>' + (tA.join(', ') || '-') + (tB.length ? ' <i style="margin-left:.4rem">부담임</i>' + tB.join(', ') : '') + (tC.length ? ' <i style="margin-left:.4rem">보조</i>' + tC.join(', ') : '') + '</span>' : '') +
      (!me.반 ? '' : '<span class="ln"><i>' + (+m2) + '월 생일</i>' + (bds.length ? bds.map(function (x) { return '🎂 ' + esc(x.n) + ' ' + (+x.d.slice(3, 5)) + '일'; }).join(', ') : '이번 달은 없어요') + '</span>') + '</button>';
  }
  // 앱 기능 (2줄 바둑판)
  var F = [
    ['stuGrace', 'chat', 't-sky', '은혜나눔', '찬양 · 말씀에 마음 남기기'],
    ['stuLog', 'book', 't-lime', '다른 예배', '새벽 · 수요 · 수련회'],
    ['stuPeople', 'people', 't-peach', '우리 고등부', '친구 · 선생님 · 임원'],
    ['stuMe', 'pen', 't-rose', '내 정보', '연락처 · 생일 고치기']
  ];
  var feat = '<h3 class="sh-h">HERE에서 할 수 있어요</h3><div class="sh-feat">' + F.map(function (f) {
    return '<button onclick="go(\'' + f[0] + '\')"><span class="fi ' + f[2] + '">' + ic(f[1], f[3]) + '</span><span class="ft"><b>' + f[3] + '</b><small>' + f[4] + '</small></span></button>';
  }).join('') + '</div>';
  return '<div class="hd"><span class="logo"><img src="' + SIG + '" alt="대한예수교장로회 목민교회"></span>' + fsSeg() +
    '<button class="icon-btn" onclick="logout()" aria-label="로그아웃">' + ic('logout') + '</button></div>' +
    '<div class="hx">' +
    '<button class="welcome btnish" onclick="go(\'stuMe\')" aria-label="내 정보 고치기"><div><b>' + esc(me.이름) + '</b><span>' + (me.반 ? (esc(me.반이름 || '') || cN(me.반)) + ' · ' : '') + '오늘도 반가워요<i class="ed">' + ic('pen') + '내 정보</i></span></div><i class="wb">' + brandName() + '</i></button>' +
    att + week + sea + cls + feat + '</div>' + verLine('margin-top:1rem');
};
/* ---------- 은혜나눔: 이번 주 말씀 · 찬양에 이모지 · 댓글 (학생 앱 stuGrace · 선생님 앱 grace 같은 화면) ---------- */
var GR_E = [['heart', '❤️', '하트'], ['pray', '🙏', '기도'], ['tear', '😢', '눈물']];
var GR_SHOW = [['이름', '이름'], ['학년', '학년·성별만'], ['익명', '익명']];
/** 콘티 내용 → 곡 이름들 (서버 graceSongs_ 와 같음) */
function grSongs(s) {
  var L = String(s || '').split(/\n/).map(function (x) { return x.trim(); }).filter(Boolean), out = [], after = '';
  if (L.length === 1 && !/^\d+\s*[.)]/.test(L[0])) L = L[0].split(/,|\/|·/).map(function (x) { return x.trim(); }).filter(Boolean);
  var num = L.some(function (x) { return /^\d+\s*[.)]/.test(x); });
  L.forEach(function (x) {
    if (/https?:|www\./i.test(x)) return;
    var h = x.match(/^[<\[]\s*(.+?)\s*[>\]]$/); if (h) { after = h[1]; return; }
    var isNum = /^\d+\s*[.)]/.test(x);
    if (num && !isNum && !after) return;
    var t = x.replace(/^\d+\s*[.)]\s*/, '').replace(/\s*\([A-G][#b♭]?(\s*[-→~]\s*[A-G][#b♭]?)*\)\s*$/, '').trim();
    if (t) out.push(after && !isNum ? after + ' · ' + t : t);
    after = '';
  });
  return out.slice(0, 12);
}
function grStu() { return !!(S.boot && S.boot.student); }
function grCall(k, o) { var a = grStu() ? { get: 'stuGrace', save: 'stuGraceSave', del: 'stuGraceDel' } : { get: 'getGrace', save: 'saveGrace', del: 'deleteGrace' }; return call(a[k], o, 'silent'); }
/** 인터넷이 안 돼서 못 받은 화면: '불러오는 중'으로 멈춰 있지 않게 */
function noNet(title, prm) { return topbar(title) + '<div class="empty">인터넷이 약해서 받지 못했어요</div><button class="btn light" onclick="S.params=' + (prm || '{}') + ';render()">다시 받기</button>'; }
/** 받은 주를 날짜마다 둠 (cur: 이번 주 것) → ‹ 지난주도 바로 열림 */
function grPut(d, cur) { if (!d || !d.date) return; S.GR = S.GR || {}; S.GR[d.date] = d; if (cur) S.grace = d; }
function grLoad(P) {
  P._ld = 1; var sq = P._sq || 0, au = S.auth;
  var get = grStu() && !P.date && (S._stP || !P._d) ? stuGet('stuGrace', function () { return S.grace; }) : grCall('get', P.date ? { date: P.date } : {});
  get.then(function (d) {
    P._ld = 0; if (S.auth !== au || (P._sq || 0) !== sq) return;   // 그사이 누르거나 쓴 것이 있으면 그 답이 더 새것
    grPut(d, !P.date);
    if (P.cw !== undefined && P._d) return;   // 글을 쓰는 중이면 자판이 닫히지 않게 그대로 둠
    var same = JSON.stringify(P._d) === JSON.stringify(d); P._d = d; if (S.params === P && !same) render();
  }).catch(function (e) { P._ld = 0; if (P._d) return; P._no = 1; if (S.params === P) render(); toast((e && e.error) || '인터넷 연결을 확인해 주세요'); });
}
function grGo(date) { S.params = { date: date }; render(); }
VIEWS.grace = VIEWS.stuGrace = function (p) {
  if (!p._d) p._d = p.date ? (S.GR || {})[p.date] : S.grace;
  if (!p._fresh) { p._fresh = 1; grLoad(p); }
  var d = p._d; if (!d && p._no) return noNet('은혜나눔', '{date:S.params.date}');
  if (!d) return loadingView('은혜나눔');
  var stu = grStu(), date = d.date, songs = d.conti ? d.conti.songs : [];
  var T = p._T = ['w'].concat(songs.map(function (s) { return 's:' + s.slice(0, 50); }));
  var bar = function (i) {
    var t = T[i], r = d.react[t] || {}, m = d.mine[t] || [];
    return '<div class="gr-bar' + (i ? ' sm' : '') + '">' + GR_E.map(function (e) {
      return '<button class="' + (m.indexOf(e[0]) >= 0 ? 'on' : '') + '" onclick="grReact(' + i + ',\'' + e[0] + '\')" aria-label="' + e[2] + '"><span>' + e[1] + '</span>' + (r[e[0]] ? '<b>' + r[e[0]] + '</b>' : '') + '</button>';
    }).join('') + '<button class="say" onclick="grOpen(' + i + ')" aria-label="' + (i ? '묵상' : '은혜') + ' 쓰기">' + ic('chat') + (i ? '' : '은혜 쓰기') + '</button></div>';
  };
  var cms = function (i) {
    var L = d.comments.filter(function (c) { return c.t === T[i]; });
    return L.length ? '<div class="gr-cm">' + L.map(function (c) {
      return '<div class="c' + (c.tch ? ' tch' : '') + (c.mine ? ' me' : '') + '"><b>' + esc(c.who) + '</b><span>' + esc(c.text) + '</span><small>' + esc(c.at.slice(5, 10).replace('-', '/')) + ' ' + esc(c.at.slice(11, 16)) +
        (c.can ? ' · <button class="lnk" onclick="grDel(\'' + esc(c.id) + '\')">지우기</button>' : '') + '</small></div>';
    }).join('') + '</div>' : '';
  };
  var sh = store('hs_gshow') || '이름';
  var box = function (i) {
    if (p.cw !== i) return '';
    return '<div class="gr-new"><textarea id="gr_t" rows="3" maxlength="300" placeholder="' + (i ? '이 찬양을 부르며 받은 마음을 나눠 주세요' : '말씀에서 받은 은혜를 나눠 주세요') + '" oninput="S.params.ct=this.value">' + esc(p.ct || '') + '</textarea>' +
      (stu ? '<div class="gr-show">' + GR_SHOW.map(function (x) { return '<button class="' + (sh === x[0] ? 'on' : '') + '" onclick="grShow(\'' + x[0] + '\')">' + x[1] + '</button>'; }).join('') + '</div>' +
        '<small class="muted">이렇게 보여요: <b>' + esc(d.me.labels[sh] || '') + '</b>' + (sh !== '이름' ? ' · 익명이어도 바르지 않은 글은 선생님이 지울 수 있어요' : '') + '</small>' :
        '<small class="muted">이렇게 보여요: <b>' + esc(d.me.label || '') + '</b></small>') +
      '<div class="row" style="margin-top:.4rem"><button class="btn light small" onclick="grOpen(-1)">취소</button><button class="btn small" onclick="grSend()"' + (p.busy ? ' disabled' : '') + '>' + (p.busy ? '올리는 중…' : '올리기') + '</button></div></div>';
  };
  var w = d.word, c = d.conti;
  var nav = '<div class="rp-nav noprint"><button class="btn light small" onclick="grGo(\'' + addDays(date, -7) + '\')">‹ 지난주</button><b class="gr-d">' + esc(fmtD(date)) + '</b><button class="btn light small" onclick="grGo(\'' + addDays(date, 7) + '\')">다음 주 ›</button></div>';
  var word = '<section class="card gr-sec"><div class="gr-h">' + ic('book') + '말씀</div>' +
    (w ? '<h3>' + esc(w.제목 || '설교 제목 준비 중') + '</h3><div class="gr-ref">' + esc([w.본문, w.설교자].filter(Boolean).join(' · ')) + '</div>' +
      (w.한마디 ? '<p class="gr-one">' + esc(w.한마디) + '</p>' : '') + (w.내용 || w.요약 ? '<p class="gr-sum">' + esc(w.내용 || w.요약) + '</p>' : '') +
      ((w.질문 || []).length ? '<div class="gr-q"><b>함께 나눠요</b><ol>' + w.질문.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ol></div>' : '')
      : '<p class="muted" style="margin:.2rem 0 0">이 주 주보가 아직 없어요</p>') + bar(0) + cms(0) + box(0) + '</section>';
  var praise = '<section class="card gr-sec"><div class="gr-h">' + ic('music') + '찬양' + (c && c.인도 ? ' <small>인도 ' + esc(c.인도) + '</small>' : '') + '</div>' +
    (c && c.묵상 ? '<p class="gr-med">' + esc(c.묵상) + '</p>' : '') +
    (songs.length ? songs.map(function (s, k) { return '<div class="gr-song"><div class="sr"><b>' + esc(s) + '</b>' + bar(k + 1) + '</div>' + cms(k + 1) + box(k + 1) + '</div>'; }).join('')
      : '<p class="muted" style="margin:.2rem 0 0">이 주 찬양 콘티가 아직 없어요</p>') + '</section>';
  return topbar('은혜나눔') + nav +
    '<p class="muted" style="margin:.45rem 0 0;font-size:.8rem">말씀과 찬양에 이모지를 누르거나 받은 은혜를 짧게 남겨요.' + (stu ? ' 이름 · 학년과 성별만 · 익명 중에 골라 쓸 수 있어요.' : ' 선생님 글은 이름으로 보여요.') + '</p>' +
    word + praise;
};
function grReact(i, emo) {
  var P = S.params, d = P._d, t = P._T && P._T[i]; if (!d || !t) return;
  var r = d.react[t] = d.react[t] || {}, m = d.mine[t] = d.mine[t] || [], k = m.indexOf(emo);
  if (k >= 0) { m.splice(k, 1); r[emo] = Math.max(0, (r[emo] || 1) - 1); } else { m.push(emo); r[emo] = (r[emo] || 0) + 1; }
  render(); var sq = P._sq = (P._sq || 0) + 1;
  grCall('save', { date: d.date, t: t, emo: emo }).then(function (nd) { if (P._sq !== sq) return; grPut(nd, !P.date); if (P.cw !== undefined) return; P._d = nd; if (S.params === P) render(); })
    .catch(function (e) { toast('⚠ ' + ((e && e.error) || '인터넷 연결을 확인해 주세요')); grLoad(P); });
}
function grOpen(i) { var P = S.params; P.cw = i >= 0 ? i : undefined; P.ct = ''; render(); var el = $('gr_t'); if (el) el.focus(); }
function grShow(k) { var el = $('gr_t'); if (el) S.params.ct = el.value; store('hs_gshow', k); render(); }
function grSend() {
  var P = S.params, d = P._d, el = $('gr_t'), text = String((el && el.value) || P.ct || '').trim();
  if (!text) { toast('내용을 써 주세요'); return; }
  if (P.busy) return; P.busy = true; P.ct = text; P._sq = (P._sq || 0) + 1; render();
  grCall('save', { date: d.date, t: P._T[P.cw], text: text, show: store('hs_gshow') || '이름' }).then(function (nd) {
    P.busy = false; P._d = nd; P.cw = undefined; P.ct = ''; grPut(nd, !P.date); if (S.params === P) render(); toast('✓ 나눴어요');
  }).catch(function (e) { P.busy = false; if (S.params === P) render(); toast('⚠ ' + ((e && e.error) || '인터넷 연결을 확인해 주세요'), 5000); });
}
function grDel(id) {
  if (!confirm('이 글을 지울까요?')) return;
  var P = S.params, d = P._d;
  d.comments = d.comments.filter(function (c) { return c.id !== id; }); P._sq = (P._sq || 0) + 1; render();
  grCall('del', { id: id, date: d.date }).then(function (nd) { P._d = nd; grPut(nd, !P.date); if (S.params === P && P.cw === undefined) render(); toast('지웠어요'); })
    .catch(function (e) { toast('⚠ ' + ((e && e.error) || '인터넷 연결을 확인해 주세요')); grLoad(P); });
}
/* 교회력 (학생 앱에서도 선생님 앱과 같은 화면) */
VIEWS.stuYear = function (p) { return VIEWS.churchyear(p); };
/* 주보: 서버에서 주보 · 찬양 · 기도봉헌만 받음 (인도자용 도움말은 빠짐) · 이 기기에 보관해서 다음엔 바로 */
function stuBlLoad() {
  if (S._stuBlL) return; S._stuBlL = true;
  var had = S._stuBlAt || 0;
  stuGet('stuBulletin', function () { return (S._stuBlAt || 0) > had ? S.stuBl : null; }).then(function (d) {
    S._stuBlL = false; if (d === S.stuBl) { if (/불러오는 중/.test($('app').textContent)) render(); return; }
    var ch = JSON.stringify(d) !== JSON.stringify(S.stuBl);
    S.stuBl = d; S._stuBlAt = Date.now(); if (ch) { try { store('hs_sbl', d); } catch (e) {} if (S.view === 'stuBulletin' || S.view === 'stuHome') render(); }
  }).catch(function (e) { S._stuBlL = false; if (!S.stuBl) toast((e && e.error) || '인터넷 연결을 확인해 주세요'); if (!S.stuBl && S.view === 'stuBulletin') render(); });
}
function stuBlDate(d) {
  var ns = nextSunday(); if (blRow(d, ns)) return ns;
  var past = blRows(d).filter(function (r) { return r.날짜 <= ns; })[0];
  return past ? past.날짜 : ns;
}
function stuBlGo(date) { if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '')) return; var d = parseD(date); if (d.getDay()) date = addDays(date, 7 - d.getDay()); S.params.date = date; render(); }
VIEWS.stuBulletin = function (p) {
  if (!S.stuBl) S.stuBl = storeO('hs_sbl');
  if (!p._fetched && (!S.stuBl || Date.now() - (S._stuBlAt || 0) > 6e5)) { p._fetched = 1; stuBlLoad(); }   // 10분 안에 받은 주보면 그대로
  if (!S.stuBl) return topbar('주보') + '<div class="empty' + (S._stuBlL ? ' load' : '') + '">' + (S._stuBlL ? '불러오는 중…' : '주보를 불러오지 못했어요') + '</div>' + (S._stuBlL ? '' : '<button class="btn light" onclick="S.params={};render()">다시 받기</button>');
  var d = S.stuBl, date = p.date || stuBlDate(d), body;
  var nav = '<div class="rp-nav noprint"><button class="btn light small" onclick="stuBlGo(\'' + addDays(date, -7) + '\')">‹ 지난주</button>' +
    '<input type="date" value="' + date + '" onchange="stuBlGo(this.value)"><button class="btn light small" onclick="stuBlGo(\'' + addDays(date, 7) + '\')">다음 주 ›</button></div>';
  if (!blRow(d, date)) body = '<div class="empty">' + esc(fmtD(date)) + ' 주보는 아직 준비 중이에요</div>';
  else {
    var B = blData(d, date);
    setTimeout(fitBl, 0); setTimeout(fitBl, 400);
    body = '<div class="bl-wrap" id="blWrap" style="margin-top:.6rem"><div id="blSheet" style="width:' + BL_W + 'px;transform-origin:0 0">' + blHtml(B) + '</div></div>';
  }
  return topbar('주보') + nav + body;
};
/* 출석 체크: 휴대폰 위치로 교회 근처인지 확인 (서버가 거리를 다시 계산 · 위치 자체는 저장 안 함, 거리만) */
VIEWS.stuCheck = function (p) {
  var mine = S.stu.mine || [], today = todayStr(), q = stuChkQ();
  var done = mine.filter(function (r) { return r.날짜 === today && r.종류 !== '다른 예배'; })[0], body;
  if (done) body = '<div class="card stu-ok"><div class="big">✓</div><b style="font-size:1.15rem">오늘 출석했어요</b><p class="muted" style="margin:.3rem 0 0">' + esc(fmtD(done.날짜)) + ' ' + esc(done.시각) + ' · ' + esc(done.종류) + '</p></div>';
  else if (!S.stu.church) body = '<div class="hint warm" style="margin-top:.7rem">교회 위치가 아직 정해지지 않아서 출석 체크를 할 수 없어요. 선생님께 알려 주세요.</div>';
  else body = '<div class="card" style="margin-top:.7rem"><p style="margin:0 0 .7rem">교회에 왔다면 아래 버튼을 눌러 주세요. <b>목민교회 근처</b>에서만 출석 체크가 돼요.</p>' +
    '<button class="btn" onclick="stuCheckGo()"' + (p.busy || q ? ' disabled' : '') + '>' + ic('usercheck') + (q ? ' 출석 보내는 중…' : p.busy ? ' 위치 확인 중…' : ' 지금 출석 체크하기') + '</button>' +
    (q ? '<div class="hint" style="margin-top:.7rem">' + esc((SCK.msg ? SCK.msg + ' ' : '') + '다른 화면을 봐도 괜찮아요. 앱을 닫지 않으면 저절로 체크되고, 끝나면 알려 드려요.') + '</div>' : '') +
    (p.err || SCK.err ? '<div class="hint warn" style="margin-top:.7rem">' + esc(p.err || SCK.err) + '</div>' + (p.how ? stuLocHow(p.how) : '') : '') +
    '<p class="muted" style="font-size:.8rem;margin:.7rem 0 0">처음 한 번 "위치 사용"을 물어보면 [허용]을 눌러 주세요. 위치는 출석 확인에만 쓰고, 기록에는 교회까지의 거리만 남아요.</p></div>';
  var ch = S.stu.church && typeof S.stu.church === 'object' ? S.stu.church : null;
  if (ch) {
    body += '<div class="card" style="margin-top:.7rem"><b>지도에서 내 위치 보기</b><div id="sc_map" class="gmap"></div>' +
      '<div id="sc_dist" class="gdist muted">' + (p.me ? stuDistTxt(p.me) : '빨간 원 안에 있으면 출석 체크가 돼요') + '</div>' +
      '<button class="btn light small" style="margin-top:.5rem" onclick="stuWhere()">' + ic('user') + ' 내 위치 찾기</button>' +
      (ch.addr ? '<p class="muted" style="font-size:.8rem;margin:.5rem 0 0">목민교회 · ' + esc(ch.addr) + '</p>' : '') + '</div>';
    setTimeout(function () { gMap({ id: 'sc_map', lat: ch.lat, lng: ch.lng, r: ch.r }).then(function () { if (p.me && S.params === p) gMe(p.me.lat, p.me.lng, p.me.acc, true); }); }, 0);
  }
  return topbar('출석 체크') + body + stuMineList(mine.filter(function (r) { return r.종류 !== '다른 예배'; }), '내 출석 기록');
};
function stuDistTxt(me) {
  var ch = S.stu.church; if (!ch || !ch.lat) return '';
  if (stuRough(me)) return '<span class="no">대략적인 위치예요 (오차 약 ' + fmtM(me.acc) + ') · 휴대폰에서 [정확한 위치]를 켜 주세요</span>';
  var d = gDist(me.lat, me.lng, ch.lat, ch.lng), ok = d - Math.min(me.acc || 0, 150) <= ch.r;
  return '<span class="' + (ok ? 'ok' : 'no') + '">교회까지 약 ' + fmtM(d) + (ok ? ' · 출석 체크할 수 있어요 ✓' : ' · 아직 멀어요 (' + fmtM(ch.r) + ' 안이면 돼요)') + '</span>';
}
/** 지도에 내 위치 (위치는 이 기기에서만 쓰고 보내지 않음) */
function stuWhere() {
  var P = S.params;
  if (!navigator.geolocation) { toast('이 기기에서는 위치를 쓸 수 없어요'); return; }
  var el = $('sc_dist'); if (el) el.innerHTML = '위치 찾는 중…';
  navigator.geolocation.getCurrentPosition(function (pos) {
    P.me = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy };
    if (S.params !== P) return;
    gMe(P.me.lat, P.me.lng, P.me.acc, true);
    var e2 = $('sc_dist'); if (e2) { e2.className = 'gdist'; e2.innerHTML = stuDistTxt(P.me); }
  }, function (er) {
    var e3 = $('sc_dist'); if (e3) e3.innerHTML = er && er.code === 1 ? '위치 사용이 꺼져 있어요. 이 사이트의 위치 사용을 허용해 주세요.' : '위치를 찾지 못했어요. 잠시 뒤 다시 눌러 주세요.';
  }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 });
}
/* 출석 보내기: 누른 출석을 이 기기에 적어 두고(hs_schk) 서버가 받을 때까지 이어서 보냄.
   다른 화면으로 가도 계속 보내고, 휴대폰을 잠갔거나 앱을 닫았으면 다시 열 때 이어서 보냄 (누른 그날 안에만).
   서버가 하루 한 번만 적으므로 여러 번 보내도 한 줄. 다시 보내는 때는 조금씩 다르게 해서 또 몰리지 않게 함 */
var SCK = { run: 0, n: 0, t: null, msg: '', err: '' }, SCK_KEY = 'hs_schk';
/** 기기에 적기 (저장이 막힌 기기에서도 앱이 열려 있는 동안은 기억) */
function stuChkPut(q) { SCK.q = q; if (q) storeHard(SCK_KEY, q); else unstore(SCK_KEY); }
/** 이 학생이 오늘 눌렀는데 아직 못 보낸 출석 */
function stuChkQ() {
  var q = SCK.q || store(SCK_KEY); if (!q) return null;
  if (q.day !== ymd(new Date())) {   // 날이 바뀌면 오늘 출석으로 잘못 적히므로 보내지 않고 알림
    stuChkPut(null); setTimeout(function () { toast(shortD(q.day) + ' 출석 체크를 보내지 못했어요. 선생님께 말씀해 주세요', 7000, 1); }, 1500); return null;
  }
  return S.stu && S.stu.me && q.id === S.stu.me.ID ? q : null;
}
function stuChkPaint() { if (/^stu(Check|Home)$/.test(S.view) && S.stu && !$('modal').innerHTML) render(); }
function stuChkSay(m) { if (SCK.msg !== m) { SCK.msg = m; stuChkPaint(); } }
function stuChkRun() {
  clearTimeout(SCK.t); SCK.t = null;
  var q = stuChkQ(), au = S.auth;
  if (SCK.run) return;
  if (!q || !au || !au.stu || !au.token) { SCK.n = 0; SCK.msg = ''; return; }
  var my = SCK.run = Date.now() + Math.random(), over = false; SCK.n++;
  var end = function (f) { return function (x) { if (over) return; over = true; clearTimeout(lim); if (SCK.run === my) SCK.run = 0; f(x); }; };
  var bad = end(function (e) {
    if (S.auth !== au) return;   // 로그아웃함: 적어 둔 것은 그대로 두고, 다시 들어오면 이어서 보냄
    if (e && e.ok === false && !e.busy && !e.temp) {   // 서버가 안 된다고 한 것(거리 등)은 그대로 알림
      stuChkPut(null); SCK.n = 0; SCK.msg = ''; SCK.err = e.error || '출석 체크를 못 했어요'; stuChkPaint();
      if (S.view !== 'stuCheck') toast('출석 체크를 못 했어요: ' + SCK.err, 7000, 1);
      return;
    }
    var why = e && e.busy ? '지금 출석이 몰려 있어요.' : '인터넷이 느려요.';
    stuChkSay(why);
    if (!SCK.told) { SCK.told = 1; toast('⏳ ' + why + ' 앱을 닫지 않으면 저절로 체크돼요', 6000); }   // 어느 화면에 있든 한 번 안내
    SCK.t = setTimeout(stuChkRun, 1500 * Math.min(SCK.n, SCK.n > 15 ? 10 : 3) + Math.random() * 2500);
  });
  var lim = setTimeout(function () { bad(null); }, 45e3);
  call('stuCheck', { lat: q.lat, lng: q.lng, acc: q.acc }, 'silent').then(end(function (r) {
    var first = SCK.n === 1 && !q.re, late = SCK.told || q.re; stuChkPut(null); SCK.n = SCK.told = 0; SCK.msg = SCK.err = '';
    if (S.auth !== au || !S.stu) return;
    S.stu.mine = r.mine; stuSaveBoot(); stuChkPaint();
    toast(r.already && first ? '오늘은 이미 출석했어요' : late ? '✓ 출석 체크가 완료됐어요! 이제 앱을 닫아도 돼요' : '✓ 출석 체크가 완료됐어요!', late ? 8000 : 4000);
  }), bad);
}
/** 앱을 다시 열었거나 돌아왔거나 인터넷이 살아났을 때: 기다리지 않고 바로 이어서 */
function stuChkKick() {
  var q = stuChkQ(); if (!q) return;
  if (!q.re) { q.re = 1; stuChkPut(q); }
  if (!SCK.run) stuChkRun();
}
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') stuChkKick(); });
window.addEventListener('online', stuChkKick);
function stuCheckGo() {
  var P = S.params; if (P.busy || stuChkQ()) return;
  if (!navigator.geolocation) { P.err = '이 기기에서는 위치를 쓸 수 없어요.'; render(); return; }
  P.busy = true; P.err = P.how = SCK.err = ''; render();
  var ask = P.ask = Date.now(), wait = setTimeout(function () {   // 허용 창에 답하지 않으면 휴대폰이 아무 소식도 주지 않음
    if (P.ask !== ask || !P.busy) return; P.busy = false;
    P.err = '아직 위치를 받지 못했어요. "위치 사용"을 묻는 창이 떠 있으면 [허용]을 누르고, 없으면 아래처럼 켠 뒤 다시 눌러 주세요.'; P.how = 'on'; again();
  }, 20000);
  var again = function () { if (S.params === P) render(); };
  navigator.geolocation.getCurrentPosition(function (pos) {
    P.me = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy };
    clearTimeout(wait); P.busy = false;
    if (!S.stu || stuChkQ() || (S.stu.mine || []).some(function (r) { return r.날짜 === ymd(new Date()) && r.종류 !== '다른 예배'; })) { again(); return; }
    if (stuRough(P.me)) {   // 아이폰 '정확한 위치' 꺼짐: 보내도 거절되므로 켜는 방법을 알림
      P.err = '휴대폰이 대략적인 위치만 알려 줬어요 (오차 약 ' + fmtM(P.me.acc) + '). 정확한 위치를 켠 뒤 다시 눌러 주세요.'; P.how = 'fine'; again(); return;
    }
    P.err = P.how = '';
    stuChkPut({ id: S.stu.me.ID, day: ymd(new Date()), lat: P.me.lat, lng: P.me.lng, acc: P.me.acc }); SCK.n = SCK.told = 0; SCK.msg = '';
    stuChkRun(); stuChkPaint();
  }, function (er) {
    clearTimeout(wait); P.busy = false; P.how = er && er.code === 1 ? 'on' : '';
    P.err = er && er.code === 1 ? '위치 사용이 꺼져 있어요. 브라우저(또는 휴대폰 설정)에서 이 사이트의 위치 사용을 허용한 뒤 다시 눌러 주세요.' : '위치를 찾지 못했어요. 잠시 뒤 다시 눌러 주세요.';
    again();
  }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 5000 });
}
/** 대략적인 위치라 교회 안에 있어도 멀게 나온 것인지 */
function stuRough(me) { var ch = S.stu && S.stu.church; return !!(ch && ch.lat && (me.acc || 0) > 300 && gDist(me.lat, me.lng, ch.lat, ch.lng) - 150 > ch.r); }
/** 위치 켜는 방법 (on: 위치 사용 · fine: 정확한 위치) */
function stuLocHow(k) {
  var L = PLAT.ios ? ['휴대폰 [설정] → [개인정보 보호 및 보안] → [위치 서비스]를 켜요', '아래 목록에서 [Safari 웹사이트]를 눌러요 (크롬으로 열었으면 [Chrome])', '[앱을 사용하는 동안]을 고르고 <b>[정확한 위치]</b>를 켜요']
    : PLAT.android ? ['화면 위를 쓸어내려 [위치]를 켜요', '휴대폰 [설정] → [애플리케이션(앱)] → [' + (PLAT.samsung ? '삼성 인터넷' : 'Chrome') + '] → [권한] → [위치]를 눌러요', '[앱 사용 중에만 허용]을 고르고 <b>[정확한 위치 사용]</b>을 켜요']
    : ['브라우저 주소창 왼쪽 단추에서 [위치]를 허용해요'];
  return '<div class="hint" style="margin-top:.5rem"><div><b>' + (k === 'fine' ? '정확한 위치 켜기' : '위치 사용 켜기') + '</b><ol style="margin:.3rem 0 0;padding-left:1.2rem">' + L.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div></div>';
}
/* 우리 고등부: 반별 친구 · 선생님 · 임원 (연락처 · 생일은 우리 반만) */
VIEWS.stuPeople = function (p) {
  if ((!S.stuPpl || S.stuPpl._c) && !p._ld) {
    p._ld = 1;
    stuGet('stuPeople', function () { return S.stuPpl && !S.stuPpl._c ? S.stuPpl : null; }).then(function (d) { S.stuPpl = stuSafe(d, S.stu.me.반); if (S.view === 'stuPeople') render(); })
      .catch(function (e) { if (S.stuPpl) return; p._no = 1; if (S.params === p) render(); toast((e && e.error) || '인터넷 연결을 확인해 주세요'); });
  }
  var d = S.stuPpl; if (!d) return p._no ? noNet('우리 고등부') : loadingView('우리 고등부');
  var me = S.stu.me, isMin = function (t) { return /목사|전도사|강도사/.test(t.직분 || '') || /교역자/.test(t.역할 || ''); };
  var T = d.teachers || [], tChip = function (t) { return '<span class="t">' + esc(t.이름) + (t.직분 ? '<small>' + esc(t.직분) + '</small>' : '') + '</span>'; };
  var lead = T.filter(isMin), staff = T.filter(function (t) { return !isMin(t) && roleOnly(t.역할) && !CLS_RE.test(t.담당반 || ''); }), rest = T.filter(function (t) { return lead.indexOf(t) < 0 && staff.indexOf(t) < 0; });
  var html = '<div class="card ppl-c" style="margin-top:.7rem"><h4>' + ic('people') + ' 선생님 <small>' + T.length + '분</small></h4>' +
    (lead.length ? '<div class="pchips">' + lead.map(tChip).join('') + '</div>' : '') +
    (staff.length ? '<div class="pchips">' + staff.map(function (t) { return '<span class="t">' + esc(t.이름) + '<small>' + esc(tSub(t)) + '</small></span>'; }).join('') + '</div>' : '') +
    (rest.length ? '<div class="pchips">' + rest.map(function (t) { return t.담당반 ? '<span class="t">' + esc(t.이름) + '<small>' + esc(tSeat(t)) + '</small></span>' : tChip(t); }).join('') + '</div>' : '') + '</div>';
  if ((d.officers || []).length) html += '<div class="card ppl-c"><h4>' + ic('star') + ' 임원</h4><div class="pchips">' + d.officers.map(function (o) { return '<span class="' + (o.이름 === me.이름 ? 'me' : '') + '">' + esc(o.이름) + '<small>' + esc(o.직책) + '</small></span>'; }).join('') + '</div></div>';
  var bdT = function (v) { return v ? '<span class="bd">🎂 ' + (+v.slice(0, 2)) + '/' + (+v.slice(3, 5)) + '</span>' : ''; };
  var pRow = function (x, t) {
    var isMe = !t && x.이름 === me.이름;
    return '<div class="list-item"><span class="grow"><b>' + esc(x.이름) + '</b>' + (t && x.직분 ? ' <span class="muted">' + esc(x.직분) + '</span>' : '') + (t ? ' <span class="badge">' + esc(x.자리 || '담임') + '</span>' : '') + (isMe ? ' <span class="badge">나</span>' : '') + bdT(x.생일) +
      (x.연락처 ? '<br><span class="muted" style="font-size:.85rem">' + esc(x.연락처) + '</span>' : '') + '</span>' +
      (x.연락처 && !isMe ? '<span class="dact sm"><a class="tel" href="tel:' + tel(x.연락처) + '" aria-label="' + esc(x.이름) + ' 전화">' + ic('phone') + '</a><a href="sms:' + tel(x.연락처) + '" aria-label="' + esc(x.이름) + ' 문자">' + ic('chat') + '</a></span>' : '') + '</div>';
  };
  if ((d.mine || []).length || (d.myT || []).length) html = '<div class="card ppl-c me mylist" style="margin-top:.7rem"><h4>' + ic('student') + ' 우리 반 · ' + (esc(me.반이름 || '') || cN(me.반)) + ' <small>생일 · 전화번호는 우리 반만 보여요</small></h4>' +
    (d.myT || []).map(function (t) { return pRow(t, 1); }).join('') + (d.mine || []).map(function (x) { return pRow(x); }).join('') + '</div>' + html;
  var g = '', total = 0, done = {};
  var tline = function (c) { return (c.담임.length ? ' · 담임 ' + c.담임.map(esc).join(', ') : '') + ((c.부담임 || []).length ? ' · 부담임 ' + c.부담임.map(esc).join(', ') : '') + ((c.보조 || []).length ? ' · 보조교사 ' + c.보조.map(esc).join(', ') : ''); };
  var chipsOf = function (c) { return '<div class="pchips">' + c.학생.map(function (n) { return '<span class="' + (n === me.이름 && c.반 === me.반 ? 'me' : '') + '">' + esc(n) + '</span>'; }).join('') + '</div>'; };
  (d.classes || []).forEach(function (c) {
    if (done[c.반]) return;
    var gr = String(c.반).split('-')[0];
    if (gr !== g) { g = gr; html += '<h3 class="ppl-g">' + (/^\d$/.test(gr) ? gr + '학년' : '그 밖의 반') + '</h3>'; }
    if (c.통합) {   // 통합반 (반배정 전): 같은 묶음 반을 한 카드에, 성별로 나눠서
      var grp = c.groups ? [c] : d.classes.filter(function (x) { return x.통합 === c.통합; }), n = 0, mineIn = false;
      grp.forEach(function (x) { done[x.반] = 1; n += x.학생.length; if (x.반 === me.반) mineIn = true; });
      total += n;
      var T1 = [], T2 = [], T3 = []; grp.forEach(function (x) { x.담임.forEach(function (t) { if (T1.indexOf(t) < 0) T1.push(t); }); (x.부담임 || []).forEach(function (t) { if (T2.indexOf(t) < 0) T2.push(t); }); (x.보조 || []).forEach(function (t) { if (T3.indexOf(t) < 0) T3.push(t); }); });
      html += '<div class="card ppl-c' + (mineIn ? ' me' : '') + '"><h4>' + esc(c.통합) + '(구성중)' + (mineIn ? ' <span class="badge">우리 반</span>' : '') + ' <small>' + n + '명' + tline({ 담임: T1, 부담임: T2, 보조: T3 }) + '</small></h4>' +
        (c.groups ? c.groups.map(function (gq) { return '<div class="muted" style="margin-top:.5rem;font-weight:800;font-size:.85rem">' + esc(gq.성별) + ' · ' + gq.학생.length + '명</div>' + chipsOf({ 반: c.반, 학생: gq.학생 }); }) :
          grp.map(function (x) { return '<div class="muted" style="margin-top:.5rem;font-weight:800;font-size:.85rem">' + esc(x.성별 || x.반) + ' · ' + x.학생.length + '명</div>' + chipsOf(x); })).join('') + '</div>';
      return;
    }
    done[c.반] = 1; total += c.학생.length;
    html += '<div class="card ppl-c' + (c.반 === me.반 ? ' me' : '') + '"><h4>' + cN(c.반) + (c.반 === me.반 ? ' <span class="badge">우리 반</span>' : '') + ' <small>' + c.학생.length + '명' + tline(c) + '</small></h4>' + chipsOf(c) + '</div>';
  });
  return topbar('우리 고등부') + '<p class="muted" style="margin:.4rem 0 0">' + esc(S.stu.year || '') + '년 목민교회 고등부 · 학생 ' + total + '명 · 선생님 ' + T.length + '분</p>' + html;
};
/* 내 정보: 연락처 · 생일 · 학교 · 보호자 (이름 · 반은 선생님께) */
var STU_ME_F = [['연락처', '내 전화번호', 'tel', '010-0000-0000'], ['생년월일', '생일', 'date', ''], ['학교', '학교', 'text', '예: 화곡고 2학년'], ['보호자', '보호자 (부모님 성함)', 'text', ''], ['보호자연락처', '보호자 전화번호', 'tel', '010-0000-0000']];
VIEWS.stuMe = function (p) {
  if (!p._d && S.stuMeD) p._d = JSON.parse(JSON.stringify(S.stuMeD));
  if (!p._d && !p._ld) {
    p._ld = 1;
    stuGet('stuMe', function () { return S.stuMeD; }).then(function (d) { S.stuMeD = d; p._d = JSON.parse(JSON.stringify(d)); if (S.params === p) render(); })
      .catch(function (e) { p._no = 1; if (S.params === p) render(); toast((e && e.error) || '인터넷 연결을 확인해 주세요'); });
  }
  var d = p._d; if (!d) return p._no ? noNet('내 정보') : loadingView('내 정보');
  var f = function (x) { return '<label>' + x[1] + '</label><input id="sm_' + x[0] + '" type="' + x[2] + '" value="' + esc(d[x[0]] || '') + '" placeholder="' + x[3] + '"' + (x[2] === 'tel' ? ' inputmode="tel"' : '') + '>'; };
  return topbar('내 정보') + '<div class="card" style="margin-top:.7rem"><div class="list-item" style="padding:0 0 .5rem"><span class="av">' + esc((d.이름 || '?').charAt(0)) + '</span><span class="grow"><b>' + esc(d.이름) + '</b> <span class="muted">' + cN(d.반 || '') + '</span></span></div>' +
    f(STU_ME_F[0]) + '<div class="row bdrow"><div>' + f(STU_ME_F[1]) + '</div><div style="flex:0 0 7rem">' + luSel('sm_양음력', d.양음력) + '</div></div>' + f(STU_ME_F[2]) + f(STU_ME_F[3]) + f(STU_ME_F[4]) +
    '<button class="btn" style="margin-top:.8rem" onclick="stuMeSave()"' + (p.busy ? ' disabled' : '') + '>' + (p.busy ? '저장 중…' : '저장') + '</button>' +
    '<p class="muted" style="font-size:.8rem;margin:.6rem 0 0">이름이나 반이 틀렸으면 담임 선생님께 말씀해 주세요. <b>내 전화번호와 생일은 우리 반 친구들도 볼 수 있어요.</b> 보호자 · 학교는 선생님들만 봐요.</p></div><div class="card"><h3>내 번호</h3><button class="btn light" onclick="pinBox(S.boot.pinNeed||0)">로그인 번호 바꾸기</button></div><div class="card"><h3>앱 디자인</h3>' + dsgPick() + '</div>';
};
function stuMeSave() {
  var P = S.params; if (P.busy) return;
  var o = {}; STU_ME_F.forEach(function (x) { var el = $('sm_' + x[0]); if (el) o[x[0]] = el.value.trim(); });
  var lu = $('sm_양음력'); if (lu) o.양음력 = lu.value;
  P.busy = true; for (var k in o) P._d[k] = o[k]; render();
  call('stuSaveMe', o, 'silent').then(function (d) { P.busy = false; P._d = d; S.stuMeD = d; if (S.params === P) render(); toast('✓ 저장했어요', 3500); })
    .catch(function (e) { P.busy = false; if (S.params === P) render(); toast('⚠ ' + ((e && e.error) || '인터넷 연결을 확인해 주세요'), 6000); });
}
/* 다른 예배 기록 (위치 확인 없음 · 두 달 안) */
var STU_WS = ['새벽기도', '수요예배', '금요기도회', '주일 대예배', '수련회 · 집회', '다른 교회 예배'];
VIEWS.stuLog = function (p) {
  var w = p.w || '', mine = (S.stu.mine || []).filter(function (r) { return r.종류 === '다른 예배'; });
  return topbar('다른 예배 기록') + '<div class="card" style="margin-top:.7rem"><p class="muted" style="margin:0 0 .3rem">고등부 예배 말고 드린 예배를 기록해요 (두 달 안).</p>' +
    '<label>날짜</label><input type="date" id="sw_d" value="' + esc(p.d || todayStr()) + '" max="' + todayStr() + '" onchange="S.params.d=this.value">' +
    '<label>어떤 예배였나요?</label><div class="wchips">' + STU_WS.concat(['직접 쓰기']).map(function (x) {
      return '<button class="' + (w === x ? 'on' : '') + '" onclick="S.params.w=\'' + x + '\';render()">' + x + '</button>';
    }).join('') + '</div>' +
    (w === '직접 쓰기' ? '<input id="sw_w" placeholder="예배 이름" maxlength="30" value="' + esc(p.ww || '') + '" oninput="S.params.ww=this.value">' : '') +
    '<label>메모 (선택)</label><input id="sw_m" maxlength="100" value="' + esc(p.m || '') + '" oninput="S.params.m=this.value" placeholder="예: 부모님과 함께, 말씀 제목">' +
    '<button class="btn" style="margin-top:.7rem" onclick="stuLogGo()"' + (p.busy ? ' disabled' : '') + '>' + (p.busy ? '저장 중…' : '기록하기') + '</button></div>' +
    stuMineList(mine, '내 다른 예배 기록');
};
function stuLogGo() {
  var P = S.params; if (P.busy) return;
  var w = P.w === '직접 쓰기' ? String(P.ww || '').trim() : P.w, d = ($('sw_d') || {}).value || P.d || todayStr();
  if (!w) { toast('어떤 예배였는지 골라 주세요'); return; }
  P.busy = true; render();
  call('stuLog', { date: d, worship: w, memo: String(P.m || '').trim() }, 'silent').then(function (r) {
    S.stu.mine = r.mine; stuSaveBoot();
    if (S.params === P) { S.params = {}; render(); }
    toast('✓ 기록했어요', 3500);
  }).catch(function (e) { P.busy = false; if (S.params === P) render(); toast('⚠ ' + ((e && e.error) || '인터넷 연결을 확인해 주세요'), 6000); });
}
/* ---------- 지도 (Leaflet + OpenStreetMap) · 지도를 여는 화면에서만 받아요 ---------- */
var LEAF_JS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js', LEAF_CSS = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
function loadLeaflet() {
  if (!document.getElementById('leafcss')) { var l = document.createElement('link'); l.id = 'leafcss'; l.rel = 'stylesheet'; l.href = LEAF_CSS; document.head.appendChild(l); }
  return loadJsOnce(LEAF_JS, function () { return !!window.L; }).catch(function () { throw new Error('지도를 불러오지 못했어요. 인터넷 연결을 확인해 주세요'); });
}
var GMAP = null;   // {el, map, church, circle, me, meAcc}
function gIcon(cls) { return L.divIcon({ className: '', html: '<div class="' + cls + '"></div>', iconSize: [22, 22], iconAnchor: cls === 'gpin' ? [11, 22] : [11, 11] }); }
/** 지도 그리기 (render 뒤에 불림) · o = {id, lat, lng, r, drag(lat,lng), click} */
function gMap(o) {
  var el = $(o.id); if (!el) return Promise.resolve(null);
  return loadLeaflet().then(function () {
    el = $(o.id); if (!el) return null;
    if (GMAP && GMAP.el === el) return GMAP;
    if (GMAP) { try { GMAP.map.remove(); } catch (e) {} }
    var has = isFinite(o.lat) && isFinite(o.lng) && (o.lat || o.lng), c = has ? [o.lat, o.lng] : [37.5172, 126.8664];
    var map = L.map(el, { zoomControl: true, attributionControl: true }).setView(c, has ? 16 : 13);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
    GMAP = { el: el, map: map, church: null, circle: null, me: null, meAcc: null };
    if (has) gChurch(o.lat, o.lng, o.r, o.drag);
    if (o.drag) map.on('click', function (e) { gChurch(e.latlng.lat, e.latlng.lng, null, o.drag); o.drag(e.latlng.lat, e.latlng.lng); });
    setTimeout(function () { if (GMAP && GMAP.map === map) map.invalidateSize(); }, 200);   // 그사이 화면이 바뀌어 지운 지도는 건드리지 않음
    return GMAP;
  });
}
function gChurch(lat, lng, r, drag) {
  if (!GMAP) return; var m = GMAP.map;
  if (!GMAP.church) {
    GMAP.church = L.marker([lat, lng], { icon: gIcon('gpin'), draggable: !!drag, title: '교회' }).addTo(m).bindTooltip('목민교회', { direction: 'top', offset: [0, -20] });
    if (drag) GMAP.church.on('dragend', function () { var q = GMAP.church.getLatLng(); if (GMAP.circle) GMAP.circle.setLatLng(q); drag(q.lat, q.lng); });
    GMAP.circle = L.circle([lat, lng], { radius: r || 300, color: '#e5484d', weight: 2, fillOpacity: .08 }).addTo(m);
  } else { GMAP.church.setLatLng([lat, lng]); GMAP.circle.setLatLng([lat, lng]); if (r) GMAP.circle.setRadius(r); }
  if (r) GMAP.circle.setRadius(r);
}
function gMe(lat, lng, acc, fit) {
  if (!GMAP) return; var m = GMAP.map;
  if (!GMAP.me) { GMAP.me = L.marker([lat, lng], { icon: gIcon('gme'), title: '내 위치' }).addTo(m).bindTooltip('나', { direction: 'top', offset: [0, -10] }); GMAP.meAcc = L.circle([lat, lng], { radius: acc || 30, color: '#2f80ed', weight: 1, fillOpacity: .1 }).addTo(m); }
  else { GMAP.me.setLatLng([lat, lng]); GMAP.meAcc.setLatLng([lat, lng]).setRadius(acc || 30); }
  var cp = GMAP.church && GMAP.church.getLatLng();
  if (fit && cp && gDist(cp.lat, cp.lng, lat, lng) > 5) m.fitBounds(L.latLngBounds([cp, [lat, lng]]).pad(.35), { maxZoom: 17, animate: false });
  else if (fit && cp) m.setView([lat, lng], 17, { animate: false });
  else if (fit) m.setView([lat, lng], 16);
}
function gDist(a1, o1, a2, o2) {
  var R = 6371000, t = Math.PI / 180, dA = (a2 - a1) * t, dO = (o2 - o1) * t;
  var h = Math.sin(dA / 2) * Math.sin(dA / 2) + Math.cos(a1 * t) * Math.cos(a2 * t) * Math.sin(dO / 2) * Math.sin(dO / 2);
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
}
function fmtM(d) { return d >= 1000 ? (d / 1000).toFixed(1) + 'km' : Math.round(d) + 'm'; }
/* 구성 관리 → 학생 앱: 로그인 번호 · 교회 위치 · 기록 보기 */
VIEWS.admStuApp = function (p) {
  if (!p._data) {
    if (!p._ld) { p._ld = 1; call('getStuApp', {}).then(function (d) { p._data = d; if (S.params === p) render(); }).catch(function () { p._ld = 0; }); }
    return loadingView('학생 앱');
  }
  var d = p._data, rows = d.rows || [], today = todayStr();
  setTimeout(function () { var v = String(d.loc || '').split(','); gMap({ id: 'sa_map', lat: +v[0], lng: +v[1], r: +d.radius || 300, drag: stuPinMoved }); }, 0);
  var tc = rows.filter(function (r) { return r.날짜 === today && r.종류 !== '다른 예배'; }).length;
  var tb = rows.length ? '<div class="tblwrap"><table class="tbl"><thead><tr><th>날짜</th><th>시각</th><th>이름</th><th>반</th><th>종류</th><th>거리</th><th>메모</th></tr></thead><tbody>' + rows.map(function (r) {
    return '<tr><td>' + esc(shortD(r.날짜)) + '</td><td>' + esc(r.시각) + '</td><td class="l"><b>' + esc(r.이름) + '</b></td><td>' + esc(r.반) + '</td><td class="l">' + esc(r.종류 === '다른 예배' ? r.예배 : r.종류) + '</td><td>' + (r.거리 ? esc(r.거리) + 'm' : '') + '</td><td class="note">' + esc(r.메모) + '</td></tr>';
  }).join('') + '</tbody></table></div>' : '<div class="empty">아직 학생 기록이 없어요</div>';
  return topbar('학생 앱') +
    '<div class="hint" style="margin-top:.7rem">학생은 첫 화면 <b>[학생]</b> 탭에서 이름 + 내 번호로 들어와요. <b>주보 보기 · 교회 출석 체크(교회 근처에서만, 지도로 내 위치 확인) · 다른 예배 기록 · 우리 고등부 구성(반별 이름 · 선생님 · 임원) · 내 정보 고치기(전화 · 생일 · 학교 · 보호자)</b>만 할 수 있어요. 전화번호와 생일은 우리 반 친구와 담임 선생님 것만 보여요. 선생님 자료(출석부 · 면담 · 보호자)는 볼 수 없어요. 학생 기록은 시트 <b>학생출석</b> 탭에 따로 쌓이고, 선생님 출석부에는 들어가지 않아요.</div>' +
    '<button class="btn light" style="margin-top:.5rem" onclick="copyStuInvite()">' + ic('chat') + ' 학생들에게 보낼 안내 문자 복사</button>' +
    (d.from ? '<div class="hint" style="margin-top:.5rem">' + esc(d.from) + '년에 정한 값을 그대로 쓰고 있어요. 여기서 저장하면 ' + esc(S.boot.year) + '년 값으로 따로 정해져요.</div>' : '') +
    '<div class="card"><label>교회 주소 또는 구글 지도 링크</label><div class="row"><input id="sa_addr" value="' + esc(d.addr || '서울특별시 양천구 신월로 270') + '" placeholder="예: 서울특별시 양천구 신월로 270 · 또는 지도 공유 링크"><button class="btn light small" style="flex:0 0 auto" onclick="stuGeoFind()">' + ic('search') + ' 찾기</button></div>' +
    '<div id="sa_map" class="gmap tall"></div>' +
    '<p class="muted" style="font-size:.8rem;margin:.35rem 0 0">빨간 핀을 끌거나 지도를 눌러서 교회 위치를 맞춰요. 빨간 원 안이면 출석 체크가 돼요.</p>' +
    '<label>교회 위치 (위도,경도)</label><input id="sa_loc" value="' + esc(d.loc) + '" placeholder="주소로 찾거나 지도를 누르면 채워져요" onchange="stuLocTyped()">' +
    '<div class="row" style="margin-top:.4rem"><button class="btn light small" onclick="stuHereLoc()">지금 내 위치로 채우기</button>' + (d.loc ? '<a class="btn light small" target="_blank" rel="noopener" href="https://www.google.com/maps?q=' + encodeURIComponent(d.loc) + '">구글 지도에서 보기</a>' : '') + '</div>' +
    '<label>출석 인정 거리 (m · 50~3000)</label><input id="sa_r" type="number" min="50" max="3000" step="50" value="' + esc(d.radius) + '" oninput="stuRadTyped()">' +
    '<button class="btn" style="margin-top:.7rem" onclick="stuAppSave()">저장</button></div>' +
    secCard(p, 's') +
    '<h3 style="margin:1rem 0 .3rem">학생 기록 <span class="muted" style="font-size:.85rem">오늘 교회 출석 ' + tc + '명 · 최근 ' + rows.length + '건</span></h3>' + tb;
};
function stuPinMoved(lat, lng) { var el = $('sa_loc'); if (el) el.value = lat.toFixed(6) + ',' + lng.toFixed(6); }
function stuSetPin(lat, lng) {
  stuPinMoved(lat, lng);
  if (!GMAP) return;
  gChurch(lat, lng, +($('sa_r') || {}).value || 300, stuPinMoved); GMAP.map.setView([lat, lng], 17);
}
function stuLocTyped() { var v = String(($('sa_loc') || {}).value || '').split(','), a = +v[0], o = +v[1]; if (v.length === 2 && isFinite(a) && isFinite(o) && (a || o)) stuSetPin(a, o); }
function stuRadTyped() { var r = +($('sa_r') || {}).value; if (GMAP && GMAP.circle && r >= 50 && r <= 3000) GMAP.circle.setRadius(r); }
/** 주소 · 지도 링크 → 핀 (서버가 구글 지오코더로 찾아요) */
function stuGeoFind() {
  var q = String(($('sa_addr') || {}).value || '').trim(); if (!q) { toast('주소나 지도 링크를 써 주세요'); return; }
  call('geoFind', { q: q }).then(function (g) {
    if (!g) return;
    stuSetPin(g.lat, g.lng);
    toast('찾았어요 · 핀이 건물과 맞는지 보고, 다르면 핀을 끌어 맞춘 뒤 [저장]을 눌러 주세요', 6000);
  }).catch(function () {});
}
function stuHereLoc() {
  if (!navigator.geolocation) { toast('이 기기에서는 위치를 쓸 수 없어요'); return; }
  toast('위치를 찾는 중이에요…', 4000);
  navigator.geolocation.getCurrentPosition(function (pos) {
    stuSetPin(pos.coords.latitude, pos.coords.longitude);
    toast('채웠어요 (정확도 약 ' + Math.round(pos.coords.accuracy) + 'm) · [저장]을 눌러 주세요', 5000);
  }, function (er) { toast(er && er.code === 1 ? '위치 사용을 허용해 주세요' : '위치를 찾지 못했어요', 4000); }, { enableHighAccuracy: true, timeout: 15000 });
}
function stuAppSave() {
  var P = S.params;
  call('saveStuApp', { addr: $('sa_addr').value.trim(), loc: $('sa_loc').value.trim(), radius: $('sa_r').value }).then(function (d) { P._data = d; if (S.params === P) render(); toast('저장했어요'); }).catch(function () {});
}

/* ========================= 회계 ========================= */
/** 재원 목록: 정한 재원 + 기록에 나온 재원 (뺀 재원도 합계에서 빠지지 않게) */
function fgOf(d) { var L = opt('회계재원').slice(); [d && d['회계이월'], d && d['회계']].forEach(function (R) { (R || []).forEach(function (r) { if (r.재원 && L.indexOf(r.재원) < 0) L.push(r.재원); }); }); return L; }
function isFin() { return isAdmin() || !!S.fin; }
function canFinEdit() { return isFin() && !(S.boot && S.boot.guest) && (!isPastYear() || isAdmin()); }
function won(n) { n = Math.round(+n || 0); return (n < 0 ? '-' : '') + Math.abs(n).toLocaleString('ko-KR') + '원'; }
function wonS(n) {
  n = Math.round(+n || 0); var a = Math.abs(n);
  if (a >= 1e8) return (n / 1e8).toFixed(1).replace(/\.0$/, '') + '억';
  if (a >= 1e4) return (n / 1e4).toFixed(a >= 1e6 ? 0 : 1).replace(/\.0$/, '') + '만';
  return n.toLocaleString('ko-KR');
}
function num(v) { return +String(v || '').replace(/\D/g, '') || 0; }
function amt(r) { return num(r.금액); }
function finSum(rows, kind, g) { return rows.reduce(function (a, r) { return a + ((!kind || r.구분 === kind) && (!g || r.재원 === g) ? amt(r) : 0); }, 0); }
/* 이월금: 지난 해에서 넘어온 돈 (시트 '회계이월', 재원마다 한 줄 · 모자라면 -) */
function snum(v) { v = String(v == null ? '' : v).trim(); return (/^[-−]/.test(v) ? -1 : 1) * num(v) || 0; }
function finCarry(d, g) { return (d['회계이월'] || []).reduce(function (a, r) { return a + (!g || r.재원 === g ? snum(r.금액) : 0); }, 0); }
function finCarryForm() {
  if (!canFinEdit()) { toast('보기만 할 수 있어요'); return; }
  call('getFinPrev', { _fresh: 1 }).then(function (pv) {
    if (S.view !== 'finance' || !S.params._data) return;
    var d = S.params._data, G = pv.G || null, set = {}; (d['회계이월'] || []).forEach(function (r) { set[r.재원] = r; });
    FF.prev = G; FF.fg = fgOf(d); for (var gk in G || {}) if (FF.fg.indexOf(gk) < 0) FF.fg.push(gk);
    modal('<h2>' + esc(S.boot.year) + '년 이월금</h2><p class="muted" style="margin:.2rem 0 0">' + esc(pv.year) + '년에서 넘어온 돈을 재원마다 적어 주세요. 잔액과 보고서에 더해져요.</p>' +
      (G ? (todayStr().slice(0, 4) <= pv.year ? '<div class="hint warn" style="margin-top:.5rem">' + esc(pv.year) + '년이 아직 끝나지 않았어요. 기록이 더 생기면 여기서 다시 맞춰 주세요.</div>' : '') : '<div class="hint" style="margin-top:.5rem">' + esc(pv.year) + '년 회계 자료를 볼 수 없어요. 금액을 직접 적어 주세요.</div>') +
      FF.fg.map(function (g, i) {
        var v = set[g] ? snum(set[g].금액) : G ? Math.max(0, G[g] || 0) : 0;
        return '<label>' + esc(g) + (G ? ' <span class="muted">(' + esc(pv.year) + '년 잔액 ' + won(G[g] || 0) + ')</span>' : '') + '</label><input id="fc_' + i + '" value="' + v.toLocaleString('ko-KR') + '" oninput="fcAmt(this)" placeholder="0">';
      }).join('') +
      (G ? '<button class="btn light small" style="margin-top:.6rem" onclick="fcFill()">' + esc(pv.year) + '년 잔액 그대로 채우기</button>' : '') +
      '<p class="muted" style="margin:.5rem 0 0;font-size:.8rem">남은 예산을 돌려주었거나 넘기지 않으면 0으로 두세요. 모자란 돈은 앞에 - 를 붙여요.</p>' +
      '<button class="btn" style="margin-top:.8rem" onclick="saveCarry()">저장</button>');
  }).catch(function () {});
}
function fcAmt(el) { var neg = /^\s*[-−]/.test(el.value), v = el.value.replace(/\D/g, '').slice(0, 12); el.value = (neg ? '-' : '') + (v ? (+v).toLocaleString('ko-KR') : ''); }
function fcFill() { FF.fg.forEach(function (g, i) { $('fc_' + i).value = (FF.prev[g] || 0).toLocaleString('ko-KR'); }); }
function saveCarry() {
  var d = S.params._data, L = d['회계이월'] = d['회계이월'] || [];
  FF.fg.forEach(function (g, i) {
    var v = String(snum($('fc_' + i).value)), old = L.filter(function (r) { return r.재원 === g; })[0];
    if (old && String(snum(old.금액)) === v) return;
    upsertLocal(L, { 재원: g, 금액: v, 기록자: S.user }, '재원'); enqueue('saveTabRow', { tab: '회계이월', row: { 재원: g, 금액: v } });
  });
  closeModal(); render(); toast('이월금을 저장했어요');
}
function budgetOf(d) { return (d['예산'] || []).reduce(function (a, b) { return a + num(b.예산액); }, 0); }
function finSort(a, b) { if (a.날짜 !== b.날짜) return (a.날짜 || '') < (b.날짜 || '') ? 1 : -1; return (a.기록일시 || '') < (b.기록일시 || '') ? 1 : -1; }
function fgCls(g) { return g === '후원금' ? 'fg1' : g && g !== '예산' ? 'fg2' : ''; }
var PERIODS = [['all', '연간'], ['h1', '상반기'], ['h2', '하반기'], ['q1', '1분기'], ['q2', '2분기'], ['q3', '3분기'], ['q4', '4분기']]
  .concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) { return ['m' + ('0' + m).slice(-2), m + '월']; }));
function periodRange(k) {
  var y = S.boot.year, z = function (m) { return ('0' + m).slice(-2); }, end = function (m) { return y + '-' + z(m) + '-31'; };
  if (k === 'h1') return [y + '-01-01', end(6)];
  if (k === 'h2') return [y + '-07-01', end(12)];
  if (/^q\d$/.test(k)) { var q = +k.charAt(1); return [y + '-' + z(q * 3 - 2) + '-01', end(q * 3)]; }
  if (/^m\d\d$/.test(k)) return [y + '-' + k.slice(1) + '-01', y + '-' + k.slice(1) + '-31'];
  return [y + '-01-01', end(12)];
}
function periodName(k) { return (PERIODS.filter(function (p) { return p[0] === k; })[0] || PERIODS[0])[1]; }

VIEWS.finance = function (p) {
  if (!S.params._data) { callLive('getTab', { tabs: ['회계', '예산', '회계이월'] }, function (d) { S.params._data = d; render(); }); return loadingView('회계'); }
  var d = S.params._data, t = p.t || '요약', ed = canFinEdit();
  var body = t === '요약' ? finSummary(d, ed) : t === '내역' ? finList(d, p, ed) : t === '예산' ? finBudget(d, ed) : finReport(d, p);
  return topbar(S.boot.year + '년 회계', ed ? '<button class="btn small" onclick="finForm(\'\')">+ 기록</button>' : '') + ptabs('t', ['요약', '내역', '예산', '보고서'].map(function (x) { return [x, x]; }), t) + body;
};
function finItem(r) {
  var isIn = r.구분 === '수입';
  return '<button class="list-item fin-it" onclick="finForm(\'' + r.ID + '\')"><span class="fd">' + (r.날짜 ? shortD(r.날짜) : '') + '</span>' +
    '<span class="grow"><b>' + esc(r.항목 || r.구분) + '</b> <span class="badge ' + fgCls(r.재원) + '">' + esc(r.재원 || '') + '</span>' + (r.내용 ? '<br><span class="muted">' + esc(r.내용) + '</span>' : '') + '</span>' +
    '<span class="fa ' + (isIn ? 'in' : 'out') + '">' + (isIn ? '+' : '−') + won(amt(r)) + '</span></button>';
}
function finSummary(d, ed) {
  var R = d['회계'], inc = finSum(R, '수입'), out = finSum(R, '지출'), B = budgetOf(d), used = finSum(R, '지출', '예산'), car = finCarry(d), hasC = (d['회계이월'] || []).length;
  var pct = B ? Math.round(used / B * 100) : 0;
  var head = '<div class="stat-big fin"><div><b>' + wonS(inc) + '</b><span>수입</span></div><div><b>' + wonS(out) + '</b><span>지출</span></div><div><b class="' + (car + inc - out < 0 ? 'r' : '') + '">' + wonS(car + inc - out) + '</b><span>잔액</span></div></div>' +
    (hasC || ed ? '<div class="hint" style="display:flex;align-items:center;gap:.5rem"><span style="flex:1">' + (hasC ? '지난해에서 넘어온 돈 <b>' + won(car) + '</b> 포함' : '지난해에서 넘어온 돈(이월금)을 아직 안 적었어요') + '</span>' + (ed ? '<button class="btn light small" style="width:auto;flex:none" onclick="finCarryForm()">' + (hasC ? '고치기' : '적기') + '</button>' : '') + '</div>' : '');
  var groups = '<div class="card"><h3>재원별</h3><table class="ftbl"><thead><tr><th></th>' + (hasC ? '<th>이월</th>' : '') + '<th>수입</th><th>지출</th><th>잔액</th></tr></thead><tbody>' + fgOf(d).map(function (g) {
    var i = finSum(R, '수입', g), o = finSum(R, '지출', g), c0 = finCarry(d, g);
    return '<tr><th>' + esc(g) + '</th>' + (hasC ? '<td>' + won(c0) + '</td>' : '') + '<td>' + won(i) + '</td><td>' + won(o) + '</td><td><b>' + won(c0 + i - o) + '</b></td></tr>';
  }).join('') + '</tbody></table>' + (ed ? '<div style="display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.7rem">' + optBtn('회계재원', '재원') + optBtn('회계결제', '결제 방법') + optBtn('회계영수증', '영수증 종류') + '</div>' : '') + '</div>';
  var bud = '<button class="card fcard" onclick="S.params.t=\'예산\';render()"><h3>예산 집행 <span class="muted">' + pct + '%</span></h3><div class="meter' + (pct > 100 ? ' over' : '') + '"><i style="width:' + Math.min(100, pct) + '%"></i></div>' +
    '<div class="muted" style="margin-top:.3rem">' + (B ? '예산 ' + won(B) + ' 중 ' + won(used) + ' 사용 · 남은 예산 <b>' + won(B - used) + '</b>' : '예산 항목을 넣으면 집행률이 보여요') + '</div></button>';
  var y = S.boot.year, mx = 1, ms = [];
  for (var m = 1; m <= 12; m++) {
    var k = y + '-' + ('0' + m).slice(-2), a = 0, b = 0;
    R.forEach(function (r) { if ((r.날짜 || '').slice(0, 7) === k) { if (r.구분 === '수입') a += amt(r); else b += amt(r); } });
    ms.push([m, a, b]); mx = Math.max(mx, a, b);
  }
  var bars = '<div class="fbars">' + ms.map(function (x) {
    return '<div class="fb" title="' + x[0] + '월 수입 ' + won(x[1]) + ' · 지출 ' + won(x[2]) + '"><div class="pair"><i class="in" style="height:' + (x[1] / mx * 100) + '%"></i><i class="out" style="height:' + (x[2] / mx * 100) + '%"></i></div><em>' + x[0] + '</em></div>';
  }).join('') + '</div><div class="legend"><span><i class="in"></i>수입</span><span><i class="out"></i>지출</span></div>';
  var recent = R.slice().sort(finSort).slice(0, 5).map(finItem).join('');
  return head + '<div class="split"><div>' + bud + groups + '</div><div><div class="card"><h3>월별 수입 · 지출</h3>' + bars + '</div>' +
    '<h3 class="org-h">최근 기록</h3>' + (recent || '<div class="empty">아직 기록이 없어요' + (ed ? '<br><button class="btn small" style="margin-top:.6rem" onclick="finForm(\'\')">+ 첫 기록 쓰기</button>' : '') + '</div>') +
    (R.length > 5 ? '<button class="btn light small" onclick="S.params.t=\'내역\';render()">전체 내역 보기</button>' : '') + '</div></div>';
}
function finList(d, p, ed) {
  var R = d['회계'].slice().sort(finSort), m = p.m || '', g = p.g || '', k = p.k || '';
  var months = R.map(function (r) { return (r.날짜 || '').slice(0, 7); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  var sel = function (key, cur, opts) {
    return '<select onchange="S.params.' + key + '=this.value;render()">' + opts.map(function (o) { return '<option value="' + o[0] + '" ' + (o[0] === cur ? 'selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
  };
  var L = R.filter(function (r) { return (!m || (r.날짜 || '').slice(0, 7) === m) && (!g || r.재원 === g) && (!k || r.구분 === k); });
  var inc = finSum(L, '수입'), out = finSum(L, '지출'), html = '', cur = '';
  L.forEach(function (r) { var mm = (r.날짜 || '').slice(0, 7); if (mm !== cur) { cur = mm; html += '<h3 class="org-h">' + (mm ? +mm.slice(5) + '월' : '날짜 없음') + '</h3>'; } html += finItem(r); });
  return '<div class="frow">' + sel('m', m, [['', '모든 달']].concat(months.map(function (x) { return [x, +x.slice(5) + '월']; }))) +
    sel('g', g, [['', '모든 재원']].concat(fgOf(d).map(function (x) { return [esc(x), esc(x)]; }))) + sel('k', k, [['', '수입·지출'], ['수입', '수입만'], ['지출', '지출만']]) + '</div>' +
    '<div class="sumline"><span>' + L.length + '건</span><span class="fa in">+' + won(inc) + '</span><span class="fa out">−' + won(out) + '</span><span>차액 <b>' + won(inc - out) + '</b></span></div>' +
    (html || '<div class="empty">기록이 없어요</div>') + (ed ? '<p class="muted" style="text-align:center">기록을 누르면 고칠 수 있어요</p>' : '');
}
function finBudget(d, ed) {
  var B = (d['예산'] || []).slice().sort(byOrder), R = d['회계'], used = {};
  R.forEach(function (r) { if (r.구분 === '지출' && r.재원 === '예산') { var k = r.항목 || '(항목 없음)'; used[k] = (used[k] || 0) + amt(r); } });
  var tot = budgetOf(d), tu = finSum(R, '지출', '예산'), pt = tot ? Math.round(tu / tot * 100) : 0;
  var line = function (name, a, u, onclick, note) {
    var pc = a ? Math.round(u / a * 100) : (u ? 100 : 0);
    return '<div class="list-item budget" ' + (onclick || '') + '><span class="grow"><b>' + esc(name) + '</b> ' + (note ? '<span class="muted">' + esc(note) + '</span>' : '') +
      '<div class="meter sm' + (pc > 100 ? ' over' : '') + '"><i style="width:' + Math.min(100, pc) + '%"></i></div><span class="muted">' + won(u) + ' / ' + won(a) + ' · 남음 <b>' + won(a - u) + '</b></span></span><span class="pc">' + pc + '%</span></div>';
  };
  var rows = B.map(function (b) { return line(b.항목, num(b.예산액), used[b.항목] || 0, ed ? 'onclick="budgetForm(\'' + b.ID + '\')"' : '', b.비고); }).join('');
  var others = Object.keys(used).filter(function (k) { return !B.some(function (b) { return b.항목 === k; }); });
  return '<div class="card"><h3>' + esc(S.boot.year) + '년 예산 ' + won(tot) + ' <span class="muted">' + pt + '%</span></h3><div class="meter' + (pt > 100 ? ' over' : '') + '"><i style="width:' + Math.min(100, pt) + '%"></i></div>' +
    '<div class="muted" style="margin-top:.3rem">사용 ' + won(tu) + ' · 남은 예산 <b>' + won(tot - tu) + '</b></div></div>' +
    (ed ? '<button class="btn light" onclick="budgetForm(\'\')">+ 예산 항목 추가</button>' : '') +
    '<div class="cols">' + (rows || '<div class="empty">예산 항목이 없어요</div>') + '</div>' +
    (others.length ? '<h3 class="org-h">예산 항목에 없는 지출</h3>' + others.map(function (k) { return line(k, 0, used[k], '', ''); }).join('') : '') +
    '<p class="muted">예산 사용은 재원이 <b>예산</b>인 지출만 셉니다. 다른 재원의 지출은 따로 집계돼요.</p>';
}
function budgetForm(id) {
  var L = S.params._data['예산'], r = id ? L.filter(function (x) { return x.ID === id; })[0] : { 순서: String(L.length + 1) };
  rowForm('예산', r, [
    { k: '항목', label: '예산 항목', ph: '예) 간식비, 수련회, 교재비', list: ['간식비', '행사비', '수련회', '교재 · 물품', '선물 · 상품', '심방비', '교사 교육', '기타'] },
    { k: '예산액', label: '예산액 (원, 숫자만)', type: 'number' },
    { k: '비고', label: '비고' },
    { k: '순서', label: '보이는 순서 (숫자)', type: 'number' }
  ], id ? '예산 항목' : '예산 항목 추가');
}
/* 회계 기록 쓰기 */
var FF = {};
function finForm(id) {
  if (!canFinEdit()) { toast('보기만 할 수 있어요'); return; }
  var r = id ? S.params._data['회계'].filter(function (x) { return x.ID === id; })[0] : null;
  r = r || { 날짜: todayStr(), 구분: '지출', 재원: '예산', 결제: opt('회계결제').indexOf('카드') >= 0 ? '카드' : opt('회계결제')[0], 영수증: opt('회계영수증')[0] };
  FF = { id: id || '', 구분: r.구분 || '지출', 재원: r.재원 || '예산', rec: r };
  finFormDraw(r);
}
function finFormDraw(r) {
  var d = S.params._data, isIn = FF.구분 === '수입';
  var base = isIn ? ['교회 예산', '후원', '회비', '행사 수익', '기타 수입'] : (d['예산'] || []).map(function (b) { return b.항목; });
  var items = base.concat(d['회계'].filter(function (x) { return x.구분 === FF.구분; }).map(function (x) { return x.항목; })).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
  var sel = function (id, cur, list) { return '<select id="' + id + '">' + list.map(function (o) { return '<option ' + (o === cur ? 'selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select>'; };
  var a = amt(r); FF.fg = optWith('회계재원', FF.재원);
  modal('<h2>' + (FF.id ? '회계 기록 고치기' : '회계 기록') + '</h2>' +
    '<div class="seg2">' + ['지출', '수입'].map(function (k) { return '<button class="' + (FF.구분 === k ? 'on ' + (k === '수입' ? 'in' : 'out') : '') + '" onclick="ffSet(\'구분\',\'' + k + '\')">' + k + '</button>'; }).join('') + '</div>' +
    '<label>재원</label><div class="chips wrap" style="padding:0">' + FF.fg.map(function (g, i) { return '<button class="chip ' + (FF.재원 === g ? 'on' : '') + '" onclick="ffSet(\'재원\',FF.fg[' + i + '])">' + esc(g) + '</button>'; }).join('') + '</div>' +
    '<div class="row"><div><label>날짜</label><input id="f_날짜" type="date" value="' + esc(r.날짜 || '') + '"></div>' +
    '<div><label>금액 (원)</label><input id="f_금액" inputmode="numeric" value="' + (a ? a.toLocaleString('ko-KR') : '') + '" oninput="ffAmt(this)" placeholder="0"></div></div>' +
    '<label>항목</label><input id="f_항목" list="dl_fi" value="' + esc(r.항목 || '') + '" placeholder="' + (isIn ? '예) 교회 예산, 후원' : '예) 간식비, 수련회') + '"><datalist id="dl_fi">' + items.map(function (o) { return '<option value="' + esc(o) + '">'; }).join('') + '</datalist>' +
    '<label>내용</label><input id="f_내용" value="' + esc(r.내용 || '') + '" placeholder="' + (isIn ? '예) ○○○ 집사님 후원' : '예) 11/17 주일 간식 (피자)') + '">' +
    '<div class="row"><div><label>결제</label>' + sel('f_결제', r.결제, optWith('회계결제', r.결제)) + '</div><div><label>영수증</label>' + sel('f_영수증', r.영수증, optWith('회계영수증', r.영수증)) + '</div></div>' +
    '<label>비고</label><input id="f_비고" value="' + esc(r.비고 || '') + '">' +
    (FF.rec.기록자 ? '<p class="muted" style="margin:.4rem 0 0">기록 ' + esc(FF.rec.기록자) + (FF.rec.기록일시 ? ' · ' + esc(FF.rec.기록일시) : '') + '</p>' : '') +
    '<button class="btn" style="margin-top:.8rem" onclick="saveFin()">저장</button>' +
    (FF.id ? '<button class="btn danger" style="margin-top:.5rem" onclick="delFin()">삭제</button>' : ''));
}
function ffRead() {
  var o = {};
  ['날짜', '금액', '항목', '내용', '결제', '영수증', '비고'].forEach(function (k) { var el = $('f_' + k); o[k] = el ? el.value.trim() : ''; });
  o.금액 = o.금액.replace(/\D/g, ''); return o;
}
function ffSet(k, v) { var o = ffRead(); FF[k] = v; o.구분 = FF.구분; o.재원 = FF.재원; finFormDraw(o); }
function ffAmt(el) { var v = el.value.replace(/\D/g, '').slice(0, 12); el.value = v ? (+v).toLocaleString('ko-KR') : ''; }
function saveFin() {
  var o = ffRead(); o.구분 = FF.구분; o.재원 = FF.재원;
  if (!o.날짜) { toast('날짜를 넣어 주세요'); return; }
  if (!(+o.금액 > 0)) { toast('금액을 넣어 주세요'); return; }
  if (!o.항목) { toast('항목을 써 주세요'); return; }
  o.ID = FF.id || newId('F');
  var n = new Date(), loc = {};
  for (var k in o) loc[k] = o[k];
  loc.기록자 = S.user; loc.기록일시 = ymd(n) + ' ' + ('0' + n.getHours()).slice(-2) + ':' + ('0' + n.getMinutes()).slice(-2);
  upsertLocal(S.params._data['회계'], loc);
  enqueue('saveTabRow', { tab: '회계', row: o });
  closeModal(); render(); toast((o.구분 === '수입' ? '수입 ' : '지출 ') + won(o.금액) + ' 저장했어요');
}
function delFin() {
  if (!confirm('이 기록을 삭제할까요?\n(삭제한 기록은 시트에 따로 남아요)')) return;
  removeLocal(S.params._data['회계'], FF.id);
  enqueue('deleteTabRow', { tab: '회계', id: FF.id });
  closeModal(); render(); toast('삭제했어요');
}
/* 보고서: 기간별 이월 · 수입 · 지출 · 잔액, 항목별, 예산 집행, 상세 내역 */
function finCalc(d, pk) {
  var rg = periodRange(pk), R = d['회계'];
  var before = R.filter(function (r) { return (r.날짜 || '') < rg[0]; });
  var L = R.filter(function (r) { return r.날짜 >= rg[0] && r.날짜 <= rg[1]; }).sort(function (a, b) { return -finSort(a, b); });
  var upto = R.filter(function (r) { return (r.날짜 || '') <= rg[1]; });
  var G = fgOf(d).map(function (g) { var b = finCarry(d, g) + finSum(before, '수입', g) - finSum(before, '지출', g), i = finSum(L, '수입', g), o = finSum(L, '지출', g); return [g, b, i, o, b + i - o]; });
  var T = G.reduce(function (a, x) { return [a[0], a[1] + x[1], a[2] + x[2], a[3] + x[3], a[4] + x[4]]; }, ['합계', 0, 0, 0, 0]);
  var byItem = function (kind) {
    var m = {}, order = [];
    L.forEach(function (r) { if (r.구분 !== kind) return; var k = r.항목 || '(항목 없음)'; if (!m[k]) { m[k] = { t: 0, g: {} }; order.push(k); } m[k].t += amt(r); m[k].g[r.재원] = (m[k].g[r.재원] || 0) + amt(r); });
    return order.sort(function (a, b) { return m[b].t - m[a].t; }).map(function (k) { return [k, m[k]]; });
  };
  var usedTo = {}; upto.forEach(function (r) { if (r.구분 === '지출' && r.재원 === '예산') usedTo[r.항목] = (usedTo[r.항목] || 0) + amt(r); });
  var BU = (d['예산'] || []).slice().sort(byOrder).map(function (b) { return [b.항목, num(b.예산액), usedTo[b.항목] || 0]; });
  return { rg: rg, L: L, G: G, T: T, inc: byItem('수입'), out: byItem('지출'), BU: BU, budget: budgetOf(d), usedTo: finSum(upto, '지출', '예산') };
}
function finReport(d, p) {
  var pk = p.pk || 'all', c = finCalc(d, pk);
  var sel = '<select onchange="S.params.pk=this.value;render()">' + PERIODS.map(function (x) { return '<option value="' + x[0] + '" ' + (x[0] === pk ? 'selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>';
  var gtxt = function (g) { return Object.keys(g).map(function (k) { return k + ' ' + won(g[k]); }).join(', '); };
  var itemTbl = function (list, empty) {
    if (!list.length) return '<p class="muted">' + empty + '</p>';
    var s = 0; list.forEach(function (x) { s += x[1].t; });
    return '<table class="ftbl"><thead><tr><th>항목</th><th>금액</th><th>재원</th></tr></thead><tbody>' + list.map(function (x) { return '<tr><td class="l">' + esc(x[0]) + '</td><td>' + won(x[1].t) + '</td><td class="l muted">' + esc(gtxt(x[1].g)) + '</td></tr>'; }).join('') +
      '</tbody><tfoot><tr><th>합계</th><td>' + won(s) + '</td><td></td></tr></tfoot></table>';
  };
  var pr = c.budget ? Math.round(c.usedTo / c.budget * 100) : 0;
  var html = '<div class="report" id="report"><h2>' + esc(APP_SUB) + ' ' + esc(S.boot.year) + '년 회계 보고 · ' + esc(periodName(pk)) + '</h2>' +
    '<p class="muted" style="margin:.2rem 0 0">' + esc(fmtD(c.rg[0])) + ' ~ ' + esc(fmtD(c.rg[1].replace(/-31$/, '-' + new Date(+c.rg[1].slice(0, 4), +c.rg[1].slice(5, 7), 0).getDate()))) + ' · 작성 ' + esc(todayStr()) + ' ' + esc(S.user) + '</p>' +
    '<h4>1. 재원별 요약</h4><table class="ftbl"><thead><tr><th>재원</th><th>이월</th><th>수입</th><th>지출</th><th>잔액</th></tr></thead><tbody>' +
    c.G.map(function (x) { return '<tr><th>' + esc(x[0]) + '</th><td>' + won(x[1]) + '</td><td>' + won(x[2]) + '</td><td>' + won(x[3]) + '</td><td><b>' + won(x[4]) + '</b></td></tr>'; }).join('') +
    '</tbody><tfoot><tr><th>합계</th><td>' + won(c.T[1]) + '</td><td>' + won(c.T[2]) + '</td><td>' + won(c.T[3]) + '</td><td>' + won(c.T[4]) + '</td></tr></tfoot></table>' +
    '<h4>2. 수입 내역</h4>' + itemTbl(c.inc, '이 기간 수입이 없어요') +
    '<h4>3. 지출 내역</h4>' + itemTbl(c.out, '이 기간 지출이 없어요') +
    '<h4>4. 예산 집행 (기간 끝까지 누계 · ' + pr + '%)</h4>' +
    (c.BU.length ? '<table class="ftbl"><thead><tr><th>항목</th><th>예산</th><th>사용</th><th>남음</th><th>%</th></tr></thead><tbody>' + c.BU.map(function (x) {
      return '<tr><td class="l">' + esc(x[0]) + '</td><td>' + won(x[1]) + '</td><td>' + won(x[2]) + '</td><td>' + won(x[1] - x[2]) + '</td><td>' + (x[1] ? Math.round(x[2] / x[1] * 100) : 0) + '%</td></tr>';
    }).join('') + '</tbody><tfoot><tr><th>합계</th><td>' + won(c.budget) + '</td><td>' + won(c.usedTo) + '</td><td>' + won(c.budget - c.usedTo) + '</td><td>' + pr + '%</td></tr></tfoot></table>' : '<p class="muted">예산 항목이 없어요</p>') +
    '<h4>5. 상세 내역 (' + c.L.length + '건)</h4>' + (c.L.length ? '<div class="tblwrap"><table class="ftbl"><thead><tr><th>날짜</th><th>구분</th><th>재원</th><th>항목 · 내용</th><th>금액</th><th>영수증</th></tr></thead><tbody>' + c.L.map(function (r) {
      return '<tr><td>' + esc((r.날짜 || '').slice(5).replace('-', '/')) + '</td><td>' + esc(r.구분) + '</td><td>' + esc(r.재원) + '</td><td class="l">' + esc(r.항목) + (r.내용 ? ' · ' + esc(r.내용) : '') + '</td><td>' + (r.구분 === '수입' ? '' : '−') + won(amt(r)) + '</td><td>' + esc(r.영수증 || '') + '</td></tr>';
    }).join('') + '</tbody></table></div>' : '<p class="muted">기록이 없어요</p>') + '</div>';
  return '<div class="frow noprint">' + sel + '</div><div class="row noprint" style="flex-wrap:wrap"><button class="btn small" onclick="window.print()">인쇄 · PDF 저장</button>' +
    '<button class="btn light small" onclick="finCsv()">엑셀(CSV) 받기</button><button class="btn light small" onclick="finShareText()">보고 문자 복사</button></div>' + html;
}
function finCsv() {
  var pk = S.params.pk || 'all', c = finCalc(S.params._data, pk);
  var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
  var head = ['날짜', '구분', '재원', '항목', '내용', '금액', '결제', '영수증', '비고', '기록자'];
  var lines = [head.join(',')].concat(c.G.filter(function (x) { return x[1]; }).map(function (x) { return [c.rg[0], '이월', q(x[0]), '이월금', '', x[1], '', '', '', ''].join(','); })).concat(c.L.map(function (r) { return head.map(function (h) { return q(h === '금액' ? amt(r) : r[h]); }).join(','); }));
  var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  rpSaveBlob(blob, 'HERE_회계_' + S.boot.year + '_' + periodName(pk) + '.csv', 'text/csv', '회계 파일을 저장했어요');
}
function finShareText() {
  var pk = S.params.pk || 'all', c = finCalc(S.params._data, pk);
  var t = '[' + APP_SUB + ' 회계 보고] ' + S.boot.year + '년 ' + periodName(pk) + '\n' +
    (c.G.some(function (x) { return x[1]; }) ? '이월 ' + won(c.T[1]) + ' · ' : '') + '수입 ' + won(c.T[2]) + ' · 지출 ' + won(c.T[3]) + ' · 잔액 ' + won(c.T[4]) + '\n' +
    c.G.map(function (x) { return '- ' + x[0] + ': ' + (x[1] ? '이월 ' + won(x[1]) + ', ' : '') + '수입 ' + won(x[2]) + ', 지출 ' + won(x[3]) + ', 잔액 ' + won(x[4]); }).join('\n') +
    (c.budget ? '\n예산 집행 ' + Math.round(c.usedTo / c.budget * 100) + '% (' + won(c.usedTo) + ' / ' + won(c.budget) + ')' : '') +
    (c.out.length ? '\n주요 지출: ' + c.out.slice(0, 5).map(function (x) { return x[0] + ' ' + won(x[1].t); }).join(', ') : '');
  copyText(t, '보고 내용을 복사했어요');
}

/* ========================= 학생 로그인 관리 ========================= */
var SL_F = [['tel', '전화 없음'], ['lock', '번호 틀림'], ['none', '아직 안 정함'], ['tmp', '임시 번호'], ['all', '모두']];
/** 지금 들어올 수 없는 학생: 번호를 안 정했고, 전화도 없거나 전화 뒷자리를 막아 둠 */
function slStuck(r) { return !r.st && (!r.전화 || !!((S.params._data || {}).on)); }
function slIn(r, f) { return f === 'tel' ? !r.전화 : f === 'lock' ? r.lock || r.bad >= 3 : f === 'none' ? !r.st : f === 'tmp' ? r.st === 'T' : true; }
VIEWS.admStuLogin = function (p) {
  if (!p._data) {
    if (!p._ld) { p._ld = 1; call('getStuLogin', {}, true).then(function (d) { p._data = d; if (S.params === p) render(); }).catch(function () { p._ld = 0; }); }
    return loadingView('학생 로그인 관리');
  }
  var all = p._data.rows, f = p.f || 'tel', ro = S.viewOnly, list = all.filter(function (r) { return slIn(r, f); }), stuck = all.filter(slStuck);
  var chips = SL_F.map(function (x) { return '<button class="chip ' + (x[0] === f ? 'on' : '') + '" onclick="S.params.f=\'' + x[0] + '\';render()">' + x[1] + ' ' + all.filter(function (r) { return slIn(r, x[0]); }).length + '</button>'; }).join('');
  var rows = list.map(function (r) {
    var b = r.lock ? ['r', '잠김'] : slStuck(r) ? ['r', '못 들어옴'] : r.st === 'Y' ? ['g', '번호 정함'] : r.st === 'T' ? ['', '임시 번호'] : ['', '전화 뒷자리'];
    return '<div class="list-item sl"><span class="grow"><b>' + esc(r.이름) + '</b> <span class="muted">' + cN(r.반) + (r.상태 && r.상태 !== '재적' ? ' · ' + esc(r.상태) : '') + '</span><br><span class="muted">' + (r.전화 ? esc(r.전화) : '전화번호 없음') + (r.bad ? ' · ' + r.bad + '번 틀림' : '') + '</span></span><span class="badge ' + b[0] + '">' + b[1] + '</span>' +
      (ro ? '' : '<span class="slb">' + (r.전화 ? '' : '<button class="btn light small" onclick="slTel(\'' + r.ID + '\')">전화 넣기</button>') + (r.bad ? '<button class="btn light small" onclick="slFree(\'' + r.ID + '\')">잠금 풀기</button>' : '') + '<button class="btn light small" onclick="slPin(\'' + r.ID + '\')">번호 지정</button></span>') + '</div>';
  }).join('') || '<div class="empty">' + ({ tel: '전화번호가 없는 학생이 없어요', lock: '번호를 여러 번 틀린 학생이 없어요', none: '모두 번호를 정했어요', tmp: '임시 번호를 받은 학생이 없어요' }[f] || '학생이 없어요') + '</div>';
  return topbar('학생 로그인 관리') +
    (stuck.length ? '<div class="hint warn" style="margin-top:.7rem"><b>지금 들어올 수 없는 학생이 ' + stuck.length + '명</b>이에요. ' + (p._data.on ? '전화번호 뒷자리를 막아 두어서, 번호를 지정해 줘야 들어와요.' : '전화번호를 넣으면 그 뒷자리로 들어오고, 번호를 지정하면 그 번호로 들어와요.') + '</div>' :
      '<div class="hint" style="margin-top:.7rem">' + '모두 들어올 번호가 있어요. 번호를 잊은 학생은 [번호 지정]을 눌러 주세요.' + '</div>') +
    (stuck.length > 1 && !ro && (f === 'tel' || f === 'none') ? '<button class="btn" style="margin-top:.5rem" onclick="slAll()">' + stuck.length + '명 번호 한꺼번에 만들기</button>' : '') +
    '<div class="chips">' + chips + '</div>' + rows;
};
function slRow(id) { return ((S.params._data || {}).rows || []).filter(function (r) { return r.ID === id; })[0]; }
/** 받은 번호를 화면에 반영 (창을 닫으면 다시 그림) */
function slSet(P, L) { L.forEach(function (x) { P._data.rows.forEach(function (r) { if (r.ID === x.ID) { r.st = 'T'; r.bad = r.lock = 0; } }); }); }
function slPin(id) {
  var r = slRow(id); if (!r) return;
  modal('<h2>' + esc(r.이름) + ' 번호 지정</h2><p class="muted" style="margin:.2rem 0 .5rem">처음 들어올 때 쓰는 임시 번호예요. 들어오면 학생이 새 번호를 정해요.' + (r.st ? ' <b>지금 쓰던 번호와 로그인은 바로 풀려요.</b>' : '') + '</p>' +
    '<label>번호 4자리</label><input id="sl_n" class="pin4" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="숫자 4자리" oninput="this.value=this.value.replace(/\\D/g,\'\')">' +
    '<button class="btn" style="margin-top:.7rem" onclick="slPinGo(\'' + id + '\')">이 번호로 정하기</button><button class="btn light" style="margin-top:.5rem" onclick="slPinGo(\'' + id + '\',1)">아무 번호나 만들기</button>');
}
function slPinGo(id, any) {
  var P = S.params, r = slRow(id), n = any ? '' : $('sl_n').value; if (!any && !/^\d{4}$/.test(n)) { toast('숫자 4자리를 써 주세요'); return; }
  call('saveStuPins', { ids: [id], pin: n }).then(function (d) { slSet(P, d.pins); pinDone(r.이름, d.pins[0].pin, r.전화, true); }).catch(function () {});
}
function slFree(id) { var P = S.params, r = slRow(id); call('saveStuPins', { unlock: id }).then(function () { r.bad = r.lock = 0; if (S.params === P) render(); toast(r.이름 + ' 학생이 다시 번호를 넣을 수 있어요'); }).catch(function () {}); }
function slTel(id) {
  var P0 = S.params, r = slRow(id); if (!r) return;
  modal('<h2>' + esc(r.이름) + ' 전화번호 넣기</h2><p class="muted" style="margin:.2rem 0 .5rem">학생 명단에 저장돼요.' + (r.st || (P0._data || {}).on ? '' : ' 학생은 이 번호의 뒷자리 4자리로 처음 들어와요.') + '</p><label>학생 휴대폰 번호</label><input id="sl_t" type="tel" inputmode="tel" placeholder="010-0000-0000" autocomplete="off">' +
    '<button class="btn" style="margin-top:.7rem" onclick="slTelGo(\'' + id + '\')">저장</button>');
}
function slTelGo(id) {
  var P = S.params, r = slRow(id), n = $('sl_t').value.replace(/\D/g, ''); if (!/^01\d{8,9}$/.test(n)) { toast('휴대폰 번호를 끝까지 써 주세요'); return; }
  var t = n.slice(0, 3) + '-' + n.slice(3, -4) + '-' + n.slice(-4);
  call('saveStudent', { ID: id, 연락처: t }).then(function () { r.전화 = t; var s = stuById(id); if (s) s.연락처 = t; closeModal(); if (S.params === P) render(); toast('저장했어요'); }).catch(function () {});
}
function slAll() {
  var P = S.params, L = P._data.rows.filter(slStuck); if (!L.length) return;
  if (!confirm('지금 들어올 수 없는 학생 ' + L.length + '명의 임시 번호를 만들까요?')) return;
  call('saveStuPins', { ids: L.map(function (r) { return r.ID; }) }).then(function (d) {
    slSet(P, d.pins); PIN_MSG = d.pins.map(function (x) { return cN(x.반) + ' ' + x.이름 + ' ' + x.pin; }).join('\n');
    modal('<h2>임시 번호 ' + d.pins.length + '명</h2><p class="muted" style="margin:.2rem 0 .5rem">이 창을 닫으면 다시 볼 수 없어요. 복사해 두고, <b>학생마다 자기 것만</b> 알려 주세요. 단톡방에는 올리지 마세요.</p>' +
      d.pins.map(function (x) { return '<div class="list-item"><span class="grow"><b>' + esc(x.이름) + '</b> <span class="muted">' + cN(x.반) + '</span></span><b style="font-size:1.2rem;letter-spacing:.15em">' + esc(x.pin) + '</b></div>'; }).join('') +
      '<button class="btn light" style="margin:.6rem 0 .5rem" onclick="copyText(PIN_MSG,\'번호를 복사했어요\')">모두 복사</button><button class="btn" onclick="closeModal();render()">확인</button>');
  }).catch(function () {});
}

/* ========================= 보안 · 접속 기록 (관리자) ========================= */
/** 내 번호를 아직 안 정한 분 · 예전 방법 막기 · 시트 백업 (k: t 선생님 · s 학생) */
function secCard(p, k) {
  if (!p._sec) { if (!p._secLd) { p._secLd = 1; call('getSecState', {}, 'silent').then(function (d) { p._sec = d; if (S.params === p && !typedIn()) render(); }).catch(function () {}); } return ''; }
  var d = p._sec[k], t = k === 't', nm = d.none.map(function (x) { return esc(t ? x : x.이름 + '(' + x.반 + ')'); }), old = '전화번호 뒷자리', noTel = t ? [] : d.none.filter(function (x) { return x.전화 === 0; }).map(function (x) { return esc(x.이름 + '(' + x.반 + ')'); });
  return '<div class="card"><h3>' + (t ? '선생님' : '학생') + ' 로그인 번호</h3><p style="margin:.2rem 0">' + d.all + '명 중 <b>' + (d.all - d.none.length) + '명</b>이 내 번호를 정했어요.</p>' +
    (nm.length ? '<details><summary class="muted">아직 안 정함 ' + nm.length + '명 보기</summary><p class="muted" style="margin:.3rem 0">' + nm.join(' · ') + '</p></details>' : '') +
    (noTel.length ? '<div class="hint warn" style="margin:.4rem 0">명단에 전화번호가 없는 학생 ' + noTel.length + '명: ' + noTel.join(' · ') + '</div>' : '') +
    (t ? '' : '<button class="btn small" style="margin:.2rem .3rem .2rem 0" onclick="go(\'admStuLogin\')">학생 로그인 관리 열기</button>') +
    '<p class="muted" style="font-size:.84rem;margin:.4rem 0">' + (d.on ? '번호를 안 정한 분은 들어올 수 없어요. 임시 번호를 받아야 해요.' : '안 정한 분은 지금도 ' + old + '로 들어와요. 다들 정했으면 막아 주세요.') + '</p>' +
    (S.viewOnly ? '' : '<button class="btn light small" onclick="pinMode(\'' + k + '\',' + (d.on ? 0 : 1) + ',' + nm.length + ')">' + old + (d.on ? ' 다시 허용하기' : ' 막기') + '</button>') + '</div>';
}
function pinMode(k, on, n) {
  if (!confirm(on ? (n ? '아직 번호를 안 정한 ' + n + '명은 임시 번호를 받아야 들어올 수 있어요. (이미 들어와 있는 기기는 그대로)\n막을까요?' : '이제 모두 내 번호로만 들어와요. 막을까요?') : '아직 번호를 안 정한 분이 예전 방법으로 들어올 수 있게 할까요?\n그 번호를 아는 다른 사람도 들어올 수 있어요.')) return;
  var P = S.params; call('savePinMode', { k: k, on: on }).then(function (d) { P._sec = d; if (S.params === P) render(); toast('바꿨어요'); }).catch(function () {});
}
function bakCard(p) {
  var b = p._sec && p._sec.bak; if (!b) return '';
  return '<div class="card"><h3>구글시트 백업</h3><p style="margin:.2rem 0">' + (b.last ? '마지막 백업 <b>' + fmtD(b.last) + '</b> · ' + b.n + '번치 보관' : '아직 백업이 없어요') + '</p>' +
    '<p class="muted" style="font-size:.84rem;margin:.3rem 0">7일에 한 번 저절로 시트를 통째로 복사해요. 시트 주인의 구글 드라이브 [HERE 백업] 폴더에 최근 8번치를 둬요.</p>' + (b.err ? '<div class="hint warn">지난번 백업 실패: ' + esc(b.err) + '</div>' : '') +
    (S.viewOnly ? '' : '<button class="btn light small" onclick="bakNow()">지금 백업하기</button>') + '</div>';
}
function bakNow() { var P = S.params; call('weeklyBackup', { now: 1 }).then(function (d) { P._sec.bak = d; if (S.params === P) render(); toast('시트 ' + d.files + '개를 백업했어요'); }).catch(function () {}); }
VIEWS.admSecurity = function (p) {
  if (!S.params._data) { call('getAccessLog', {}, true).then(forP(function (d) { S.params._data = d; render(); })); return loadingView('보안 · 접속 기록'); }
  var f = p.f || '전체', L = S.params._data;
  var fails = L.filter(function (x) { return x[2] === '번호 틀림'; });
  var chips = ['전체', '로그인', '번호 틀림'].map(function (x) { return '<button class="chip ' + (x === f ? 'on' : '') + '" onclick="S.params.f=\'' + x + '\';render()">' + x + '</button>'; }).join('');
  var rows = L.filter(function (x) { return f === '전체' || x[2] === f; }).map(function (x) {
    return '<div class="list-item"><span class="grow"><b>' + esc(x[1]) + '</b> <span class="muted">' + esc(x[3] || '') + '</span><br><span class="muted">' + esc(x[0]) + '</span></span>' +
      '<span class="badge ' + (x[2] === '번호 틀림' ? 'r' : x[2] === '로그인' ? 'g' : '') + '">' + esc(x[2]) + '</span></div>';
  }).join('') || '<div class="empty">기록이 없어요</div>';
  var done = ['로그인 번호는 각자 정함 (전화번호 뒷자리는 되도록 쓰지 않기) · 번호 그대로는 시트에도 없음', '기기에는 번호 대신 <b>30일짜리 로그인 열쇠</b>만 보관 (쓰는 동안은 저절로 이어지고, 한 달쯤 안 쓰면 번호 다시)',
    '번호를 여러 번 틀리면 잠금 (10분에 10번 · 6시간에 20번)', '내 번호를 바꾸거나 임시 번호를 받으면 예전 로그인은 바로 무효',
    '학생 · 교사 자료는 구글시트에만 있고, 공개 주소(GitHub)에는 화면 파일만', '회계 기록 · 고치기는 회계 담당 · 구성 관리 선생님만 (보기는 선생님 모두) · 기록자와 시각 자동 기록 · 지워도 시트에 남김',
    '지난해 자료는 보기만 (구성 관리 선생님 제외)', '다른 사람 기기에서는 번호 화면의 [이 기기에 로그인 유지]를 끄고 들어오기'];
  return topbar('보안 · 접속 기록') +
    '<div class="card"><h3>지금 지키고 있는 것</h3><ul class="chk">' + done.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
    secCard(p, 't') + bakCard(p) +
    (isSuper() ? '<div class="card"><h3>휴대폰을 잃어버렸을 때</h3><p class="muted" style="margin:.2rem 0 .5rem">모든 선생님 기기에서 로그인이 풀리고, 다음에 열 때 번호를 다시 누릅니다. (지금 이 기기는 그대로)</p>' +
      '<button class="btn danger small" onclick="resetSessions()">모든 기기 다시 로그인</button></div>' : '') +
    (fails.length ? '<div class="hint warn">최근 번호 틀림 ' + fails.length + '번 — 같은 이름이 여러 번이면 그 선생님께 확인해 보세요.</div>' : '') +
    '<h3 class="org-h">' + esc(S.boot.year) + '년 접속 기록 (최근 120번)</h3><div class="chips">' + chips + '</div>' + rows;
};
function resetSessions() {
  if (!confirm('모든 선생님 기기에서 로그인을 풀까요?\n다들 다음에 열 때 내 번호를 다시 누르게 됩니다.')) return;
  call('resetSessions').then(forP(function (d) {
    if (d && d.token) { S._token = d.token; saveLogin(S.user, !!store('hs_login')); }
    S.params._data = null; render(); toast('모든 기기의 로그인을 풀었어요');
  }));
}

/* ========================= 교사 출석 (주일예배 기본 + 기도회 · 행사) =========================
   교사모임 탭: 모임 목록 (매주 요일 / 한 번 날짜) · 교사출석 탭: 출석한 사람만 한 줄씩
   선생님은 자기 출석만, 구성 관리 선생님은 모든 선생님 출석을 체크 */
var TA_DEF = { '교사모임': [{ ID: 'TM1', 이름: '주일예배', 반복: '매주', 요일: '일', 날짜: '', 순서: '1' }], '교사출석': [] };
function tData() { var d = S.view === 'tatt' && S.params._data ? S.params._data : CACHE.tatt; return d || null; }
var NTH = ['첫째', '둘째', '셋째', '넷째', '마지막'];
/** 매월 일정의 주차: 1~4째 또는 마지막 (그 달의 마지막 같은 요일) */
function nthOf(date) {
  var x = parseD(date), n = Math.ceil(x.getDate() / 7), last = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate() - x.getDate() < 7;
  return { n: NTH[n - 1] || '', last: last };
}
function meetHits(m, date) {
  if (m.반복 === '한 번') return m.날짜 === date;
  if (m.요일 !== WD[parseD(date).getDay()]) return false;
  if (m.반복 === '매월') { var k = nthOf(date), w = m.주차 || '첫째'; return w === '마지막' ? k.last : k.n === w; }
  return true;
}
function meetsOn(d, date) {
  return (d['교사모임'] || []).filter(function (m) { return meetHits(m, date); }).sort(byOrder);
}
/** 일정 설명: 매주 수요일 · 매월 첫째 토요일 · 12/6(토) 하루 */
function meetRule(m) {
  var t = m.시간 ? ' · ' + m.시간 : '';
  if (m.반복 === '한 번') return fmtD(m.날짜) + ' 하루' + t;
  if (m.반복 === '매월') return '매월 ' + (m.주차 || '첫째') + ' ' + m.요일 + '요일' + t;
  return '매주 ' + m.요일 + '요일' + t;
}
/** 다음에 돌아오는 날 (오늘 포함, 1년 안) */
function meetNext(m, from) { for (var i = 0; i < 370; i++) { var x = addDays(from, i); if (meetHits(m, x)) return x; } return ''; }
/** 오늘 모임이 있으면 오늘, 없으면 가장 가까운 지난 모임 날 */
function tDefaultDate(d) {
  var t = todayStr(), y = viewYear(), i0;
  if (y > t.slice(0, 4)) { for (i0 = 0; i0 < 31; i0++) { var f = addDays(y + '-01-01', i0); if (meetsOn(d, f).length) return f; } return yearSunday(); }
  if (y < t.slice(0, 4)) t = y + '-12-31';
  else if (!meetsOn(d, t).length) { var ns = attSunday(); if (ns > t && meetsOn(d, ns).length) return ns; }   // 금 · 토: 다가오는 주일 (출석 대기)
  for (var i = 0; i < 21; i++) { var x = addDays(t, -i); if (meetsOn(d, x).length) return x; }
  return lastSunday();
}
function tStep(d, from, dir) {
  for (var i = 1; i <= 120; i++) { var x = addDays(from, dir * i); if (meetsOn(d, x).length) return x; }
  return from;
}
function tIsIn(d, date, mid, name) { return (d['교사출석'] || []).some(function (r) { return r.날짜 === date && r.모임ID === mid && r.이름 === name; }); }
function tToggle(date, mid, name) {
  var d = tData(); if (!d) return;
  if (name !== S.user && !isAdmin()) { toast('다른 선생님 출석은 바꿀 수 없어요'); return; }
  if (isPastYear() && !isAdmin()) { toast('지난해 자료는 보기만 할 수 있어요'); return; }
  if (!isAdmin() && date < tLimit()) { toast('2개월이 지난 일정은 체크할 수 없어요. 담당 선생님께 말씀해 주세요'); return; }
  if (date > todayStr()) { toast('아직 다가올 일정이에요. 그날 함께해요!'); return; }
  if (date.slice(0, 4) !== viewYear()) { toast(viewYear() + '년 일정만 체크할 수 있어요'); return; }
  var m = (d['교사모임'] || []).filter(function (x) { return x.ID === mid; })[0] || {};
  var on = !tIsIn(d, date, mid, name);
  if (on) d['교사출석'].push({ 날짜: date, 모임ID: mid, 모임: m.이름 || '', 이름: name, 상태: '출석', 기록자: S.user });
  else d['교사출석'] = d['교사출석'].filter(function (r) { return !(r.날짜 === date && r.모임ID === mid && r.이름 === name); });
  enqueue('saveTeacherAtt', { date: date, meetId: mid, meet: m.이름 || '', name: name, on: on });
  render();
  if (name === S.user) toast(on ? (m.이름 || '일정') + ' 출석했어요. 함께해 주셔서 고마워요' : '출석을 취소했어요');
}
/** 선생님이 직접 체크할 수 있는 가장 오래된 날 (오늘부터 2개월 전) */
function tLimit() { var d = parseD(todayStr()); d.setMonth(d.getMonth() - 2); return ymd(d); }
/** 지난 2개월 동안 내가 체크하지 않은 모임 [날짜, 모임] (최근 것부터) */
function tMissed(d) {
  var out = [], lim = tLimit(), t = todayStr();
  for (var x = t; x >= lim; x = addDays(x, -1)) meetsOn(d, x).forEach(function (m) { if (!tIsIn(d, x, m.ID, S.user)) out.push([x, m]); });
  return out;
}
/** 홈: 한 줄로 바로 체크 */
function myAttLine() {
  var d = CACHE.tatt; if (!d) return '';
  // 지난 7일 안의 모임마다 가장 최근 한 번 (오늘 모임 포함)
  var seen = {}, list = [];
  for (var i = 0; i < 7; i++) {
    var dt = addDays(todayStr(), -i);
    meetsOn(d, dt).forEach(function (m) { if (!seen[m.ID]) { seen[m.ID] = 1; list.push([dt, m]); } });
  }
  if (!list.length) return '';
  list.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
  return '<div class="myatt"><span class="lbl"><b>내 출석</b><small>눌러서 체크</small></span>' + list.map(function (x) {
    var dt = x[0], m = x[1], on = tIsIn(d, dt, m.ID, S.user);
    return '<button class="ma ' + (on ? 'on' : '') + '" onclick="tToggle(\'' + dt + '\',\'' + m.ID + '\',S.user)">' + (on ? ic('tick') : '') + (dt === todayStr() ? '오늘' : shortD(dt)) + ' ' + esc(m.이름) + '</button>';
  }).join('') + '</div>';
}
VIEWS.tatt = function (p) {
  if (!S.params._data) { callLive('getTab', { tabs: ['교사모임', '교사출석'] }, function (d) { S.params._data = d; render(); }); return loadingView('교사 출석'); }
  var d = S.params._data, t = p.t || '출석 체크';
  var tabs = ['출석 체크', '통계'].concat(isAdmin() ? ['일정 관리'] : []);
  var body = t === '통계' ? tStats(d, p) : t === '일정 관리' ? tManage(d) : tCheck(d, p);
  return topbar('교사 출석') + ptabs('t', tabs.map(function (x) { return [x, x]; }), t) + body;
};
function tCheck(d, p) {
  var date = p.date || tDefaultDate(d), ms = meetsOn(d, date), names = S.boot.teachers.filter(function (x) { return !x.보기; }).map(function (x) { return x.이름; });
  var bar = '<div class="datebar"><button onclick="S.params.date=tStep(S.params._data,\'' + date + '\',-1);render()" aria-label="이전 일정">' + ic('back') + '</button>' +
    '<div class="d">' + fmtD(date) + '<small>' + (date === todayStr() ? '오늘' : date === attSunday() && date > todayStr() ? '이번 주일 · 출석 대기' : '화살표로 일정 날 바꾸기') + '</small></div>' +
    '<button onclick="S.params.date=tStep(S.params._data,\'' + date + '\',1);render()" aria-label="다음 일정">' + ic('next') + '</button></div>';
  var cards = ms.map(function (m) {
    var on = tIsIn(d, date, m.ID, S.user);
    var here = names.filter(function (n) { return tIsIn(d, date, m.ID, n); });
    var all = isAdmin() ? '<div class="chips wrap" style="padding:.4rem 0 0">' + names.map(function (n) {
      return '<button class="chip ' + (here.indexOf(n) >= 0 ? 'on' : '') + '" onclick="tToggle(\'' + date + '\',\'' + m.ID + '\',\'' + esc(n) + '\')">' + esc(n) + '</button>';
    }).join('') + '</div><p class="muted" style="margin:.3rem 0 0">이름을 누르면 그 선생님 출석이 바뀌어요</p>'
      : (here.length ? '<p class="muted" style="margin:.45rem 0 0">함께한 선생님: ' + here.map(esc).join(', ') + '</p>' : '');
    return '<div class="card"><div style="display:flex;align-items:center;gap:.5rem"><h3 style="flex:1;margin:0">' + esc(m.이름) + (m.시간 ? ' <span class="muted" style="font-size:.85rem;font-weight:600">' + esc(m.시간) + '</span>' : '') + '</h3><span class="badge g">' + here.length + ' / ' + names.length + '명</span></div>' +
      (date > todayStr() ? '<div class="hint warm" style="margin-top:.5rem">' + (date === attSunday() ? '이번 주일 출석 대기 중이에요. 그날 체크해 주세요.' : '아직 다가올 일정이에요. 그날 함께해요!') + '</div>' : '<button class="btn ' + (on ? 'ok' : 'light') + ' tbig" style="margin-top:.5rem" onclick="tToggle(\'' + date + '\',\'' + m.ID + '\',S.user)">' + (on ? ic('tick') + ' 출석했어요 (누르면 취소)' : '나 출석 체크하기') + '</button>') + all + '</div>';
  }).join('');
  // 지난 모임 중 체크 안 한 것: 한 번 눌러 체크 (2개월 전까지)
  var miss = isPastYear() && !isAdmin() ? [] : tMissed(d);
  var missHtml = miss.length ? '<div class="card"><h3>체크 안 한 지난 일정 <span class="muted">' + miss.length + '개 · 2개월 전까지</span></h3><div class="chips wrap" style="padding:.3rem 0 0">' +
    miss.map(function (x) { return '<button class="ma" onclick="tToggle(\'' + x[0] + '\',\'' + x[1].ID + '\',S.user)">' + shortD(x[0]) + ' ' + esc(x[1].이름) + '</button>'; }).join('') +
    '</div><p class="muted" style="margin:.35rem 0 0">참석했던 일정을 누르면 출석으로 바뀌어요</p></div>' : '';
  // 다가오는 일정 (60일 안, 가까운 순)
  var t0 = todayStr(), up = (d['교사모임'] || []).map(function (m) { return [meetNext(m, addDays(t0, 1)), m]; })
    .filter(function (x) { return x[0] && x[0] <= addDays(t0, 60); }).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : byOrder(a[1], b[1]); }).slice(0, 5);
  var upHtml = up.length ? '<div class="card"><h3>다가오는 일정</h3>' + up.map(function (x) {
    var n = Math.round((parseD(x[0]) - parseD(t0)) / 864e5);
    return '<button class="list-item" style="margin:0;box-shadow:none;border:0;border-top:1px solid var(--line);border-radius:0;padding:.6rem 0" onclick="S.params.date=\'' + x[0] + '\';render()"><span class="grow"><b>' + esc(x[1].이름) + '</b><br><span class="muted">' + esc(fmtD(x[0])) + (x[1].시간 ? ' · ' + esc(x[1].시간) : '') + '</span></span><span class="badge">' + (n === 1 ? '내일' : n + '일 뒤') + '</span></button>';
  }).join('') + '</div>' : '';
  return bar + '<div class="cols">' + (cards || '<div class="empty">이날은 일정이 없어요</div>') + '</div>' + missHtml + upHtml +
    (isAdmin() ? '<p class="muted" style="text-align:center">새벽기도 특송 · 교사 기도회 · 교사대학 같은 일정은 [일정 관리]에서 추가해요</p>' : '');
}
function tStats(d, p) {
  var ms = (d['교사모임'] || []).slice().sort(byOrder), mid = p.mid || (ms[0] && ms[0].ID) || '';
  var rows = (d['교사출석'] || []).filter(function (r) { return r.모임ID === mid && r.날짜 <= todayStr(); });
  var held = rows.map(function (r) { return r.날짜; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort();
  var names = S.boot.teachers.filter(function (x) { return !tNoStat(x); }).map(function (x) { return x.이름; });
  rows = rows.filter(function (r) { return names.indexOf(r.이름) >= 0; });
  held = rows.map(function (r) { return r.날짜; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort();
  var per = names.map(function (n) { var c = rows.filter(function (r) { return r.이름 === n; }).length; return [n, c, held.length ? Math.round(c / held.length * 100) : 0]; })
    .sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); });
  if (!isAdmin()) per = per.filter(function (x) { return x[0] === S.user; });   // 일반 선생님은 내 기록만
  var chips = ms.map(function (m) { return '<button class="chip ' + (m.ID === mid ? 'on' : '') + '" onclick="S.params.mid=\'' + m.ID + '\';render()">' + esc(m.이름) + '</button>'; }).join('');
  var recent = held.slice(-12).reverse().map(function (dt) {
    var n = rows.filter(function (r) { return r.날짜 === dt; }).length;
    return '<div class="trow"><span>' + shortD(dt) + '</span><div class="meter sm"><i style="width:' + (names.length ? n / names.length * 100 : 0) + '%"></i></div><b>' + n + '명</b></div>';
  }).join('');
  var avg = held.length ? Math.round(rows.length / held.length * 10) / 10 : 0;
  return '<div class="chips wrap">' + chips + '</div>' +
    '<div class="stat-big"><div><b>' + held.length + '</b><span>모인 날</span></div><div><b>' + avg + '</b><span>평균 인원</span></div><div><b>' + (per.filter(function (x) { return x[0] === S.user; })[0] || [0, 0, 0])[2] + '%</b><span>내 출석률</span></div></div>' +
    '<div class="split"><div><div class="card"><h3>' + (isAdmin() ? '선생님별 출석' : '내 출석') + '</h3>' + (held.length ? '<table class="ftbl"><thead><tr><th>이름</th><th>출석</th><th>출석률</th></tr></thead><tbody>' + per.map(function (x) {
      return '<tr' + (x[0] === S.user ? ' style="background:var(--p-sky)"' : '') + '><td class="l">' + esc(x[0]) + '</td><td>' + x[1] + ' / ' + held.length + '</td><td><b>' + x[2] + '%</b></td></tr>';
    }).join('') + '</tbody></table>' : '<p class="muted">아직 기록이 없어요</p>') + '</div></div>' +
    '<div><div class="card"><h3>최근 인원</h3>' + (recent || '<p class="muted">아직 기록이 없어요</p>') + '</div></div></div>' +
    '<p class="muted">모인 날 = 한 명이라도 출석 체크한 날</p>';
}
function tManage(d) {
  var ms = (d['교사모임'] || []).slice().sort(byOrder);
  var t0 = todayStr();
  return '<div class="hint">선생님들이 함께하는 일정을 넣으면 그날 출석 체크 칸이 생겨요.<br>· <b>매주</b>: 주일예배, 교사기도회<br>· <b>매월</b>: 새벽기도 특송(예: 매월 첫째 토요일), 교사대학<br>· <b>한 번</b>: 수련회, 교사 리트릿 같은 행사</div>' +
    ms.map(function (m) {
      var nx = meetNext(m, t0);
      return '<button class="list-item" onclick="meetForm2(\'' + m.ID + '\')"><span class="grow"><b>' + esc(m.이름) + '</b><br><span class="muted">' + esc(meetRule(m)) + (nx && m.반복 !== '한 번' ? ' · 다음 ' + esc(shortD(nx)) : '') + '</span></span><span class="muted">고치기</span></button>';
    }).join('') +
    '<button class="btn" style="margin-top:.6rem" onclick="meetForm2(\'\')">+ 일정 추가</button>';
}
function meetForm2(id) {
  var L = S.params._data['교사모임'], r = id ? L.filter(function (x) { return x.ID === id; })[0] : { 반복: '매월', 주차: '첫째', 요일: '토', 날짜: todayStr(), 순서: String(L.length + 1) };
  rowForm('교사모임', r, [
    { k: '이름', label: '일정 이름', ph: '예) 새벽기도 특송, 교사기도회, 교사대학', list: ['새벽기도 특송', '교사기도회', '교사대학', '교사 회의', '교사 교육', '수련회', '교사 리트릿'] },
    { k: '반복', label: '언제', type: 'select', opts: ['매주', '매월', '한 번'] },
    { k: '주차', label: '매월이라면: 몇째 주', type: 'select', opts: NTH, def: '첫째' },
    { k: '요일', label: '매주 · 매월이라면: 요일', type: 'select', opts: WD },
    { k: '날짜', label: '한 번이라면: 날짜', type: 'date' },
    { k: '시간', label: '시간 (적지 않아도 돼요)', ph: '예) 새벽 5:30, 오후 2시' },
    { k: '순서', label: '보이는 순서 (숫자)', type: 'number' }
  ], id ? '일정 고치기' : '일정 추가');
  // 고른 반복에 맞는 칸만 보이기
  var sync = function () {
    var v = $('rf_반복').value, show = function (k, on) { var el = $('rf_' + k); el.style.display = on ? '' : 'none'; el.previousElementSibling.style.display = on ? '' : 'none'; };
    show('주차', v === '매월'); show('요일', v !== '한 번'); show('날짜', v === '한 번');
  };
  $('rf_반복').onchange = sync; sync();
}

/* ---------- 글씨 크기 ---------- */
var SIZES = [15, 17, 20], DEF_FS = 17, SIZE_NAMES = ['작게', '보통', '크게'];
/** 예전 9단계로 저장된 크기는 가장 가까운 단계로 */
function stuMode() { return !!(S.boot && S.boot.student); }   // 학생 앱은 글씨 크기 고정 (보통)
/** 학생 앱은 글씨 크기를 따로 저장하고, 처음엔 가장 작게 */
function fsKey() { return stuMode() ? 'hs_fs_s' : 'hs_fs'; }
function curFs() { var v = +(store(fsKey()) || (stuMode() ? SIZES[0] : DEF_FS)), b = SIZES[0]; SIZES.forEach(function (x) { if (Math.abs(x - v) < Math.abs(b - v)) b = x; }); return b; }
function fontStep(d) {
  var i = SIZES.indexOf(curFs());
  var j = Math.max(0, Math.min(SIZES.length - 1, i + d));
  if (j === i) { toast(d > 0 ? '가장 큰 글씨예요' : '가장 작은 글씨예요'); return; }
  store(fsKey(), SIZES[j]); applyFont();
}
/** 맨 위 글씨 크기 버튼 3개 (작게 · 보통 · 크게) — 어느 화면에서나 늘 보임 */
function fsSeg() {
  var i = SIZES.indexOf(curFs());
  return '<span class="fsseg" role="group" aria-label="글씨 크기">' + SIZE_NAMES.map(function (n, k) {
    return '<button class="' + (k === i ? 'on' : '') + '" onclick="fontSet(' + k + ')" aria-label="글씨 ' + n + '" aria-pressed="' + (k === i) + '"><span class="f' + k + '">가</span></button>';
  }).join('') + '</span>';
}
function fontSet(k) { if (SIZES[k] === curFs()) return; store(fsKey(), SIZES[k]); applyFont(); renderKeep(); toast('글씨 ' + SIZE_NAMES[k]); }
/** 다시 그리되 화면 칸에 쓰던 글은 그대로 (글씨 크기 · 넓게 보기) */
function renderKeep() {
  var q = function () { return $('app').querySelectorAll('input,textarea,select'); }, y = window.scrollY, old = [].map.call(q(), function (e) { return [e.id, e.type, e.value, e.checked]; });
  render();
  var L = q(); if (L.length === old.length) [].forEach.call(L, function (e, i) {
    var o = old[i]; if (o[0] !== e.id || o[1] !== e.type || o[1] === 'file') return;
    if (/^(checkbox|radio)$/.test(e.type)) e.checked = o[3]; else if (e.value !== o[2]) e.value = o[2];
  });
  window.scrollTo(0, y);
}
function applyFont() { document.documentElement.style.setProperty('--fs', curFs() + 'px'); document.documentElement.classList.toggle('fsbig', curFs() >= 19); }

/* ========================= 시작 ========================= */
function start() {
  applyFont(); applyWide(); if (dsg() !== 'orig') dsgLoad().then(function () { if (S.user && !busyNow()) { var y = window.scrollY; render(); window.scrollTo(0, y); } });   // 아이콘이 늦게 오면 한 번 더 그림
  window.addEventListener('scroll', function () { document.body.classList.toggle('scrolled', window.scrollY > 4); }, { passive: true });
  window.addEventListener('resize', function () { if (store('hs_pc') === null) { var w = document.body.classList.contains('wide'); applyWide(); if (w !== isWide()) renderKeep(); } });
  var why = sessGet('hs_reload'); sessDel('hs_reload');
  if (why === 'update') setTimeout(function () { toast('새 버전으로 바뀌었어요'); }, 1200);
  // 카카오톡 안에서 열리면 한 번 자동으로 Safari/Chrome 으로 내보냄 (로그인 유지 · 홈 화면 추가가 되도록)
  if (PLAT.inapp === 'kakao' && PLAT.mobile && !sessGet('hs_kx')) { sessSet('hs_kx', '1'); setTimeout(openExternal, 600); }
  if ('serviceWorker' in navigator && window.APP_API && !IS_GAS && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').then(function (r) { SWREG = r; }).catch(function () {});
  }
  setTimeout(function () { edgePrep(); }, 15000); setInterval(function () { edgePrep(); }, 60000);
  if (store('hs_edge_bump')) setTimeout(function () { edgeBump(); }, 1500);   // 지난번에 못 알린 저장
  histInit();
  autoLogin();   // 기기에 열쇠가 있으면 바로 들어옴 (연도는 서버의 기본 연도)
  setTimeout(function () { checkVersion(true); }, 1500);   // 보관한 화면으로 먼저 열리므로 새 버전은 곧바로 확인
  window.addEventListener('beforeunload', function (e) { if (S.dirty || OUT.q.length) { e.preventDefault(); e.returnValue = ''; } });
}
if (IS_GAS) start();
else {
  // GitHub Pages: config.js 에 APP_API(앱 주소)가 있으면 실제 데이터,
  // 없으면 컴퓨터 미리보기용 예시 데이터(preview-mock.js)
  var loadJs = function (src, ok, bad) { var el = document.createElement('script'); el.src = src; el.onload = ok; el.onerror = bad; document.head.appendChild(el); };
  var noApp = function () { $('app').innerHTML = '<div style="padding:4rem 1.5rem;text-align:center"><h2>앱을 다 받지 못했어요</h2><p>인터넷이 잠깐 약했던 것 같아요. 잠시 후 다시 열어 주세요.</p><button class="btn" onclick="location.reload()">다시 열기</button></div>'; };
  var mock = function () { var m = function () { loadJs('preview-mock.js', start, noApp); }; loadJs('Bulletin.gs', m, m); };   // 미리보기: 지난 주일 나눔지 자료도 함께
  if (window.APP_API) start();   // 올린 화면(split.ps1)은 주소를 처음부터 가지고 있음
  else loadJs('config.js', function () { if (window.APP_API) start(); else mock(); }, mock);
}

window.HERE_OK=1;
