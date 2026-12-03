import React, { useState } from 'react';
import {
  BarChart3,
  Bot,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  MessageCircle,
  Send,
  ThumbsUp,
} from 'lucide-react';
import type { CommentItem, Language, OptionItem, Question, StudyMode } from '../types/quiz';

interface RightPanelProps {
  question: Question;
  displayOptions: Array<{ label: string; option: OptionItem }>;
  language: Language;
  mode: StudyMode;
  userVoteId?: string;
  comments: CommentItem[];
  pollVotes: Record<string, number>;
  onVote: (originalOptionId: string) => void;
  onAddComment: (text: string) => void;
  onLikeComment: (commentId: string) => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  question,
  displayOptions,
  language,
  mode,
  userVoteId,
  comments,
  pollVotes,
  onVote,
  onAddComment,
  onLikeComment,
}) => {
  const [showAiAnswer, setShowAiAnswer] = useState(false);
  const [aiDetailed, setAiDetailed] = useState(false);
  const [commentInput, setCommentInput] = useState('');

  const isExam = mode === 'exam';

  const totalVotes = displayOptions.reduce(
    (sum, item) => sum + (pollVotes[item.option.id] ?? 0),
    0
  );

  // Map AI suggested original IDs to current display labels (A/B/C/D)
  const aiLabels = displayOptions
    .filter((item) => question.aiSuggestedIds.includes(item.option.id))
    .map((item) => item.label);

  const aiShort =
    language === 'en' ? question.aiExplanationShortEn : question.aiExplanationShortVi;
  const aiDetail =
    language === 'en' ? question.aiExplanationDetailEn : question.aiExplanationDetailVi;

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentInput.trim();
    if (!trimmed) return;
    onAddComment(trimmed);
    setCommentInput('');
  };

  return (
    <aside className="panel-stack animate-fade-in" aria-label="Đáp án và Bình luận">
      {/* 1. AI Answer Card */}
      <section className="side-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            marginBottom: showAiAnswer && !isExam ? 14 : 0,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                background: 'rgba(56, 189, 248, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#38bdf8',
                flexShrink: 0,
              }}
            >
              <Bot size={16} />
            </div>
            <div>
              <h3
                className="font-display"
                style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#f8fafc' }}
              >
                Đáp án AI
              </h3>
              <p style={{ margin: 0, fontSize: 11.5, color: 'var(--text-secondary)' }}>
                Chỉ mang tính tham khảo
              </p>
            </div>
          </div>

          {!isExam ? (
            <button
              type="button"
              onClick={() => setShowAiAnswer((prev) => !prev)}
              className={`pill-btn ${showAiAnswer ? 'active' : ''}`}
              style={{ padding: '5px 10px', fontSize: 12 }}
            >
              {showAiAnswer ? <EyeOff size={14} /> : <Eye size={14} />}
              <span>{showAiAnswer ? 'Ẩn' : 'Hiện'}</span>
            </button>
          ) : (
            <span className="badge badge-slate">
              <Lock size={12} />
              Khóa khi thi
            </span>
          )}
        </div>

        {!isExam && !showAiAnswer && (
          <p
            style={{
              margin: '10px 0 0',
              fontSize: 12.5,
              color: 'var(--text-muted)',
              lineHeight: 1.5,
            }}
          >
            Đáp án AI đang được ẩn để bạn tự suy nghĩ trước. Nhấn <strong>Hiện</strong> để xem gợi ý.
          </p>
        )}

        {!isExam && showAiAnswer && (
          <div
            className="animate-fade-in"
            style={{
              padding: 12,
              borderRadius: 12,
              background: 'rgba(15, 23, 42, 0.65)',
              border: '1px solid rgba(56, 189, 248, 0.22)',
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
              <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                Đáp án đề xuất:
              </span>
              <span className="badge badge-green font-mono" style={{ fontSize: 13 }}>
                {aiLabels.join(', ')}
              </span>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: 10,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 12.5, fontWeight: 600, color: '#7dd3fc' }}>
                  Giải thích AI
                </span>
                <button
                  type="button"
                  onClick={() => setAiDetailed((prev) => !prev)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: 12,
                    color: '#38bdf8',
                    fontWeight: 600,
                  }}
                >
                  <span>{aiDetailed ? 'Rút gọn' : 'Chi tiết'}</span>
                  {aiDetailed ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: 13.5,
                  lineHeight: 1.6,
                  color: '#e2e8f0',
                }}
              >
                {aiShort}
              </p>

              {aiDetailed && (
                <p
                  className="animate-fade-in"
                  style={{
                    margin: '8px 0 0',
                    fontSize: 13,
                    lineHeight: 1.6,
                    color: 'var(--text-secondary)',
                    paddingTop: 8,
                    borderTop: '1px dashed var(--border-subtle)',
                  }}
                >
                  {aiDetail}
                </p>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 2. Community Poll Card */}
      <section className="side-card">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BarChart3 size={16} style={{ color: '#06b6d4' }} />
            <h3
              className="font-display"
              style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#f8fafc' }}
            >
              Bình chọn đáp án
            </h3>
          </div>
          <span className="font-mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
            {totalVotes} lượt vote
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {displayOptions.map(({ label, option }) => {
            const count = pollVotes[option.id] ?? 0;
            const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
            const isVoted = userVoteId === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onVote(option.id)}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  borderRadius: 10,
                  background: 'rgba(15, 23, 42, 0.65)',
                  border: isVoted
                    ? '1px solid rgba(56, 189, 248, 0.65)'
                    : '1px solid var(--border-subtle)',
                  textAlign: 'left',
                  transition: 'border-color 0.16s ease',
                }}
              >
                {/* Progress fill */}
                <span
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: `${pct}%`,
                    background: isVoted
                      ? 'rgba(56, 189, 248, 0.22)'
                      : 'rgba(148, 163, 184, 0.1)',
                    transition: 'width 0.3s ease',
                    pointerEvents: 'none',
                  }}
                />
                <span
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 13,
                    fontWeight: isVoted ? 700 : 500,
                    color: isVoted ? '#7dd3fc' : '#e2e8f0',
                  }}
                >
                  <span className="font-mono" style={{ width: 18 }}>
                    {label}
                  </span>
                  {isVoted && (
                    <span
                      style={{
                        fontSize: 10.5,
                        padding: '1px 6px',
                        borderRadius: 999,
                        background: 'rgba(56, 189, 248, 0.2)',
                        color: '#7dd3fc',
                      }}
                    >
                      Bạn chọn
                    </span>
                  )}
                </span>
                <span
                  className="font-mono"
                  style={{
                    position: 'relative',
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: isVoted ? '#7dd3fc' : 'var(--text-secondary)',
                  }}
                >
                  {pct}%
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. Comments Section */}
      <section className="side-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <MessageCircle size={16} style={{ color: '#38bdf8' }} />
            <h3
              className="font-display"
              style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#f8fafc' }}
            >
              Bình luận
            </h3>
          </div>
          <span className="badge badge-slate font-mono">{comments.length}</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
            maxHeight: 250,
            overflowY: 'auto',
            paddingRight: 2,
          }}
        >
          {comments.length === 0 ? (
            <div
              style={{
                padding: '16px 12px',
                borderRadius: 10,
                background: 'rgba(15, 23, 42, 0.45)',
                border: '1px dashed var(--border-subtle)',
                textAlign: 'center',
                fontSize: 12.5,
                color: 'var(--text-muted)',
              }}
            >
              Chưa có bình luận nào cho câu này. Hãy là người đầu tiên thảo luận!
            </div>
          ) : (
            comments.map((c) => (
              <div
                key={c.id}
                style={{
                  padding: 10,
                  borderRadius: 11,
                  background: 'rgba(15, 23, 42, 0.6)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 6,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 8,
                        background: c.avatarColor,
                        color: '#ffffff',
                        fontSize: 11,
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {c.avatarInitials}
                    </span>
                    <span style={{ fontSize: 13, fontWeight: 600, color: '#f1f5f9' }}>
                      {c.author}
                    </span>
                    {c.role && (
                      <span
                        style={{
                          fontSize: 10.5,
                          padding: '1px 6px',
                          borderRadius: 999,
                          background: 'rgba(6, 182, 212, 0.16)',
                          color: '#67e8f9',
                        }}
                      >
                        {c.role}
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{c.createdAt}</span>
                </div>

                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.5, color: '#cbd5e1' }}>
                  {c.content}
                </p>

                <div style={{ marginTop: 6, display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    onClick={() => onLikeComment(c.id)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11.5,
                      color: c.likedByMe ? '#38bdf8' : 'var(--text-muted)',
                      fontWeight: c.likedByMe ? 600 : 500,
                    }}
                  >
                    <ThumbsUp size={12} />
                    <span>{c.likes}</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Input box */}
        <form onSubmit={handleSubmitComment} style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            placeholder="Viết bình luận hoặc mẹo nhớ..."
            style={{
              flex: 1,
              minWidth: 0,
              padding: '9px 12px',
              borderRadius: 10,
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid var(--border-subtle)',
              fontSize: 13,
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={!commentInput.trim()}
            className="pill-btn primary"
            style={{ padding: '9px 12px' }}
            title="Gửi bình luận"
          >
            <Send size={14} />
          </button>
        </form>
      </section>
    </aside>
  );
};
