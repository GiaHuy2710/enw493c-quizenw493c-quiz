import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import type { Deck, Subject } from '../types/quiz';

interface HomeViewProps {
  subjects: Subject[];
  answersByDeck: Record<string, Record<string, string[]>>;
  bookmarksByDeck: Record<string, string[]>;
  activeDeckId: string;
  onSelectDeckToConfigure: (subject: Subject, deck: Deck) => void;
  onResumeActiveQuiz: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  subjects,
  answersByDeck,
  bookmarksByDeck,
  activeDeckId,
  onSelectDeckToConfigure,
  onResumeActiveQuiz,
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id ?? '');

  const activeSubject =
    subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];

  const getDeckStats = (deck: Deck) => {
    const deckAnswers = answersByDeck[deck.id] ?? {};
    const deckBookmarks = bookmarksByDeck[deck.id] ?? [];
    let answered = 0;
    let wrong = 0;
    let correct = 0;

    for (const q of deck.questions) {
      const sel = deckAnswers[q.id] ?? [];
      if (sel.length > 0) {
        answered += 1;
        const isOk =
          sel.length === q.correctIds.length &&
          q.correctIds.every((id) => sel.includes(id));
        if (isOk) correct += 1;
        else wrong += 1;
      }
    }

    const pct =
      deck.totalQuestions > 0
        ? Math.round((answered / deck.totalQuestions) * 100)
        : 0;

    return {
      answered,
      correct,
      wrong,
      bookmarked: deckBookmarks.length,
      pct,
    };
  };

  return (
    <div className="animate-fade-in" style={{ flex: 1 }}>
      {/* Top Navbar */}
      <header className="topbar">
        <div className="topbar-left">
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 6px 18px rgba(6, 182, 212, 0.35)',
            }}
          >
            <GraduationCap size={20} />
          </div>
          <div>
            <div className="font-display" style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>
              QuizNova
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
              Ôn thi trắc nghiệm thông minh · SP26
            </div>
          </div>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            onClick={onResumeActiveQuiz}
            className="pill-btn primary"
          >
            <Play size={14} fill="currentColor" />
            <span>Tiếp tục làm bài</span>
          </button>
        </div>
      </header>

      <main
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '28px 20px 48px',
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {/* Hero Banner */}
        <section
          style={{
            borderRadius: 20,
            padding: '24px 26px',
            background:
              'linear-gradient(135deg, rgba(14, 165, 233, 0.16), rgba(6, 182, 212, 0.08))',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div className="badge badge-blue" style={{ marginBottom: 10 }}>
              <Sparkles size={13} />
              <span>Học kỳ Spring 2026</span>
            </div>
            <h1 className="font-display" style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>
              Chọn môn học & bộ đề ôn tập
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Theo dõi tiến độ từng bộ đề, luyện tập với giải thích AI song ngữ EN ↔ VI, hoặc thi thử bấm giờ.
            </p>
          </div>

          <button
            type="button"
            onClick={onResumeActiveQuiz}
            className="pill-btn"
            style={{
              padding: '11px 18px',
              background: 'var(--bg-surface)',
              borderColor: 'rgba(56, 189, 248, 0.45)',
              color: '#7dd3fc',
              fontWeight: 600,
            }}
          >
            <span>Mở lại câu đang làm</span>
            <ArrowRight size={16} />
          </button>
        </section>

        {/* Step 1: Subject List */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Layers size={18} style={{ color: '#38bdf8' }} />
            <h2 className="font-display" style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
              Danh sách môn học
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 14,
            }}
          >
            {subjects.map((subject) => {
              const isSelected = subject.id === activeSubject?.id;
              const totalQ = subject.decks.reduce((s, d) => s + d.totalQuestions, 0);
              const totalAnswered = subject.decks.reduce(
                (s, d) => s + getDeckStats(d).answered,
                0
              );
              const subjectPct = totalQ > 0 ? Math.round((totalAnswered / totalQ) * 100) : 0;

              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => setSelectedSubjectId(subject.id)}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: 10,
                    padding: 18,
                    borderRadius: 16,
                    background: isSelected ? 'rgba(56, 189, 248, 0.12)' : 'var(--bg-card)',
                    border: isSelected
                      ? '1.5px solid rgba(56, 189, 248, 0.65)'
                      : '1.5px solid var(--border-subtle)',
                    textAlign: 'left',
                    transition: 'all 0.16s ease',
                  }}
                >
                  <div
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        padding: '4px 10px',
                        borderRadius: 8,
                        background: `${subject.accentColor}20`,
                        color: subject.accentColor,
                        fontSize: 13,
                        fontWeight: 700,
                      }}
                    >
                      {subject.code}
                    </span>
                    <span className="badge badge-slate font-mono">{subject.semester}</span>
                  </div>

                  <div>
                    <div className="font-display" style={{ fontSize: 16, fontWeight: 700, color: '#f8fafc' }}>
                      {subject.name}
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontSize: 12.5,
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                      }}
                    >
                      {subject.description}
                    </div>
                  </div>

                  <div style={{ width: '100%', marginTop: 4 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 12,
                        color: 'var(--text-secondary)',
                        marginBottom: 6,
                      }}
                    >
                      <span>{subject.decks.length} bộ đề · {totalQ} câu</span>
                      <span className="font-mono" style={{ color: '#7dd3fc', fontWeight: 600 }}>
                        {subjectPct}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        borderRadius: 999,
                        background: 'rgba(148, 163, 184, 0.16)',
                        overflow: 'hidden',
                      }}
                    >
                      <div
                        style={{
                          width: `${subjectPct}%`,
                          height: '100%',
                          background: `linear-gradient(90deg, ${subject.accentColor}, #06b6d4)`,
                          borderRadius: 999,
                          transition: 'width 0.3s ease',
                        }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Deck List for Selected Subject */}
        {activeSubject && (
          <section>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 14,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <BookOpen size={18} style={{ color: '#06b6d4' }} />
                <h2 className="font-display" style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
                  Danh sách đề – {activeSubject.code}
                </h2>
              </div>
              <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {activeSubject.decks.length} bộ đề khả dụng
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {activeSubject.decks.map((deck) => {
                const stats = getDeckStats(deck);
                const isActive = deck.id === activeDeckId;

                return (
                  <div
                    key={deck.id}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 18,
                      padding: 20,
                      borderRadius: 16,
                      background: 'var(--bg-card)',
                      border: isActive
                        ? '1px solid rgba(56, 189, 248, 0.4)'
                        : '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
                        <span className="badge badge-blue font-mono">{activeSubject.code}</span>
                        <span className="badge badge-slate font-mono">
                          {deck.totalQuestions} câu
                        </span>
                        <span className="badge badge-slate font-mono">
                          <Clock size={12} /> {deck.durationMinutes} phút
                        </span>
                        {stats.wrong > 0 && (
                          <span className="badge badge-red font-mono">
                            <RotateCcw size={12} /> {stats.wrong} câu sai
                          </span>
                        )}
                        {stats.bookmarked > 0 && (
                          <span className="badge badge-amber font-mono">
                            <Bookmark size={12} /> {stats.bookmarked} đánh dấu
                          </span>
                        )}
                      </div>

                      <h3 className="font-display" style={{ margin: 0, fontSize: 16.5, fontWeight: 700, color: '#f8fafc' }}>
                        {deck.title}
                      </h3>

                      <div style={{ marginTop: 12, maxWidth: 460 }}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: 12.5,
                            color: 'var(--text-secondary)',
                            marginBottom: 6,
                          }}
                        >
                          <span>
                            Tiến độ: <strong style={{ color: '#f1f5f9' }}>{stats.answered}/{deck.totalQuestions}</strong> câu
                            {stats.correct > 0 && (
                              <span style={{ color: '#86efac', marginLeft: 8 }}>
                                · <CheckCircle2 size={12} style={{ verticalAlign: '-2px' }} /> {stats.correct} đúng
                              </span>
                            )}
                          </span>
                          <span className="font-mono" style={{ color: '#7dd3fc', fontWeight: 700 }}>
                            {stats.pct}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: 7,
                            borderRadius: 999,
                            background: 'rgba(148, 163, 184, 0.16)',
                            overflow: 'hidden',
                          }}
                        >
                          <div
                            style={{
                              width: `${stats.pct}%`,
                              height: '100%',
                              background: 'linear-gradient(90deg, #38bdf8, #22c55e)',
                              borderRadius: 999,
                              transition: 'width 0.3s ease',
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <button
                        type="button"
                        onClick={() => onSelectDeckToConfigure(activeSubject, deck)}
                        className="pill-btn primary"
                        style={{ padding: '10px 18px', fontSize: 13.5 }}
                      >
                        <Play size={15} fill="currentColor" />
                        <span>Chọn chế độ học</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
