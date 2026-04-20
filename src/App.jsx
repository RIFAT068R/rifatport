import { useState } from 'react'
import portrait from './assets/rifat-portrait.png'
import { FeatureCard, FloatingCard, GalleryCard, StoryCard, TestimonialCard } from './components/Cards'
import { SectionHeading } from './components/SectionHeading'

const floatingGallery = [
  {
    title: 'Editorial snow portrait',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    className: 'float-card float-card-a',
  },
  {
    title: 'Minimal wedding rings',
    image:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80',
    className: 'float-card float-card-b',
  },
  {
    title: 'Blue beauty portrait',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    className: 'float-card float-card-c',
  },
  {
    title: 'Quiet table scene',
    image:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80',
    className: 'float-card float-card-d',
  },
  {
    title: 'Skin-detail editorial',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
    className: 'float-card float-card-e',
  },
  {
    title: 'Shadow portrait',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
    className: 'float-card float-card-f',
  },
]

const services = [
  'Editorial portraits with a polished cinematic finish',
  'Wedding and couple coverage that stays intimate and elegant',
  'Campaign visuals designed for premium personal brands',
]

const featureCards = [
  {
    eyebrow: '01',
    title: 'Over 10+ years experience',
    text: 'A calm, guided process from concept to final delivery.',
    image:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    accent: 'soft-lilac',
  },
  {
    eyebrow: '02',
    title: 'Shot with the best camera gear',
    text: 'High-resolution capture, flattering natural light, and refined retouching.',
    image:
      'https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?auto=format&fit=crop&w=900&q=80',
    accent: 'warm-stone',
  },
  {
    eyebrow: '03',
    title: 'Professional editing included',
    text: 'Every image is color-balanced and finished for an editorial look.',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
    accent: 'deep-amber',
  },
  {
    eyebrow: '04',
    title: 'Seamless client experience',
    text: 'Moodboards, scheduling, previews, and delivery handled with clarity.',
    image:
      'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?auto=format&fit=crop&w=900&q=80',
    accent: 'sand',
  },
  {
    eyebrow: '05',
    title: '522 happy clients',
    text: 'Trusted by couples, creators, and brands looking for timeless visuals.',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    accent: 'pearl',
  },
  {
    eyebrow: '06',
    title: '7 days average delivery',
    text: 'Fast turnarounds without losing the clean, premium finish.',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    accent: 'silver',
  },
]

const portfolio = [
  {
    title: 'Golden hour bridal portrait',
    category: 'Portrait',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Minimal jewelry story',
    category: 'Product',
    image:
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Travel editorial frames',
    category: 'Lifestyle',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: 'Sunlit beach campaign',
    category: 'Campaign',
    image:
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=1200&q=80',
  },
]

const testimonials = [
  {
    name: 'Ariana',
    role: 'Bride',
    quote: 'Rifat made everything feel effortless. The photos felt cinematic and deeply personal.',
  },
  {
    name: 'Rahim',
    role: 'Creative Founder',
    quote: 'The final gallery looked premium from the very first frame. Every detail felt intentional.',
  },
  {
    name: 'Nadia',
    role: 'Model',
    quote: 'Direction was minimal but precise, and the edits were clean without looking overworked.',
  },
  {
    name: 'Imran',
    role: 'Groom',
    quote: 'From communication to delivery, the whole experience felt calm, elegant, and highly professional.',
  },
]

const stories = [
  {
    title: 'Full-frame vs crop sensor: what actually matters?',
    text: 'A practical breakdown of depth, flexibility, and the shooting feel behind both systems.',
    image:
      'https://images.unsplash.com/photo-1516724562728-afc824a36e84?auto=format&fit=crop&w=1200&q=80',
    featured: true,
  },
  {
    title: 'Natural light portrait setups',
    text: 'Working with shape, reflection, and soft window light.',
    image:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Skin retouching without plasticity',
    text: 'How to preserve texture while keeping a polished result.',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Color stories in travel photography',
    text: 'A short note on building atmosphere through consistent palettes.',
    image:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80',
  },
]

const faqs = [
  {
    question: 'What photography services do you offer?',
    answer:
      'I focus on portraits, weddings, creative campaigns, brand editorials, and premium lifestyle sessions.',
  },
  {
    question: 'How far in advance should I book?',
    answer:
      'For weddings and campaigns, 3 to 6 weeks is ideal. Portrait sessions can usually be arranged faster.',
  },
  {
    question: 'Do you help with posing and creative direction?',
    answer:
      'Yes. I guide posture, hand placement, mood, and pacing so the session feels relaxed and natural.',
  },
  {
    question: 'How will I receive the final images?',
    answer:
      'Final images are delivered in a private online gallery with high-resolution downloads and curated selects.',
  },
]

function App() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <main className="page-shell">
      <header className="topbar">
        <div>
          <p className="brand-mark">Rifat Visuals</p>
          <p className="brand-subtitle">Editorial Photography</p>
        </div>
        <a className="topbar-chip" href="#contact">
          Book now
        </a>
      </header>

      <section className="hero-section">
        <div className="hero-orb hero-orb-left" />
        <div className="hero-orb hero-orb-right" />
        <div className="hero-cloud hero-cloud-left" />
        <div className="hero-cloud hero-cloud-right" />
        <p className="hero-kicker">Creative portfolio</p>
        <h1 className="hero-title">RIFAT</h1>
        <div className="hero-portrait-frame">
          <img src={portrait} alt="Portrait of Rifat" className="hero-portrait" />
        </div>
      </section>

      <section className="intro-section section-block">
        <div className="award-line">Approved by 500+ clients</div>
        <div className="intro-icon">A</div>
        <p className="intro-label">About</p>
        <h2 className="intro-title">Every photograph should make an impact.</h2>
        <p className="intro-copy">
          I capture moments that blend editorial clarity, storytelling, and emotion to create visuals that feel timeless.
        </p>
      </section>

      <section className="floating-gallery section-block">
        {floatingGallery.map((item) => (
          <FloatingCard key={item.title} {...item} />
        ))}
      </section>

      <section className="services-section section-block split-panel">
        <div className="services-copy">
          <SectionHeading eyebrow="What" title="How can I help?" text="Photography tailored for modern people, intimate brands, and premium stories." />
          <div className="service-list">
            {services.map((service) => (
              <p key={service}>{service}</p>
            ))}
          </div>
          <a className="solid-button" href="#contact">
            Start project
          </a>
        </div>

        <div className="service-cards">
          <div className="mini-service-card">
            <img
              src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80"
              alt="Camera setup"
            />
            <div>
              <p className="mini-service-title">Portrait sessions</p>
              <p className="mini-service-text">Refined light, natural direction, and editorial finishes.</p>
            </div>
          </div>
          <div className="mini-service-card">
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80"
              alt="Wedding table details"
            />
            <div>
              <p className="mini-service-title">Wedding stories</p>
              <p className="mini-service-text">Warm coverage with clean composition and premium delivery.</p>
            </div>
          </div>
          <div className="mini-service-card accent-card">
            <img src={portrait} alt="Rifat portrait thumbnail" />
            <div>
              <p className="mini-service-title">Creative campaigns</p>
              <p className="mini-service-text">Visual direction for creators, brands, and social launches.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeading eyebrow="Value" title="Why work with me?" text="Thoughtful planning, precise direction, and a premium image finish built into every session." centered />
        <div className="feature-grid">
          {featureCards.map((card) => (
            <FeatureCard key={card.title} {...card} />
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeading eyebrow="Portfolio" title="A look through my lens" text="A curated selection of portrait, campaign, product, and lifestyle work." centered />
        <div className="portfolio-grid">
          {portfolio.map((item) => (
            <GalleryCard key={item.title} {...item} />
          ))}
        </div>
      </section>

      <section className="section-block testimonials-section">
        <SectionHeading eyebrow="Reviews" title="What my clients say" text="Kind words from people who trusted me to document their most meaningful frames." centered />
        <div className="testimonial-row">
          {testimonials.map((item) => (
            <TestimonialCard key={item.name} {...item} />
          ))}
        </div>
      </section>

      <section className="section-block stories-section">
        <div className="section-heading-row">
          <SectionHeading eyebrow="Journal" title="Behind the lens" text="Short reads on gear, lighting, shooting mindset, and creative process." />
          <a className="ghost-button" href="#contact">
            Explore all
          </a>
        </div>

        <div className="stories-grid">
          {stories.map((story) => (
            <StoryCard key={story.title} {...story} />
          ))}
        </div>
      </section>

      <section className="section-block faq-section split-panel">
        <div className="faq-media">
          <SectionHeading eyebrow="FAQs" title="Got questions?" text="Everything you need to know before we plan your session." />
          <img
            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80"
            alt="Photographer at work"
            className="faq-image"
          />
        </div>

        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openFaq === index

            return (
              <button
                key={item.question}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
                type="button"
                onClick={() => setOpenFaq(index)}
              >
                <span>{item.question}</span>
                <span className="faq-icon">{isOpen ? '−' : '+'}</span>
                <p>{item.answer}</p>
              </button>
            )
          })}
        </div>
      </section>

      <section className="cta-section section-block" id="contact">
        <p className="cta-eyebrow">Contact</p>
        <h2 className="cta-title">The perfect shot is just a conversation away</h2>
        <p className="cta-text">
          Share your date, concept, or inspiration and I will shape it into a premium visual story.
        </p>
        <a className="solid-button" href="mailto:rifat@visuals.com">
          Get in touch
        </a>

        <div className="cta-stack">
          <div className="cta-photo cta-photo-left">
            <img
              src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80"
              alt="Landscape portrait"
            />
          </div>
          <div className="cta-photo cta-photo-center">
            <img src={portrait} alt="Rifat portrait card" />
          </div>
          <div className="cta-photo cta-photo-right">
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80"
              alt="Detail portrait"
            />
          </div>
        </div>
      </section>

      <footer className="footer section-block">
        <div>
          <p className="brand-mark">Rifat Visuals</p>
          <p className="footer-copy">
            Clean, modern photography for portraits, weddings, and premium visual storytelling.
          </p>
        </div>
        <div className="footer-links">
          <a href="#">Instagram</a>
          <a href="#">Behance</a>
          <a href="#">Dribbble</a>
          <a href="mailto:rifat@visuals.com">rifat@visuals.com</a>
        </div>
      </footer>
    </main>
  )
}

export default App
