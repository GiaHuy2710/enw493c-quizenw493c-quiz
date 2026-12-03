import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Home as HomeIcon,
  MessageSquare,
  SlidersHorizontal,
} from 'lucide-react';
import {
  INITIAL_ANSWERS_BY_DECK,
  INITIAL_BOOKMARKS_BY_DECK,
  SUBJECTS,
} from './data/mockData';
import type {
  CommentItem,
  Deck,
  ExamResult,
  Language,
  OptionItem,
  Question,
  QuizSettings,
  StudyMode,
  Subject,
} from './types/quiz';
import { TopBar } from './components/TopBar';
import { QuestionCard } from './components/QuestionCard';
import { RightPanel } from './components/RightPanel';
import { QuestionGridDrawer } from './components/QuestionGridDrawer';
import { ReportModal } from './components/ReportModal';
import { ModeSelectorModal } from './components/ModeSelectorModal';
import { HomeView } from './components/HomeView';
import { ResultView } from './components/ResultView';

type AppView = 'quiz' | 'home' | 'result';

const LABELS = ['A', 'B', 'C', 'D'];

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const STORAGE_KEY = 'enw_quiz_state_v1';

interface SavedQuizState {
  view: AppView;
  activeSubjectId: string;
  activeDeckId: string;
  mode: StudyMode;
  settings: QuizSettings;
  sessionQuestionIds: string[];
  currentIndex: number;
  answersByDeck: Record<string, Record<string, string[]>>;
  bookmarksByDeck: Record<string, string[]>;
  examAnswers: Record<string, string[]>;
  elapsedSeconds: number;
  examRemainingSeconds: number | null;
  lastResult: ExamResult | null;
}

function loadSavedState(): SavedQuizState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SavedQuizState;
  } catch {
    return null;
  }
}

const MODE_LABELS: Record<StudyMode, string> = {
  practice: 'Luyện tập',
  exam: 'Thi thử',
  'review-wrong': 'Ôn lại câu sai',
  bookmarked: 'Đánh dấu câu',
};

export function App() {
  const saved = useMemo(() => loadSavedState(), []);
  const defaultSubject =
    SUBJECTS.find((s) => s.id === saved?.activeSubjectId) ?? SUBJECTS[0];
  const defaultDeck =
    defaultSubject.decks.find((d) => d.id === saved?.activeDeckId) ??
    defaultSubject.decks[0];

  const initialSessionQuestions = useMemo(() => {
    if (saved?.sessionQuestionIds?.length) {
      const byId = new Map(defaultDeck.questions.map((q) => [q.id, q]));
      const restored = saved.sessionQuestionIds
        .map((id) => byId.get(id))
        .filter((q): q is Question => Boolean(q));
      if (restored.length > 0) return restored;
    }
    return defaultDeck.questions;
  }, [defaultDeck, saved]);

  const [view, setView] = useState<AppView>(() => {
    if (saved?.view === 'result' && !saved.lastResult) return 'home';
    return saved?.view ?? 'home';
  });
  const [activeSubject, setActiveSubject] = useState<Subject>(defaultSubject);
  const [activeDeck, setActiveDeck] = useState<Deck>(defaultDeck);
  const [mode, setMode] = useState<StudyMode>(saved?.mode ?? 'practice');
  const [settings, setSettings] = useState<QuizSettings>(
    saved?.settings ?? {
      shuffleQuestions: false,
      shuffleOptions: false,
    }
  );

  // Session questions & shuffled option order per question
  const [sessionQuestions, setSessionQuestions] = useState<Question[]>(
    initialSessionQuestions
  );
  const [optionOrderMap, setOptionOrderMap] = useState<Record<string, OptionItem[]>>({});
  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const idx = saved?.currentIndex ?? 0;
    return Math.max(0, Math.min(initialSessionQuestions.length - 1, idx));
  });

  // Persistent per-deck answers & bookmarks
  const [answersByDeck, setAnswersByDeck] = useState<Record<string, Record<string, string[]>>>(
    saved?.answersByDeck ?? INITIAL_ANSWERS_BY_DECK
  );
  const [bookmarksByDeck, setBookmarksByDeck] = useState<Record<string, string[]>>(
    saved?.bookmarksByDeck ?? INITIAL_BOOKMARKS_BY_DECK
  );

  // Exam-only temporary answers so exam doesn't overwrite practice history unless desired
  const [examAnswers, setExamAnswers] = useState<Record<string, string[]>>(
    saved?.examAnswers ?? {}
  );

  // Interactive Poll & Comments state
  const [pollVotesByQuestion, setPollVotesByQuestion] = useState<
    Record<string, Record<string, number>>
  >(() => {
    const init: Record<string, Record<string, number>> = {};
    for (const s of SUBJECTS) {
      for (const d of s.decks) {
        for (const q of d.questions) {
          init[q.id] = { ...q.pollVotes };
        }
      }
    }
    return init;
  });
  const [userVoteByQuestion, setUserVoteByQuestion] = useState<Record<string, string>>({});
  const [commentsByQuestion, setCommentsByQuestion] = useState<
    Record<string, CommentItem[]>
  >(() => {
    const init: Record<string, CommentItem[]> = {};
    for (const s of SUBJECTS) {
      for (const d of s.decks) {
        for (const q of d.questions) {
          init[q.id] = [...q.comments];
        }
      }
    }
    return init;
  });

  // UI controls
  const [language, setLanguage] = useState<Language>('en');
  const [zoom, setZoom] = useState<number>(100);
  const [showRightPanel, setShowRightPanel] = useState<boolean>(true);
  const [mobileTab, setMobileTab] = useState<'question' | 'discussion'>('question');
  const [isGridOpen, setIsGridOpen] = useState<boolean>(false);
  const [isReportOpen, setIsReportOpen] = useState<boolean>(false);

  // Mode selector modal state
  const [modeModalTarget, setModeModalTarget] = useState<{
    subject: Subject;
    deck: Deck;
  } | null>(null);

  // Timers
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(saved?.elapsedSeconds ?? 0);
  const [examRemainingSeconds, setExamRemainingSeconds] = useState<number | null>(
    saved?.examRemainingSeconds ?? null
  );

  // Last result
  const [lastResult, setLastResult] = useState<ExamResult | null>(saved?.lastResult ?? null);

  // Persist progress across F5 reloads
  useEffect(() => {
    try {
      const payload: SavedQuizState = {
        view,
        activeSubjectId: activeSubject.id,
        activeDeckId: activeDeck.id,
        mode,
        settings,
        sessionQuestionIds: sessionQuestions.map((q) => q.id),
        currentIndex,
        answersByDeck,
        bookmarksByDeck,
        examAnswers,
        elapsedSeconds,
        examRemainingSeconds,
        lastResult,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota/private-mode storage errors
    }
  }, [
    view,
    activeSubject.id,
    activeDeck.id,
    mode,
    settings,
    sessionQuestions,
    currentIndex,
    answersByDeck,
    bookmarksByDeck,
    examAnswers,
    elapsedSeconds,
    examRemainingSeconds,
    lastResult,
  ]);

  const currentAnswers = useMemo(() => {
    if (mode === 'exam') return examAnswers;
    return answersByDeck[activeDeck.id] ?? {};
  }, [mode, examAnswers, answersByDeck, activeDeck.id]);

  const currentBookmarks = useMemo(
    () => bookmarksByDeck[activeDeck.id] ?? [],
    [bookmarksByDeck, activeDeck.id]
  );

  const currentQuestion = sessionQuestions[currentIndex] ?? sessionQuestions[0];

  const displayOptions = useMemo(() => {
    if (!currentQuestion) return [];
    const ordered = optionOrderMap[currentQuestion.id] ?? currentQuestion.options;
    return ordered.map((opt, idx) => ({
      label: LABELS[idx] ?? String(idx + 1),
      option: opt,
    }));
  }, [currentQuestion, optionOrderMap]);

  // Helper to compute wrong IDs for a deck
  const getWrongIdsForDeck = useCallback(
    (deck: Deck) => {
      const deckAns = answersByDeck[deck.id] ?? {};
      return deck.questions
        .filter((q) => {
          const sel = deckAns[q.id] ?? [];
          if (sel.length === 0) return false;
          return !(
            sel.length === q.correctIds.length &&
            q.correctIds.every((id) => sel.includes(id))
          );
        })
        .map((q) => q.id);
    },
    [answersByDeck]
  );

  // Start a quiz session with chosen mode & settings
  const startSession = useCallback(
    (
      subject: Subject,
      deck: Deck,
      chosenMode: StudyMode,
      chosenSettings: QuizSettings,
      overrideQuestionIds?: string[]
    ) => {
      let pool = [...deck.questions];

      if (overrideQuestionIds && overrideQuestionIds.length > 0) {
        pool = pool.filter((q) => overrideQuestionIds.includes(q.id));
      } else if (chosenMode === 'review-wrong') {
        const wrongIds = getWrongIdsForDeck(deck);
        pool = pool.filter((q) => wrongIds.includes(q.id));
      } else if (chosenMode === 'bookmarked') {
        const bmIds = bookmarksByDeck[deck.id] ?? [];
        pool = pool.filter((q) => bmIds.includes(q.id));
      }

      if (pool.length === 0) {
        pool = [...deck.questions];
      }

      if (chosenSettings.shuffleQuestions) {
        pool = shuffleArray(pool);
      }

      const newOptionMap: Record<string, OptionItem[]> = {};
      if (chosenSettings.shuffleOptions) {
        for (const q of pool) {
          newOptionMap[q.id] = shuffleArray(q.options);
        }
      }

      setActiveSubject(subject);
      setActiveDeck(deck);
      setMode(chosenMode);
      setSettings(chosenSettings);
      setSessionQuestions(pool);
      setOptionOrderMap(newOptionMap);
      setCurrentIndex(0);
      setElapsedSeconds(0);
      setMobileTab('question');

      if (chosenMode === 'exam') {
        setExamAnswers({});
        setExamRemainingSeconds(deck.durationMinutes * 60);
      } else {
        setExamRemainingSeconds(null);
      }

      setModeModalTarget(null);
      setView('quiz');
    },
    [bookmarksByDeck, getWrongIdsForDeck]
  );

  const handleRetryAll = useCallback(() => {
    setAnswersByDeck((prev) => {
      const next = { ...prev };
      delete next[activeDeck.id];
      return next;
    });
    setExamAnswers({});
    setLastResult(null);
    startSession(activeSubject, activeDeck, mode, settings);
  }, [activeDeck, activeSubject, mode, settings, startSession]);

  const handleFinishAndShowResult = useCallback(() => {
    const snapshot = { ...currentAnswers };
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;
    const wrongQuestionIds: string[] = [];

    for (const q of sessionQuestions) {
      const sel = snapshot[q.id] ?? [];
      if (sel.length === 0) {
        unansweredCount += 1;
      } else {
        const isCorrect =
          sel.length === q.correctIds.length &&
          q.correctIds.every((id) => sel.includes(id));
        if (isCorrect) {
          correctCount += 1;
        } else {
          wrongCount += 1;
          wrongQuestionIds.push(q.id);
        }
      }
    }

    const total = sessionQuestions.length;
    const scoreTenScale = total > 0 ? (correctCount / total) * 10 : 0;

    // Also persist exam answers into deck history so "Ôn lại câu sai" works right after!
    if (mode === 'exam') {
      setAnswersByDeck((prev) => ({
        ...prev,
        [activeDeck.id]: {
          ...(prev[activeDeck.id] ?? {}),
          ...snapshot,
        },
      }));
    }

    setLastResult({
      deckId: activeDeck.id,
      deckTitle: activeDeck.title,
      subjectCode: activeSubject.code,
      mode,
      totalQuestions: total,
      correctCount,
      wrongCount,
      unansweredCount,
      scoreTenScale,
      elapsedSeconds,
      wrongQuestionIds,
      answersSnapshot: snapshot,
    });
    setView('result');
  }, [
    activeDeck.id,
    activeDeck.title,
    activeSubject.code,
    currentAnswers,
    elapsedSeconds,
    mode,
    sessionQuestions,
  ]);

  // Timer tick
  useEffect(() => {
    if (view !== 'quiz') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
      if (mode === 'exam') {
        setExamRemainingSeconds((rem) => {
          if (rem === null) return null;
          if (rem <= 1) {
            return 0;
          }
          return rem - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [view, mode]);

  // Auto-submit when exam timer hits 0
  useEffect(() => {
    if (view === 'quiz' && mode === 'exam' && examRemainingSeconds === 0) {
      handleFinishAndShowResult();
    }
  }, [view, mode, examRemainingSeconds, handleFinishAndShowResult]);

  // Option selection handler
  const handleSelectOption = useCallback(
    (originalOptionId: string) => {
      if (!currentQuestion) return;

      const updateFn = (prevMap: Record<string, string[]>) => {
        const existing = prevMap[currentQuestion.id] ?? [];
        let next: string[];
        if (currentQuestion.type === 'single') {
          next = [originalOptionId];
        } else {
          if (existing.includes(originalOptionId)) {
            next = existing.filter((id) => id !== originalOptionId);
          } else {
            next = [...existing, originalOptionId];
          }
        }
        return { ...prevMap, [currentQuestion.id]: next };
      };

      if (mode === 'exam') {
        setExamAnswers(updateFn);
      } else {
        setAnswersByDeck((prev) => ({
          ...prev,
          [activeDeck.id]: updateFn(prev[activeDeck.id] ?? {}),
        }));
      }
    },
    [activeDeck.id, currentQuestion, mode]
  );

  // Toggle bookmark
  const handleToggleBookmark = useCallback(() => {
    if (!currentQuestion) return;
    setBookmarksByDeck((prev) => {
      const list = prev[activeDeck.id] ?? [];
      const exists = list.includes(currentQuestion.id);
      const next = exists
        ? list.filter((id) => id !== currentQuestion.id)
        : [...list, currentQuestion.id];
      return { ...prev, [activeDeck.id]: next };
    });
  }, [activeDeck.id, currentQuestion]);

  // Vote handler
  const handleVote = useCallback(
    (originalOptionId: string) => {
      if (!currentQuestion) return;
      const qId = currentQuestion.id;
      const prevVote = userVoteByQuestion[qId];
      if (prevVote === originalOptionId) return;

      setPollVotesByQuestion((prev) => {
        const currentPoll = { ...(prev[qId] ?? {}) };
        if (prevVote && currentPoll[prevVote] > 0) {
          currentPoll[prevVote] -= 1;
        }
        currentPoll[originalOptionId] = (currentPoll[originalOptionId] ?? 0) + 1;
        return { ...prev, [qId]: currentPoll };
      });
      setUserVoteByQuestion((prev) => ({ ...prev, [qId]: originalOptionId }));
    },
    [currentQuestion, userVoteByQuestion]
  );

  // Add comment
  const handleAddComment = useCallback(
    (text: string) => {
      if (!currentQuestion) return;
      const newComment: CommentItem = {
        id: `c-${Date.now()}`,
        author: 'Bạn',
        avatarInitials: 'BN',
        avatarColor: '#0284c7',
        content: text,
        createdAt: 'Vừa xong',
        likes: 0,
      };
      setCommentsByQuestion((prev) => ({
        ...prev,
        [currentQuestion.id]: [...(prev[currentQuestion.id] ?? []), newComment],
      }));
    },
    [currentQuestion]
  );

  const handleLikeComment = useCallback(
    (commentId: string) => {
      if (!currentQuestion) return;
      setCommentsByQuestion((prev) => {
        const list = prev[currentQuestion.id] ?? [];
        return {
          ...prev,
          [currentQuestion.id]: list.map((c) =>
            c.id === commentId
              ? {
                  ...c,
                  likedByMe: !c.likedByMe,
                  likes: c.likedByMe ? c.likes - 1 : c.likes + 1,
                }
              : c
          ),
        };
      });
    },
    [currentQuestion]
  );

  // Keyboard shortcuts in Quiz view
  useEffect(() => {
    if (view !== 'quiz') return;

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      if (e.key === 'Escape') {
        if (isReportOpen) setIsReportOpen(false);
        else if (isGridOpen) setIsGridOpen(false);
        else if (modeModalTarget) setModeModalTarget(null);
        else setView('home');
        return;
      }

      if (isReportOpen || isGridOpen || modeModalTarget) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(sessionQuestions.length - 1, i + 1));
      } else if (e.key.toLowerCase() === 'c' && !e.shiftKey) {
        e.preventDefault();
        setShowRightPanel((v) => !v);
      } else {
        const keyMap: Record<string, number> = {
          a: 0,
          '1': 0,
          b: 1,
          '2': 1,
          '3': 2,
          d: 3,
          '4': 3,
        };
        const lower = e.key.toLowerCase();
        if (lower === 'c' && e.shiftKey) {
          const opt = displayOptions[2];
          if (opt) handleSelectOption(opt.option.id);
          return;
        }
        if (lower in keyMap) {
          const opt = displayOptions[keyMap[lower]];
          if (opt) handleSelectOption(opt.option.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    view,
    isReportOpen,
    isGridOpen,
    modeModalTarget,
    sessionQuestions.length,
    displayOptions,
    handleSelectOption,
  ]);

  return (
    <div className="app-container">
      {view === 'home' && (
        <HomeView
          subjects={SUBJECTS}
          answersByDeck={answersByDeck}
          bookmarksByDeck={bookmarksByDeck}
          activeDeckId={activeDeck.id}
          onSelectDeckToConfigure={(subject, deck) =>
            setModeModalTarget({ subject, deck })
          }
          onResumeActiveQuiz={() => setView('quiz')}
        />
      )}

      {view === 'result' && lastResult && (
        <ResultView
          result={lastResult}
          questions={sessionQuestions}
          language={language}
          onRetryWrong={() =>
            startSession(
              activeSubject,
              activeDeck,
              'review-wrong',
              settings,
              lastResult.wrongQuestionIds
            )
          }
          onRetryAll={handleRetryAll}
          onBackHome={() => setView('home')}
        />
      )}

      {view === 'quiz' && currentQuestion && (
        <>
          <TopBar
            currentIndex={currentIndex}
            totalQuestions={sessionQuestions.length}
            questionNumber={currentQuestion.number}
            deckTitle={activeDeck.title}
            mode={mode}
            language={language}
            zoom={zoom}
            showRightPanel={showRightPanel}
            elapsedSeconds={elapsedSeconds}
            remainingSeconds={examRemainingSeconds}
            onToggleLanguage={() =>
              setLanguage((l) => (l === 'en' ? 'vi' : 'en'))
            }
            onZoomIn={() => setZoom((z) => Math.min(130, z + 10))}
            onZoomOut={() => setZoom((z) => Math.max(85, z - 10))}
            onToggleRightPanel={() => setShowRightPanel((v) => !v)}
            onOpenReport={() => setIsReportOpen(true)}
            onOpenGrid={() => setIsGridOpen(true)}
            onSubmitExam={handleFinishAndShowResult}
            onClose={() => setView('home')}
          />

          {/* Compact Sub-bar for Study Mode & Home quick access */}
          <div
            style={{
              maxWidth: 1360,
              width: '100%',
              margin: '0 auto',
              padding: '12px 20px 0',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setView('home')}
                className="pill-btn"
                style={{ padding: '5px 11px', fontSize: 12.5 }}
              >
                <HomeIcon size={13} />
                <span>Trang chủ</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setModeModalTarget({ subject: activeSubject, deck: activeDeck })
                }
                className="pill-btn active"
                style={{ padding: '5px 11px', fontSize: 12.5 }}
              >
                <SlidersHorizontal size={13} />
                <span>Chế độ: {MODE_LABELS[mode]}</span>
              </button>

              {settings.shuffleQuestions && (
                <span className="badge badge-slate">Xáo câu hỏi</span>
              )}
              {settings.shuffleOptions && (
                <span className="badge badge-slate">Xáo đáp án</span>
              )}
            </div>

            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Đã làm:{' '}
              <strong className="font-mono" style={{ color: '#7dd3fc' }}>
                {
                  sessionQuestions.filter(
                    (q) => (currentAnswers[q.id] ?? []).length > 0
                  ).length
                }
                /{sessionQuestions.length}
              </strong>
            </div>
          </div>

          {/* Mobile Tab Switcher (replaces 2nd column on small screens) */}
          <div className="mobile-only-tabs">
            <button
              type="button"
              onClick={() => setMobileTab('question')}
              className={`pill-btn ${mobileTab === 'question' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <BookOpen size={15} />
              <span>Câu hỏi</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('discussion')}
              className={`pill-btn ${mobileTab === 'discussion' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              <MessageSquare size={15} />
              <span>Đáp án & Bình luận</span>
            </button>
          </div>

          {/* 2-Column Workspace */}
          <main
            className={`quiz-workspace ${
              !showRightPanel ? 'single-column' : ''
            }`}
          >
            {/* Left Column: Question */}
            <div
              style={{
                display:
                  mobileTab === 'discussion' ? 'none' : 'block',
              }}
              className="mobile-question-pane"
            >
              <QuestionCard
                question={currentQuestion}
                displayOptions={displayOptions}
                subjectCode={activeSubject.code}
                semester={activeDeck.semester}
                mode={mode}
                language={language}
                zoom={zoom}
                selectedIds={currentAnswers[currentQuestion.id] ?? []}
                isBookmarked={currentBookmarks.includes(currentQuestion.id)}
                canGoPrev={currentIndex > 0}
                canGoNext={currentIndex < sessionQuestions.length - 1}
                onSelectOption={handleSelectOption}
                onToggleBookmark={handleToggleBookmark}
                onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                onNext={() =>
                  setCurrentIndex((i) =>
                    Math.min(sessionQuestions.length - 1, i + 1)
                  )
                }
                onFinish={handleFinishAndShowResult}
                onRetryAll={handleRetryAll}
              />
            </div>

            {/* Right Column: Desktop */}
            {showRightPanel && (
              <div className="desktop-right-panel">
                <RightPanel
                  question={currentQuestion}
                  displayOptions={displayOptions}
                  language={language}
                  mode={mode}
                  userVoteId={userVoteByQuestion[currentQuestion.id]}
                  comments={commentsByQuestion[currentQuestion.id] ?? []}
                  pollVotes={
                    pollVotesByQuestion[currentQuestion.id] ??
                    currentQuestion.pollVotes
                  }
                  onVote={handleVote}
                  onAddComment={handleAddComment}
                  onLikeComment={handleLikeComment}
                />
              </div>
            )}

            {/* Mobile Discussion Tab Content */}
            {mobileTab === 'discussion' && (
              <div className="animate-fade-in">
                <RightPanel
                  question={currentQuestion}
                  displayOptions={displayOptions}
                  language={language}
                  mode={mode}
                  userVoteId={userVoteByQuestion[currentQuestion.id]}
                  comments={commentsByQuestion[currentQuestion.id] ?? []}
                  pollVotes={
                    pollVotesByQuestion[currentQuestion.id] ??
                    currentQuestion.pollVotes
                  }
                  onVote={handleVote}
                  onAddComment={handleAddComment}
                  onLikeComment={handleLikeComment}
                />
              </div>
            )}
          </main>

          {/* Question Navigator Grid 1-30 */}
          <QuestionGridDrawer
            isOpen={isGridOpen}
            questions={sessionQuestions}
            currentIndex={currentIndex}
            answers={currentAnswers}
            bookmarks={currentBookmarks}
            mode={mode}
            onSelectIndex={setCurrentIndex}
            onClose={() => setIsGridOpen(false)}
          />

          {/* Report Modal */}
          <ReportModal
            isOpen={isReportOpen}
            questionNumber={currentQuestion.number}
            onClose={() => setIsReportOpen(false)}
          />
        </>
      )}

      {/* Mode Selector Modal */}
      <ModeSelectorModal
        isOpen={Boolean(modeModalTarget)}
        deck={modeModalTarget?.deck ?? null}
        subjectCode={modeModalTarget?.subject.code ?? ''}
        wrongCount={
          modeModalTarget ? getWrongIdsForDeck(modeModalTarget.deck).length : 0
        }
        bookmarkedCount={
          modeModalTarget
            ? (bookmarksByDeck[modeModalTarget.deck.id] ?? []).length
            : 0
        }
        initialMode={mode}
        initialSettings={settings}
        onStart={(chosenMode, chosenSettings) => {
          if (!modeModalTarget) return;
          startSession(
            modeModalTarget.subject,
            modeModalTarget.deck,
            chosenMode,
            chosenSettings
          );
        }}
        onClose={() => setModeModalTarget(null)}
      />
    </div>
  );
}

export default App;
