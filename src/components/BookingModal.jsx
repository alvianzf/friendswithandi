import { useState, useEffect } from 'react';
import './BookingModal.css';

const INITIAL_FORM = { name: '', email: '', linkedin: '', needs: '' };

export default function BookingModal({ mentor, onClose }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1200);
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal__close" onClick={onClose} aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {!submitted ? (
          <>
            <div className="modal__header">
              <div className="modal__mentor-pill">
                <span className="modal__mentor-avatar"
                  style={{ background: `linear-gradient(135deg, ${mentor.avatarColor}, ${mentor.avatarColor}99)` }}>
                  {mentor.initials}
                </span>
                <div>
                  <p className="modal__mentor-name">{mentor.name}</p>
                  <p className="modal__mentor-role">{mentor.role} · {mentor.company}</p>
                </div>
              </div>
              <h2 className="modal__title" id="modal-title">Book a Session</h2>
              <p className="modal__subtitle">
                Fill in your details and {mentor.name.split(' ')[0]} will reach out to confirm.
              </p>
            </div>

            <form className="modal__form" onSubmit={handleSubmit}>
              <div className="modal__field">
                <label className="modal__label" htmlFor="booking-name">Full Name</label>
                <input id="booking-name" className="modal__input" type="text" name="name"
                  placeholder="Your full name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="modal__field">
                <label className="modal__label" htmlFor="booking-email">Email Address</label>
                <input id="booking-email" className="modal__input" type="email" name="email"
                  placeholder="you@email.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="modal__field">
                <label className="modal__label" htmlFor="booking-linkedin">LinkedIn Profile</label>
                <input id="booking-linkedin" className="modal__input" type="url" name="linkedin"
                  placeholder="https://linkedin.com/in/yourprofile" value={form.linkedin} onChange={handleChange} required />
              </div>
              <div className="modal__field">
                <label className="modal__label" htmlFor="booking-needs">What do you need help with?</label>
                <textarea id="booking-needs" className="modal__textarea" name="needs" rows={4}
                  placeholder="Your career goals, challenges, or what you'd like to get from this session..."
                  value={form.needs} onChange={handleChange} required />
              </div>

              <div className="modal__footer">
                <div className="modal__price-note">
                  <span className="modal__price">Rp {mentor.price.toLocaleString('id-ID')}</span>
                  <span className="modal__price-label">/ session</span>
                </div>
                <button className="modal__submit" type="submit" disabled={loading}>
                  {loading ? <span className="modal__spinner" /> : (
                    <>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                      Send Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="modal__success">
            <div className="modal__success-icon">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="modal__success-title">Request Sent! 🎉</h2>
            <p className="modal__success-text">
              Your booking with <strong>{mentor.name}</strong> has been submitted. Check your email for confirmation.
            </p>
            <button className="modal__done-btn" onClick={onClose}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
}
