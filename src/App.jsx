import { useState, useMemo } from 'react';
import './App.css';
import { mentors } from './data';
import MentorCard from './components/MentorCard';
import SearchFilter from './components/SearchFilter';
import BookingModal from './components/BookingModal';

export default function App() {
  const [search, setSearch] = useState('');
  const [industry, setIndustry] = useState('All');
  const [bookedMentor, setBookedMentor] = useState(null);

  const filtered = useMemo(() => {
    return mentors.filter((m) => {
      const matchesIndustry = industry === 'All' || m.industry === industry;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.company.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q));
      return matchesIndustry && matchesSearch;
    });
  }, [search, industry]);

  return (
    <div className="app">
      {/* Background decorations */}
      <div className="app__bg-glow app__bg-glow--yellow" aria-hidden="true" />
      <div className="app__bg-glow app__bg-glow--red" aria-hidden="true" />

      {/* Navbar */}
      <nav className="navbar">
        <div className="container navbar__inner">
          <a href="https://learnwithandi.com" className="navbar__brand" target="_blank" rel="noopener noreferrer">
            <span className="navbar__brand-lwa">Learn With Andi</span>
            <span className="navbar__brand-sep">•</span>
            <span className="navbar__brand-fwa">Friends With Andi</span>
          </a>
          <a
            href="https://learnwithandi.com"
            className="navbar__cta"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join LWA
          </a>
        </div>
      </nav>

      <main className="main">
        {/* Hero */}
        <header className="hero">
          <div className="container hero__inner">
            <span className="hero__eyebrow">Friends With Andi</span>
            <h1 className="hero__title">
              Find Your <span className="hero__title-accent">Career Mentor</span>
            </h1>
            <p className="hero__subtitle">
              Real mentors. Real experience. Book 1-on-1 sessions with industry professionals
              from top Indonesian tech companies.
            </p>
            <div className="hero__stats">
              <div className="hero__stat">
                <span className="hero__stat-value">{mentors.length}+</span>
                <span className="hero__stat-label">Mentors</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-value">1.2k+</span>
                <span className="hero__stat-label">Sessions Done</span>
              </div>
              <div className="hero__stat-divider" />
              <div className="hero__stat">
                <span className="hero__stat-value">4.9★</span>
                <span className="hero__stat-label">Avg. Rating</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <section className="content">
          <div className="container">
            <SearchFilter
              search={search}
              onSearch={setSearch}
              industry={industry}
              onIndustry={setIndustry}
            />

            {/* Result count */}
            <p className="content__count">
              {filtered.length === mentors.length
                ? `Showing all ${mentors.length} mentors`
                : `${filtered.length} mentor${filtered.length !== 1 ? 's' : ''} found`}
            </p>

            {filtered.length > 0 ? (
              <div className="mentor-grid">
                {filtered.map((mentor) => (
                  <MentorCard
                    key={mentor.id}
                    mentor={mentor}
                    onBook={setBookedMentor}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-state__icon">🔍</span>
                <h3 className="empty-state__title">No mentors found</h3>
                <p className="empty-state__text">Try a different search term or industry filter.</p>
                <button
                  className="empty-state__reset"
                  onClick={() => { setSearch(''); setIndustry('All'); }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer__inner">
          <p className="footer__copy">
            © {new Date().getFullYear()} <a href="https://learnwithandi.com" target="_blank" rel="noopener noreferrer">Learn With Andi</a>. All rights reserved.
          </p>
          <p className="footer__tagline">From being stuck to getting hired. 🚀</p>
        </div>
      </footer>

      {/* Booking Modal */}
      {bookedMentor && (
        <BookingModal
          mentor={bookedMentor}
          onClose={() => setBookedMentor(null)}
        />
      )}
    </div>
  );
}
