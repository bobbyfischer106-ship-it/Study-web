import { authService } from "./authService";

export type QuizResult = {
  id: string;
  userId?: string;
  date: number;
  subject: string;
  chapter?: string;
  score: number;
  totalQuestions: number;
  mode: string; // 'practice', 'mock', 'jsc'
  level?: string;
};

const STORAGE_KEY = 'quiz_history';

export const progressService = {
  saveQuizResult: (result: Omit<QuizResult, 'id' | 'date' | 'userId'>) => {
    const user = authService.getCurrentUser();
    const history = progressService.getRawHistory();
    const newResult: QuizResult = {
      ...result,
      id: crypto.randomUUID(),
      userId: user?.id,
      date: Date.now(),
    };
    history.push(newResult);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    return newResult;
  },

  getRawHistory: (): QuizResult[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  getQuizHistory: (): QuizResult[] => {
    const user = authService.getCurrentUser();
    const history = progressService.getRawHistory();
    // If logged in, only show user's stats. If not, show guest stats (where userId is undefined)
    return history.filter(r => r.userId === user?.id);
  },

  getSubjectStats: (subject: string) => {
    const history = progressService.getQuizHistory();
    const subjectTests = history.filter(r => r.subject === subject);
    
    if (subjectTests.length === 0) return null;

    const totalScore = subjectTests.reduce((acc, curr) => acc + curr.score, 0);
    const totalQuestions = subjectTests.reduce((acc, curr) => acc + curr.totalQuestions, 0);
    
    return {
      testsTaken: subjectTests.length,
      averageScore: (totalScore / totalQuestions) * 100,
      lastTestDate: Math.max(...subjectTests.map(r => r.date))
    };
  },

  getAllStats: () => {
    const history = progressService.getQuizHistory();
    const totalTests = history.length;
    if (totalTests === 0) return null;

    const totalScore = history.reduce((acc, curr) => acc + curr.score, 0);
    const totalQuestions = history.reduce((acc, curr) => acc + curr.totalQuestions, 0);

    // Group by subject and chapter
    const subjectStats: Record<string, { total: number, score: number, count: number }> = {};
    const chapterStats: Record<string, { total: number, score: number, count: number, subject: string, chapter: string }> = {};
    
    history.forEach(test => {
      // Subject stats
      if (!subjectStats[test.subject]) {
        subjectStats[test.subject] = { total: 0, score: 0, count: 0 };
      }
      subjectStats[test.subject].total += test.totalQuestions;
      subjectStats[test.subject].score += test.score;
      subjectStats[test.subject].count += 1;

      // Chapter stats
      if (test.chapter) {
        const key = `${test.subject}-${test.chapter}`;
        if (!chapterStats[key]) {
          chapterStats[key] = { total: 0, score: 0, count: 0, subject: test.subject, chapter: test.chapter };
        }
        chapterStats[key].total += test.totalQuestions;
        chapterStats[key].score += test.score;
        chapterStats[key].count += 1;
      }
    });

    // Identify strong/weak areas (Subjects)
    const areas = Object.entries(subjectStats).map(([subject, stats]) => ({
      subject,
      percentage: (stats.score / stats.total) * 100,
      testsTaken: stats.count
    }));

    // Identify weak chapters (Chapters with < 60% score)
    const weakChapters = Object.values(chapterStats)
      .map(stats => ({
        subject: stats.subject,
        chapter: stats.chapter,
        percentage: (stats.score / stats.total) * 100,
        testsTaken: stats.count
      }))
      .filter(c => c.percentage < 60)
      .sort((a, b) => a.percentage - b.percentage);

    return {
      totalTests,
      averagePercentage: (totalScore / totalQuestions) * 100,
      subjectPerformance: areas.sort((a, b) => b.percentage - a.percentage),
      weakChapters
    };
  }
};
