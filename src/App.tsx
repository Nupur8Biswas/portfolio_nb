import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolio } from './data/portfolio';
import { Reveal } from './components/Reveal';
import { SectionRail } from './components/SectionRail';
import { SkillDots } from './components/SkillDots';

const navItems = ['About', 'Experience', 'Skills', 'Projects', 'Patents', 'Contact'];

function App() {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 28, mass: 0.4 });

  return (
    <AnimatePresence>
      <div className="site-shell">
        <motion.div className="scroll-meter" style={{ scaleY }} aria-hidden="true" />
        <SectionRail sections={navItems} />
        <header className="topbar">
          <a className="brand" href="#hero" aria-label="Nupur Biswas home">
            <span>NB</span>
            <strong>Nupur Biswas</strong>
          </a>
          <nav aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`}>
                {item}
              </a>
            ))}
          </nav>
        </header>

        <main>
          <section id="hero" className="hero section-dark">
            <div className="hero-copy">
              <motion.h1
                initial={false}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Nupur
                <br />
                Biswas
              </motion.h1>
              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.18 }}
              >
                Data analyst and web consultant turning data into decisions, digital products,
                and measurable impact.
              </motion.p>
              <motion.div
                className="hero-actions"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.28 }}
              >
                <a className="button-primary" href="#projects">
                  View my work <ArrowRight size={18} />
                </a>
                <a className="button-ghost" href={`mailto:${portfolio.profile.email}`}>
                  Contact <Mail size={17} />
                </a>
              </motion.div>
              <div className="hero-location">
                <MapPin size={17} />
                <span>{portfolio.profile.location}</span>
              </div>
            </div>

            <motion.div
              className="cinema-panel"
              initial={false}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Cinematic analytics preview"
            >
              <div className="portrait-plane">
                <img
                  className="portrait-photo"
                  src="/assets/nupur-portrait.jpg"
                  alt="Nupur Biswas"
                />
                <div className="data-card data-card-top">
                  <span>traffic index</span>
                  <div className="sparkline" />
                </div>
                <div className="data-card data-card-bottom">
                  <span>model lift</span>
                  <div className="barset">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
              <div className="film-perf" aria-hidden="true">
                {Array.from({ length: 13 }).map((_, index) => (
                  <span key={index} />
                ))}
              </div>
            </motion.div>

            <a className="scroll-cue" href="#about">
              Scroll to explore <ArrowDown size={17} />
            </a>
          </section>

          <section id="about" className="about section-light">
            <Reveal className="section-heading">
              <span>About me</span>
              <h2>I bridge data, technology, and people.</h2>
            </Reveal>
            <Reveal className="about-grid">
              <div>
                <p>
                  I am a data professional and web consultant based in Melbourne with a Master of
                  Data Science from RMIT University.
                </p>
                <p>
                  My work combines analytics, machine learning, UX thinking, and practical web
                  delivery to help teams understand behavior and build clearer digital experiences.
                </p>
                <a className="button-outline" href="/General_Resume_Sample(NB).docx">
                  Download resume <ArrowDown size={17} />
                </a>
              </div>
              <div className="profile-facts">
                {portfolio.profile.facts.map((fact) => (
                  <article key={fact.label}>
                    <fact.icon size={20} />
                    <div>
                      <strong>{fact.label}</strong>
                      <span>{fact.value}</span>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </section>

          <section id="experience" className="experience section-dark">
            <Reveal className="section-heading">
              <span>Experience</span>
              <h2>My professional journey.</h2>
            </Reveal>
            <div className="experience-layout">
              <div className="timeline">
                {portfolio.experience.map((item, index) => (
                  <Reveal as="article" className="timeline-item" key={item.role} delay={index * 0.06}>
                    <time>{item.period}</time>
                    <div>
                      <h3>{item.role}</h3>
                      <strong>{item.company}</strong>
                      <p>{item.summary}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="education-card">
                <span>Education</span>
                {portfolio.education.map((item) => (
                  <article key={item.degree}>
                    <h3>{item.degree}</h3>
                    <p>{item.school}</p>
                    <time>{item.period}</time>
                  </article>
                ))}
                <blockquote>
                  Data is not just numbers. It is a language that helps us understand people,
                  choices, and change.
                </blockquote>
              </Reveal>
            </div>
          </section>

          <section id="skills" className="skills section-light">
            <Reveal className="section-heading wide-heading">
              <span>Skills</span>
              <h2>A versatile toolkit for data and web.</h2>
              <div className="legend">
                <span>
                  <i className="advanced" /> Advanced
                </span>
                <span>
                  <i className="proficient" /> Proficient
                </span>
                <span>
                  <i className="familiar" /> Familiar
                </span>
              </div>
            </Reveal>
            <div className="skills-grid">
              {portfolio.skills.map((group, index) => (
                <Reveal as="article" className="skill-group" key={group.category} delay={index * 0.05}>
                  <h3>{group.category}</h3>
                  {group.items.map((item) => (
                    <div className="skill-row" key={item.name}>
                      <span>{item.name}</span>
                      <SkillDots level={item.level} />
                    </div>
                  ))}
                </Reveal>
              ))}
            </div>
          </section>

          <section id="projects" className="projects section-dark">
            <Reveal className="section-heading project-heading">
              <span>Projects</span>
              <h2>Selected work that makes an impact.</h2>
              <a href="#contact">
                Start a project <ArrowRight size={17} />
              </a>
            </Reveal>
            <div className="project-grid">
              {portfolio.projects.map((project, index) => (
                <Reveal as="article" className="project-card" key={project.name} delay={index * 0.08}>
                  <div className={`project-preview ${project.variant}`}>
                    <div className="preview-sidebar" />
                    <div className="preview-main">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                  <div className="project-body">
                    <h3>{project.name}</h3>
                    <p>{project.summary}</p>
                    <div className="tags">
                      {project.tech.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section id="patents" className="patents section-light">
            <Reveal className="patent-card">
              <Award size={42} />
              <div>
                <span>Patents</span>
                <h2>{portfolio.patent.title}</h2>
                <p>{portfolio.patent.summary}</p>
              </div>
            </Reveal>
            <Reveal className="cert-card">
              <span>Certifications</span>
              {portfolio.certifications.map((cert) => (
                <article key={cert.name}>
                  <h3>{cert.name}</h3>
                  <p>{cert.issuer}</p>
                </article>
              ))}
            </Reveal>
          </section>

          <section id="contact" className="contact section-dark">
            <Reveal className="contact-copy">
              <span>Let's connect</span>
              <h2>Have a project or idea? Let's build something meaningful.</h2>
              <div className="contact-links">
                <a href={`mailto:${portfolio.profile.email}`}>
                  <Mail size={17} />
                  {portfolio.profile.email}
                </a>
                <a href={portfolio.profile.linkedin}>
                  <Linkedin size={17} />
                  LinkedIn
                </a>
                <a href={portfolio.profile.github}>
                  <Github size={17} />
                  GitHub
                </a>
              </div>
            </Reveal>
            <Reveal as="form" className="contact-form">
              <input aria-label="Name" placeholder="Name" />
              <input aria-label="Email" placeholder="Email" type="email" />
              <textarea aria-label="Message" placeholder="Message" />
              <button type="button">
                Send message <Send size={17} />
              </button>
            </Reveal>
          </section>
        </main>

        <footer className="footer">
          <span>© 2026 Nupur Biswas. All rights reserved.</span>
          <a href="#hero">Back to top</a>
        </footer>
      </div>
    </AnimatePresence>
  );
}

export default App;
