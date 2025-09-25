import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'zh' | 'ru' | 'ky' | 'kk' | 'uz' | 'tg' | 'tk' | 'tr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    dashboard: 'Dashboard',
    tutorials: 'Tutorials',
    simulations: 'Simulations',
    quizzes: 'Quizzes',
    community: 'Community',
    progress: 'Progress',
    
    // Levels
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    
    // Common
    start: 'Start',
    continue: 'Continue',
    complete: 'Complete',
    locked: 'Locked',
    points: 'Points',
    badge: 'Badge',
    level: 'Level',
    
    // Dashboard
    welcome: 'Welcome to RoboLearn',
    subtitle: 'Master robotics through interactive learning',
    learningPath: 'Learning Path',
    recentActivity: 'Recent Activity',
    achievements: 'Achievements',
    
    // Badges
    firstSteps: 'First Steps',
    quickLearner: 'Quick Learner',
    problemSolver: 'Problem Solver',
    roboticsExpert: 'Robotics Expert',
  },
  zh: {
    dashboard: '仪表板',
    tutorials: '教程',
    simulations: '模拟',
    quizzes: '测验',
    community: '社区',
    progress: '进度',
    beginner: '初学者',
    intermediate: '中级',
    advanced: '高级',
    start: '开始',
    continue: '继续',
    complete: '完成',
    locked: '锁定',
    points: '积分',
    badge: '徽章',
    level: '等级',
    welcome: '欢迎来到机器人学习',
    subtitle: '通过互动学习掌握机器人技术',
    learningPath: '学习路径',
    recentActivity: '最近活动',
    achievements: '成就',
    firstSteps: '第一步',
    quickLearner: '快速学习者',
    problemSolver: '问题解决者',
    roboticsExpert: '机器人专家',
  },
  ru: {
    dashboard: 'Панель управления',
    tutorials: 'Уроки',
    simulations: 'Симуляции',
    quizzes: 'Тесты',
    community: 'Сообщество',
    progress: 'Прогресс',
    beginner: 'Начинающий',
    intermediate: 'Средний',
    advanced: 'Продвинутый',
    start: 'Начать',
    continue: 'Продолжить',
    complete: 'Завершить',
    locked: 'Заблокировано',
    points: 'Очки',
    badge: 'Значок',
    level: 'Уровень',
    welcome: 'Добро пожаловать в RoboLearn',
    subtitle: 'Изучайте робототехнику через интерактивное обучение',
    learningPath: 'Путь обучения',
    recentActivity: 'Недавняя активность',
    achievements: 'Достижения',
    firstSteps: 'Первые шаги',
    quickLearner: 'Быстро обучающийся',
    problemSolver: 'Решатель проблем',
    roboticsExpert: 'Эксперт по робототехнике',
  },
  // Add other languages with key translations
  ky: {
    dashboard: 'Башкаруу панели',
    tutorials: 'Сабактар',
    simulations: 'Симуляциялар',
    quizzes: 'Тесттер',
    community: 'Жамаат',
    progress: 'Прогресс',
    beginner: 'Баштоочу',
    intermediate: 'Орточо',
    advanced: 'Алдыңкы',
    start: 'Баштоо',
    continue: 'Улантуу',
    complete: 'Бүтүрүү',
    welcome: 'RoboLearn\'ге кош келиңиз',
    subtitle: 'Интерактивдүү үйрөнүү аркылуу робототехниканы үйрөнүңүз',
  },
  kk: {
    dashboard: 'Басқару панелі',
    tutorials: 'Сабақтар',
    simulations: 'Симуляциялар',
    quizzes: 'Тесттер',
    community: 'Қоғамдастық',
    progress: 'Прогресс',
    beginner: 'Бастаушы',
    intermediate: 'Орташа',
    advanced: 'Жетілген',
    start: 'Бастау',
    continue: 'Жалғастыру',
    complete: 'Аяқтау',
    welcome: 'RoboLearn-ге қош келдіңіз',
    subtitle: 'Интерактивті оқыту арқылы робототехниканы үйреніңіз',
  },
  uz: {
    dashboard: 'Boshqaruv paneli',
    tutorials: 'Darslar',
    simulations: 'Simulyatsiyalar',
    quizzes: 'Testlar',
    community: 'Jamiyat',
    progress: 'Progress',
    beginner: 'Boshlang\'ich',
    intermediate: 'O\'rta',
    advanced: 'Yuqori',
    start: 'Boshlash',
    continue: 'Davom etish',
    complete: 'Tugatish',
    welcome: 'RoboLearn\'ga xush kelibsiz',
    subtitle: 'Interaktiv o\'rganish orqali robototexnikani o\'rganing',
  },
  tg: {
    dashboard: 'Панели идора',
    tutorials: 'Дарсҳо',
    simulations: 'Шабеҳсозиҳо',
    quizzes: 'Озмунҳо',
    community: 'Ҷомеа',
    progress: 'Пешравӣ',
    beginner: 'Муптадӣ',
    intermediate: 'Миёна',
    advanced: 'Пешрафта',
    start: 'Оғоз кардан',
    continue: 'Идома додан',
    complete: 'Анҷом додан',
    welcome: 'Ба RoboLearn хуш омадед',
    subtitle: 'Робототехниканы тавассути таълими интерактивӣ омӯзед',
  },
  tk: {
    dashboard: 'Dolandyryş paneli',
    tutorials: 'Sapaklar',
    simulations: 'Simulýasiýalar',
    quizzes: 'Testler',
    community: 'Jemgyýet',
    progress: 'Ösüş',
    beginner: 'Başlaýan',
    intermediate: 'Orta',
    advanced: 'Öňdebaryjy',
    start: 'Başlamak',
    continue: 'Dowam etmek',
    complete: 'Tamamlamak',
    welcome: 'RoboLearn-a hoş geldiňiz',
    subtitle: 'Interaktiw öwrenmek arkaly robotika öwreniň',
  },
  tr: {
    dashboard: 'Kontrol Paneli',
    tutorials: 'Eğitimler',
    simulations: 'Simülasyonlar',
    quizzes: 'Sınavlar',
    community: 'Topluluk',
    progress: 'İlerleme',
    beginner: 'Başlangıç',
    intermediate: 'Orta',
    advanced: 'İleri',
    start: 'Başla',
    continue: 'Devam Et',
    complete: 'Tamamla',
    locked: 'Kilitli',
    points: 'Puan',
    badge: 'Rozet',
    level: 'Seviye',
    welcome: 'RoboLearn\'e Hoş Geldiniz',
    subtitle: 'Etkileşimli öğrenme ile robotik teknolojisinde ustalaşın',
    learningPath: 'Öğrenme Yolu',
    recentActivity: 'Son Aktivite',
    achievements: 'Başarılar',
    firstSteps: 'İlk Adımlar',
    quickLearner: 'Hızlı Öğrenen',
    problemSolver: 'Problem Çözücü',
    roboticsExpert: 'Robotik Uzmanı',
  },
};

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language]?.[key as keyof typeof translations['en']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};