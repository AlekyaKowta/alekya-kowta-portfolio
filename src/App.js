import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './App.css';

// Art images (a-image)
import art1 from './images/a-image1.png';
import art2 from './images/a-image2.png';
import art3 from './images/a-image3.png';
import art4 from './images/a-image4.png';

// Photography images (image)
import photo1 from './images/image1.png';
import photo2 from './images/image2.png';
import photo3 from './images/image3.png';
import photo4 from './images/image4.png';
import photo5 from './images/image5.png';

/* ── Content ─────────────────────────────────────────────── */

const experience = [
  {
    company: 'Capital One',
    via: 'via Mindlance',
    role: 'Product Manager · Product Owner, Account Servicing',
    location: 'McLean, VA',
    dates: 'Jun 2026 – Aug 2026',
    tags: ['Product Strategy', 'Migration', 'Stakeholder Mgmt', 'Agile'],
    points: [
      'Product Owner for the Account Servicing domain and Product Manager for two engineering teams (10 engineers each), overseeing Cases (Complaints, Claims, Fraud Investigations), document association, customer activity/agent notes, and beneficiary/trust entity management.',
      'Led product strategy and delivery for the DFS-to-Capital One migration, coordinating upstream (DFS), internal engineering, and downstream product teams on requirements, sequencing, and decisions; partnered with Legal on fraud, claims, and trust entities.',
      'Directed data mapping across account servicing systems for migration wave planning, flagging issues before execution to reduce downstream risk.',
      'Executed the August migration wave, moving 819,236 accounts from DFS to Capital One and driving remediation of identified issues.',
    ],
  },
  {
    company: 'Dell Technologies',
    role: 'Software Engineer I · Software Engineering Intern',
    location: 'Bangalore, India',
    dates: 'Jan 2022 – Aug 2025',
    tags: ['Java', 'REST APIs', 'Kubernetes', 'Redis', 'Grafana', 'Python'],
    points: [
      'Designed and built full-stack REST APIs and backend services supporting 150M+ connected devices across the full SDLC, working closely with engineering, architecture, and product teams.',
      'Led infrastructure migration to Kubernetes, improving deployment throughput by 20% and cutting deployment latency 35% across microservices.',
      'Built and maintained relational and NoSQL data layers supporting 10M+ daily transactions with zero downtime; presented technical decisions to engineering leadership.',
      'Standardized Agile/Scrum workflows in Confluence (onboarding time −30% across 3 teams), built dashboards tracking 15+ service health metrics (incident detection −25%), and wrote Python automation saving ~4 hours per release.',
    ],
  },
];

const featuredProjects = [
  {
    id: 'askwri',
    variant: 'feature',
    label: 'Featured',
    award: 'AWS Breaking Barriers 2026 · DC Finalist',
    title: 'AskWRI',
    description:
      'Cited research assistant over 580+ World Resources Institute publications. Every sentence is cited to the exact PDF page.',
    metrics: [
      { value: '92%', label: 'recall@5' },
      { value: '~5¢', label: 'per answer' },
      { value: '580+', label: 'WRI publications' },
    ],
    role: "I designed the architecture and built much of the application, as part of team DefinitelyNotAI.",
    details:
      "A cited research assistant over the World Resources Institute's 580+ publications, built by team DefinitelyNotAI; I designed the architecture and built much of the application. Every sentence is checked against its source passage and a Bedrock Guardrails grounding check, then cited to the exact PDF page; when WRI's research doesn't answer the question, it declines instead of guessing. Includes deep-research briefings, fact-checking of drafts, searchable charts and maps, a citation map, and answers in Spanish, Portuguese and Bahasa Indonesia. Agent on AgentCore Runtime with tools behind AgentCore Gateway, hybrid search with reranking over Aurora pgvector. Evaluation: 100% of figures cited, 92% recall@5, ~5\u00a2 per answer.",
    stack: ['Amazon Bedrock', 'Claude', 'Aurora pgvector', 'Lambda', 'Terraform', 'Next.js'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/jayparmar16/DefinitelyNotAI' }],
    video: {
      src: '/media/askwri-demo.mp4',
      poster: '/media/askwri-poster.jpg',
      caption: 'AskWRI — product demo',
    },
  },
  {
    id: 'rtx',
    variant: 'rtx',
    label: 'Perception · Edge AI',
    title: 'RTX Autonomous Vehicle Challenge',
    description:
      'Robot perception on a BrainChip Akida neuromorphic chip: a 4-bit quantized classifier and a YOLO detector.',
    metrics: [
      { from: '36%', value: '79%', label: 'Real-world accuracy, raised from 36% to 79%' },
      { value: '0.996', label: 'YOLO detector mAP' },
    ],
    role: "I built the die/obstacle classifier and quantized it for the Akida chip, benchmarked three detectors, and built the target tracking and memory layer.",
    details:
      "Part of GW's team in the RTX (Raytheon) Autonomous Vehicle Challenge, working on the robot's perception (\"Eyes\") on a BrainChip Akida AKD1000 neuromorphic chip. Built a die/obstacle classifier in Keras, quantized it to 4-bit and converted it for Akida 1.0 with no accuracy loss (99.9%, fits in 74 of the chip's 80 neural processors); fine-tuning on real photos lifted real-world accuracy from 36% to 79%. Benchmarked three detectors (OpenCV + classifier, BrainChip YOLO, Ultralytics YOLO): BrainChip YOLO reached 0.996 mAP and runs entirely on the chip, while Ultralytics YOLO can't convert to Akida 1.0. Also built a tracking and target-memory layer that keeps a lock on targets the judges move mid-run and re-acquires them from Leader's Intent hints.",
    stack: ['Python', 'Keras', 'Akida', 'OpenCV'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/gwu-rtx-26-27' }],
  },
  {
    id: 'debatrium',
    variant: 'deb',
    label: 'Multi-agent',
    title: 'Debatrium',
    description:
      'A 9-agent AI system running structured, multi-perspective debates on a distributed AWS backend.',
    metrics: [{ value: '9', label: 'Cooperating agents' }],
    details:
      "A 9-agent system orchestrating GPT-4o and NVIDIA NIM models to run structured, multi-perspective debate, with an iterative feedback and quality-control loop refining agent outputs. Distributed backend on AWS: EC2 Auto Scaling Groups, 12 SQS FIFO queues with dead-letter handling, and ElastiCache Redis (Multi-AZ, TLS), secured via API Gateway and Firebase Auth.",
    stack: ['Python', 'AWS', 'GPT-4o', 'NVIDIA NIM', 'SQS', 'Redis'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/AlekyaKowta/multi-agent-debate-model' }],
    image: {
      src: '/media/debatrium-architecture.png',
      alt: 'Debatrium AWS architecture: API Gateway, orchestrator, researcher, critic and judge agent pools on SQS queues with dead-letter queues, DynamoDB and Lambda flow control',
    },
  },
  {
    id: 'carbon',
    variant: 'sm',
    label: 'Data · Routing',
    title: 'Carbon-Aware Freight Routing',
    description: 'Data pipeline and routing app over a ~960-node road network to cut estimated carbon output.',
    glyph: { big: '~960', small: 'road-network nodes', art: 'network' },
    details:
      "An end-to-end data pipeline and routing application over a ~960-node road network enriched with real-world emissions and elevation data. Benchmarked multiple algorithmic approaches, improving routing efficiency while reducing estimated carbon output.",
    stack: ['Python', 'Pandas', 'PyTorch'],
    links: [
      {
        label: 'View on GitHub',
        href: 'https://github.com/JSciarillo/Multi-Objective-Reinforcement-Learning-for-Carbon-Aware-Global-Logistics',
      },
    ],
  },
  {
    id: 'tai',
    variant: 'sm',
    award: '1st Place',
    title: 'Trustworthy AI Hackathon',
    description: 'A tool that turns complex datasets into clear stats and visuals for non-technical stakeholders.',
    glyph: { big: '1st', small: 'Trustworthy AI Hackathon', art: 'bars' },
    details:
      "An open-source analytical tool translating complex datasets into clear summary statistics and visualizations for non-technical stakeholders, built under hackathon time constraints.",
    stack: ['Python', 'Pandas', 'Jupyter'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/AlekyaKowta/TAI-Hackathon-Riverhouse-Problem5' }],
  },
  {
    id: 'food',
    variant: 'sm',
    award: 'GeorgeHacks · Best Use of Solana',
    title: 'Resilient Food',
    description: 'Disaster-resilient food coordination platform with SMS alerts and on-chain donor receipts.',
    glyph: { big: '3', small: 'vendors · farmers · NGOs', art: 'hub' },
    details:
      "A disaster-resilient food coordination platform connecting local vendors, farmers, and NGOs when infrastructure fails. Real-time SMS alerts fire on USGS/weather triggers, AI market-pulse summaries flag price shocks, digital ration tickets keep economic activity local, and donor transparency is enforced via on-chain Solana receipts.",
    stack: ['Python', 'Gemini', 'Solana', 'Twilio'],
    links: [
      { label: 'View on Devpost', href: 'https://devpost.com/software/resilientfood' },
      { label: 'GitHub', href: 'https://github.com/AlekyaKowta/GeorgeHacks_Food4All' },
    ],
  },
  {
    id: 'traffic',
    variant: 'sm',
    label: 'Computer vision',
    title: 'Adaptive Traffic Model Scaling',
    description: 'Compared YOLOv8 model sizes for traffic monitoring.',
    glyph: { big: 'n · s · m', small: 'YOLOv8 model sizes', art: 'sizes' },
    details:
      "Model scaling analysis for adaptive traffic monitoring, comparing YOLOv8 model sizes on a TrafficCAM subset. Involved extensive cleaning, validation, and preprocessing of large image datasets to train and evaluate detection models for real-world conditions.",
    stack: ['Python', 'YOLOv8'],
    links: [{ label: 'View on GitHub', href: 'https://github.com/AlekyaKowta/adaptive-traffic-model-scaling' }],
  },
];

const moreProjects = [
  {
    title: 'Security Research & Tooling',
    note: 'Published in IEEE; co-authored Springer chapter, Cyber Intelligence and Information Retrieval',
    stack: 'Python · Network Security · IoT',
    links: [],
  },
  {
    title: 'AI-Generated Image Verification',
    note: 'Human vs. AI image classification with on-chain voting',
    stack: 'Python · Selenium · Ethereum · Solidity',
    links: [{ label: 'GitHub', href: 'https://github.com/jayparmar16/VoteAI-Image-Decentralized-Platform' }],
  },
  {
    title: 'Smart Walking System',
    note: 'Patent application (2022), assistive navigation',
    stack: 'IoT · Embedded Systems',
    links: [],
  },
];

const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'C#', 'JavaScript', 'SQL', 'C++'] },
  { group: 'Full-Stack & Web', items: ['React', 'Spring Boot', 'ASP.NET Core MVC', '.NET', 'REST APIs', 'Microservices', 'HTML', 'CSS'] },
  { group: 'Product & Agile', items: ['Product Strategy', 'Roadmap Planning', 'Stakeholder Management', 'Agile/Scrum', 'Sprint Planning', 'Backlog (Jira)', 'Requirements Gathering', 'TDD'] },
  { group: 'Cloud & DevOps', items: ['AWS (EC2, Lambda, S3, Aurora, DynamoDB, Cognito, CloudFront, CloudWatch, VPC, IAM)', 'Terraform', 'Azure', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Linux'] },
  { group: 'Data & Tools', items: ['Oracle', 'MySQL', 'NoSQL', 'Redis', 'Kafka', 'PowerBI', 'Grafana', 'Confluence'] },
  { group: 'AI / ML', items: ['Amazon Bedrock', 'Bedrock AgentCore', 'Bedrock Guardrails', 'RAG (pgvector, Titan Embeddings)', 'Claude API', 'OpenAI GPT-4o API', 'Prompt Engineering', 'PyTorch', 'Pandas'] },
];

const education = [
  {
    school: 'The George Washington University',
    degree: 'M.S. Computer Science',
    detail: 'GPA 3.9 / 4.0 · Data Structures & Algorithms, ML & AI, Distributed Systems',
    location: 'Washington, DC',
    dates: 'May 2027',
  },
  {
    school: 'Vellore Institute of Technology',
    degree: 'B.Tech Information Technology',
    detail: 'GPA 9.04 / 10',
    location: 'Tamil Nadu, India',
    dates: 'May 2022',
  },
];

const gallery = {
  art: [art1, art2, art3, art4],
  photo: [photo1, photo2, photo3, photo4, photo5],
};

const navItems = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
];

/* ── Hooks & helpers ─────────────────────────────────────── */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function useTheme() {
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'dark'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0f1115' : '#f4efe4');
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // storage unavailable — theme still applies for this visit
    }
  }, [theme]);

  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

/* ── Components ──────────────────────────────────────────── */

// Seigaiha (青海波) wave scales. Rows are 10 units apart and alternate
// offset; the pattern tile repeats every 40 × 20 units.
function SeigaihaPattern({ id, scale = 1 }) {
  const rows = [0, 10, 20, 30, 40];
  const circles = [];
  rows.forEach((y, r) => {
    const xs = r % 2 === 0 ? [-40, 0, 40, 80] : [-20, 20, 60];
    xs.forEach((x) => circles.push([x, y]));
  });
  return (
    <pattern id={id} width="40" height="20" patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
      {circles.map(([x, y]) => (
        <g key={`${x}-${y}`} className="scale">
          {[20, 15.5, 11, 6.5, 2.5].map((r) => (
            <circle key={r} cx={x} cy={y} r={r} />
          ))}
        </g>
      ))}
    </pattern>
  );
}

function WaveRail() {
  const railRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = null;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        // Period of the pattern is 40px (tile scaled ×2), so modulo keeps it seamless
        const offset = (window.scrollY * 0.25) % 40;
        if (railRef.current) railRef.current.style.transform = `translateY(${-offset}px)`;
        frame = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <aside className="wave-rail" aria-hidden="true">
      <svg ref={railRef} className="wave-rail-svg">
        <defs>
          <SeigaihaPattern id="seigaiha-rail" scale={2} />
        </defs>
        <rect width="100%" height="100%" fill="url(#seigaiha-rail)" />
      </svg>
      <span className="wave-rail-label">波 · nami</span>
    </aside>
  );
}

// Stylised great-wave crest for the hero background
function WaveCrest() {
  return (
    <svg className="wave-crest" viewBox="0 0 600 400" aria-hidden="true">
      <path
        className="crest-fill"
        d="M0 400 L0 300 C60 280 110 240 150 190 C190 140 200 80 260 50 C330 15 420 30 460 90 C490 135 470 190 425 200 C395 207 372 188 380 162 C388 140 415 142 420 158 C432 130 410 100 375 100 C320 100 290 150 290 210 C290 290 360 340 450 340 C510 340 560 320 600 300 L600 400 Z"
      />
      <path
        className="crest-line"
        d="M20 320 C90 300 140 250 180 200 C220 150 230 100 280 75 C340 45 410 60 440 105"
      />
      <path
        className="crest-line"
        d="M40 345 C120 330 180 290 225 240 C260 200 270 150 310 125 C350 100 395 110 410 135"
      />
      <path
        className="crest-line"
        d="M320 250 C340 300 390 320 450 318 C510 316 555 298 600 280"
      />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} className="crest-foam" cx={250 + i * 38} cy={48 + Math.abs(i - 2.5) * 12} r={4 - Math.abs(i - 2.5) * 0.6} />
      ))}
    </svg>
  );
}

function ThemeToggle({ theme, onToggle }) {
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label={`Switch to ${next} theme`} title={`Switch to ${next} theme`}>
      {theme === 'dark' ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="2.5" x2="12" y2="5" transform={`rotate(${a} 12 12)`} />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}

function Section({ id, index, kanji, title, children }) {
  return (
    <section id={id} className="section">
      <header className="section-head">
        <span className="section-index">
          {String(index).padStart(2, '0')} / <span className="kanji">{kanji}</span>
        </span>
        <h2>{title}</h2>
      </header>
      {children}
    </section>
  );
}

// Decorative "neuromorphic spike" bars for the RTX card; tall bars are lit
const SPIKE_HEIGHTS = [18, 34, 12, 62, 20, 8, 44, 90, 26, 14, 52, 30, 10, 72, 22, 40, 16, 84, 28, 12, 56, 36, 20, 68, 14, 46, 24, 96, 18, 38, 10, 58];

function Spikes() {
  return (
    <div className="spikes" aria-hidden="true">
      {SPIKE_HEIGHTS.map((h, i) => (
        <i key={i} className={h > 60 ? 'on' : undefined} style={{ '--h': `${h}%` }} />
      ))}
    </div>
  );
}

// Small line drawings for the compact cards
function GlyphArt({ art }) {
  if (art === 'network')
    return (
      <svg viewBox="0 0 120 90" fill="none">
        <g stroke="currentColor" strokeWidth=".8">
          <path d="M8 70 L32 40 L58 58 L84 22 L112 46 M32 40 L44 12 L84 22 M58 58 L76 82 L112 46 M8 70 L76 82" />
        </g>
        <g fill="currentColor">
          {[[8, 70], [32, 40], [58, 58], [84, 22], [112, 46], [44, 12], [76, 82]].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.4" />
          ))}
        </g>
        <path className="glyph-hl" d="M8 70 L32 40 L58 58 L84 22" strokeWidth="1.6" />
      </svg>
    );
  if (art === 'bars')
    return (
      <svg viewBox="0 0 120 90" fill="none">
        <g fill="currentColor" opacity=".55">
          <rect x="10" y="50" width="14" height="36" />
          <rect x="32" y="30" width="14" height="56" />
          <rect x="54" y="60" width="14" height="26" />
          <rect x="76" y="18" width="14" height="68" />
        </g>
        <rect className="glyph-fill" x="98" y="6" width="14" height="80" />
      </svg>
    );
  if (art === 'hub')
    // Three groups linked through one shared platform
    return (
      <svg viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth=".9">
        <path d="M60 45 L18 16 M60 45 L102 16 M60 45 L60 82" />
        <circle cx="18" cy="16" r="9" />
        <circle cx="102" cy="16" r="9" />
        <circle cx="60" cy="82" r="7" />
        <circle className="glyph-hl" cx="60" cy="45" r="12" strokeWidth="1.5" />
        <circle className="glyph-fill" cx="60" cy="45" r="4" stroke="none" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 90" fill="none" stroke="currentColor" strokeWidth=".9">
      <rect x="6" y="56" width="22" height="22" />
      <rect x="38" y="42" width="34" height="36" />
      <rect className="glyph-hl" x="82" y="22" width="32" height="56" strokeWidth="1.5" />
      <path d="M0 84 H120" opacity=".6" />
    </svg>
  );
}

// Fades cards up as they scroll into view (skipped for reduced motion)
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll('.reveal');
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    root.classList.add('reveal-ready');
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            obs.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Metrics({ metrics }) {
  return (
    <div className="metrics">
      {metrics.map((m) => (
        <div key={m.label}>
          {m.from ? (
            <span className="metric-value shift">
              <span className="from">{m.from}</span>
              <span className="to-arrow" aria-hidden="true">→</span>
              <span>{m.value}</span>
            </span>
          ) : (
            <span className="metric-value">{m.value}</span>
          )}
          <span className="metric-label">{m.label}</span>
        </div>
      ))}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const num = String(index + 1).padStart(2, '0');
  const titleId = `project-${project.id}`;
  const isFeature = project.variant === 'feature';
  const panelId = `details-${project.id}`;
  const hasDetails = Boolean(project.role || project.details);
  const [open, setOpen] = useState(false);
  const isPhone = useMediaQuery('(max-width: 720px)');
  const triggerRef = useRef(null);
  const closeRef = useRef(null);
  const panelRef = useRef(null);
  const wasOpen = useRef(false);

  // Focus moves into the details when they open and back to the trigger when they close.
  // preventScroll stops the browser jumping to the half-animated panel.
  useEffect(() => {
    if (open) closeRef.current?.focus({ preventScroll: true });
    else if (wasOpen.current) triggerRef.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  // Desktop: bring the whole card into view, and let the card grow if the text is longer than it
  useEffect(() => {
    if (!open || isPhone || !panelRef.current) return;
    const panel = panelRef.current;
    const box = panel.parentElement;
    if (panel.scrollHeight > box.clientHeight) box.style.minHeight = `${panel.scrollHeight}px`;
    const navH = document.querySelector('.nav')?.offsetHeight ?? 0;
    const top = box.getBoundingClientRect().top;
    if (top < navH + 8) {
      window.scrollBy({ top: top - navH - 16, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
    return () => {
      box.style.minHeight = '';
    };
  }, [open, isPhone]);

  // Phone: the sheet is the only thing that scrolls while it is open
  useEffect(() => {
    if (!open || !isPhone) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prev;
    };
  }, [open, isPhone]);

  const close = () => setOpen(false);

  const detailsContent = (
    <>
      <div className="details-head">
        <span className="card-num">What I did</span>
        <button ref={closeRef} type="button" className="details-close" onClick={close} aria-label="Close details">
          ×
        </button>
      </div>
      <h4 className="details-title">{project.title}</h4>
      {project.role && (
        <p className="card-role">
          <strong>My role: </strong>
          {project.role}
        </p>
      )}
      {project.details && <p className="card-more">{project.details}</p>}
    </>
  );

  const panelProps = {
    id: panelId,
    ref: panelRef,
    inert: !open,
    'aria-label': `${project.title}: what I did`,
    onKeyDown: (e) => e.key === 'Escape' && close(),
  };

  let panel = null;
  if (hasDetails && !isPhone) {
    panel = (
      <div {...panelProps} role="region" className={`details-panel${open ? ' is-open' : ''}`}>
        {detailsContent}
      </div>
    );
  }
  const sheet =
    hasDetails && isPhone
      ? createPortal(
          <>
            <div className={`details-backdrop${open ? ' is-open' : ''}`} onClick={close} aria-hidden="true" />
            <div {...panelProps} role="dialog" aria-modal="true" className={`details-sheet${open ? ' is-open' : ''}`}>
              <div className="sheet-handle" aria-hidden="true" />
              {detailsContent}
            </div>
          </>,
          document.body
        )
      : null;

  const top = (
    <div className="card-top">
      <span className="card-num">{isFeature ? `${num} / ${project.label}` : num}</span>
      {!isFeature && project.award && <span className="award">{project.award}</span>}
      {!isFeature && !project.award && project.label && <span>{project.label}</span>}
    </div>
  );

  const body = (
    <>
      {isFeature && project.award && (
        <p>
          <span className="award">{project.award}</span>
        </p>
      )}
      <h3 className="card-title" id={titleId}>
        {project.title}
      </h3>
      <p className="card-desc">{project.description}</p>
      {project.metrics && <Metrics metrics={project.metrics} />}
      {hasDetails && (
        <button
          ref={triggerRef}
          type="button"
          className="details-trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(true)}
        >
          What I did
        </button>
      )}
      <ul className="tags" aria-label="Tools">
        {project.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <div className="card-links">
        {project.links.map((l) => (
          <a key={l.href} className="link-u" href={l.href} target="_blank" rel="noreferrer">
            {l.label} <span className="ext" aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        ))}
      </div>
    </>
  );

  if (isFeature) {
    return (
      <article className="card card--feature reveal" aria-labelledby={titleId}>
        <figure className="media">
          <video controls preload="metadata" playsInline poster={project.video.poster}>
            <source src={project.video.src} type="video/mp4" />
          </video>
          <figcaption>{project.video.caption}</figcaption>
        </figure>
        <div className="card-body">
          {top}
          {body}
        </div>
        {panel}
        {sheet}
      </article>
    );
  }

  return (
    <article className={`card card--${project.variant} reveal`} aria-labelledby={titleId}>
      {top}
      {project.variant === 'rtx' && <Spikes />}
      {project.image && (
        <a className="card-img" href={project.image.src} target="_blank" rel="noreferrer">
          <img src={project.image.src} alt={project.image.alt} width="1990" height="1480" loading="lazy" />
          <span>Architecture · click to enlarge ↗</span>
        </a>
      )}
      {project.glyph && (
        <div className="glyph" aria-hidden="true">
          <span className="glyph-big">
            {project.glyph.big}
            <small>{project.glyph.small}</small>
          </span>
          <GlyphArt art={project.glyph.art} />
        </div>
      )}
      {body}
      {panel}
      {sheet}
    </article>
  );
}

function Typewriter({ text }) {
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? text : ''));

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(timer);
    }, 38);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <p className="typewriter">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {shown}
        <span className="cursor">▍</span>
      </span>
    </p>
  );
}

/* ── App ─────────────────────────────────────────────────── */

function App() {
  const [theme, toggleTheme] = useTheme();
  const projectsRef = useReveal();

  return (
    <div className="App">
      <WaveRail />

      <nav className="nav">
        <a href="#top" className="monogram" aria-label="Back to top">
          AK
        </a>
        <div className="nav-links">
          {navItems.map((n) => (
            <a key={n.id} href={`#${n.id}`}>
              {n.label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
          <a href="/Alekya_Kowta_Resume.pdf" target="_blank" rel="noreferrer" className="btn btn-accent">
            Resume ↗
          </a>
        </div>
      </nav>

      <main className="page">
        {/* Hero */}
        <header id="top" className="hero">
          <WaveCrest />
          <p className="eyebrow">Arlington, VA · Washington, DC</p>
          <h1 className="hero-name">Alekya Kowta</h1>
          <p className="hero-role">
            Product Manager <span className="amp">&amp;</span> Software Engineer
          </p>
          <Typewriter text="Shipping account-servicing platforms at Capital One; previously built backend systems for 150M+ devices at Dell." />
          <div className="hero-ctas">
            <a href="#projects" className="btn btn-accent">
              View projects
            </a>
            <a href="/Alekya_Kowta_Resume.pdf" target="_blank" rel="noreferrer" className="btn">
              Resume ↗
            </a>
            <a href="https://www.github.com/AlekyaKowta" target="_blank" rel="noreferrer" className="btn">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/alekya-kowta" target="_blank" rel="noreferrer" className="btn">
              LinkedIn ↗
            </a>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>819,236</dt>
              <dd>accounts migrated</dd>
            </div>
            <div>
              <dt>150M+</dt>
              <dd>devices served</dd>
            </div>
            <div>
              <dt>2 × 10</dt>
              <dd>engineers led as PM</dd>
            </div>
          </dl>
        </header>

        {/* Experience */}
        <Section id="experience" index={1} kanji="経験" title="Experience">
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.company} className="job">
                <div className="job-meta">
                  <span className="job-dates">{job.dates}</span>
                  <span className="job-location">{job.location}</span>
                </div>
                <div className="job-body">
                  <h3>
                    {job.company}
                    {job.via && <span className="job-via"> ({job.via})</span>}
                  </h3>
                  <p className="job-role">{job.role}</p>
                  <ul className="job-points">
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <ul className="chips">
                    {job.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="subgrid">
            <div>
              <h3 className="subhead">Skills</h3>
              <dl className="skills">
                {skills.map((s) => (
                  <div key={s.group} className="skill-row">
                    <dt>{s.group}</dt>
                    <dd>
                      <ul className="chips">
                        {s.items.map((i) => (
                          <li key={i}>{i}</li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="subhead">Education</h3>
              <ul className="education">
                {education.map((e) => (
                  <li key={e.school}>
                    <span className="job-dates">{e.dates}</span>
                    <h4>{e.school}</h4>
                    <p className="job-role">{e.degree}</p>
                    <p className="muted">{e.detail}</p>
                    <p className="muted small">{e.location}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" index={2} kanji="作品" title="Projects">
          <div className="bento" ref={projectsRef}>
            {featuredProjects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>

          <h3 className="subhead">More work</h3>
          <ul className="more-list">
            {moreProjects.map((p) => (
              <li key={p.title}>
                <div>
                  <h4>{p.title}</h4>
                  <p className="muted">{p.note}</p>
                </div>
                <span className="more-stack">{p.stack}</span>
                <span className="more-links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                      {l.label} ↗
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Section>

        {/* Beyond the code */}
        <Section id="beyond" index={3} kanji="余白" title="Beyond the Code">
          <p className="lede">
            Where algorithms meet aesthetics. <em>I paint with light, and sketch with silence.</em>
          </p>

          <div className="gallery-block">
            <h3 className="subhead">Art &amp; Illustration</h3>
            <div className="gallery gallery-art">
              {gallery.art.map((src, i) => (
                <figure key={src}>
                  <img src={src} alt={`Artwork ${i + 1} by Alekya Kowta`} loading="lazy" />
                  <figcaption>Art {String(i + 1).padStart(2, '0')}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="gallery-block">
            <h3 className="subhead">Photography</h3>
            <div className="gallery gallery-photo">
              {gallery.photo.map((src, i) => (
                <figure key={src}>
                  <img src={src} alt={`Photograph ${i + 1} by Alekya Kowta`} loading="lazy" />
                  <figcaption>Photo {String(i + 1).padStart(2, '0')}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Section>
      </main>

      {/* Contact */}
      <footer id="contact" className="footer">
        <div className="footer-inner">
          <p className="section-index">
            04 / <span className="kanji">連絡</span>
          </p>
          <h2 className="footer-title">Let's build something.</h2>
          <p className="muted">Open to product and engineering roles, and collaborations.</p>
          <div className="footer-links">
            <a href="mailto:a.kowta@gwu.edu">a.kowta@gwu.edu</a>
            <a href="tel:7039460261">703-946-0261</a>
            <a href="/Alekya_Kowta_Resume.pdf" target="_blank" rel="noreferrer">
              Resume ↗
            </a>
            <a href="https://www.linkedin.com/in/alekya-kowta" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href="https://www.github.com/AlekyaKowta" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Alekya Kowta · Arlington, VA</span>
            <span>Built with React</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
