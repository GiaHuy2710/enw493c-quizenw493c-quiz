import React, { useState } from 'react';
import { CheckCircle2, Flag, X } from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  questionNumber: number;
  onClose: () => void;
}

const REPORT_REASONS = [
  'Đáp án chưa chính xác',
  'Lỗi chính tả / hiển thị công thức',
  'Bản dịch EN ↔ VI chưa sát nghĩa',
  'Thiếu nội dung hoặc hình ảnh',
];

export const ReportModal: React.FC<ReportModalProps> = ({
  isOpen,
  questionNumber,
  onClose,
}) => {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [detail, setDetail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDetail('');
      onClose();
    }, 1100);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Báo lỗi câu hỏi"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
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
          maxWidth: 440,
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
            marginBottom: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <Flag size={18} style={{ color: '#f59e0b' }} />
            <h3 className="font-display" style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
              Báo lỗi Câu {questionNumber}
            </h3>
          </div>
          <button type="button" onClick={onClose} className="icon-btn">
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div
            style={{
              padding: '24px 12px',
              textAlign: 'center',
              color: '#86efac',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <CheckCircle2 size={36} />
            <div style={{ fontWeight: 600, fontSize: 15 }}>Đã ghi nhận báo lỗi!</div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
              Cảm ơn bạn đã giúp cải thiện ngân hàng câu hỏi.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {REPORT_REASONS.map((r) => (
                <label
                  key={r}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background:
                      reason === r ? 'rgba(56, 189, 248, 0.12)' : 'var(--bg-card)',
                    border:
                      reason === r
                        ? '1px solid rgba(56, 189, 248, 0.45)'
                        : '1px solid var(--border-subtle)',
                    fontSize: 13.5,
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="radio"
                    name="report-reason"
                    checked={reason === r}
                    onChange={() => setReason(r)}
                  />
                  <span>{r}</span>
                </label>
              ))}
            </div>

            <textarea
              rows={3}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              placeholder="Mô tả chi tiết thêm (không bắt buộc)..."
              style={{
                width: '100%',
                padding: 12,
                borderRadius: 10,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                fontSize: 13.5,
                resize: 'vertical',
                outline: 'none',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 4 }}>
              <button type="button" onClick={onClose} className="pill-btn">
                Hủy
              </button>
              <button type="submit" className="pill-btn primary">
                Gửi báo lỗi
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

