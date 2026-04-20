export function FloatingCard({ image, title, className }) {
  return (
    <article className={className}>
      <img src={image} alt={title} loading="lazy" />
    </article>
  )
}

export function FeatureCard({ eyebrow, title, text, image, accent }) {
  return (
    <article className={`feature-card ${accent}`}>
      <div className="feature-card-image">
        <img src={image} alt={title} loading="lazy" />
      </div>
      <p className="feature-card-eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  )
}

export function GalleryCard({ title, category, image }) {
  return (
    <article className="gallery-card">
      <img src={image} alt={title} loading="lazy" />
      <div className="gallery-card-meta">
        <div>
          <h3>{title}</h3>
          <p>{category}</p>
        </div>
        <span>View</span>
      </div>
    </article>
  )
}

export function TestimonialCard({ name, role, quote }) {
  return (
    <article className="testimonial-card">
      <p className="stars">★★★★★</p>
      <p className="testimonial-quote">{quote}</p>
      <div className="testimonial-author">
        <strong>{name}</strong>
        <span>{role}</span>
      </div>
    </article>
  )
}

export function StoryCard({ title, text, image, featured = false }) {
  return (
    <article className={`story-card ${featured ? 'featured' : ''}`}>
      <img src={image} alt={title} loading="lazy" />
      <div className="story-card-copy">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  )
}
