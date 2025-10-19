import React, { useEffect, useMemo, useState } from "react";
import ReactDOM from "react-dom/client";

/**
 * Shreyas Bagrao — React Portfolio (Single File)
 * - Pure CSS (Glassmorphism theme)
 * - Multi-page via hash routing (#home, #projects, #skills, #education, #certificates, #resume, #contact)
 * - Responsive, accessible, and uses only the info you provided
 */

// ----------------- Data -----------------
const PROFILE = {
  name: "Shreyas Bagrao",
  title: "DevOps Developer • CI/CD pipeline • Problem solver",
  email: "Shreyashbagrao0@gmail.com",
  phone: "+91 9130758598",
  location: "Mumbai, India",
  studentLine: "Student • Pune",
  avatar: "images/me.jpg", // fallback handled below
  resume: "resume.pdf",
  socials: {
    linkedin: "https://www.linkedin.com/in/shreyas-bagrao-109aa8289",
    github: "https://github.com/shreyas0114",
  },
};

const ABOUT =
  "I am a DevOps Engineer passionate about automating workflows, optimizing cloud infrastructure, and bridging the gap between development and operations. I enjoy working with CI/CD pipelines, containerization, and monitoring tools to deliver reliable and scalable software systems. Beyond coding, I actively participate in IEEE, student committees, and enjoy mentoring peers.";

const PROJECTS = [
  {
    name: "AR Furniture Preview",
    type: "Web app",
    desc: "Web-based app to visualize furniture in real environments using Augmented Reality.",
    tags: ["WebAR", "Three.js", "UX"],
  },
  {
    name: "Godlike Esports",
    type: "Website",
    desc: "Dedicated website showcasing activities, updates, and information about GodLike Esports.",
    tags: ["Next.js", "Content", "SEO"],
  },
];

const SKILLS = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "SQL",
  "Git",
  "DevOps",
  "CI/CD",
  "Docker",
  "Kubernetes",
  "AWS",
  "Jenkins",
  "Linux",
  "Terraform",
  "Prometheus",
  "Grafana",
];

const EDUCATION = [
  {
    degree: "B.Tech CSE",
    institution: "Pimpri Chinchwad University",
    year: "2023 – 2027",
    specialization: "Computer Science & Engineering",
  },
  {
    degree: "12th (HSC)",
    institution: "Kamladevi Junior College",
    year: "2021 – 2023",
    specialization: "Science",
  },
  {
    degree: "10th (ICSE)",
    institution: "North point School",
    year: "2020 – 2021",
    specialization: "General",
  },
];

const CERTS = [
  {
    label: "AWS Cloud Practitioner – Amazon Web Services",
    url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  },
  {
    label: "Docker & Kubernetes – Udemy",
    url: "https://www.udemy.com/course/docker-and-kubernetes-the-complete-guide/",
  },
  { label: "DevOps Essentials – Coursera", url: "https://www.coursera.org/learn/devops" },
  {
    label: "Red Hat Rh124",
    url: "https://www.redhat.com/en/services/training/rh124-red-hat-system-administration-i",
  },
  {
    label: "Red Hat Rh134",
    url: "https://www.redhat.com/en/services/training/rh134-red-hat-system-administration-ii",
  },
  { label: "DevOps Master – Coursera", url: "https://www.coursera.org/specializations/devops" },
];

const HOBBIES = [
  { icon: "🎮", text: "Gaming & Esports" },
  { icon: "📚", text: "Reading Tech Blogs" },
  { icon: "✈️", text: "Traveling & Exploring Cultures" },
  { icon: "🎨", text: "Painting" },
];

// ----------------- Router hook -----------------
const useRoute = () => {
  const [route, setRoute] = useState(
    (typeof window !== "undefined" && window.location.hash.replace("#", "")) || "home"
  );
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace("#", "") || "home");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  const navigate = (to) => {
    window.location.hash = to;
  };
  return { route, navigate };
};

// ----------------- UI primitives -----------------
const Container = ({ children }) => (
  <div className="container">
    <div className="grid">
      {children}
    </div>
  </div>
);

const Sidebar = ({ route, navigate }) => {
  const links = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "certificates", label: "Certificates" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <aside className="sidebar">
      <div className="profile-card glass">
        <div className="avatar">
          {/* eslint-disable-next-line jsx-a11y/img-redundant-alt */}
          <img
            src={PROFILE.avatar}
            alt={${PROFILE.name} photo}
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/400x400?text=Photo";
              e.currentTarget.style.filter = "grayscale(100%)";
            }}
          />
        </div>
        <div className="name">{PROFILE.name}</div>
        <div className="muted">{PROFILE.location}</div>

        <nav className="side-links">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => navigate(l.id)}
              className={side-link ${route === l.id ? "active" : ""}}
              aria-current={route === l.id ? "page" : undefined}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="cta-row">
          <a className="btn" href={PROFILE.resume} target="_blank" rel="noreferrer">
            Download CV
          </a>
          <a className="btn outline" href={mailto:${PROFILE.email}}>
            Email
          </a>
        </div>

        <div className="social-row">
          <a className="social" href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="social" href={PROFILE.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </aside>
  );
};

const Topbar = ({ route, navigate }) => {
  const links = [
    { id: "home", label: "Home" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "education", label: "Education" },
    { id: "certificates", label: "Certificates" },
    { id: "resume", label: "Resume" },
    { id: "contact", label: "Contact" },
  ];
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <img
            src={PROFILE.avatar}
            alt="avatar"
            onError={(e) => {
              e.currentTarget.src = "https://via.placeholder.com/100?text=Photo";
              e.currentTarget.style.filter = "grayscale(100%)";
            }}
          />
          <div>
            <div className="brand-name">{PROFILE.name}</div>
            <div className="brand-sub">{PROFILE.title}</div>
          </div>
        </div>
        <div className="nav-scroll">
          {links.map((l) => (
            <button
              key={l.id}
              onClick={() => navigate(l.id)}
              className={tab ${route === l.id ? "active" : ""}}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const Card = ({ children, className = "" }) => (
  <div className={card glass ${className}}>{children}</div>
);

const Pill = ({ children }) => <span className="pill">{children}</span>;

const SectionHeader = ({ title, subtitle }) => (
  <header className="section-header">
    <h1>{title}</h1>
    {subtitle && <p className="muted">{subtitle}</p>}
  </header>
);

// ----------------- Pages -----------------
const HomePage = () => (
  <div className="content">
    <SectionHeader title="Hello, I'm Shreyas 👋" subtitle={PROFILE.title} />
    <div className="cols">
      <Card>
        <h2>About Me</h2>
        <p className="just">{ABOUT}</p>
        <div className="row">
          <a className="btn primary" href={PROFILE.resume} target="_blank" rel="noreferrer">
            Download CV
          </a>
          <a className="btn outline" href={mailto:${PROFILE.email}}>
            Contact
          </a>
        </div>
      </Card>
      <Card>
        <div className="center">
          <div className="avatar lg">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/400x400?text=Photo";
                e.currentTarget.style.filter = "grayscale(100%)";
              }}
            />
          </div>
          <div className="mt-8">
            <div className="name">{PROFILE.name}</div>
            <div className="muted small">{PROFILE.studentLine}</div>
          </div>
          <div className="row mt-12">
            <a className="social" href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="social" href={PROFILE.socials.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
        </div>
      </Card>
    </div>

    <div className="cols mt-24">
      <Card>
        <h3>Availability</h3>
        <p className="muted small">Open to work • Freelance projects • Part-time</p>
      </Card>
      <Card>
        <h3>Location</h3>
        <p className="muted small">{PROFILE.location}</p>
      </Card>
    </div>
  </div>
);

const ProjectsPage = () => (
  <div className="content">
    <SectionHeader title="Selected Projects" subtitle="A few things I've built or worked on" />
    <div className="grid-cards">
      {PROJECTS.map((p, i) => (
        <Card key={i}>
          <div className="thumb" />
          <h3 className="tight">
            {p.name} <span className="muted">— {p.type}</span>
          </h3>
          <p className="muted">{p.desc}</p>
          <div className="wrap">
            {p.tags.map((t) => (
              <Pill key={t}>{t}</Pill>
            ))}
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const SkillsPage = () => (
  <div className="content">
    <SectionHeader title="Skills" subtitle="Tools & technologies I work with" />
    <Card>
      <div className="wrap">
        {SKILLS.map((s) => (
          <Pill key={s}>{s}</Pill>
        ))}
      </div>
    </Card>
    <div className="cols mt-24">
      <Card>
        <h3>DevOps Focus</h3>
        <p className="muted small">
          CI/CD • Containerization • Orchestration • Cloud Infrastructure • Monitoring
        </p>
      </Card>
      <Card>
        <h3>Currently Exploring</h3>
        <p className="muted small">
          Infrastructure as Code (Terraform), Observability (Prometheus, Grafana)
        </p>
      </Card>
    </div>
  </div>
);

const EducationPage = () => (
  <div className="content">
    <SectionHeader title="Education" />
    <Card className="no-pad">
      <table className="table">
        <thead>
          <tr>
            <th>Degree</th>
            <th>Institution</th>
            <th>Year</th>
            <th>Specialization</th>
          </tr>
        </thead>
        <tbody>
          {EDUCATION.map((e, i) => (
            <tr key={i}>
              <td>{e.degree}</td>
              <td>{e.institution}</td>
              <td>{e.year}</td>
              <td>{e.specialization}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  </div>
);

const CertificatesPage = () => (
  <div className="content">
    <SectionHeader title="Certificates" subtitle="Courses & certifications I've completed" />
    <div className="grid-cards two">
      {CERTS.map((c, i) => (
        <Card key={i} className="row gap">
          <div className="bigcheck">✅</div>
          <div>
            <a href={c.url} target="_blank" rel="noreferrer" className="link">
              {c.label}
            </a>
            <div className="muted tiny">External link</div>
          </div>
        </Card>
      ))}
    </div>
  </div>
);

const ResumePage = () => (
  <div className="content">
    <SectionHeader title="Resume" subtitle="A compact, printable overview" />
    <Card>
      <div className="row spread center-items">
        <div className="row center-items">
          <div className="avatar md">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              onError={(e) => {
                e.currentTarget.src = "https://via.placeholder.com/200x200?text=Photo";
                e.currentTarget.style.filter = "grayscale(100%)";
              }}
            />
          </div>
          <div className="pad-left">
            <div className="name">{PROFILE.name}</div>
            <div className="muted small">
              {PROFILE.studentLine} • {PROFILE.email} • {PROFILE.phone}
            </div>
          </div>
        </div>
        <a className="btn primary" href={PROFILE.resume} target="_blank" rel="noreferrer">
          Download PDF
        </a>
      </div>

      <hr className="divider" />

      <div className="cols">
        <div>
          <h3>About Me</h3>
          <p className="muted just">{ABOUT}</p>
          <h3 className="mt-24">Projects</h3>
          <ul className="list">
            <li>AR Furniture Preview — WebAR app for visualizing furniture in real spaces</li>
            <li>Godlike Esports — Dynamic website for esports team updates and events</li>
          </ul>
        </div>
        <div>
          <h3>Skills</h3>
          <p className="muted small">
            DevOps, CI/CD, Docker, Kubernetes, Jenkins, Git, GitHub, Linux, AWS, Terraform,
            Prometheus, Grafana
          </p>
          <h3 className="mt-24">Hobbies</h3>
          <ul className="muted small tall">
            {HOBBIES.map((h) => (
              <li key={h.text}>
                {h.icon} {h.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  </div>
);

const ContactPage = () => (
  <div className="content">
    <SectionHeader title="Contact" subtitle="Let's build something great together" />
    <div className="cols">
      <Card>
        <h3>Get in touch</h3>
        <p className="muted small">Prefer email? I'll reply as soon as I can.</p>
        <div className="grid-2 mt-16">
          <a className="btn outline" href={mailto:${PROFILE.email}}>
            {PROFILE.email}
          </a>
          <a className="btn outline" href={PROFILE.socials.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a className="btn outline" href={PROFILE.socials.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <div className="pill soft">{PROFILE.location}</div>
        </div>
      </Card>
      <Card>
        <h3>Quick message</h3>
        <p className="muted tiny">This demo form doesn't submit. Use the email button instead.</p>
        <form className="form">
          <input placeholder="Your name" />
          <input placeholder="Your email" />
          <textarea rows={5} placeholder="Message" />
          <button type="button" className="btn primary">
            Send
          </button>
        </form>
      </Card>
    </div>
  </div>
);

// ----------------- App Shell -----------------
function App() {
  const { route, navigate } = useRoute();

  const content = useMemo(() => {
    switch (route) {
      case "projects":
        return <ProjectsPage />;
      case "skills":
        return <SkillsPage />;
      case "education":
        return <EducationPage />;
      case "certificates":
        return <CertificatesPage />;
      case "resume":
        return <ResumePage />;
      case "contact":
        return <ContactPage />;
      case "home":
      default:
        return <HomePage />;
    }
  }, [route]);

  return (
    <div className="app">
      {/* Topbar for mobile/tablet */}
      <Topbar route={route} navigate={navigate} />

      <Container>
        {/* Sidebar for desktop */}
        <Sidebar route={route} navigate={navigate} />

        {/* Main content */}
        <main className="main">
          {content}
          <footer className="foot">
            © {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </footer>
        </main>
      </Container>

      {/* Pure CSS styles embedded for single-file usage */}
      <style>{CSS}</style>
    </div>
  );
}

// Mount automatically if #root exists (CodeSandbox template) — otherwise export for bundlers
const rootEl = document.getElementById("root");
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(<App />);
}
export default App;

// ----------------- CSS (Glassmorphism, Pure CSS) -----------------
const CSS = `
:root{
  --bg:#0f1724;
  --bg2:#071028;
  --text:#e6eef8;
  --muted:#94a3b8;
  --accent:#7c3aed;
  --accent2:#06b6d4;
  --glass: rgba(255,255,255,0.06);
  --glass-2: rgba(255,255,255,0.03);
  --border: rgba(255,255,255,0.10);
}

*{ box-sizing: border-box; }
html, body, #root { height: 100%; }
body{
  margin:0;
  font-family: Inter, system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
  color: var(--text);
  background: linear-gradient(180deg, var(--bg), var(--bg2));
}

.app { min-height: 100vh; }

/* Layout */
.container{
  max-width: 1180px;
  margin: 0 auto;
  padding: 16px 20px 40px;
}
.grid{
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 20px;
}
@media (max-width: 980px){
  .grid{ grid-template-columns: 1fr; }
}

/* Glass */
.glass{
  background: linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.03));
  border: 1px solid var(--border);
  border-radius: 16px;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
}

/* Topbar (mobile-first) */
.topbar{
  position: sticky;
  top: 0;
  z-index: 50;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  background: rgba(7,16,40,0.75);
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
.topbar-inner{
  max-width: 1180px;
  margin: 0 auto;
  padding: 10px 20px;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
  align-items: center;
}
.brand{
  display: flex;
  gap: 12px;
  align-items: center;
}
.brand img{
  width: 36px; height: 36px; border-radius: 10px; object-fit: cover;
  background: linear-gradient(90deg, var(--accent), var(--accent2));
}
.brand-name{ font-weight: 600; font-size: 14px; line-height: 1.1; }
.brand-sub{ color: var(--muted); font-size: 11px; line-height: 1.2; max-width: 360px; }

.nav-scroll{
  display: flex; gap: 8px; overflow-x: auto; padding-bottom: 6px;
}
.tab{
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
  color: var(--text);
  padding: 8px 12px;
  border-radius: 10px;
  font-size: 12px;
  white-space: nowrap;
}
.tab.active{
  background: linear-gradient(90deg, rgba(124,58,237,0.35), rgba(6,182,212,0.25));
  border-color: rgba(255,255,255,0.25);
}

/* Sidebar (desktop) */
.sidebar { display: none; }
@media (min-width: 981px){
  .sidebar { display: block; position: sticky; top: 16px; height: fit-content; }
}
.profile-card{
  padding: 18px;
}
.avatar{
  width: 68px; height: 68px; border-radius: 14px; overflow: hidden;
  background: linear-gradient(90deg, var(--accent), var(--accent2));
}
.avatar.md{ width: 64px; height: 64px; }
.avatar.lg{ width: 160px; height: 160px; }
.avatar img{
  width:100%; height:100%; object-fit:cover; display:block;
}
.name{ margin-top: 10px; font-weight: 600; }
.muted{ color: var(--muted); }
.muted.small{ font-size: 13px; }
.muted.tiny{ font-size: 12px; }
.small{ font-size: 14px; }
.tiny{ font-size: 12px; }
.just{ text-align: justify; }

.side-links{ margin-top: 12px; display: grid; gap: 6px; }
.side-link{
  text-align: left;
  padding: 8px 10px;
  border-radius: 10px;
  border: 1px solid rgba(255,255,255,0.06);
  background: rgba(255,255,255,0.04);
  color: var(--text);
  font-size: 14px;
}
.side-link.active{
  background: linear-gradient(90deg, rgba(124,58,237,0.32), rgba(6,182,212,0.22));
  border-color: rgba(255,255,255,0.18);
}

.cta-row{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 14px; }
.social-row{ display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 8px; }

/* Buttons, Pills, Links */
.btn{
  display: inline-flex; align-items: center; justify-content: center;
  padding: 10px 14px; border-radius: 10px;
  text-decoration: none; color: var(--text);
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
  font-size: 14px;
}
.btn.outline{ background: transparent; }
.btn.primary{
  background: linear-gradient(90deg, rgba(124,58,237,0.7), rgba(6,182,212,0.5));
  border-color: rgba(255,255,255,0.22);
}
.social{
  display: inline-flex; align-items: center; justify-content: center;
  padding: 9px 12px; border-radius: 10px;
  text-decoration: none; color: var(--text);
  background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.12);
  font-size: 14px;
}
.pill{
  display: inline-flex; align-items: center;
  padding: 6px 10px; border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.14);
  background: rgba(255,255,255,0.05);
  color: var(--text);
  font-size: 13px; margin: 4px 4px 0 0;
}
.pill.soft{
  background: rgba(255,255,255,0.04);
}

/* Main area */
.main{
  min-width: 0;
}
.content{
  padding: 10px;
}
.section-header h1{
  margin: 6px 0 0; font-size: 26px;
}
.section-header .muted{ margin-top: 4px; }

.cols{
  display: grid; gap: 18px;
  grid-template-columns: 1fr 1fr;
}
@media (max-width: 760px){
  .cols{ grid-template-columns: 1fr; }
}

.card{
  padding: 18px;
}
.card.no-pad{ padding: 0; overflow: hidden; }

.row{ display: flex; gap: 10px; align-items: center; }
.row.spread{ justify-content: space-between; }
.center{ text-align: center; }
.center-items{ align-items: center; }
.pad-left{ margin-left: 12px; }
.mt-8{ margin-top: 8px; }
.mt-12{ margin-top: 12px; }
.mt-16{ margin-top: 16px; }
.mt-24{ margin-top: 24px; }
.gap{ gap: 12px; }

.grid-cards{
  display: grid; gap: 18px;
  grid-template-columns: repeat(3, 1fr);
}
.grid-cards.two{
  grid-template-columns: repeat(2, 1fr);
}
@media (max-width: 1024px){
  .grid-cards{ grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 700px){
  .grid-cards, .grid-cards.two{ grid-template-columns: 1fr; }
}

.grid-2{
  display: grid; gap: 10px; grid-template-columns: 1fr 1fr;
}
@media (max-width: 700px){
  .grid-2{ grid-template-columns: 1fr; }
}

.thumb{
  aspect-ratio: 16/9;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.12);
  background: linear-gradient(135deg, rgba(124,58,237,0.22), rgba(6,182,212,0.18));
}

.tight{ margin: 10px 0 6px; }
.wrap{ display: flex; flex-wrap: wrap; gap: 6px; }

.table{
  width: 100%; border-collapse: collapse; font-size: 14px;
}
.table th, .table td{
  border-bottom: 1px solid rgba(255,255,255,0.1);
  padding: 10px;
  text-align: left;
}
.table thead th{
  background: rgba(255,255,255,0.06);
}

.divider{
  border: none; border-top: 1px solid rgba(255,255,255,0.1);
  margin: 18px 0;
}

.list{ padding-left: 16px; }
.list li{ margin: 6px 0; }

.form{
  display: grid; gap: 10px; margin-top: 10px;
}
.form input, .form textarea{
  width: 100%; padding: 10px 12px; border-radius: 12px;
  background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.12);
  color: var(--text); outline: none;
}
.form textarea{ resize: vertical; min-height: 120px; }

.link{ color: #cbd5ff; text-decoration: none; border-bottom: 1px dotted rgba(203,213,255,0.5); }
.link:hover{ opacity: 0.9; }

.bigcheck{ font-size: 22px; line-height: 1; padding-top: 2px; }

.foot{
  text-align: center; color: var(--muted); font-size: 12px; margin: 24px 0 6px;
}
`;