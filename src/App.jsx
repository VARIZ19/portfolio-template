import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Code,
  Moon,
  Sun,
} from "lucide-react";
import "./App.css";

const projects = [
  {
    title: "WhatsApp lead bot",
    type: "Sales",
    trigger: "New WhatsApp inquiry",
    steps: [
      "Capture the inquiry",
      "Qualify intent with Claude",
      "Save a lead in Notion or Sheets",
      "Queue a 7-day follow-up",
    ],
    result: "Qualified lead and follow-up task",
    tools: ["WhatsApp", "n8n", "Claude", "Notion / Sheets"],
    example: "Inquiry → lead record → follow-up",
  },
  {
    title: "Invoice and follow-up",
    type: "Finance",
    trigger: "Invoice request",
    steps: [
      "Collect invoice details",
      "Draft the invoice",
      "Email through Gmail",
      "Log in Sheets and schedule day 7 / 14 reminders",
    ],
    result: "Invoice, tracking row and reminders",
    tools: ["n8n", "Claude", "Gmail", "Sheets"],
    example: "Client details → invoice → payment reminders",
  },
  {
    title: "Reddit trends to content",
    type: "Marketing",
    trigger: "Scheduled trend scan",
    steps: [
      "Find relevant Reddit discussions",
      "Extract recurring questions",
      "Draft LinkedIn and X content",
      "Send approved posts to Buffer",
    ],
    result: "Content drafts ready for review",
    tools: ["Reddit API", "n8n", "Claude", "Buffer"],
    example: "Discussion → post draft → human review",
  },
  {
    title: "AI meeting notes",
    type: "Operations",
    trigger: "Uploaded meeting recording",
    steps: [
      "Transcribe with Whisper",
      "Summarize decisions with Claude",
      "Extract action items and owners",
      "Share the summary in Slack",
    ],
    result: "Summary and action list",
    tools: ["n8n", "Whisper", "Claude", "Slack"],
    example: "Recording → transcript → action list",
  },
  {
    title: "Drive to deploy to LinkedIn",
    type: "Publishing",
    trigger: "File saved in a designated Drive folder",
    steps: [
      "Detect the approved file",
      "Update the GitHub project",
      "Trigger Vercel deployment",
      "Draft an announcement for review",
    ],
    result: "Deployment and announcement draft",
    tools: ["Google Drive", "n8n", "GitHub", "Vercel", "LinkedIn"],
    example: "Approved file → deploy → announcement draft",
  },
];

function ProjectCard({ project, index, active, onClick }) {
  return (
    <button
      className={"project-card" + (active ? " active" : "")}
      onClick={onClick}
      aria-pressed={active}
    >
      <span className="card-top">
        0{index + 1} / {project.type}
        <ArrowUpRight size={18} />
      </span>
      <strong>{project.title}</strong>
      <span>
        {project.trigger} <ArrowRight size={15} /> {project.result}
      </span>
    </button>
  );
}

function ProjectDetail({ project }) {
  return (
    <article className="project-detail" aria-live="polite">
      <span className="eyebrow">WORKFLOW BREAKDOWN</span>
      <h3>{project.title}</h3>
      <div className="diagram">
        <div>
          <small>TRIGGER</small>
          <p>{project.trigger}</p>
        </div>
        <ArrowRight aria-hidden="true" />
        <div>
          <small>PROCESS</small>
          <ol>
            {project.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <ArrowRight aria-hidden="true" />
        <div>
          <small>OUTPUT</small>
          <p>{project.result}</p>
        </div>
      </div>
      <div className="detail-foot">
        <div>
          <small>ILLUSTRATIVE EXAMPLE</small>
          <p>{project.example}</p>
        </div>
        <div>
          <small>TOOLS</small>
          <div className="tags">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function App() {
  const [selected, setSelected] = useState(0);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark",
  );
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  async function copyLink() {
    await navigator.clipboard.writeText("https://github.com/VARIZ19");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="site-shell" id="top">
      <header className="header wrap">
        <a className="brand" href="#top">
          <span>V.</span> VARIJ SINGH
        </a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Automations</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          aria-label="Toggle color theme"
        >
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>
      <main>
        <section className="hero wrap">
          <div>
            <span className="eyebrow">
              <i className="status-dot" /> AUTOMATION ENGINEER · CHANDIGARH,
              INDIA
            </span>
            <h1>
              Systems that make busywork <em>disappear.</em>
            </h1>
            <p>
              I’m Varij. I design automations that connect the tools teams
              already use, turn scattered inputs into clear next steps, and give
              people more time for the work that matters.
            </p>
            <div className="actions">
              <a className="button primary" href="#work">
                Explore automations <ArrowUpRight size={18} />
              </a>
              <a
                className="button secondary"
                href="https://github.com/VARIZ19"
                target="_blank"
                rel="noreferrer"
              >
                <Code size={18} /> GitHub
              </a>
            </div>
          </div>
          <div className="portrait">
            <img src="/pfp.jpg" alt="Varij Singh" />
            <div>
              <span>IDEA</span>
              <ArrowRight size={17} />
              <span>WORKFLOW</span>
              <ArrowRight size={17} />
              <span>RESULT</span>
            </div>
          </div>
        </section>
        <section className="about wrap" id="about">
          <div>
            <span className="eyebrow">WHAT I DO</span>
            <h2>From repetitive task to repeatable system.</h2>
          </div>
          <p>
            I work across workflow design, AI-assisted processing, browser
            automation, and integrations. The examples below explain how each
            listed automation is structured. Sample outputs illustrate the flow
            and can be replaced with redacted client evidence.
          </p>
        </section>
        <section className="work wrap" id="work">
          <div className="section-head">
            <div>
              <span className="eyebrow">SELECTED WORK</span>
              <h2>Automation case studies</h2>
            </div>
            <p>Choose a workflow to explore its trigger, steps, and output.</p>
          </div>
          <div className="work-grid">
            <div className="project-list">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  index={index}
                  active={index === selected}
                  onClick={() => setSelected(index)}
                />
              ))}
            </div>
            <ProjectDetail project={projects[selected]} />
          </div>
        </section>
        <section className="showcase wrap">
          <div>
            <span className="eyebrow">SHOW THE WORK</span>
            <h2>Make the process visible.</h2>
            <p>
              For each automation, add a short screen recording or a redacted
              workflow screenshot, one sample input and output, and a verified
              result. Keep client names and credentials out of public examples.
            </p>
          </div>
          <div className="showcase-steps">
            <div>
              <span>01</span>
              <strong>Trigger</strong>
              <p>What starts the workflow?</p>
            </div>
            <div>
              <span>02</span>
              <strong>Process</strong>
              <p>Which decisions and tools connect?</p>
            </div>
            <div>
              <span>03</span>
              <strong>Result</strong>
              <p>What changed for the team?</p>
            </div>
          </div>
        </section>
        <section className="contact wrap" id="contact">
          <span className="eyebrow">LET’S CONNECT</span>
          <h2>Have a process you’d like to automate?</h2>
          <p>
            Share the steps you handle today, and we can map a cleaner workflow.
          </p>
          <div className="actions">
            <a
              className="button primary"
              href="https://github.com/VARIZ19"
              target="_blank"
              rel="noreferrer"
            >
              <Code size={18} /> View GitHub profile
            </a>
            <button className="button secondary" onClick={copyLink}>
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? "Copied" : "Copy profile link"}
            </button>
          </div>
        </section>
      </main>
      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} Varij Singh</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
