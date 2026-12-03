import React from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Home,
  MinusCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { ExamResult, Language, Question } from '../types/quiz';

interface ResultViewProps {
  result: ExamResult;
  questions: Question[];
  language: Language;
  onRetryWrong: () => void;
  onRetryAll: () => void;
  onBackHome: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs} giây`;
  return `${mins} phút ${secs} giây`;
}

export const ResultView: React.FC<ResultViewProps> = ({
  result,
  questions,
  language,
  onRetryWrong,
  onRetryAll,
  onBackHome,
}) => {
  const wrongQuestions = questions.filter((q) =>
    result.wrongQuestionIds.includes(q.id)
  );
  const accuracyPct =
    result.totalQuestions > 0
      ? Math.round((result.correctCount / result.totalQuestions) * 100)
      : 0;

  return (
    <div className="animate-fade-in" style={{ flex: 1 }}>
      <header className="topbar">
        <div className="topbar-left">
          <span className="badge badge-blue font-mono">{result.subjectCode}</span>
          <span className="font-display" style={{ fontWeight: 700, fontSize: 15 }}>
            Kết quả – {result.deckTitle}
          </span>
        </div>
        <div className="topbar-right">
          <button type="button" onClick={onBackHome} className="pill-btn">
            <Home size={15} />
            <span>Trang chủ</span>
          </button>
        </div>
      </header>

      <main
        style={{
          maxWidth: 960,
          margin: '0 auto',
          padding: '28px 20px 56px',
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
        }}
      >
        {/* Summary Card */}
        <section
          style={{
            borderRadius: 22,
            padding: 28,
            background:
              'linear-gradient(135deg, rgba(15, 23, 42, 0.95), rgba(21, 31, 50, 0.95))',
            border: '1px solid rgba(56, 189, 248, 0.28)',
            boxShadow: '0 20px 50px rgba(2, 6, 23, 0.45)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <div className="badge badge-teal" style={{ marginBottom: 10 }}>
                <Award size={14} />
                <span>Hoàn thành bài ôn tập</span>
              </div>
              <h1 className="font-display" style={{ margin: 0, fontSize: 26, fontWeight: 800 }}>
                Điểm số: {result.scoreTenScale.toFixed(1)} / 10
              </h1>
              <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--text-secondary)' }}>
                Tỷ lệ chính xác <strong style={{ color: '#7dd3fc' }}>{accuracyPct}%</strong> · Thời gian làm bài:{' '}
                <strong style={{ color: '#f1f5f9' }}>{formatDuration(result.elapsedSeconds)}</strong>
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <StatPill
                icon={<CheckCircle2 size={18} style={{ color: 'var(--success)' }} />}
                label="Số câu đúng"
                value={result.correctCount}
                color="#86efac"
                bg="var(--success-bg)"
                border="var(--success-border)"
              />
              <StatPill
                icon={<XCircle size={18} style={{ color: 'var(--danger)' }} />}
                label="Số câu sai"
                value={result.wrongCount}
                color="#fca5a5"
                bg="var(--danger-bg)"
                border="var(--danger-border)"
              />
              <StatPill
                icon={<MinusCircle size={18} style={{ color: '#94a3b8' }} />}
                label="Chưa làm"
                value={result.unansweredCount}
                color="#cbd5e1"
                bg="rgba(148, 163, 184, 0.12)"
                border="var(--border-subtle)"
              />
              <StatPill
                icon={<Clock size={18} style={{ color: '#38bdf8' }} />}
                label="Thời gian"
                value={`${Math.floor(result.elapsedSeconds / 60)}p ${result.elapsedSeconds % 60}s`}
                color="#7dd3fc"
                bg="rgba(56, 189, 248, 0.12)"
                border="rgba(56, 189, 248, 0.35)"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              marginTop: 24,
              paddingTop: 20,
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            {wrongQuestions.length > 0 && (
              <button
                type="button"
                onClick={onRetryWrong}
                className="pill-btn primary"
                style={{ padding: '11px 20px', fontSize: 14 }}
              >
                <RotateCcw size={16} />
                <span>Làm lại câu sai ({wrongQuestions.length})</span>
              </button>
            )}
            <button
              type="button"
              onClick={onRetryAll}
              className="pill-btn"
              style={{ padding: '11px 18px', fontSize: 14 }}
            >
              <RotateCcw size={16} />
              <span>Làm lại toàn bộ</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="pill-btn"
              style={{ padding: '11px 18px', fontSize: 14 }}
            >
              <Home size={16} />
              <span>Về trang chủ</span>
            </button>
          </div>
        </section>

        {/* Wrong Questions List */}
        <section>
          <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: 18, fontWeight: 700 }}>
            Danh sách câu làm sai ({wrongQuestions.length})
          </h2>

          {wrongQuestions.length === 0 ? (
            <div
              style={{
                padding: 28,
                borderRadius: 16,
                background: 'var(--bg-card)',
                border: '1px solid var(--success-border)',
                textAlign: 'center',
                color: '#86efac',
              }}
            >
              Tuyệt vời! Bạn không có câu nào bị sai trong lần làm bài này.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {wrongQuestions.map((q) => {
                const userSelected = result.answersSnapshot[q.id] ?? [];
                const prompt = language === 'en' ? q.promptEn : q.promptVi;
                const explanation =
                  language === 'en'
                    ? q.aiExplanationShortEn
                    : q.aiExplanationShortVi;

                return (
                  <div
                    key={q.id}
                    style={{
                      padding: 20,
                      borderRadius: 16,
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: 10,
                      }}
                    >
                      <span className="badge badge-red font-mono">Câu {q.number} · Sai</span>
                    </div>

                    <div style={{ fontSize: 15.5, fontWeight: 600, lineHeight: 1.55, marginBottom: 14 }}>
                      {prompt}
                    </div>

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: 10,
                        marginBottom: 12,
                      }}
                    >
                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'var(--danger-bg)',
                          border: '1px solid var(--danger-border)',
                          fontSize: 13,
                        }}
                      >
                        <div style={{ fontSize: 11.5, color: '#fca5a5', fontWeight: 700, marginBottom: 4 }}>
                          Bạn đã chọn:
                        </div>
                        <div style={{ color: '#f8fafc' }}>
                          {userSelected
                            .map((id) => {
                              const opt = q.options.find((o) => o.id === id);
                              return opt
                                ? `${id}. ${language === 'en' ? opt.textEn : opt.textVi}`
                                : id;
                            })
                            .join(', ')}
                        </div>
                      </div>

                      <div
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'var(--success-bg)',
                          border: '1px solid var(--success-border)',
                          fontSize: 13,
                        }}
                      >
                        <div style={{ fontSize: 11.5, color: '#86efac', fontWeight: 700, marginBottom: 4 }}>
                          Đáp án đúng:
                        </div>
                        <div style={{ color: '#f8fafc' }}>
                          {q.correctIds
                            .map((id) => {
                              const opt = q.options.find((o) => o.id === id);
                              return opt
                                ? `${id}. ${language === 'en' ? opt.textEn : opt.textVi}`
                                : id;
                            })
                            .join(', ')}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        padding: '10px 12px',
                        borderRadius: 10,
                        background: 'rgba(15, 23, 42, 0.55)',
                        fontSize: 13,
                        color: 'var(--text-secondary)',
                        lineHeight: 1.55,
                      }}
                    >
                      <strong style={{ color: '#7dd3fc' }}>Giải thích AI: </strong>
                      {explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

const StatPill: React.FC<{
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
  bg: string;
  border: string;
}> = ({ icon, label, value, color, bg, border }) => (
  <div
    style={{
      minWidth: 115,
      padding: '12px 14px',
      borderRadius: 14,
      background: bg,
      border: `1px solid ${border}`,
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-secondary)' }}>
      {icon}
      <span>{label}</span>
    </div>
    <div className="font-mono" style={{ fontSize: 20, fontWeight: 700, color }}>
      {value}
    </div>
  </div>
);
