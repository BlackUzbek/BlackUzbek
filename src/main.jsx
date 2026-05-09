import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, OrbitControls, Sparkles } from '@react-three/drei';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BookOpen, Code2, Languages, Menu, PenTool, Rocket, Send, ShieldCheck, Sparkle, Star, X } from 'lucide-react';
import { defaultContent } from './data/content';
import './styles.css';

const iconMap = { Code2, Languages, PenTool, Rocket };
const API_URL = import.meta.env.VITE_API_URL || '';

function Scene() {
  const sphere = useRef();
  const torus = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (sphere.current) {
      sphere.current.rotation.x = t * 0.2;
      sphere.current.rotation.y = t * 0.32;
    }
    if (torus.current) {
      torus.current.rotation.x = t * 0.18;
      torus.current.rotation.z = t * 0.26;
    }
  });

  return (
    <>
      <ambientLight intensity={0.65} />
      <pointLight position={[4, 5, 5]} intensity={2.1} color="#ff2b3d" />
      <pointLight position={[-4, -3, 3]} intensity={1.2} color="#ffffff" />
      <Sparkles count={75} scale={[7, 4, 5]} size={2.4} speed={0.35} color="#ff3145" />
      <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.4}>
        <mesh ref={sphere} position={[0, 0.1, 0]} castShadow>
          <icosahedronGeometry args={[1.45, 5]} />
          <MeshDistortMaterial color="#151515" emissive="#5d0710" emissiveIntensity={0.45} roughness={0.22} metalness={0.78} distort={0.22} speed={1.2} />
        </mesh>
      </Float>
      <mesh ref={torus} position={[0, 0, 0]}>
        <torusGeometry args={[2.05, 0.018, 16, 160]} />
        <meshStandardMaterial color="#ff1731" emissive="#ff1731" emissiveIntensity={1.4} />
      </mesh>
      <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.9}>
        <group position={[-1.75, -1.05, 0.5]} rotation={[0.4, -0.6, 0.18]}>
          {[0, 0.16, 0.32].map((offset) => (
            <mesh key={offset} position={[0, offset, 0]}>
              <boxGeometry args={[1.1, 0.09, 0.72]} />
              <meshStandardMaterial color={offset === 0.16 ? '#ffffff' : '#111111'} emissive={offset === 0.16 ? '#331111' : '#ff1731'} emissiveIntensity={0.12} roughness={0.35} metalness={0.35} />
            </mesh>
          ))}
        </group>
      </Float>
      <Float speed={1.1} rotationIntensity={0.35} floatIntensity={0.65}>
        <group position={[1.55, -1.22, 0.15]} rotation={[0.08, -0.36, 0]}>
          {[0, 0.24, 0.48, 0.72, 0.96].map((offset) => (
            <mesh key={offset} position={[offset, 0, 0]}>
              <boxGeometry args={[0.14, 0.58, 0.045]} />
              <meshStandardMaterial color="#ffffff" emissive="#ff1731" emissiveIntensity={0.28} />
            </mesh>
          ))}
        </group>
      </Float>
      <OrbitControls enablePan={false} enableZoom={false} autoRotate autoRotateSpeed={0.45} />
    </>
  );
}

function BackgroundFX() {
  return (
    <div className="background-fx" aria-hidden="true">
      <div className="gradient-orb orb-red" />
      <div className="gradient-orb orb-white" />
      <div className="digital-grid" />
      <div className="scanline" />
    </div>
  );
}

function Header({ nav }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a href="#top" className="brand" aria-label="IMKON LC bosh sahifa">
        <span className="brand-mark">I</span>
        <span>IMKON <b>LC</b></span>
      </a>
      <nav className={open ? 'nav open' : 'nav'}>
        {nav.map((item) => <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} onClick={() => setOpen(false)}>{item}</a>)}
        <a className="admin-link" href="#admin">Admin</a>
      </nav>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Menyuni ochish/yopish">{open ? <X /> : <Menu />}</button>
    </header>
  );
}

function Hero({ content }) {
  const heroRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 130]);

  function onMove(event) {
    const rect = heroRef.current.getBoundingClientRect();
    setTilt({ x: ((event.clientX - rect.left) / rect.width - 0.5) * 16, y: ((event.clientY - rect.top) / rect.height - 0.5) * -16 });
  }

  return (
    <section id="top" ref={heroRef} onMouseMove={onMove} className="hero section-shell">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <span className="eyebrow"><Sparkle size={16} /> {content.eyebrow}</span>
        <h1>{content.title}</h1>
        <p>{content.text}</p>
        <div className="hero-actions">
          <a className="btn primary magnetic" href="#kontakt">{content.primaryCta}<ArrowRight size={18} /></a>
          <a className="btn ghost" href="#kurslar">{content.secondaryCta}</a>
        </div>
      </motion.div>
      <motion.div className="hero-stage" style={{ y, rotateX: tilt.y, rotateY: tilt.x }}>
        <div className="holo-panel panel-a"><BookOpen /> Live workshop</div>
        <div className="holo-panel panel-b"><ShieldCheck /> Portfolio-ready</div>
        <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.6]} performance={{ min: 0.5 }}>
          <Suspense fallback={null}><Scene /></Suspense>
        </Canvas>
      </motion.div>
    </section>
  );
}

function About({ content }) {
  return (
    <section id="haqida" className="section-shell about">
      <div className="section-heading"><span className="eyebrow">IMKON LC haqida</span><h2>Ta’lim, texnologiya va ambitsiya bir nuqtada.</h2></div>
      <div className="stats-grid">{content.stats.map((stat) => <motion.div whileHover={{ y: -8, rotateX: 6 }} className="glass-card stat-card" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></motion.div>)}</div>
      <div className="timeline">{content.timeline.map((item) => <div className="timeline-item" key={item.title}><span>{item.year}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></div>)}</div>
    </section>
  );
}

function Courses({ courses }) {
  return (
    <section id="kurslar" className="section-shell courses">
      <div className="section-heading"><span className="eyebrow">Kurslar</span><h2>Interaktiv kurs kartalari — har biri real natijaga yo‘naltirilgan.</h2></div>
      <div className="course-grid">{courses.map((course) => { const Icon = iconMap[course.icon] || BookOpen; return <motion.article whileHover={{ rotateX: 8, rotateY: -8, scale: 1.03 }} className="glass-card course-card" key={course.title}><div className="icon-pill"><Icon /></div><span>{course.level} • {course.duration}</span><h3>{course.title}</h3><p>{course.desc}</p><a href="#kontakt">Kursga yozilish <ArrowRight size={16} /></a></motion.article>; })}</div>
    </section>
  );
}

function Mentors({ mentors }) {
  return (
    <section id="mentorlar" className="section-shell mentors">
      <div className="section-heading"><span className="eyebrow">Mentorlar</span><h2>Premium learning journey uchun tajribali ustozlar.</h2></div>
      <div className="mentor-grid">{mentors.map((mentor) => <motion.article whileHover={{ y: -10, scale: 1.02 }} className="mentor-card" key={mentor.name}><div className="avatar">{mentor.name.split(' ').map((x) => x[0]).join('')}</div><h3>{mentor.name}</h3><p>{mentor.role}</p><span>{mentor.focus}</span></motion.article>)}</div>
    </section>
  );
}

function Results({ testimonials }) {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setActive((value) => (value + 1) % testimonials.length), 3600);
    return () => clearInterval(timer);
  }, [testimonials.length]);
  return (
    <section id="natijalar" className="section-shell results">
      <div className="section-heading"><span className="eyebrow">Natijalar va fikrlar</span><h2>O‘quvchilarimiz raqamlar emas — o‘sayotgan hikoyalar.</h2></div>
      <div className="results-layout"><div className="achievement"><Star /><strong>97%</strong><span>mentor feedbackdan mamnun demo ko‘rsatkichi</span></div><div className="testimonial glass-card"><p>“{testimonials[active].text}”</p><div><strong>{testimonials[active].name}</strong><span>{testimonials[active].result}</span></div><div className="dots">{testimonials.map((item, i) => <button aria-label={`${item.name} fikrini ko‘rish`} className={i === active ? 'active' : ''} key={item.name} onClick={() => setActive(i)} />)}</div></div></div>
    </section>
  );
}

function Gallery({ items }) {
  return (
    <section id="gallery" className="section-shell gallery">
      <div className="section-heading"><span className="eyebrow">Learning Experience</span><h2>Gallery: dars jarayoni cinematic showcase sifatida.</h2></div>
      <div className="showcase-3d">{items.map((item, index) => <div className="showcase-card" style={{ '--i': index }} key={item}><span>0{index + 1}</span><h3>{item}</h3></div>)}</div>
    </section>
  );
}

function Contact({ content }) {
  const [status, setStatus] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', course: 'Frontend Engineering', message: '' });

  async function submitForm(event) {
    event.preventDefault();
    setStatus('Yuborilmoqda...');
    const response = await fetch(`${API_URL}/api/registrations`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    if (!response.ok) {
      setStatus('Xatolik yuz berdi. Keyinroq urinib ko‘ring.');
      return;
    }
    setForm({ name: '', phone: '', course: 'Frontend Engineering', message: '' });
    setStatus('Arizangiz qabul qilindi. Tez orada bog‘lanamiz!');
  }

  return (
    <section id="kontakt" className="section-shell contact">
      <div className="section-heading"><span className="eyebrow">Contact / Registration</span><h2>Kelajakdagi o‘zingiz bilan bugun uchrashing.</h2></div>
      <div className="contact-layout"><form className="glass-card registration-form" onSubmit={submitForm}><input required placeholder="Ismingiz" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /><input required placeholder="Telefon raqamingiz" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /><select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}><option>Frontend Engineering</option><option>English for Global Careers</option><option>Graphic & Motion Design</option><option>SMM & Digital Growth</option></select><textarea placeholder="Qisqa izoh" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /><button className="btn primary" type="submit">Ariza yuborish <Send size={16} /></button><p className="form-status">{status}</p></form><div className="map-panel"><div className="pulse-map"><span /></div><p>{content.address}</p><strong>{content.phone}</strong><span>{content.telegram}</span></div></div>
    </section>
  );
}

function AdminPanel({ content, setContent }) {
  const [registrations, setRegistrations] = useState([]);
  const [draft, setDraft] = useState(JSON.stringify(content, null, 2));
  const [message, setMessage] = useState('');

  async function loadRegistrations() {
    const response = await fetch(`${API_URL}/api/registrations`);
    if (response.ok) setRegistrations(await response.json());
  }

  useEffect(() => {
    fetch(`${API_URL}/api/registrations`)
      .then((response) => (response.ok ? response.json() : []))
      .then((items) => setRegistrations(items));
  }, []);

  async function saveContent() {
    const parsed = JSON.parse(draft);
    setContent(parsed);
    localStorage.setItem('imkon-content', JSON.stringify(parsed));
    await fetch(`${API_URL}/api/content`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(parsed) });
    setMessage('Kontent saqlandi. MongoDB ulangan bo‘lsa serverga ham yozildi.');
  }

  return (
    <section id="admin" className="section-shell admin-panel">
      <div className="section-heading"><span className="eyebrow">Admin panel</span><h2>Demo kontentni tahrirlash va arizalarni ko‘rish.</h2></div>
      <div className="admin-grid"><div className="glass-card"><h3>Kontent JSON</h3><textarea className="admin-textarea" value={draft} onChange={(e) => setDraft(e.target.value)} /><button className="btn primary" onClick={saveContent}>Saqlash</button><p>{message}</p></div><div className="glass-card"><h3>Ro‘yxatdan o‘tganlar</h3><button className="btn ghost" onClick={loadRegistrations}>Yangilash</button><div className="registration-list">{registrations.map((item) => <article key={item._id || item.createdAt}><strong>{item.name}</strong><span>{item.phone} • {item.course}</span><p>{item.message}</p></article>)}</div></div></div>
    </section>
  );
}

function App() {
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('imkon-content');
    return saved ? JSON.parse(saved) : defaultContent;
  });
  const memoContent = useMemo(() => content, [content]);

  useEffect(() => {
    fetch(`${API_URL}/api/content`)
      .then((response) => (response.ok ? response.json() : null))
      .then((serverContent) => {
        if (serverContent) {
          setContent(serverContent);
          localStorage.setItem('imkon-content', JSON.stringify(serverContent));
        }
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <BackgroundFX />
      <Header nav={memoContent.nav} />
      <main>
        <Hero content={memoContent.hero} />
        <About content={memoContent} />
        <Courses courses={memoContent.courses} />
        <Mentors mentors={memoContent.mentors} />
        <Results testimonials={memoContent.testimonials} />
        <Gallery items={memoContent.gallery} />
        <Contact content={memoContent.contact} />
        <AdminPanel content={memoContent} setContent={setContent} />
      </main>
      <footer>© 2026 IMKON LC. Next-generation ta’lim tajribasi.</footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
