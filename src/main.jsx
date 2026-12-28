import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Send,
  Menu,
  Moon,
  Sun,
  X,
  Code2,
  ExternalLink,
} from "lucide-react";
import "./style.css";
import apple from "../src/images/apple.png";
import puppy from "../src/images/puppy1.png";
import netflix from "./images/netflix.png";
import chatgpt from "./images/chat_gpt.png";
import portrait from "./images/pp4.png";

const projects = [
  {
    name: "Netflix Clone",
    type: "Web application",
    year: "2025",
    desc: "A streaming-platform recreation built to practise component-driven interfaces, API integration, and polished responsive interactions.",
    stack: ["React", "JavaScript", "CSS Modules", "TMDB API"],
    repo: "https://github.com/Robi-sol-dev/netflix-clone",
    live: "https://netflix-clone-opal-six-89.vercel.app/",
    img: netflix,
    featured: true,
  },
  {
    name: "AI-Powered Evangadi Forum",
    type: "Full-stack application",
    year: "2026",
    desc: "A collaborative technical Q&A platform with authentication, discussions, and an AI-assisted learning experience.",
    stack: ["React", "Node.js", "Express", "MySQL", "Gemini API"],
    repo: "https://github.com/Robi-sol-dev/ai-powered-evangadi-forum",
    live: "",
    featured: true,
  },
  {
    name: "ChatGPT Clone",
    type: "AI application",
    year: "2026",
    desc: "A conversational AI application exploring chat interfaces, backend services, and integration with language-model APIs.",
    stack: ["React", "Node.js", "Express", "MySQL", "AI integration"],
    repo: "https://github.com/Robi-sol-dev",
    live: "",
    img: chatgpt,
    featured: true,
  },
  {
    name: "Haramaya Tech Community",
    type: "Full-stack application",
    year: "In progress",
    desc: "A personal learning project inspired by community Q&A platforms, focused on building practical backend and full-stack skills.",
    stack: ["React", "Node.js", "Express", "MySQL"],
    repo: "https://github.com/Robi-sol-dev",
    live: "",
    featured: true,
  },
  {
    name: "Apple Website Recreation",
    type: "Early build",
    year: "Early journey",
    desc: "An early frontend recreation project focused on page structure, visual hierarchy, and styling with HTML and CSS.",
    stack: ["HTML5", "CSS3"],
    repo: "https://github.com/Robi-sol-dev/current-apple-website",
    live: "https://current-apple-website-swart.vercel.app/",
    img: apple,
    featured: false,
  },
  {
    name: "Puppy Website",
    type: "Early build",
    year: "Early journey",
    desc: "A foundational website project built while practising semantic HTML, CSS styling, and page layout.",
    stack: ["HTML5", "CSS3"],
    repo: "https://github.com/Robi-sol-dev/Static-puffy-page",
    live: "https://static-puffy-page.vercel.app/",
    img: puppy,
    featured: false,
  },
  {
    name: "First Personal Portfolio",
    type: "Early build",
    year: "Early journey",
    desc: "My first portfolio website, built to introduce myself and practise responsive layouts with Bootstrap and media queries.",
    stack: ["HTML5", "CSS3", "Media Queries", "Bootstrap"],
    repo: "https://github.com/Robi-sol-dev/old-personal-portfolio",
    live: "https://old-personal-portfolio-tawny.vercel.app/",
    featured: false,
  },
];
const groups = [
  [
    "Languages",
    [
      ["JavaScript", "javascript"],
      ["HTML5", "html5"],
      ["CSS3", "css3"],
    ],
  ],
  [
    "Frontend",
    [
      ["React", "react"],
      ["Bootstrap", "bootstrap"],
      ["Tailwind CSS", "tailwindcss"],
      ["Vite", "vite"],
    ],
  ],
  [
    "Backend & data",
    [
      ["Node.js", "nodejs"],
      ["Express.js", "express"],
      ["MySQL", "mysql"],
    ],
  ],
  [
    "AI & workflow",
    [
      ["Git", "git"],
      ["GitHub", "github"],
      ["VS Code", "vscode"],
    ],
  ],
];
function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("robel-theme") || "dark",
  );
  const [filter, setFilter] = useState("All");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("robel-theme", theme);
  }, [theme]);
  const visible = projects.filter(
    (p) =>
      filter === "All" ||
      (filter === "Featured" && p.featured) ||
      (filter === "Early builds" && !p.featured),
  );
  return (
    <>
      <header className="top">
        <a className="brand" href="#home">
          ROBEL<span>.</span>
        </a>
        <button
          className="mobile"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle menu"
        >
          {menu ? <X /> : <Menu />}
        </button>
        <nav className={menu ? "open" : ""}>
          {["About", "Journey", "Tools", "Projects", "Contact"].map((x) => (
            <a
              onClick={() => setMenu(false)}
              href={"#" + x.toLowerCase()}
              key={x}
            >
              {x}
            </a>
          ))}
        </nav>
        <div className="top-actions">
          <button
            className="theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="cv" href="/cv.pdf" download="Robel-Solomon-CV.pdf">
            Download CV
          </a>
        </div>
      </header>
      <main id="home">
        <section className="hero hero-showcase wrap">
          <div className="hero-screen">
            <div className="hero-name">
              <h1>ROBEL SOLOMON</h1>
              <p>Full-Stack Developer</p>
            </div>
            <div className="hero-backdrop" aria-hidden="true">
              <span>SOFTWARE</span>
              <span>DEVELOPER</span>
            </div>
            <img className="hero-portrait" src={portrait} alt="Robel Solomon" />
           
          </div>

          <div className="hero-intro">
            <p>
              I'm a Computer Science student and software developer learning,
              building, and exploring how technology can solve meaningful
              problems.
            </p>
            <div className="hero-buttons">
              <a className="primary" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="secondary" href="#contact">
                Get in touch
              </a>
            </div>
          </div>

          <div className="hero-bottom hero-showcase-bottom">
            <div className="social-icons" aria-label="Social links">
              <a
                href="https://github.com/Robi-sol-dev"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
              <a
                href="https://www.linkedin.com/feed/foryou/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
              <a
                href="https://t.me/Robel_i12"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <Send />
              </a>
              <a href="mailto:solomonrobel80@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </div>
            <a href="#about">SCROLL TO EXPLORE ↓</a>
          </div>
        </section>
        <section className="section wrap" id="about">
          <div className="section-head">
            <span className="eyebrow">
              <i /> A LITTLE ABOUT ME
            </span>
            <h2>
              Curiosity turned
              <br />
              into a craft.
            </h2>
          </div>
          <div className="about-copy">
            <p className="large">
              I'm a Computer Science student at Haramaya University and an
              aspiring full-stack developer passionate about creating useful
              digital products.
            </p>
            <p>
              My journey began with computer fundamentals, HTML, and CSS. I then
              explored JavaScript, programming logic, responsive design, React,
              backend development, databases, REST APIs, and AI-powered
              application development.
            </p>
            <p>
              Beyond coursework, I learn by building, collaborating, and turning
              ideas into practical projects. I'm especially interested in
              technology that can make a meaningful difference in education,
              business, agriculture, and my community.
            </p>
            <div className="quote">
              “Build with purpose. Learn continuously. Create technology that
              matters.”
            </div>
          </div>
        </section>
        <section className="journey section wrap" id="journey">
          <div className="section-head">
            <span className="eyebrow">
              <i /> THE LEARNING PATH
            </span>
            <h2>
              One step at
              <br />a time.
            </h2>
            <p>
              A growing journey shaped by study, practice, and real projects.
            </p>
          </div>
          <div className="timeline">
            <article>
              <span></span>
              <div>
                <h3>Web foundations</h3>
                <p>
                  Computer fundamentals, HTML, CSS, responsive design,
                  Bootstrap, and first website recreations.
                </p>
              </div>
              <small>THE BEGINNING</small>
            </article>
            <article>
              <span></span>
              <div>
                <h3>Programming & frontend</h3>
                <p>
                  JavaScript, problem-solving, React, reusable components, and
                  interactive user interfaces.
                </p>
              </div>
              <small>BUILDING THE BASE</small>
            </article>
            <article>
              <span></span>
              <div>
                <h3>Full-stack development</h3>
                <p>
                  Node.js, Express, REST APIs, authentication, SQL databases,
                  and deployment workflows.
                </p>
              </div>
              <small>CONNECTING THE PIECES</small>
            </article>
            <article>
              <span></span>
              <div>
                <h3>AI-powered applications</h3>
                <p>
                  Exploring Gemini integrations, retrieval-augmented generation,
                  embeddings, and practical AI features.
                </p>
              </div>
              <small>WHAT I'M EXPLORING</small>
            </article>
          </div>
        </section>
        <section className="section wrap" id="tools">
          <div className="section-head">
            <span className="eyebrow">
              <i /> TOOLS OF THE TRADE
            </span>
            <h2>
              A growing
              <br />
              toolkit.
            </h2>
            <p>
              Technologies I've studied or used in practical projects. Skills
              grow through continued practice.
            </p>
          </div>
          <div className="tool-groups">
            {groups.map(([group, items]) => (
              <div className="tool-group" key={group}>
                <h3>
                  {group}
                  <span></span>
                </h3>
                <div className="tool-grid">
                  {items.map(([name, slug]) => (
                    <div className="tool" key={name}>
                      <img
                        src={
                          "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" +
                          slug +
                          "/" +
                          slug +
                          "-original.svg"
                        }
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                        alt=""
                      />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="section wrap" id="projects">
          <div className="project-heading">
            <div>
              <span className="eyebrow">
                <i /> SELECTED WORK
              </span>
              <h2>
                Things I've
                <br />
                built.
              </h2>
              <p>
                Experiments, learning projects, and applications that mark my
                progress.
              </p>
            </div>
            <div className="project-count">
              <b></b>
              <span>
                PROJECTS
                <br />& BUILDS
              </span>
            </div>
          </div>
          <div className="filters">
            {["All", "Featured", "Early builds"].map((f) => (
              <button
                className={filter === f ? "active" : ""}
                onClick={() => setFilter(f)}
                key={f}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="projects">
            {visible.map((p, i) => (
              <article
                className={"project " + (!p.featured ? "early" : "")}
                key={p.name}
              >
                <div className="project-visual">
                  <span></span>

                  <div className="visual-mark">
                    {p.img ? (
                      <img
                        className="project-preview"
                        src={p.img}
                        alt={`${p.name} preview`}
                      />
                    ) : (
                      p.name.substring(0, 2)
                    )}
                  </div>

                  <span>{p.type.toUpperCase()}</span>
                </div>
                <div className="project-body">
                  <div className="project-title">
                    <h3>{p.name}</h3>
                    <span>{p.year}</span>
                  </div>
                  <p>{p.desc}</p>
                  <div className="tags">
                    {p.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={p.repo} target="_blank" rel="noreferrer">
                      <Github size={15} /> Source code{" "}
                      <ArrowUpRight size={14} />
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        Live demo <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section wrap contact" id="contact">
          <div>
            <span className="eyebrow">
              <i /> START A CONVERSATION
            </span>
            <h2>
              Have an idea?
              <br />
              <em>Let's build.</em>
            </h2>
            <p>
              I'm always interested in learning, collaborating, and discussing
              meaningful technology projects.
            </p>
            <div className="contact-links">
              <a
                href="https://github.com/Robi-sol-dev"
                target="_blank"
                rel="noreferrer"
              >
                <Github /> GitHub <ArrowUpRight />
              </a>
              <a
                href="https://www.linkedin.com/feed/foryou/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin /> LinkedIn <ArrowUpRight />
              </a>
              <a href="https://t.me/Robel_i12" target="_blank" rel="noreferrer">
                <Send /> Telegram <ArrowUpRight />
              </a>
              <a href="mailto:solomonrobel80@gmail.com">
                <Mail /> Email <ArrowUpRight />
              </a>
            </div>
          </div>
          <div className="contact-card">
            <span>OPEN TO</span>
            <h3>Learning · Collaboration · Opportunities</h3>
            <p>
              Reach out to connect about software development, projects, or
              ideas.
            </p>
            <a className="primary" href="mailto:solomonrobel80@gmail.com">
              Email me <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="brand" href="#home">
          ROBEL<span>.</span>
        </a>
        <span>BUILD WITH PURPOSE · FROM ETHIOPIA</span>
        <a href="#home">BACK TO TOP ↑</a>
        <small>
          © {new Date().getFullYear()} ROBEL SOLOMON. BUILT WITH CURIOSITY.
        </small>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
