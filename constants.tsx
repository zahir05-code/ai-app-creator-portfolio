
import { Skill, Project, Strength } from './types';

export const HERO_CONTENT = {
  tagline: "기술보다 문제를 먼저 생각하는 앱 크리에이터",
  description: "AI로 사고의 한계를 넓히고, 코드로 일상의 불편을 해결합니다. 최신 AI 트렌드를 비즈니스 가치로 변환하는 실용주의 개발자입니다.",
};

export const ABOUT_ME = {
  story: "평범한 일상 속의 작은 불편함이 저에게는 가장 훌륭한 '앱의 씨앗'이 됩니다. 단순히 기능을 구현하는 것을 넘어, 사용자가 기술을 만나는 그 첫 번째 순간의 경험(UX)을 가장 소중하게 생각합니다.",
  aiStrategy: "AI를 단순한 도구가 아닌 '지능형 협업 파트너'로 활용합니다. 프롬프트 엔지니어링을 통해 기획 단계를 고도화하고, 코드 자동 생성 도구를 활용해 복잡한 로직을 빠르게 검증하며 개발 효율을 극대화합니다.",
  philosophy: "기술은 목적이 아닌 '수단'이어야 합니다. 아무리 화려한 기술이라도 사용자의 문제를 해결하지 못한다면 가치가 없다는 믿음으로 모든 프로젝트에 임합니다."
};

export const SKILLS: Skill[] = [
  {
    id: 'ai',
    title: "AI 활용 능력",
    description: "LLM을 활용한 기획 고도화, 코드 어시스턴트 기반의 빠른 프로토타이핑 및 최신 AI API 연동 역량을 보유하고 있습니다.",
    icon: "fa-solid fa-brain"
  },
  {
    id: 'planning',
    title: "앱 기획 & 구조 설계",
    description: "아이디어를 기능 단위로 정의하고, 데이터 흐름과 앱의 전체 아키텍처를 논리적으로 설계할 수 있습니다.",
    icon: "fa-solid fa-diagram-project"
  },
  {
    id: 'kivy',
    title: "Kivy 크로스플랫폼",
    description: "Python 기반의 Kivy 프레임워크를 활용하여 안드로이드와 iOS에서 동작하는 GUI 앱을 제작하고 배포 구조를 이해합니다.",
    icon: "fa-solid fa-mobile-screen-button"
  },
  {
    id: 'fullstack',
    title: "Full Stack 흐름 이해",
    description: "Front-end의 화면 구성부터 Back-end의 API 통신 및 DB 구조까지, 앱 서비스의 전체 동작 원리를 파악합니다.",
    icon: "fa-solid fa-layer-group"
  },
  {
    id: 'uiux',
    title: "UI/UX 설계 역량",
    description: "사용자 저니 맵을 분석하여 가장 직관적인 동선을 설계하고, 디자인 시스템에 기반한 인터랙티브 UI를 구현합니다.",
    icon: "fa-solid fa-wand-magic-sparkles"
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'edu-app',
    title: "스마트 러닝 매니저 (Edu-Flow)",
    category: "교육",
    problem: "교육 자료가 파편화되어 있어 학습자가 진도 관리에 어려움을 겪고 정보 접근이 비효율적임",
    thinking: "AI가 학습 자료를 요약해주고, 개인화된 알림을 통해 학습 흐름을 끊기지 않게 유도하면 어떨까?",
    solution: "Kivy 기반의 통합 학습 관리 앱. AI API를 연동하여 학습 요약 및 퀴즈 자동 생성 기능 구현.",
    flow: ["학습 자료 업로드", "AI 요약 생성", "개별 학습 스케줄링", "푸시 알림 및 대시보드 확인"],
    tags: ["AI 요약", "Kivy", "Python", "UX Optimization"]
  },
  {
    id: 'insure-app',
    title: "이지-인슈어 (Easy Claims)",
    category: "보험/금융",
    problem: "보험금 청구 절차가 복잡하고 용어가 어려워 중장년층 사용자가 디지털 환경에서 소외됨",
    thinking: "복잡한 서류 사진을 찍기만 하면 AI가 데이터를 추출하고, 대화형 인터페이스로 청구를 도와준다면?",
    solution: "OCR 기술과 챗봇 UI를 결합한 간편 보험금 청구 가이드 앱. 시인성을 고려한 High-Contrast UI 적용.",
    flow: ["서류 사진 촬영", "데이터 자동 추출/확인", "대화형 질의응답", "청구 완료 및 진행 추적"],
    tags: ["OCR", "Chatbot UI", "Accessibility", "Fintech"]
  },
  {
    id: 'life-app',
    title: "데일리 루틴 솔버 (Routine+)",
    category: "생활/라이프",
    problem: "반복되는 일상 속 루틴 관리가 작심삼일로 끝나는 경우가 많으며 동기부여 요소가 부족함",
    thinking: "단순 체크리스트가 아니라, 사용자의 행동 패턴을 분석해 최적의 시간을 AI가 추천해주면 어떨까?",
    solution: "사용자 습관 분석 기반 지능형 루틴 추천 앱. 게임화(Gamification) 요소를 도입한 인터랙티브 UI.",
    flow: ["기존 루틴 분석", "AI 시간대 최적화 제안", "수행 확인 및 보상", "주간 성과 리포트"],
    tags: ["Data Analytics", "Gamification", "Pattern Matching"]
  }
];

export const STRENGTHS: Strength[] = [
  {
    id: 's1',
    title: "목적 지향적 기술관",
    description: "기술을 과시하기보다 '어떤 문제를 해결할 수 있는가'를 가장 먼저 묻습니다.",
    icon: "fa-solid fa-bullseye"
  },
  {
    id: 's2',
    title: "사용자 중심 사고",
    description: "항상 실사용자의 입장에서 버튼 하나, 문구 하나가 줄 수 있는 경험의 무게를 생각합니다.",
    icon: "fa-solid fa-users"
  },
  {
    id: 's3',
    title: "빠른 기술 습득력",
    description: "매일 쏟아지는 최신 AI 도구와 개발 라이브러리를 빠르게 학습하고 실무에 즉시 적용합니다.",
    icon: "fa-solid fa-bolt"
  },
  {
    id: 's4',
    title: "실행 중심의 태도",
    description: "완벽한 기획보다 빠른 프로토타입과 반복적인 피드백 수용을 통해 서비스를 개선합니다.",
    icon: "fa-solid fa-forward-step"
  }
];

export const VISION = {
  title: "실용적인 앱 크리에이터로의 여정",
  message: "저의 목표는 단순히 코드를 작성하는 것이 아닙니다. 교육, 보험, 생활 등 우리 삶의 밀접한 영역에서 누구나 쉽게 혜택을 누릴 수 있는 '진짜 앱'을 직접 만드는 것입니다. AI의 강력한 연산 능력과 인간 중심의 따뜻한 디자인을 결합하여, 세상에 꼭 필요한 솔루션을 제공하는 개발자로 성장하겠습니다."
};
