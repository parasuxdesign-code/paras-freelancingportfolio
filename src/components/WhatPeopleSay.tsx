import { useEffect, useRef, useState } from 'react';

/* ─── Data ──────────────────────────────────────────────────────────────────
   Edit this array to add, remove, or update LinkedIn recommendations.

   • `quote`   — the recommendation text, verbatim.
   • `name`    — full name as it should appear.
   • `role`    — job title (kept in data for reference; not rendered on card).
   • `company` — company name.
   • `photo`   — path in /public/images/, e.g. '/images/rec-alice.jpg'
                 Set to null to show the initials fallback until you have the asset.
   ─────────────────────────────────────────────────────────────────────────── */
export interface LinkedInRec {
  id:      string;
  quote:   string;
  name:    string;
  role:    string;   // kept for data completeness; not rendered
  company: string;
  photo:   string | null;
}

export const LINKEDIN_RECS: LinkedInRec[] = [
  {
    id:      'rec-avni',
    quote:   "I had the opportunity to work with Paras across multiple projects at ION, where we collaborated closely on shaping product experiences. He brings a strong, well-rounded design perspective to the table, combining visual design, product thinking, and a deep understanding of user experience.\n\nParas has a keen eye for UI design and brings a thoughtful, detail-oriented approach that elevates the overall product experience. Through our work together, he consistently contributed with clarity and intent—whether it was defining visual patterns, aligning on market scenarios, or refining flows—while also fostering open, collaborative discussions that helped shape strong design decisions. I also really appreciated how approachable and supportive he was, making it easy for me to adapt to a new work environment and patiently helping me navigate and resolve any doubts I had along the way.\n\nI've really valued working with him and would highly recommend him to teams looking for a designer who brings strong intent, ownership, and a collaborative approach to their work.",
    name:    'Avni Agarwal',
    role:    'Product Manager',
    company: 'ION',
    photo:   '/images/t-avni.jpg',
  },
  {
    id:      'rec-daniel',
    quote:   "It was an absolute pleasure working with Paras. He is one of the most collaborative designers I have worked with throughout my entire career. I presented many complicated client use-cases to Paras which he handled flawlessly, always producing the best possible mock up in preparation for our next meeting together. I could always trust we would produce quality work and would appreciate the opportunity to chat with anyone who would like to learn more about Paras.",
    name:    'Daniel Atwood',
    role:    'VP of Product',
    company: 'Punchh',
    photo:   '/images/t-daniel.jpg',
  },
  {
    id:      'rec-kailash',
    quote:   "One of the qualities that truly sets Paras apart is his ability to collaborate effectively with cross-functional teams. He have the skills, experience, and passion to make a significant impact on any design team and drive the success of any product. It has been a privilege to work with Paras, and I have no doubt that his future endeavours will be filled with continued success.",
    name:    'Kailash Singh',
    role:    'CTO',
    company: 'Punchh',
    photo:   '/images/t-kailash.jpg',
  },
  {
    id:      'rec-nikita',
    quote:   "I had the pleasure of working with Paras, and he has been an invaluable asset to our team. Paras is an exceptionally talented designer with a keen eye for detail and a passion for creating stunning visuals. They consistently delivered high-quality designs that exceeded client expectations. Their collaboration skills, work ethic, and positive attitude make him a true professional. I highly recommend Paras for any design-related position.",
    name:    'Nikita Sharma',
    role:    'Product Manager',
    company: 'Punchh',
    photo:   '/images/t-nikita.jpg',
  },
  {
    id:      'rec-pankaj',
    quote:   "It's rarely experienced to come across exceptional talent like Paras. While I was a Design Manager at Infopro, he was the Product Experience Designer on several of my projects. We collaborated to create a growth plan for the client that focused on long-term design experience sustainability. Paras was a key member of the team and one of the most productive people I worked with during my employment. He handled numerous task streams independently, demonstrating excellent Design Thinking concepts, extensive research and analytical skills, and scenario-driven creative thinking. He provided a solutions-oriented approach, questioned project leadership's thinking, and created ideas, which he finally presented to stakeholders. I would work with him again without question, and I am confident that he will go on to lead and achieve great things in his profession.",
    name:    'Pankaj Dargan',
    role:    'Head of Product',
    company: 'Compunnel',
    photo:   '/images/t-pankaj.jpg',
  },
  {
    id:      'rec-dannie',
    quote:   "I've had the pleasure working with Paras for the past 2 years at ION, designing the newly updated employee platform ConnectX. Paras is very experienced and knowledgeable about product design. Even if there was any uncertainty in the design process, he would always take to initiative to research and find the answers and he was not afraid of taking risks to break barriers.\n\nParas is also a very caring person who cares about everyone on the team. He not only acted as my manager but also my mentor who guided me through out my journey with UI/UX design at ION. I would be glad to work with him again without hesitation and he would be a valuable asset to any organization that aims to elevate their design experience.",
    name:    'Dannie Lee',
    role:    'UI/UX Designer',
    company: 'ION',
    photo:   '/images/t-dannie.jpg',
  },
  {
    id:      'rec-matt',
    quote:   "Paras is a pleasure to work with. He led the creation of our next gen product's design system from the ground up, establishing a strong foundation for both web and mobile experiences.\n\nParas introduced design best practices to our team as Figma capabilities continued to evolve, and helped ensure consistency and scalability across our product. His work brought clarity and structure to how design was created, maintained, and shared within the team.\n\nI appreciated his thoughtful approach to building systems that support long-term product development and team efficiency.",
    name:    'Matthew Tormey',
    role:    'Product Director',
    company: 'ION',
    photo:   '/images/t-matt.jpg',
  },
];

/* ── Helpers ──────────────────────────────────────────────────────────────── */
function initials(name: string): string {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}

/** Returns a ~300-char excerpt trimmed at a word boundary, with a trailing
 *  ellipsis when the full quote is longer. Flattens paragraph breaks so the
 *  excerpt renders as a single cohesive sentence. Full text is preserved in
 *  the data array and is never modified. */
function truncateQuote(text: string, maxChars = 300): string {
  const flat = text.replace(/\n\n/g, ' ');
  if (flat.length <= maxChars) return flat;
  const cut = flat.lastIndexOf(' ', maxChars);
  return flat.slice(0, cut > 0 ? cut : maxChars) + '\u2026'; // …
}

/* ── Card sub-component (keeps JSX DRY) ─────────────────────────────────── */
function RecCard({ r, tabIdx }: { r: LinkedInRec; tabIdx: number }) {
  const excerpt = truncateQuote(r.quote);
  return (
    <article className="wps-card" tabIndex={tabIdx}>
      <blockquote className="wps-card__quote">
        <p>{`“${excerpt}”`}</p>
      </blockquote>
      <footer className="wps-card__footer">
        <div className="wps-card__avatar" aria-hidden="true">
          {r.photo
            ? <img src={r.photo} alt={r.name} loading="lazy" />
            : <span className="wps-card__initials">{initials(r.name)}</span>
          }
        </div>
        <div className="wps-card__meta">
          <span className="wps-card__name">{r.name}</span>
          <span className="wps-card__company">{r.company}</span>
        </div>
      </footer>
    </article>
  );
}

/* ── Component ────────────────────────────────────────────────────────────── */
export function WhatPeopleSay() {
  const [visible, setVisible] = useState(false);
  const [paused,  setPaused]  = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef   = useRef<HTMLDivElement>(null);

  const prefersReducedMotion =
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false;

  /* Section fade-in on scroll */
  useEffect(() => {
    if (prefersReducedMotion) { setVisible(true); return; }
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, [prefersReducedMotion]);

  /* Pause on keyboard focus */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onIn  = () => setPaused(true);
    const onOut = () => setPaused(false);
    track.addEventListener('focusin',  onIn);
    track.addEventListener('focusout', onOut);
    return () => {
      track.removeEventListener('focusin',  onIn);
      track.removeEventListener('focusout', onOut);
    };
  }, []);

  /* Pause on touch */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const start = () => setPaused(true);
    const end   = () => setPaused(false);
    track.addEventListener('touchstart', start, { passive: true });
    track.addEventListener('touchend',   end,   { passive: true });
    return () => {
      track.removeEventListener('touchstart', start);
      track.removeEventListener('touchend',   end);
    };
  }, []);

  const n = LINKEDIN_RECS.length;
  const loopCards = [...LINKEDIN_RECS, ...LINKEDIN_RECS];

  return (
    <section
      id="what-people-say"
      ref={sectionRef}
      aria-labelledby="wps-heading"
      style={{
        padding:   'var(--section-py) 0',
        overflow:  'hidden',
        opacity:   visible ? 1 : 0,
        transform: visible ? 'none' : 'translateY(20px)',
        transition: prefersReducedMotion
          ? 'none'
          : 'opacity 450ms var(--ease-out), transform 450ms var(--ease-out)',
      }}
    >
      {/* ── Section header ── */}
      <div className="container">
        <div className="section-header" style={{ marginBottom: 8 }}>
          <h2 className="section-title" id="wps-heading">What People Say</h2>
        </div>
        <p style={{
          fontSize:     '0.875rem',
          color:        'var(--text-secondary)',
          lineHeight:   1.55,
          marginBottom: 36,
        }}>
          A few words from people I've had the chance to work with.
        </p>
      </div>

      {/* ── Animated carousel ── */}
      {!prefersReducedMotion && (
        <div
          className="wps-viewport"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-hidden="true"
        >
          <div
            ref={trackRef}
            className={`wps-track${paused ? ' wps-track--paused' : ''}`}
          >
            {loopCards.map((r, i) => (
              <RecCard
                key={`${r.id}-${i}`}
                r={r}
                tabIdx={i < n ? 0 : -1}
              />
            ))}
          </div>
        </div>
      )}

      {/* ── Static fallback for reduced-motion ── */}
      {prefersReducedMotion && (
        <div className="container">
          <ul className="wps-static" role="list">
            {LINKEDIN_RECS.map(r => (
              <li key={r.id}>
                <RecCard r={r} tabIdx={0} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        /* ── Variables: defined on viewport so they cascade to
              track (gap), card (width), and @keyframes (both)   ── */
        .wps-viewport {
          --card-w:   340px;
          --card-gap: 32px;
          --quote-h:  220px; /* fixed quote-area height → uniform card height */

          /* Align with the page content column */
          max-width: calc(var(--max-w) + 2 * var(--px));
          margin:    0 auto;
          overflow:  hidden;

          /* Smooth edge fade — rgba avoids the transparent-black hue
             artifact on some browsers; works identically in both themes
             because CSS mask uses alpha only, not color.               */
          -webkit-mask-image: linear-gradient(
            to right,
            rgba(0,0,0,0)   0%,
            rgba(0,0,0,1)  12%,
            rgba(0,0,0,1)  88%,
            rgba(0,0,0,0) 100%
          );
          mask-image: linear-gradient(
            to right,
            rgba(0,0,0,0)   0%,
            rgba(0,0,0,1)  12%,
            rgba(0,0,0,1)  88%,
            rgba(0,0,0,0) 100%
          );
        }

        /* ── Track ── */
        .wps-track {
          display:     flex;
          gap:         var(--card-gap);
          width:       max-content;
          animation:   wps-scroll ${n * 8}s linear infinite;
          will-change: transform;
          padding:     4px 0 16px;
        }
        .wps-track--paused { animation-play-state: paused; }

        /* Translate exactly one full set width → seamless loop */
        @keyframes wps-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(
                   calc(-1 * ${n} * (var(--card-w) + var(--card-gap)))
                 ); }
        }

        /* ── Static fallback (reduced-motion) ── */
        .wps-static {
          display:        flex;
          flex-direction: column;
          gap:            var(--card-gap, 32px);
        }

        /* ── Card shell ── */
        .wps-card {
          flex-shrink:     0;
          width:           var(--card-w, 340px);
          display:         flex;
          flex-direction:  column;
          justify-content: space-between;
          gap:             24px;
          padding:         28px;
          /* Light: white card with soft shadow.
             Dark: bg-surface (#1C1C1C) with border. */
          background:      var(--bg-surface);
          border:          1px solid var(--border);
          border-radius:   var(--r-xl);
          box-shadow:      var(--shadow-md);
          list-style:      none;
        }
        .wps-card:focus-visible {
          outline:        2px solid var(--accent);
          outline-offset: 2px;
        }

        /* ── Quote ── */
        /* Fixed height keeps every card the same size regardless of excerpt length */
        .wps-card__quote { margin: 0; height: var(--quote-h, 220px); overflow: hidden; }
        .wps-card__quote p + p { margin-top: 10px; }
        .wps-card__quote p {
          font-size:      0.9375rem;
          line-height:    1.65;
          color:          var(--text-secondary);
          letter-spacing: -0.01em;
          margin:         0;
        }

        /* ── Footer: avatar + name + company ── */
        .wps-card__footer {
          display:     flex;
          align-items: center;
          gap:         12px;
          padding-top: 20px;
          border-top:  1px solid var(--border-subtle, var(--border));
          flex-shrink: 0;
        }

        .wps-card__avatar {
          width:         44px;
          height:        44px;
          border-radius: 50%;
          overflow:      hidden;
          flex-shrink:   0;
          background:    var(--bg-inset);
          border:        1px solid var(--border);
        }
        .wps-card__avatar img { width: 100%; height: 100%; object-fit: cover; }

        .wps-card__initials {
          display:         flex;
          align-items:     center;
          justify-content: center;
          width:  100%;
          height: 100%;
          font-size:   0.8125rem;
          font-weight: 700;
          color:       var(--accent);
          background:  color-mix(in srgb, var(--accent) 12%, transparent);
        }

        .wps-card__meta {
          display:        flex;
          flex-direction: column;
          gap:            3px;
          min-width:      0;
        }
        .wps-card__name {
          font-size:      0.875rem;
          font-weight:    700;
          letter-spacing: -0.02em;
          color:          var(--text-primary);
          white-space:    nowrap;
          overflow:       hidden;
          text-overflow:  ellipsis;
        }
        .wps-card__company {
          font-size:      0.75rem;
          color:          var(--text-tertiary);
          font-weight:    500;
          white-space:    nowrap;
          overflow:       hidden;
          text-overflow:  ellipsis;
        }

        /* ── Static card: full-width within container ── */
        .wps-static .wps-card { width: 100%; }

        /* ── Mobile ── */
        @media (max-width: 600px) {
          .wps-viewport {
            --card-w:   272px;
            --card-gap: 20px;
            /* Narrower fade on small screens */
            -webkit-mask-image: linear-gradient(
              to right,
              rgba(0,0,0,0)  0%,
              rgba(0,0,0,1)  7%,
              rgba(0,0,0,1) 93%,
              rgba(0,0,0,0) 100%
            );
            mask-image: linear-gradient(
              to right,
              rgba(0,0,0,0)  0%,
              rgba(0,0,0,1)  7%,
              rgba(0,0,0,1) 93%,
              rgba(0,0,0,0) 100%
            );
          }
          .wps-viewport { --quote-h: 250px; }
          .wps-card { padding: 22px; }
          .wps-card__quote p { font-size: 0.875rem; }
        }
      `}</style>
    </section>
  );
}
