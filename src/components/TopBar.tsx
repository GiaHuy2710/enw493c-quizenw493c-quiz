import React from 'react';
import {
  Clock,
  Flag,
  Grid3X3,
  Languages,
  MessageSquare,
  MessageSquareOff,
  Minus,
  Plus,
  Send,
  X,
} from 'lucide-react';
import type { Language, StudyMode } from '../types/quiz';

interface TopBarProps {
  currentIndex: number;
  totalQuestions: number;
  questionNumber: number;
  deckTitle: string;
  mode: StudyMode;
  language: Language;
  zoom: number;
  showRightPanel: boolean;
  elapsedSeconds: number;
  remainingSeconds?: number | null;
  onToggleLanguage: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onToggleRightPanel: () => void;
  onOpenReport: () => void;
  onOpenGrid: () => void;
  onSubmitExam?: () => void;
  onClose: () => void;
}

function formatTime(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const TopBar: React.FC<TopBarProps> = ({
  currentIndex,
  totalQuestions,
  questionNumber,
  deckTitle,
  mode,
  language,
  zoom,
  showRightPanel,
  elapsedSeconds,
  remainingSeconds,
  onToggleLanguage,
  onZoomIn,
  onZoomOut,
  onToggleRightPanel,
  onOpenReport,
  onOpenGrid,
  onSubmitExam,
  onClose,
}) => {
  const isExam = mode === 'exam';
  const displayTime =
    isExam && typeof remainingSeconds === 'number'
      ? formatTime(remainingSeconds)
      : formatTime(elapsedSeconds);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          onClick={onOpenGrid}
          className="pill-btn"
          title="Mở lưới điều hướng nhanh (1–30)"
          style={{
            background: 'rgba(56, 189, 248, 0.14)',
            borderColor: 'rgba(56, 189, 248, 0.35)',
            color: '#7dd3fc',
            fontWeight: 700,
          }}
        >
          <Grid3X3 size={15} />
          <span className="font-mono">
            {currentIndex + 1} / {totalQuestions}
          </span>
        </button>

        <div style={{ minWidth: 0 }}>
          <div
            className="topbar-deck-title font-display"
            style={{ fontSize: 15, fontWeight: 700, color: '#f8fafc' }}
            title={`Câu ${questionNumber} – ${deckTitle}`}
          >
            Câu {questionNumber} – {deckTitle}
          </div>
        </div>
      </div>

      <div className="topbar-right">
        {/* Timer */}
        <div
          className="pill-btn hide-on-mobile font-mono"
          style={{
            cursor: 'default',
            borderColor:
              isExam && typeof remainingSeconds === 'number' && remainingSeconds < 300
                ? 'rgba(239, 68, 68, 0.5)'
                : undefined,
            color:
              isExam && typeof remainingSeconds === 'number' && remainingSeconds < 300
                ? '#fca5a5'
                : '#cbd5e1',
          }}
          title={isExam ? 'Thời gian còn lại' : 'Thời gian đã học'}
        >
          <Clock size={14} />
          <span>{displayTime}</span>
        </div>

        {/* Translate EN <-> VI */}
        <button
          type="button"
          onClick={onToggleLanguage}
          className={`pill-btn ${language === 'vi' ? 'active' : ''}`}
          title="Chuyển ngôn ngữ EN ↔ VI"
        >
          <Languages size={15} />
          <span className="font-mono" style={{ fontSize: 12, fontWeight: 600 }}>
            {language === 'en' ? 'EN ↔ VI' : 'VI ↔ EN'}
          </span>
        </button>

        {/* Zoom control */}
        <div
          className="hide-on-mobile"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 10,
            padding: '2px 4px',
            gap: 2,
          }}
        >
          <button
            type="button"
            onClick={onZoomOut}
            disabled={zoom <= 85}
            title="Thu nhỏ chữ"
            style={{
              width: 26,
              height: 28,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 7,
              color: '#cbd5e1',
            }}
          >
            <Minus size={14} />
          </button>
          <span
            className="font-mono"
            style={{ fontSize: 12, minWidth: 42, textAlign: 'center', color: '#e2e8f0' }}
          >
            {zoom}%
          </span>
          <button
            type="button"
            onClick={onZoomIn}
            disabled={zoom >= 130}
            title="Phóng to chữ"
            style={{
              width: 26,
              height: 28,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 7,
              color: '#cbd5e1',
            }}
          >
            <Plus size={14} />
          </button>
        </div>

        {/* Toggle comments / right panel */}
        <button
          type="button"
          onClick={onToggleRightPanel}
          className={`pill-btn hide-on-mobile ${showRightPanel ? 'active' : ''}`}
          title="Ẩn/Hiện bình luận (Phím C)"
        >
          {showRightPanel ? <MessageSquare size={15} /> : <MessageSquareOff size={15} />}
          <span>{showRightPanel ? 'Ẩn bình luận' : 'Hiện bình luận'}</span>
        </button>

        {/* Report issue */}
        <button
          type="button"
          onClick={onOpenReport}
          className="icon-btn"
          title="Báo lỗi câu hỏi"
        >
          <Flag size={15} />
        </button>

        {/* Submit exam / finish */}
        {onSubmitExam && (
          <button
            type="button"
            onClick={onSubmitExam}
            className="pill-btn primary"
            title={isExam ? 'Nộp bài thi thử' : 'Xem bảng kết quả'}
          >
            <Send size={14} />
            <span>{isExam ? 'Nộp bài' : 'Kết quả'}</span>
          </button>
        )}

        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="icon-btn"
          title="Đóng màn làm bài (Esc)"
        >
          <X size={16} />
        </button>
      </div>
    </header>
  );
};
