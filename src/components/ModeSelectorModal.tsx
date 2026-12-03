import React, { useState } from 'react';
import {
  Bookmark,
  BookOpenCheck,
  Play,
  RotateCcw,
  Shuffle,
  Timer,
  X,
} from 'lucide-react';
import type { Deck, QuizSettings, StudyMode } from '../types/quiz';

interface ModeSelectorModalProps {
  isOpen: boolean;
  deck: Deck | null;
  subjectCode: string;
  wrongCount: number;
  bookmarkedCount: number;
  initialMode: StudyMode;
  initialSettings: QuizSettings;
  onStart: (mode: StudyMode, settings: QuizSettings) => void;
  onClose: () => void;
}

export const ModeSelectorModal: React.FC<ModeSelectorModalProps> = ({
  isOpen,
  deck,
  subjectCode,
  wrongCount,
  bookmarkedCount,
  initialMode,
  initialSettings,
  onStart,
  onClose,
}) => {
  const [selectedMode, setSelectedMode] = useState<StudyMode>(initialMode);
  const [shuffleQuestions, setShuffleQuestions] = useState(initialSettings.shuffleQuestions);
  const [shuffleOptions, setShuffleOptions] = useState(initialSettings.shuffleOptions);

  if (!isOpen || !deck) return null;

  const modes: Array<{
    id: StudyMode;
    title: string;
    desc: string;
    icon: React.ReactNode;
    accent: string;
    disabled?: boolean;
    badge?: string;
  }> = [
    {
      id: 'practice',
      title: 'Luyện tập',
      desc: 'Xem đáp án đúng/sai và giải thích AI ngay sau mỗi câu.',
      icon: <BookOpenCheck size={20} />,
      accent: '#38bdf8',
      badge: `${deck.totalQuestions} câu`,
    },
    {
      id: 'exam',
      title: 'Thi thử',
      desc: `Làm hết bộ đề với đồng hồ đếm ngược ${deck.durationMinutes} phút, chỉ chấm điểm ở cuối.`,
      icon: <Timer size={20} />,
      accent: '#06b6d4',
      badge: `${deck.durationMinutes} phút`,
    },
    {
      id: 'review-wrong',
      title: 'Ôn lại câu sai',
      desc: 'Tự động gom các câu bạn đã trả lời sai để tập trung sửa lỗi.',
      icon: <RotateCcw size={20} />,
      accent: '#ef4444',
      disabled: wrongCount === 0,
      badge: `${wrongCount} câu sai`,
    },
    {
      id: 'bookmarked',
      title: 'Đánh dấu câu',
      desc: 'Ôn lại những câu bạn đã gắn bookmark để ghi nhớ sâu hơn.',
      icon: <Bookmark size={20} />,
      accent: '#f59e0b',
      disabled: bookmarkedCount === 0,
      badge: `${bookmarkedCount} đã lưu`,
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chọn chế độ học"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 55,
        background: 'rgba(2, 6, 23, 0.76)',
        backdropFilter: 'blur(8px)',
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
          maxWidth: 620,
          maxHeight: 'calc(100dvh - 24px)',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-strong)',
          borderRadius: 20,
          padding: '18px 18px 16px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            marginBottom: 14,
            flexShrink: 0,
          }}
        >
          <div>
            <span className="badge badge-blue font-mono" style={{ marginBottom: 8 }}>
              {subjectCode} · {deck.semester}
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>
              {deck.title}
            </h2>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
              Chọn chế độ học và tùy chỉnh xáo trộn trước khi bắt đầu
            </p>
          </div>
          <button type="button" onClick={onClose} className="icon-btn">
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            flex: 1,
            minHeight: 0,
            overflowY: 'auto',
            WebkitOverflowScrolling: 'touch',
            paddingRight: 2,
          }}
        >
        {/* 4 Modes Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: 12,
            marginBottom: 18,
          }}
        >
          {modes.map((m) => {
            const active = selectedMode === m.id && !m.disabled;
            return (
              <button
                key={m.id}
                type="button"
                disabled={m.disabled}
                onClick={() => setSelectedMode(m.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: 8,
                  padding: 15,
                  borderRadius: 14,
                  background: active ? 'rgba(56, 189, 248, 0.12)' : 'var(--bg-card)',
                  border: active
                    ? `1.5px solid ${m.accent}`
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
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: `${m.accent}22`,
                      color: m.accent,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {m.icon}
                  </span>
                  <span className="badge badge-slate font-mono">{m.badge}</span>
                </div>
                <div className="font-display" style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}>
                  {m.title}
                </div>
                <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--text-secondary)' }}>
                  {m.desc}
                </div>
              </button>
            );
          })}
        </div>

        {/* Shuffle toggles */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            padding: 14,
            borderRadius: 14,
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            marginBottom: 20,
          }}
        >
          <ToggleRow
            icon={<Shuffle size={16} style={{ color: '#38bdf8' }} />}
            label="Xáo trộn thứ tự câu hỏi"
            checked={shuffleQuestions}
            onChange={() => setShuffleQuestions((v) => !v)}
          />
          <div style={{ height: 1, background: 'var(--border-subtle)' }} />
          <ToggleRow
            icon={<Shuffle size={16} style={{ color: '#06b6d4' }} />}
            label="Xáo trộn thứ tự đáp án (A, B, C, D)"
            checked={shuffleOptions}
            onChange={() => setShuffleOptions((v) => !v)}
          />
        </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 10,
            flexShrink: 0,
            paddingTop: 14,
            marginTop: 12,
            borderTop: '1px solid var(--border-subtle)',
          }}
        >
          <button type="button" onClick={onClose} className="pill-btn" style={{ padding: '10px 16px' }}>
            Hủy
          </button>
          <button
            type="button"
            onClick={() => onStart(selectedMode, { shuffleQuestions, shuffleOptions })}
            className="pill-btn primary"
            style={{ padding: '10px 20px', fontSize: 14 }}
          >
            <Play size={15} fill="currentColor" />
            <span>Bắt đầu ngay</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const ToggleRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  checked: boolean;
  onChange: () => void;
}> = ({ icon, label, checked, onChange }) => (
  <button
    type="button"
    onClick={onChange}
    role="switch"
    aria-checked={checked}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      padding: '4px 0',
      textAlign: 'left',
    }}
  >
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 13.5, fontWeight: 500 }}>
      {icon}
      <span>{label}</span>
    </span>
    <span
      style={{
        width: 42,
        height: 24,
        borderRadius: 999,
        padding: 3,
        background: checked ? '#0ea5e9' : 'rgba(148, 163, 184, 0.25)',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: checked ? 'flex-end' : 'flex-start',
        transition: 'all 0.18s ease',
      }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: '50%',
          background: '#ffffff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
        }}
      />
    </span>
  </button>
);
