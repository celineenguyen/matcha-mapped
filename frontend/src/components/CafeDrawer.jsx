import React, { useState, useEffect } from 'react';
import './CafeDrawer.css';

const GRADE_COLORS = {
  ceremonial: '#3a6b4a',
  culinary: '#8b6f47',
  house_blend: '#5a8a6a',
  unknown: '#aaa'
};

export default function CafeDrawer({ cafe, onClose, onSave, isSaved }) {
  const [googleData, setGoogleData] = useState(null);
  const [yelpData, setYelpData] = useState(null);
  const [loadingReviews, setLoadingReviews] = useState(false);

  useEffect(() => {
    if (!cafe) return;
    setGoogleData(null);
    setYelpData(null);
    fetchReviews();
  }, [cafe]);

  const fetchReviews = async () => {
    setLoadingReviews(true);
    try {
      // Fetch Google data if we have a place_id
      if (cafe.google_place_id) {
        const gRes = await fetch(`http://localhost:3001/api/reviews/google/${cafe.google_place_id}`);
        const gData = await gRes.json();
        setGoogleData(gData);
      }
      // Fetch Yelp data
      const yRes = await fetch(
        `http://localhost:3001/api/reviews/yelp?name=${encodeURIComponent(cafe.name)}&city=${encodeURIComponent(cafe.city)}`
      );
      const yData = await yRes.json();
      setYelpData(yData);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
    setLoadingReviews(false);
  };

  if (!cafe) return null;

  const gradeColor = GRADE_COLORS[cafe.matcha_grade] || '#aaa';

  return (
    <div className="drawer">
      <button className="drawer-close" onClick={onClose}>✕</button>

      <div className="drawer-header">
        <h2 className="drawer-name">{cafe.name}</h2>
        <p className="drawer-location">{cafe.address}, {cafe.city}</p>

        <div
          className="matcha-grade-badge"
          style={{ backgroundColor: gradeColor }}
        >
          {cafe.matcha_grade === 'ceremonial' ? '✨ ' : ''}
          {cafe.matcha_grade?.replace('_', ' ')} grade
        </div>
      </div>

      <div className="drawer-tags">
        {cafe.oat_milk ? <span className="tag tag--yes">🥛 Oat milk</span> : <span className="tag tag--no">No oat milk</span>}
        {cafe.wifi ? <span className="tag tag--yes">📶 WiFi</span> : <span className="tag tag--no">No WiFi</span>}
        {cafe.seating ? <span className="tag tag--yes">🪑 Seating</span> : null}
      </div>

      <button
        className={`save-btn ${isSaved ? 'save-btn--saved' : ''}`}
        onClick={() => onSave(cafe.id)}
      >
        {isSaved ? '🌟 Saved to your list' : '☆ Save this café'}
      </button>

      {/* Reviews Section */}
      <div className="drawer-section">
        <h4 className="section-title">Reviews</h4>

        {loadingReviews ? (
          <p className="loading-text">Fetching reviews...</p>
        ) : (
          <>
            {/* Google Rating */}
            {googleData?.rating && (
              <div className="rating-row">
                <span className="rating-source">Google</span>
                <span className="stars">{'⭐'.repeat(Math.round(googleData.rating))}</span>
                <span className="rating-num">{googleData.rating}</span>
              </div>
            )}

            {/* Yelp Rating */}
            {yelpData?.rating && (
              <div className="rating-row">
                <span className="rating-source">Yelp</span>
                <span className="stars">{'⭐'.repeat(Math.round(yelpData.rating))}</span>
                <span className="rating-num">{yelpData.rating}</span>
              </div>
            )}

            {/* Google Review Snippets */}
            {googleData?.reviews?.slice(0, 2).map((r, i) => (
              <div key={i} className="review-card">
                <div className="review-author">{r.author_name}</div>
                <div className="review-text">{r.text.slice(0, 200)}{r.text.length > 200 ? '...' : ''}</div>
              </div>
            ))}

            {/* Yelp Review Snippets */}
            {yelpData?.yelp_reviews?.slice(0, 1).map((r, i) => (
              <div key={i} className="review-card review-card--yelp">
                <div className="review-author">via Yelp · {r.user.name}</div>
                <div className="review-text">{r.text.slice(0, 200)}{r.text.length > 200 ? '...' : ''}</div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* TikTok Section */}
      {cafe.tiktok_url && (
        <div className="drawer-section">
          <h4 className="section-title">Featured Video</h4>
          <a
            href={cafe.tiktok_url}
            target="_blank"
            rel="noopener noreferrer"
            className="tiktok-link"
          >
            🎵 Watch on TikTok
          </a>
        </div>
      )}

      {/* Links */}
      <div className="drawer-links">
        {cafe.instagram && (
          <a
            href={`https://instagram.com/${cafe.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-link"
          >
            📸 Instagram
          </a>
        )}
        {googleData?.website && (
          <a
            href={googleData.website}
            target="_blank"
            rel="noopener noreferrer"
            className="drawer-link"
          >
            🌐 Website
          </a>
        )}
      </div>
    </div>
  );
}