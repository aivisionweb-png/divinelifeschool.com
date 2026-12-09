import { useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Menu, X, BookOpen, Lightbulb, Trophy,
  Users, GraduationCap, CalendarDays, MapPin, Instagram, Play,
  Star, Quote, Sparkles, ChevronRight, Heart, Compass, ShieldCheck
} from 'lucide-react';

const nav = [
  { label: 'Our School', href: '#school' },
  { label: 'Learning', href: '#learning' },
  { label: 'Campus Life', href: '#life' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Events', href: '#events' },
];

const instagram = 'https://www.instagram.com/divinelifeschoolvasna/';

function Seal() {
  return <div className="seal" aria-label="Divine Life School emblem">
    <span className="seal-mark">✦</span>
    <span className="seal-name">DIVINE<br />LIFE</span>
    <span className="seal-line">SCHOOL FOR ENLIGHTENMENT</span>
  </div>;
}

function PhotoSlot({ label, large = false, className = '' }: { label: string; large?: boolean; className?: string }) {
  return <div className={`photo-slot ${large ? 'photo-large' : ''} ${className}`} role="img" aria-label={`${label} photograph placeholder`}>
    <div className="photo-pattern" />
    <div className="photo-label"><span className="photo-dot" />{label}<small>PHOTO TO BE ADDED</small></div>
  </div>;
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-kicker"><span>{number}</span>{children}</div>;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const faqs = [
    ['How can I enquire about admissions?', 'Please connect with the school office through the official Instagram profile for current admission information and next steps.'],
    ['Where is Divine Life School located?', 'Divine Life School is in Vasna, Ahmedabad, Gujarat. Please confirm the best route with the school before visiting.'],
    ['Where can I see school updates?', 'The school shares updates and student activity highlights through its Instagram profile.'],
  ];

  return <div className="site">
    <div className="topline"><span>DIVINE LIFE SCHOOL <i>·</i> VASNA, AHMEDABAD</span><span>Learning today. Leading tomorrow.</span></div>
    <header className="header">
      <a className="brand" href="#top" aria-label="Divine Life School home"><Seal /><span><b>DIVINE LIFE SCHOOL</b><small>VASNA · AHMEDABAD</small></span></a>
      <nav className={menu ? 'nav nav-open' : 'nav'} aria-label="Main navigation">
        {nav.map(n => <a key={n.href} href={n.href} onClick={() => setMenu(false)}>{n.label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setMenu(false)}>Enquire now <ArrowUpRight size={16} /></a>
      </nav>
      <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu}>{menu ? <X /> : <Menu />}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span /> A PLACE TO LEARN, EXPLORE & GROW</div>
          <h1>Curious minds.<br />Confident <em>futures.</em></h1>
          <p className="hero-intro">A school community where learning goes beyond the textbook — nurturing knowledge, character, creativity and the confidence to find your own path.</p>
          <div className="hero-actions">
            <a className="button button-blue" href="#school">Discover our school <ArrowRight size={17} /></a>
            <a className="text-link" href="#life"><span className="play"><Play size={12} fill="currentColor" /></span> Explore campus life</a>
          </div>
          <div className="hero-note"><span className="note-star"><Sparkles size={17} /></span><span>Every learner has a strength worth discovering.</span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo"><PhotoSlot label="The Divine Life School campus" large /></div>
          <div className="hero-sticker"><span className="sticker-star">✳</span><b>LEARN</b><small>· EXPLORE · GROW ·</small></div>
          <div className="hero-caption"><span>01 / A SCHOOL FOR LIFE</span><b>Every day is a new beginning.</b></div>
          <div className="float-card"><span className="float-icon"><Lightbulb size={20} /></span><span><b>Curiosity first</b><small>Learning beyond the classroom</small></span></div>
        </div>
      </section>

      <section className="ticker" aria-label="Our values"><span>THINK</span><i>✳</i><span>CREATE</span><i>✳</i><span>COLLABORATE</span><i>✳</i><span>CELEBRATE</span><i>✳</i><span>GROW</span></section>

      <section className="intro section" id="school">
        <SectionLabel number="01">THE DIVINE LIFE EXPERIENCE</SectionLabel>
        <div className="intro-grid">
          <h2>Education shapes<br />more than <em>minds.</em></h2>
          <div><p className="lead">It shapes the person you become.</p><p>At Divine Life School, Vasna, we believe meaningful education brings together knowledge, values, creativity and real-world experiences. Our aim is to help every learner find their voice and the confidence to use it.</p><a className="under-link" href="#learning">Get to know us <ArrowUpRight size={16} /></a></div>
        </div>
        <div className="intro-values"><div><ShieldCheck /><b>Character</b><span>Values that guide</span></div><div><Compass /><b>Discovery</b><span>Confidence to explore</span></div><div><Heart /><b>Belonging</b><span>Growing together</span></div></div>
      </section>

      <section className="pillars section" id="learning">
        <div className="section-heading"><div><SectionLabel number="02">HOW WE LEARN</SectionLabel><h2>Room to think.<br /><em>Space to become.</em></h2></div><p>Learning takes shape in many ways: through questions, experiments, teamwork, expression and the courage to try something new.</p></div>
        <div className="pillar-grid">
          <article className="pillar-card p-blue"><span className="pillar-no">01 / FOUNDATION</span><BookOpen /><h3>Strong foundations</h3><p>Building knowledge, understanding and a lasting love of learning.</p><span className="pillar-word">KNOWLEDGE</span></article>
          <article className="pillar-card p-yellow"><span className="pillar-no">02 / IMAGINATION</span><Lightbulb /><h3>Creative thinking</h3><p>Making room for ideas, imagination, problem-solving and discovery.</p><span className="pillar-word">CURIOSITY</span></article>
          <article className="pillar-card p-green"><span className="pillar-no">03 / COMMUNITY</span><Users /><h3>Character & community</h3><p>Learning to listen, collaborate, respect and grow together.</p><span className="pillar-word">TOGETHER</span></article>
        </div>
      </section>

      <section className="life section" id="life">
        <div className="life-head"><div><SectionLabel number="03">LIFE AT SCHOOL</SectionLabel><h2>Learning happens<br /><em>everywhere.</em></h2></div><p>From the classroom to the stage and the field, every experience can add a new chapter to a student's story.</p></div>
        <div className="life-grid">
          <div className="life-feature"><PhotoSlot label="Students learning and creating" large /><div className="life-feature-copy"><span>01 / BEYOND THE BOOKS</span><h3>Experiences that stay with you.</h3><p>Explore the moments that make school life memorable.</p></div></div>
          <div className="life-side">
            <article><PhotoSlot label="Sports and teamwork" /><div><span>MOVE · PLAY · BELONG</span><h3>Sports & fitness</h3><p>Learning the value of effort and teamwork.</p></div></article>
            <article><PhotoSlot label="Arts and celebrations" /><div><span>EXPRESS · PERFORM · CELEBRATE</span><h3>Arts & culture</h3><p>Finding new ways to express ideas and talent.</p></div></article>
          </div>
        </div>
      </section>

      <section className="achievement section" id="achievements">
        <div className="achievement-copy"><SectionLabel number="04">IDEAS IN ACTION</SectionLabel><h2>Big ideas.<br /><em>Brave voices.</em></h2><p className="lead">Celebrating effort, imagination and achievement.</p><p>From Spell Bee and debate to Chess and Shark Tank, students get opportunities to think independently, share ideas and discover what they can do.</p><a className="button button-light" href="#gallery">Explore student moments <ArrowRight size={17} /></a></div>
        <div className="achievement-visual"><div className="achievement-photo"><PhotoSlot label="Student achievement moments" large /></div><div className="award-card"><Trophy size={25} /><span><b>Celebrate every milestone</b><small>Every effort deserves recognition.</small></span></div><div className="achievement-tag">IDEAS<br />IN ACTION</div></div>
      </section>

      <section className="events section" id="events">
        <div className="section-heading"><div><SectionLabel number="05">MOMENTS THAT BRING US TOGETHER</SectionLabel><h2>A school year full<br />of <em>stories.</em></h2></div><p>Celebrations, competitions and shared experiences create memories that reach far beyond the school day.</p></div>
        <div className="event-grid">
          <article className="event-card"><PhotoSlot label="Navratri Fiesta" /><div className="event-meta">CULTURE & CELEBRATION <span>01</span></div><h3>Navratri Fiesta</h3><p>Celebrating colour, culture and tradition through music and dance.</p></article>
          <article className="event-card"><PhotoSlot label="Spell Bee and competitions" /><div className="event-meta">LEARNING & ACHIEVEMENT <span>02</span></div><h3>Spell Bee & more</h3><p>Giving young minds the stage to challenge themselves and shine.</p></article>
          <article className="event-card"><PhotoSlot label="Student-led ideas" /><div className="event-meta">INNOVATION & IDEAS <span>03</span></div><h3>Shark Tank</h3><p>Turning imagination into ideas and ideas into confident presentations.</p></article>
        </div>
      </section>

      <section className="gallery section" id="gallery">
        <div className="gallery-top"><div><SectionLabel number="06">THE SCHOOL ALBUM</SectionLabel><h2>Little moments.<br /><em>Big memories.</em></h2></div><span>PHOTO STORIES · DIVINE LIFE SCHOOL</span></div>
        <div className="gallery-grid"><PhotoSlot label="Student life" /><PhotoSlot label="Classroom moments" /><PhotoSlot label="Achievements" /><PhotoSlot label="Sports and activities" /><PhotoSlot label="School celebrations" /></div>
        <p className="gallery-note">School photo gallery — approved campus and student photographs will appear here.</p>
      </section>

      <section className="quote-section"><Quote size={34} /><blockquote>“The aim of education is the knowledge, not of facts, but of values.”</blockquote><span>A belief that guides our learning community</span></section>

      <section className="faq section" id="faq">
        <div className="faq-heading"><SectionLabel number="07">GOOD TO KNOW</SectionLabel><h2>Questions, <em>answered.</em></h2><p>For the most accurate and up-to-date information, please connect with the school directly.</p></div>
        <div className="faq-list">{faqs.map(([q, a], i) => <article className={activeFaq === i ? 'faq-item faq-active' : 'faq-item'} key={q}><button onClick={() => setActiveFaq(activeFaq === i ? null : i)} aria-expanded={activeFaq === i}><span>{q}</span><ChevronRight size={18} /></button>{activeFaq === i && <p>{a}</p>}</article>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div><SectionLabel number="08">COME SAY HELLO</SectionLabel><h2>Let's begin<br /><em>the conversation.</em></h2><p>Want to know more about Divine Life School, Vasna? Connect with the school to learn about admissions and the next steps.</p><div className="contact-location"><MapPin size={18} /> Vasna, Ahmedabad, Gujarat</div></div>
        <div className="contact-panel"><div className="contact-icon"><GraduationCap size={27} /></div><h3>Discover Divine Life School</h3><p>For admission enquiries and school information, please contact the school office.</p><a className="button button-blue" href={instagram} target="_blank" rel="noreferrer">Visit our Instagram <Instagram size={17} /></a><small>Official school updates & student activities</small></div>
      </section>
    </main>

    <footer className="footer"><a className="brand brand-footer" href="#top"><Seal /><span><b>DIVINE LIFE SCHOOL</b><small>VASNA · AHMEDABAD</small></span></a><p>School for Enlightenment.</p><div className="footer-bottom"><span>© {new Date().getFullYear()} Divine Life School, Vasna.</span><span>Learning · Character · Community</span><a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a></div></footer>
  </div>;
}
