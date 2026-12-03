import React from 'react';
import { Bookmark, CheckCircle2, Circle, X, XCircle } from 'lucide-react';
import type { Question, StudyMode } from '../types/quiz';

interface QuestionGridDrawerProps {
  isOpen: boolean;
  questions: Question[];
  currentIndex: number;
  answers: Record<string, string[]>;
  bookmarks: string[];
  mode: StudyMode;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export const QuestionGridDrawer: React.FC<QuestionGridDrawerProps> = ({
  isOpen,
  questions,
  currentIndex,
  answers,
  bookmarks,
  mode,
  onSelectIndex,
  onClose,
}) => {
  if (!isOpen) return null;

  const isExam = mode === 'exam';

  const getStatus = (q: Question) => {
    const selected = answers[q.id] ?? [];
    if (selected.length === 0) return 'unanswered';
    if (isExam) return 'answered-exam';
    const isCorrect =
      selected.length === q.correctIds.length &&
      q.correctIds.every((id) => selected.includes(id));
    return isCorrect ? 'correct' : 'wrong';
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Lưới điều hướng nhanh"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 50,
        background: 'rgba(2, 6, 23, 0.72)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-in"
        style={{
          width: '100%',
          maxWidth: 520,
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          borderRadius: 20,
          padding: 22,
          boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}
        >
          <div>
            <h3 className="font-display" style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
              Điều hướng nhanh ({questions.length} câu)
            </h3>
            <p style={{ margin: '3px 0 0', fontSize: 12.5, color: 'var(--text-secondary)' }}>
              Chọn số câu để nhảy nhanh tới vị trí tương ứng
            </p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Đóng">
            <X size={16} />
          </button>
        </div>

        {/* Legend */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 16,
            padding: '10px 12px',
            borderRadius: 12,
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            fontSize: 12,
            color: 'var(--text-secondary)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Circle size={13} /> Chưa làm
          </span>
          {!isExam ? (
            <>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#86efac' }}>
                <CheckCircle2 size={13} /> Đúng
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#fca5a5' }}>
                <XCircle size={13} /> Sai
              </span>
            </>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#7dd3fc' }}>
              <CheckCircle2 size={13} /> Đã chọn
            </span>
          )}
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#fcd34d' }}>
            <Bookmark size={13} fill="currentColor" /> Đánh dấu
          </span>
        </div>

        {/* Grid 1..30 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
            gap: 10,
            maxHeight: 320,
            overflowY: 'auto',
            padding: 2,
          }}
        >
          {questions.map((q, idx) => {
            const status = getStatus(q);
            const isBookmarked = bookmarks.includes(q.id);
            const isCurrent = idx === currentIndex;

            let bg = 'var(--bg-card)';
            let border = '1px solid var(--border-subtle)';
            let color = '#cbd5e1';

            if (status === 'correct') {
              bg = 'var(--success-bg)';
              border = '1px solid var(--success-border)';
              color = '#86efac';
            } else if (status === 'wrong') {
              bg = 'var(--danger-bg)';
              border = '1px solid var(--danger-border)';
              color = '#fca5a5';
            } else if (status === 'answered-exam') {
              bg = 'rgba(56, 189, 248, 0.16)';
              border = '1px solid rgba(56, 189, 248, 0.45)';
              color = '#7dd3fc';
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => {
                  onSelectIndex(idx);
                  onClose();
                }}
                className="font-mono"
                style={{
                  position: 'relative',
                  height: 44,
                  borderRadius: 11,
                  background: bg,
                  border,
                  color,
                  fontSize: 13.5,
                  fontWeight: 700,
                  boxShadow: isCurrent ? '0 0 0 2px #38bdf8' : undefined,
                  transition: 'transform 0.12s ease',
                }}
              >
                {q.number}
                {isBookmarked && (
                  <span
                    style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: '#f59e0b',
                    }}
                    title="Đã đánh dấu"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
