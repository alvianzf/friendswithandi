import { useState } from 'react';
import './MentorCard.css';

function StarRating({ rating }) {
  return (
    <span className="mentor-card__stars">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`star ${star <= Math.round(rating) ? 'star--filled' : 'star--empty'}`}
          viewBox="0 0 20 20"
          width="14"
          height="14"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}

function Avatar({ mentor }) {
  return (
    <div
      className="mentor-card__banner"
      style={{ background: `linear-gradient(135deg, ${mentor.avatarColor}cc, ${mentor.avatarColor}44)` }}
    >
      <span className="mentor-card__banner-initials">{mentor.initials}</span>
    </div>
  );
}

export default function MentorCard({ mentor, onBook }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="mentor-card">
      {/* Full-width banner */}
      <Avatar mentor={mentor} />

      <div className="mentor-card__body">
        {/* Header: identity + badge */}
        <div className="mentor-card__header">
          <div className="mentor-card__identity">
            <h3 className="mentor-card__name">{mentor.name}</h3>
            <p className="mentor-card__role">{mentor.role} · <span className="mentor-card__company">{mentor.company}</span></p>
            <div className="mentor-card__meta">
              <StarRating rating={mentor.rating} />
              <span className="mentor-card__rating-text">{mentor.rating} ({mentor.reviewCount})</span>
            </div>
          </div>
          <div className="mentor-card__industry-badge">
            {mentor.industry}
          </div>
        </div>

      {/* Tags */}
      <div className="mentor-card__tags">
        {mentor.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="mentor-card__tag">{tag}</span>
        ))}
        {mentor.tags.length > 3 && (
          <span className="mentor-card__tag mentor-card__tag--more">+{mentor.tags.length - 3}</span>
        )}
      </div>

      {/* Expandable Details */}
      <div className={`mentor-card__details ${expanded ? 'mentor-card__details--open' : ''}`}>
        <p className="mentor-card__bio">{mentor.bio}</p>
        <div className="mentor-card__stats">
          <div className="mentor-card__stat">
            <span className="mentor-card__stat-label">Experience</span>
            <span className="mentor-card__stat-value">{mentor.experience}</span>
          </div>
          <div className="mentor-card__stat">
            <span className="mentor-card__stat-label">Sessions</span>
            <span className="mentor-card__stat-value">{mentor.sessions}+</span>
          </div>
          <div className="mentor-card__stat">
            <span className="mentor-card__stat-label">Availability</span>
            <span className="mentor-card__stat-value">{mentor.availability}</span>
          </div>
        </div>
        <a
          href={mentor.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mentor-card__linkedin"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
          </svg>
          View LinkedIn Profile
        </a>
      </div>

      {/* Footer */}
      <div className="mentor-card__footer">
        <div className="mentor-card__price-block">
          <span className="mentor-card__price">Rp {mentor.price.toLocaleString('id-ID')}</span>
          <span className="mentor-card__price-period">/ session</span>
        </div>
        <div className="mentor-card__actions">
          <button
            className="mentor-card__toggle-btn"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
          >
            {expanded ? 'Show less' : 'View details'}
            <svg
              className={`mentor-card__chevron ${expanded ? 'mentor-card__chevron--up' : ''}`}
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <button
            className="mentor-card__book-btn"
            onClick={() => onBook(mentor)}
          >
            Book a Session
          </button>
        </div>
      </div>
      </div>
    </article>
  );
}
