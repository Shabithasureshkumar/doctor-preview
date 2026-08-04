import React from 'react'
import { Star } from 'lucide-react'
import { reviewsSummary, reviews } from '../../data/doctor.js'
import './Reviews.css'

function Reviews() {
  return (
    <section className="reviews-section">
      <div className="section-header">
        <span className="section-eyebrow">Reviews</span>
        <h2 className="section-heading">What patients are saying</h2>
      </div>
      <div className="reviews-grid">
        <div className="reviews-summary glass-card">
          <div className="summary-score">{reviewsSummary.average}</div>
          <div className="summary-stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#F5B324" color="#F5B324" />
            ))}
          </div>
          <p className="summary-count">
            Based on {reviewsSummary.total.toLocaleString()} verified patient reviews.
          </p>
          <div className="summary-bars">
            {reviewsSummary.breakdown.map((row) => (
              <div key={row.stars} className="bar-row">
                <span className="bar-label">{row.stars}★</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${row.percent}%` }} />
                </div>
                <span className="bar-percent">{row.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        {reviews.map((r) => (
          <div key={r.name} className="review-card glass-card">
            <div className="review-header">
              <span className="review-avatar">{r.initials}</span>
              <div>
                <h4 className="review-name">{r.name}</h4>
                <div className="review-stars">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#F5B324" color="#F5B324" />
                  ))}
                </div>
              </div>
            </div>
            <p className="review-text">&quot;{r.text}&quot;</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews
