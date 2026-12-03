import React from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { Language, OptionItem, Question, StudyMode } from '../types/quiz';

interface QuestionCardProps {
  question: Question;
  displayOptions: Array<{ label: string; option: OptionItem }>; // label is A, B, C, D after optional shuffle
  subjectCode: string;
  semester: string;
  mode: StudyMode;
  language: Language;
  zoom: number;
  selectedIds: string[]; // original option IDs selected by user
  isBookmarked: boolean;
  canGoPrev: boolean;
  canGoNext: boolean;
  onSelectOption: (originalOptionId: string) => void;
  onToggleBookmark: () => void;
  onPrev: () => void;
  onNext: () => void;
  onFinish?: () => void;
  onRetryAll?: () => void;
}

function renderPromptWithBlanks(text: string): React.ReactNode {
  const parts = text.split(/(______+)/g);
  return parts.map((part, idx) => {
    if (/^______+$/.test(part)) {
      return (
        <span key={idx} className="blank-slot" aria-label="chỗ trống">
          ______
        </span>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  displayOptions,
  subjectCode,
  semester,
  mode,
  language,
  zoom,
  selectedIds,
  isBookmarked,
  canGoPrev,
  canGoNext,
  onSelectOption,
  onToggleBookmark,
  onPrev,
  onNext,
  onFinish,
  onRetryAll,
}) => {
  const promptText = language === 'en' ? question.promptEn : question.promptVi;
  const isExam = mode === 'exam';
  const hasAnswered = selectedIds.length > 0;
  // In practice/review modes, reveal feedback as soon as user selects (for single-choice immediately,
  // for multi-choice once user has selected >= correctIds.length options or any option?
  // Let's reveal multi-choice once selectedIds.length >= question.correctIds.length so user can pick 2 options cleanly!)
  const shouldReveal =
    !isExam &&
    (question.type === 'single'
      ? hasAnswered
      : selectedIds.length >= question.correctIds.length);

  const scale = zoom / 100;

  return (
    <div className="animate-fade-in">
      <div className="question-card" style={{ position: 'relative' }}>
        {/* Header */}
        <div className="question-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 10,
                background: 'linear-gradient(135deg, rgba(56,189,248,0.22), rgba(6,182,212,0.18))',
                border: '1px solid rgba(56,189,248,0.35)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#7dd3fc',
              }}
            >
              <BookOpen size={17} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span className="font-display" style={{ fontWeight: 700, fontSize: 15, color: '#f8fafc' }}>
                {subjectCode}
              </span>
              <span className="badge badge-slate font-mono">{semester}</span>
              <span className="badge badge-teal">
                {question.type === 'single' ? 'Chọn 1 đáp án' : 'Chọn nhiều đáp án'}
              </span>
              <span className="badge badge-blue font-mono">Câu {question.number}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleBookmark}
            className={`pill-btn ${isBookmarked ? 'active' : ''}`}
            style={
              isBookmarked
                ? {
                    background: 'var(--warning-bg)',
                    borderColor: 'var(--warning-border)',
                    color: '#fcd34d',
                  }
                : undefined
            }
            title="Đánh dấu câu để xem lại sau"
          >
            <Bookmark size={15} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
          </button>
        </div>

        {/* Question Prompt */}
        <div
          style={{
            fontSize: `${18 * scale}px`,
            lineHeight: 1.65,
            fontWeight: 500,
            color: '#f8fafc',
            marginBottom: 24,
          }}
        >
          {renderPromptWithBlanks(promptText)}
        </div>

        {/* Options A, B, C, D */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {displayOptions.map(({ label, option }) => {
            const isSelected = selectedIds.includes(option.id);
            const isCorrect = question.correctIds.includes(option.id);

            let stateClass = '';
            if (shouldReveal) {
              if (isCorrect) {
                stateClass = 'correct animate-choice-pop';
              } else if (isSelected && !isCorrect) {
                stateClass = 'wrong animate-choice-pop';
              }
            } else if (isSelected) {
              stateClass = 'selected';
            }

            const optionText = language === 'en' ? option.textEn : option.textVi;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onSelectOption(option.id)}
                className={`option-card ${stateClass}`}
              >
                <span className="option-letter font-mono">{label}</span>

                <span
                  style={{
                    flex: 1,
                    fontSize: `${15.5 * scale}px`,
                    lineHeight: 1.5,
                    color: '#f1f5f9',
                  }}
                >
                  {optionText}
                </span>

                {shouldReveal && isCorrect && (
                  <CheckCircle2 size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                )}
                {shouldReveal && isSelected && !isCorrect && (
                  <XCircle size={20} style={{ color: 'var(--danger)', flexShrink: 0 }} />
                )}
              </button>
            );
          })}
        </div>

        {/* Prev / Next Navigation Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 24,
            paddingTop: 18,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <button
            type="button"
            onClick={onPrev}
            disabled={!canGoPrev}
            className="pill-btn"
            style={{ padding: '9px 16px' }}
          >
            <ChevronLeft size={17} />
            <span>Câu trước</span>
          </button>

          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            {question.type === 'multi' && !shouldReveal && (
              <span>
                Đã chọn {selectedIds.length} / {question.correctIds.length} đáp án
              </span>
            )}
            {shouldReveal && (
              <span
                style={{
                  color:
                    question.correctIds.every((id) => selectedIds.includes(id)) &&
                    selectedIds.length === question.correctIds.length
                      ? '#86efac'
                      : '#fca5a5',
                  fontWeight: 600,
                }}
              >
                {question.correctIds.every((id) => selectedIds.includes(id)) &&
                selectedIds.length === question.correctIds.length
                  ? 'Chính xác!'
                  : 'Chưa chính xác – xem giải thích bên phải'}
              </span>
            )}
          </div>

          {canGoNext ? (
            <button
              type="button"
              onClick={onNext}
              className="pill-btn primary"
              style={{ padding: '9px 16px' }}
            >
              <span>Câu tiếp</span>
              <ChevronRight size={17} />
            </button>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {onRetryAll && (
                <button
                  type="button"
                  onClick={onRetryAll}
                  className="pill-btn"
                  style={{ padding: '9px 14px' }}
                >
                  <RotateCcw size={15} />
                  <span>Làm lại</span>
                </button>
              )}
              {onFinish && (
                <button
                  type="button"
                  onClick={onFinish}
                  className="pill-btn primary"
                  style={{ padding: '9px 16px' }}
                >
                  <CheckCircle2 size={16} />
                  <span>Xem kết quả</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Keyboard Shortcuts Hint Bar */}
      <div className="shortcut-bar">
        <span>
          <span className="kbd">←/→</span>
          chuyển câu
        </span>
        <span>
          <span className="kbd">A–D</span>
          chọn đáp án
        </span>
        <span>
          <span className="kbd">C</span>
          ẩn/hiện bình luận
        </span>
        <span>
          <span className="kbd">Esc</span>
          đóng
        </span>
      </div>
    </div>
  );
};
