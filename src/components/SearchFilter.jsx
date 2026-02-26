import './SearchFilter.css';
import { industries } from '../data';

export default function SearchFilter({ search, onSearch, industry, onIndustry }) {
  return (
    <div className="search-filter">
      <div className="search-filter__search-wrap">
        <svg className="search-filter__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          id="mentor-search"
          className="search-filter__input"
          type="text"
          placeholder="Search by name, role, or skill..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          autoComplete="off"
        />
        {search && (
          <button className="search-filter__clear" onClick={() => onSearch('')} aria-label="Clear search">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      <div className="search-filter__pills" role="group" aria-label="Filter by industry">
        {industries.map((ind) => (
          <button
            key={ind}
            className={`search-filter__pill ${industry === ind ? 'search-filter__pill--active' : ''}`}
            onClick={() => onIndustry(ind)}
          >
            {ind}
          </button>
        ))}
      </div>
    </div>
  );
}
