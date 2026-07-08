import React, { useEffect } from 'react';
import { APPS, GAME_APPS, SPECIAL_TOOLS } from '../data/apps.js';
import { getFirstAllowedRoute, hasRouteAccess } from '../utils/permissions.js';

function getItemTarget(item) {
  if (!item) return '#/apps';
  if (item.route) return `#/${item.route}`;
  return `#/tool/${item.slug}`;
}

function goTo(target) {
  window.location.hash = target.replace(/^#\//, '#/');
}

function MetroAction({ children, target, variant = 'primary', className = '' }) {
  return (
    <button className={`home-metro-btn ${variant} ${className}`.trim()} onClick={() => goTo(target)}>
      {children}
    </button>
  );
}

function SectionIntro({ kicker, title, text }) {
  return (
    <div className="metro-home-section-head" data-reveal>
      <span className="metro-kicker">{kicker}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function QuickTile({ icon, title, text, target, size = 'normal', delay = 0 }) {
  return (
    <button
      className={`metro-quick-tile size-${size}`}
      style={{ '--tile-delay': `${delay}ms` }}
      onClick={() => goTo(target)}
      data-reveal
    >
      <span className="metro-quick-icon" aria-hidden="true">{icon}</span>
      <strong>{title}</strong>
      <small>{text}</small>
      <em>Open</em>
    </button>
  );
}

function BenefitCard({ index, title, text }) {
  const numbers = ['01', '02', '03', '04'];
  return (
    <article className="metro-benefit-card" style={{ '--tile-delay': `${index * 90}ms` }} data-reveal>
      <span>{numbers[index]}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function ExperienceCard({ icon, title, text, target, delay }) {
  return (
    <button className="metro-experience-card" style={{ '--tile-delay': `${delay}ms` }} onClick={() => goTo(target)} data-reveal>
      <span aria-hidden="true">{icon}</span>
      <strong>{title}</strong>
      <small>{text}</small>
    </button>
  );
}

export default function Home({ hasApiKey, currentUser }) {
  const startRoute = currentUser ? getFirstAllowedRoute(currentUser) : 'login';
  const libraryRoute = currentUser && hasRouteAccess(currentUser, 'library') ? 'library' : startRoute;

  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('.home-metro-page [data-reveal]'));
    if (!('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const lessonArchitect = APPS.find((item) => item.slug === 'lesson-plan-ai');
  const activityStudio = APPS.find((item) => item.slug === 'activity-studio');
  const examStudio = APPS.find((item) => item.slug === 'exam-studio');
  const readingStudio = APPS.find((item) => item.slug === 'reading-studio');
  const speakingStudio = APPS.find((item) => item.slug === 'speaking-studio');
  const textCare = APPS.find((item) => item.slug === 'textcare');
  const department = APPS[0];
  const gameHub = GAME_APPS[0];

  const quickTiles = [
    {
      icon: 'LA',
      title: 'Lesson Architect',
      text: 'Plan structured English lessons quickly and clearly.',
      target: getItemTarget(lessonArchitect),
      size: 'wide',
    },
    {
      icon: 'AS',
      title: 'Interactive Activities',
      text: 'Create classroom games and live practice tasks.',
      target: getItemTarget(activityStudio),
    },
    {
      icon: 'EX',
      title: 'Assessment Tools',
      text: 'Build quizzes, cloze tests, word form tasks and reviews.',
      target: getItemTarget(examStudio),
    },
    {
      icon: 'RD',
      title: 'Reading & Speaking',
      text: 'Support skill practice through guided activities.',
      target: getItemTarget(readingStudio),
    },
    {
      icon: 'TC',
      title: 'TextCare',
      text: 'Work with texts, teaching content and documents.',
      target: getItemTarget(textCare),
    },
    {
      icon: 'TS',
      title: 'Teacher Space',
      text: 'Manage resources, submissions and workflow.',
      target: getItemTarget(department),
      size: 'wide',
    },
  ];

  const benefits = [
    ['Create faster', 'Build lessons, materials and activities in less time.'],
    ['Teach interactively', 'Use tools that make learning more active and engaging.'],
    ['Organize better', 'Keep teaching resources and workflows in one place.'],
    ['Support learners', 'Give students clearer practice paths and stronger learning support.'],
  ];

  const experiences = [
    ['IL', 'Interactive Lessons', 'Deliver content in a clearer and more engaging way.', getItemTarget(lessonArchitect)],
    ['SK', 'Skill Practice', 'Support reading, speaking, vocabulary and grammar development.', '#/practice'],
    ['VG', 'Vocabulary & Grammar Activities', 'Reinforce language targets through dynamic practice.', getItemTarget(activityStudio)],
    ['TR', 'Testing & Review', 'Prepare quick checks, revision tasks and classroom assessment.', getItemTarget(examStudio)],
    ['TP', 'Teacher Productivity Tools', 'Save preparation time and simplify daily teaching work.', '#/apps'],
  ];

  return (
    <div className="page home-metro-page">
      <section className="metro-home-hero" aria-labelledby="home-title">
        <div className="metro-hero-copy">
          <span className="metro-kicker hero-kicker">Modern Metro Teaching Hub</span>
          <h1 id="home-title">Brian English Studio</h1>
          <h2>A modern teaching hub for smarter English instruction</h2>
          <p>
            Design lessons, build interactive activities, organize resources, and support learners in one connected workspace.
          </p>
          <div className="metro-hero-actions">
            <MetroAction target="#/apps">Explore Apps</MetroAction>
            <MetroAction target={`#/${startRoute}`} variant="secondary">Open Studio</MetroAction>
          </div>
          <div className="metro-hero-status" aria-label="Studio status">
            <span>{APPS.length} app areas</span>
            <span>{GAME_APPS.length} game hub</span>
            <span>{SPECIAL_TOOLS.length || '0'} extra tools</span>
            <span className={hasApiKey ? 'is-on' : 'is-off'}>{hasApiKey ? 'AI connected' : 'AI not connected'}</span>
          </div>
        </div>

        <div className="metro-hero-visual" aria-label="Brian English Studio workspace preview">
          <div className="metro-phone-frame">
            <div className="metro-phone-top">
              <span />
              <strong>teacher hub</strong>
            </div>
            <div className="metro-phone-grid">
              <button className="metro-live-tile tile-large" onClick={() => goTo(getItemTarget(lessonArchitect))}>
                <span>LA</span>
                <strong>Lesson Architect</strong>
                <small>Build the next lesson</small>
              </button>
              <button className="metro-live-tile" onClick={() => goTo(getItemTarget(activityStudio))}><span>AS</span><small>Activities</small></button>
              <button className="metro-live-tile tile-blue-2" onClick={() => goTo(getItemTarget(examStudio))}><span>EX</span><small>Assessment</small></button>
              <button className="metro-live-tile tile-blue-3" onClick={() => goTo(getItemTarget(textCare))}><span>TC</span><small>TextCare</small></button>
              <button className="metro-live-tile tile-wide" onClick={() => goTo(getItemTarget(department))}>
                <span>TS</span>
                <strong>Teacher Space</strong>
              </button>
            </div>
          </div>
          <div className="metro-floating-note note-one">
            <b>Today</b>
            <span>Plan • Teach • Review</span>
          </div>
          <div className="metro-floating-note note-two">
            <b>WP8 Motion</b>
            <span>Slide, pivot, tile</span>
          </div>
        </div>
      </section>

      <section className="metro-home-section metro-quick-section" aria-labelledby="quick-title">
        <SectionIntro
          kicker="Quick Access"
          title="Start with the tools you need most"
          text="Jump into the core spaces that help you prepare, teach and manage more effectively."
        />
        <div className="metro-quick-grid" id="quick-title">
          {quickTiles.map((tile, index) => (
            <QuickTile key={tile.title} {...tile} delay={index * 85} />
          ))}
        </div>
      </section>

      <section className="metro-home-section" aria-labelledby="can-do-title">
        <SectionIntro
          kicker="Teaching Workflow"
          title="Everything you need for a more effective English classroom"
          text="The homepage now focuses on what a teacher needs every day: faster preparation, clearer delivery and better classroom engagement."
        />
        <div className="metro-benefit-grid" id="can-do-title">
          {benefits.map(([title, text], index) => (
            <BenefitCard key={title} index={index} title={title} text={text} />
          ))}
        </div>
      </section>

      <section className="metro-home-section metro-panorama-section" aria-labelledby="experiences-title">
        <SectionIntro
          kicker="Featured Experiences"
          title="Featured teaching experiences"
          text="Swipe on mobile or scan across the row on desktop. Each card behaves like a modern Metro tile."
        />
        <div className="metro-panorama-row" id="experiences-title" aria-label="Featured teaching experiences">
          {experiences.map(([icon, title, text, target], index) => (
            <ExperienceCard key={title} icon={icon} title={title} text={text} target={target} delay={index * 90} />
          ))}
        </div>
      </section>

      <section className="metro-home-section metro-teacher-section" aria-labelledby="teacher-title">
        <div className="metro-teacher-card" data-reveal>
          <div>
            <span className="metro-kicker">Teacher First</span>
            <h2 id="teacher-title">Built for practical teaching</h2>
            <p>
              Brian English Studio is designed to support real classroom needs, from lesson preparation to learner engagement.
            </p>
          </div>
          <div className="metro-teacher-points">
            <span>Save preparation time</span>
            <span>Create visually engaging materials</span>
            <span>Keep tools in one unified system</span>
            <span>Work smoothly across desktop, tablet and phone</span>
          </div>
        </div>
      </section>

      <section className="metro-home-cta" aria-labelledby="cta-title" data-reveal>
        <span className="metro-kicker">Next Lesson</span>
        <h2 id="cta-title">Ready to build your next lesson?</h2>
        <p>Explore the studio and start with the tools that match your teaching style.</p>
        <div className="metro-hero-actions compact">
          <MetroAction target={`#/${startRoute}`}>Open Studio</MetroAction>
          <MetroAction target="#/apps" variant="secondary">Browse Tools</MetroAction>
        </div>
      </section>

      <section className="metro-home-footer-strip" aria-label="Brian English Studio footer summary" data-reveal>
        <div>
          <img src="/logo-brian-english.png" alt="Brian English Studio" />
          <div>
            <strong>Brian English Studio</strong>
            <p>A smart workspace for practical English teaching.</p>
          </div>
        </div>
        <div className="metro-footer-links">
          <button onClick={() => goTo('#/apps')}>Apps</button>
          <button onClick={() => goTo(`#/${libraryRoute}`)}>Resources</button>
          <button onClick={() => goTo('#/contact')}>Contact</button>
        </div>
      </section>
    </div>
  );
}
