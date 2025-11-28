import { useEffect, useState } from "react";

const PROJECTS = [
  // 1) Dual-Band Marchand Balun
  {
    id: "balun",
    title: "Dual-Band Marchand Balun",
    subtitle: "2.4 / 5.8 GHz ISM bands",
    tags: ["2.4 GHz", "5.8 GHz", "MATLAB", "RF Toolbox"],
    thumb: "images/marchand-balun.jpg",
    summary:
      "Dual-band Marchand balun for ISM bands with < −20 dB return loss and 180° phase balance.",
    details: [
      "Synthesized dual-band coupled-line structure for 2.4 GHz and 5.8 GHz ISM bands.",
      "Used MATLAB RF Toolbox to derive even/odd-mode impedances and transform to physical line widths.",
      "Optimized layout to meet return loss and phase balance specs across both bands.",
      "Validated S-parameters and phase performance through simulation and post-processing scripts.",
    ],
  },

  // 2) DPD & Envelope Tracking
  {
    id: "dpd-et",
    title: "DPD & Envelope Tracking for Power Amplifiers",
    subtitle: "FPGA-based linearization experiment",
    tags: ["VHDL", "MATLAB", "ADS", "FPGA"],
    thumb: "images/dpd-et.jpg",
    summary:
      "LUT-based digital predistortion and envelope tracking on FPGA for PA linearity and efficiency.",
    details: [
      "Implemented LUT-based DPD and envelope tracking algorithms targeting RF power amplifiers.",
      "Used MATLAB/Simulink for behavioral modeling and extraction of PA nonlinearity.",
      "Mapped algorithms to FPGA using VHDL with AXI-Stream style interfaces.",
      "Evaluated ACPR/EVM tradeoffs and impact of supply modulation on PA efficiency.",
    ],
  },

  // 3) Microwave Transistor Amplifier
  {
    id: "mw-amp",
    title: "Microwave Transistor Amplifier",
    subtitle: "1 GHz low-noise amplifier design",
    tags: ["1 GHz", "ADS PathWave", "NanoVNA"],
    thumb: "images/microwave-amp.jpeg",
    summary:
      "1 GHz amplifier with better than 17 dB return loss and > 8 dB gain on a compact PCB.",
    details: [
      "Designed a 1 GHz single-stage microwave amplifier using ADS PathWave.",
      "Performed biasing, stability analysis, and matching network synthesis.",
      "Fabricated a compact PCB and characterized S-parameters using a NanoVNA.",
      "Compared measured gain and matching to ADS simulations, iterating layout where needed.",
    ],
  },

  // 4) 1 GHz Bandstop Filter
  {
    id: "bandstop",
    title: "1 GHz Bandstop Microstrip Filter",
    subtitle: "ADS design + PCB implementation",
    tags: ["1 GHz", "ADS", "Microstrip", "NanoVNA"],
    thumb: "images/bandstop-filter.jpeg",
    summary:
      "Designed and built a 1 GHz microstrip bandstop filter with copper-tape stubs on FR-4.",
    details: [
      "Used ADS LineCalc to synthesize 50 Ω microstrip and λe/4 open stubs at 1 GHz.",
      "Optimized stub spacing and length for sharp rejection and narrow stopband.",
      "Implemented design on FR-4 using copper tape stubs and SMA-connector test board.",
      "Measured S11/S21 on a NanoVNA and compared performance to ADS simulation, analyzing loss and fabrication tolerances.",
    ],
  },

  // 5) 1 GHz Wilkinson Power Divider
  {
    id: "wilkinson",
    title: "1 GHz Wilkinson Power Divider",
    subtitle: "Equal-split microstrip power divider",
    tags: ["1 GHz", "ADS", "Wilkinson", "NanoVNA"],
    thumb: "images/wilkinson.jpeg",
    summary:
      "Designed and characterized a 3 dB Wilkinson power divider with microstrip lines on FR-4.",
    details: [
      "Synthesized 50 Ω and 70.71 Ω microstrip lines on FR-4 using ADS LineCalc.",
      "Laid out a 3-port Wilkinson with quarter-wave branches and 100 Ω isolation resistor.",
      "Measured S11, S21, S31, S22, S33, and S23 on a NanoVNA and a commercial VNA.",
      "Validated reciprocity and isolation by comparing forward/reverse S-parameters and simulation vs hardware.",
    ],
  },

  // 6) ISI Eye Diagram Simulation
  {
    id: "isi-eyes",
    title: "ISI Eye Diagram Simulation",
    subtitle: "Digital communications lab",
    tags: ["MATLAB", "Communications", "ISI", "Eye Diagrams"],
    thumb: "images/isi-eyes.png",
    summary:
      "Simulated eye diagrams for channels with and without ISI to study distortion and timing margin.",
    details: [
      "Generated binary symbol sequences and triangular pulse modulation in MATLAB.",
      "Modeled channels with no ISI, strong ISI (Channel 1), and moderate ISI (Channel 2).",
      "Produced eye diagrams to visualize peak distortion, timing jitter, and noise margin.",
      "Compared channel coefficients and their impact on eye opening and detection robustness.",
    ],
  },

  // 7) AVR Stopwatch & Timer
  {
    id: "avr-stopwatch",
    title: "AVR Stopwatch & Timer",
    subtitle: "ATmega328P real-time embedded system",
    tags: ["AVR", "Embedded C", "Real-Time", "Stepper"],
    thumb: "images/avr-stopwatch.png",
    summary:
      "Built a stopwatch and countdown timer on ATmega328P with stepper motor and LED display.",
    details: [
      "Implemented real-time paced loops using hardware timers and compare-match interrupts.",
      "Used ADC readings from a joystick for manual clock-hand reset and control.",
      "Drove a stepper motor and LED display to visualize elapsed/remaining time.",
      "Handled start/stop/reset via external interrupts for responsive control.",
    ],
  },

  // 8) CMOS NOR / Encoder / System Integration
  {
    id: "cmos-encoder",
    title: "CMOS NOR & Encoder System (Cadence)",
    subtitle: "Transistor-level digital IC design",
    tags: ["Cadence", "CMOS", "Digital IC", "Simulation"],
    thumb: "images/cmos-encoder.png",
    summary:
      "Designed a CMOS NOR gate, encoder, and integrated system in Cadence with full testbenches.",
    details: [
      "Sized pull-up and pull-down devices for balanced NOR gate performance.",
      "Built a 3-input encoder symbol and verified truth table with transient simulations.",
      "Integrated NOR, encoder, muxes, and shift registers into a larger system testbench.",
      "Used VPULSE, VPWL, and VDC sources to validate end-to-end logic functionality.",
    ],
  },

  // 9) PCM & Quantization Lab
  {
    id: "pcm-quantization",
    title: "Pulse Code Modulation & Quantization",
    subtitle: "GNU Radio + MATLAB DSP",
    tags: ["DSP", "Quantization", "GNU Radio", "PCM"],
    thumb: null,
    summary:
      "Explored PCM, SQNR, and μ-law/A-law companding with both objective and subjective tests.",
    details: [
      "Implemented mid-tread quantization in a custom GNU Radio block.",
      "Measured SQNR vs number of quantization levels and compared to theory.",
      "Applied μ-law and A-law companding to speech and tone signals, analyzing distortion.",
      "Identified optimal quantization levels and companding settings for intelligible speech and acceptable audio quality.",
    ],
  },
];


const EXPERIENCE = [
  {
    id: "lcos",
    title: "Lumentum – LCOS R&D Engineer",
    meta: "May 2025 – Dec 2025 · Ottawa, ON",
    bannerClass: "banner-lcos",
    summary:
      "Python tooling for LCOS defect analysis, LIS2/LCVIS/MMP pipelines, and FFT-based cell-gap metrology.",
    bullets: [
      "Developing Python-based defect analysis tooling for LCOS inspection systems and defect matching.",
      "Automating large-scale test data retrieval and processing through LIS2/LCVIS/MMP pipelines for faster failure analysis and unit-level comparisons.",
      "Implementing analysis workflows for Sunsplit and Vhagar units, including serial-based pulls, module grouping, and defect-change-over-time tracking.",
      "Creating Python scripts to generate automated presentations, plots, and summary reports for firmware regression and optical characterization tests.",
      "Collaborating with senior engineers to debug measurement inconsistencies, resolve missing-test-data cases, and improve internal analysis tools.",
      "Refining FFT-based cell gap measurement methods to improve precision and robustness in liquid crystal panels.",
    ],
  },
  {
    id: "optical",
    title: "Lumentum – Optical Verification Engineer (Co-op)",
    meta: "May 2024 – Aug 2024 · Ottawa, ON",
    bannerClass: "banner-optical",
    summary:
      "Design verification and optical characterization for wavelength-selective switches, plus C# test automation.",
    bullets: [
      "Worked with the R&D Design Verification team to enhance test and measurement techniques for wavelength selective switches.",
      "Characterized optical parameters such as return loss and insertion loss across operating bands.",
      "Built automated C# test scripts and data pipelines to boost coverage, repeatability, and turnaround time for new experiments.",
      "Helped correlate lab measurements with simulation results and flagged corner cases where the hardware did not match the model.",
    ],
  },
  {
    id: "ra",
    title: "University of Alberta – Research Assistant",
    meta: "Jan 2024 – Apr 2024 · Edmonton, AB",
    bannerClass: "banner-research",
    summary:
      "Built a Jetson-based occupancy pipeline and TensorFlow model, plus PCBs for a camera-based human detection system.",
    bullets: [
      "Developed a machine vision pipeline to automate occupancy data collection using NVIDIA Jetson.",
      "Built a TensorFlow-based neural network improving utilization analytics for building spaces.",
      "Designed PCBs in Altium for a camera-based human detection system and helped bring the prototype to lab testing.",
      "Worked with supervisors and stakeholders to turn vague “wouldn’t it be nice if…” ideas into concrete tasks, metrics, and experiments.",
    ],
  },
  {
    id: "ledcor",
    title: "Ledcor – Project Coordinator (CBR Cogen)",
    meta: "Jan 2023 – Aug 2023 · Fort McMurray",
    bannerClass: "banner-research",
    shortCount: 3,
    summary:
      "Instrumentation / project coordination on a Cogen project, cleaning up data and supporting FTQs / IWPs.",
    bullets: [
      "Instrumentation and project coordination on the CBR Cogen industrial project.",
      "Restructured project data (Excel + SQL) to support FTQs / IWPs and improve team workflows.",
      "Coordinated with contractors and engineers on electrical systems and code requirements.",
      "Identified drawing/model mismatches causing 27 FTQs and design adjustments.",
      "Supported PLC selection, programming, and deployment of 15 production units.",
      "Assisted with power conversion system revisions and verification of circuit layouts."
    ]
  },
  
  {
    id: "stantec",
    title: "Stantec – Electrical Engineering Intern",
    meta: "May 2022 – Aug 2022 · Edmonton, AB",
    bannerClass: "banner-optical",
    shortCount: 3,
    summary:
      "Substation / T-line design support using BricsCAD and ETAP for a 69/230 kV rebuild project.",
    bullets: [
      "Supported a 69/230 kV T-line rebuild project through planning and execution.",
      "Produced substation layouts and schematics using BricsCAD, cutting design time ~15%.",
      "Ran ETAP load flow, short-circuit, and transient stability studies on 57 systems.",
      "Developed power system calculations for high-rise commercial projects.",
      "Worked closely with P.Engs, strengthening foundations in power systems engineering."
    ]
  },
  
];



function App() {
  const [theme, setTheme] = useState("dark");
  const [activeSection, setActiveSection] = useState("home");
  const [activeProject, setActiveProject] = useState(null);
  const [expandedExp, setExpandedExp] = useState(null);
  const [selectedExperience, setSelectedExperience] = useState(null);

  
useEffect(() => {
  const somethingOpen = !!activeProject || !!selectedExperience;

  if (somethingOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
  };
}, [activeProject, selectedExperience]);



  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = document.querySelectorAll("[data-section]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const openProject = (project) => setActiveProject(project);
  const closeProject = () => setActiveProject(null);

  return (
    <div className="app">
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#home" className="nav-logo" onClick={handleNavClick("home")}>
            <span className="nav-logo-mark">RA</span>
            <span className="nav-logo-text">Raeed Ahmed Audri</span>
          </a>

          <div className="nav-links">
            <a
              href="#about"
              onClick={handleNavClick("about")}
              className={activeSection === "about" ? "nav-link active" : "nav-link"}
            >
              About
            </a>
            <a
              href="#skills"
              onClick={handleNavClick("skills")}
              className={activeSection === "skills" ? "nav-link active" : "nav-link"}
            >
              Skills
            </a>
            <a
              href="#experience"
              onClick={handleNavClick("experience")}
              className={
                activeSection === "experience" ? "nav-link active" : "nav-link"
              }
            >
              Experience
            </a>
            <a
              href="#projects"
              onClick={handleNavClick("projects")}
              className={
                activeSection === "projects" ? "nav-link active" : "nav-link"
              }
            >
              Projects
            </a>
            <a
              href="#research"
              onClick={handleNavClick("research")}
              className={
                activeSection === "research" ? "nav-link active" : "nav-link"
              }
            >
              Research
            </a>
            <a
              href="#contact"
              onClick={handleNavClick("contact")}
              className={
                activeSection === "contact" ? "nav-link active" : "nav-link"
              }
            >
              Contact
            </a>
          </div>

          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
      </nav>

      {/* HERO WITH PORTRAIT */}
      <header id="home" data-section className="hero">
        <div className="hero-overlay" />
        <div className="hero-main">
          <div className="hero-content">
            <p className="tagline">RF &amp; High-Speed Design · Verification</p>
            <h1 className="title">Raeed Ahmed Audri</h1>
            <p className="subtitle">
              Masters student in electrical engineering at the University of Alberta focusing on RF,
              communications, and high-speed design.
            </p>

            <div className="hero-buttons">
              <a
                href="#projects"
                className="btn primary"
                onClick={handleNavClick("projects")}
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="btn ghost"
                onClick={handleNavClick("contact")}
              >
                Contact
              </a>
            </div>

            <div className="hero-meta">
              <span>MSc Electrical Engineering (RF &amp; High-Speed Design)</span>
              <span>Ottawa · Edmonton</span>
            </div>

            <div className="hero-cta-row">
              <a
                className="resume-link"
                href="docs/Resume (2025-11-27).pdf"
                download
              >
                Download Resume (PDF)
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="hero-portrait-ring">
              <img
                src="images/raeed-headshot.jpg"
                alt="Raeed Ahmed Audri"
                className="hero-portrait"
              />
            </div>
          </div>
        </div>

        <div className="hero-waveform" />
      </header>

      

      {/* ABOUT (more like your voice) */}
      <section id="about" data-section className="section section-alt">
        <div className="section-inner">
          <h2>About</h2>
          <p>
            I&apos;m Raeed, an electrical engineer who keeps drifting toward
            anything that mixes math, real hardware, and way too many cables on
            the bench. I like being close enough to the physics that a bad
            connector or a loose ground can ruin your day, and then building
            tools and workflows so that doesn&apos;t happen as often.
          </p>
          <p>
            Most of my recent work has been in RF, verification, and photonics,
            and I&apos;m heading into my M.Sc. in Electrical Engineering with a
            focus on RF/communications and high-speed design. I care a lot about
            being teachable, doing careful work, and leaving behind scripts,
            notes, and plots that the next person can actually use instead of
            quietly deleting.
          </p>
        </div>
      </section>

      {/* SKILLS (reworked) */}
      <section id="skills" data-section className="section">
        <div className="section-inner">
          <h2>Skills &amp; Tools</h2>

          <div className="skills-grid">
            <div className="skill-group">
              <h3>RF &amp; Microwave</h3>
              <div className="pill-row">
                <span className="pill">RFIC &amp; RF Front-Ends</span>
                <span className="pill">Power Amplifier Design</span>
                <span className="pill">S-Parameters</span>
                <span className="pill">Matching Networks</span>
                <span className="pill">Smith Charts</span>
              </div>
            </div>

            <div className="skill-group">
              <h3>Hardware &amp; Lab</h3>
              <div className="pill-row">
                <span className="pill">High-Frequency Signal Generators</span>
                <span className="pill">SDRs (PlutoSDR)</span>
                <span className="pill">FPGA (Zybo Z7)</span>
                <span className="pill">ARM Microprocessors</span>
                <span className="pill">Test &amp; Measurement Debug</span>
              </div>
            </div>

            <div className="skill-group">
              <h3>Software &amp; EDA</h3>
              <div className="pill-row">
                <span className="pill">Python</span>
                <span className="pill">MATLAB</span>
                <span className="pill">C / C#</span>
                <span className="pill">VHDL / Verilog</span>
                <span className="pill">Linux</span>
                <span className="pill">TensorFlow</span>
                <span className="pill">Cadence Virtuoso</span>
                <span className="pill">LTspice</span>
                <span className="pill">ADS PathWave</span>
                <span className="pill">Altium</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
            {/* EXPERIENCE */}
      <section id="experience" data-section className="section section-alt">
        <div className="section-inner">
          <h2>Experience</h2>
          <div className="cards">
            {EXPERIENCE.map((role) => (
              <article
                key={role.id}
                className="card card-exp card-clickable"
                onClick={() => setSelectedExperience(role)}
              >
                <div className={`card-banner ${role.bannerClass}`} />
                <h3>{role.title}</h3>
                <p className="card-meta">{role.meta}</p>
                <p className="card-summary">{role.summary}</p>

                {/* makes it obvious you can click for more */}
                <button
                  type="button"
                  className="card-link card-link-inline"
                >
                  View details
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Experience modal (unchanged except for new animation CSS below) */}
        {selectedExperience && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedExperience(null)}
          >
            <div
              className="modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedExperience(null)}
              >
                ×
              </button>

              <div className="modal-header">
                <h3>{selectedExperience.title}</h3>
                <p className="card-meta">{selectedExperience.meta}</p>
              </div>

              <ul className="modal-details">
                {selectedExperience.bullets.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>




      {/* PROJECTS WITH MODALS */}

      <section id="projects" data-section className="section">
        <div className="section-inner">
          <h2>Projects</h2>

          {/* 3-column grid at desktop */}
          <div className="cards">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="card card-project card-clickable"
                onClick={() => setActiveProject(project)}
              >
                {/* Thumbnail */}
                {project.thumb && (
                  <div className="card-thumb-wrap">
                    <img
                      src={project.thumb}
                      alt={project.title}
                      className="card-thumb"
                      loading="lazy"
                    />
                  </div>
                )}

                <h3>{project.title}</h3>
                <p className="card-meta">{project.subtitle}</p>

                <div className="pill-row">
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <p>{project.summary}</p>

                <button type="button" className="card-link">
                  View details →
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* Modal */}
        {activeProject && (
          <div
            className="modal-backdrop"
            onClick={() => setActiveProject(null)}
          >
            <div
              className="modal"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close"
                onClick={() => setActiveProject(null)}
              >
                ×
              </button>

              <div className="modal-header">
                <h3>{activeProject.title}</h3>
                <div className="pill-row">
                  {activeProject.tags.map((tag) => (
                    <span key={tag} className="pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {activeProject.thumb && (

                <div className="modal-image-wrap">
                  <img
                    src={activeProject.thumb}
                    alt={activeProject.title}
                    className="modal-image"
                  />
                </div>
              )}

              <ul className="modal-details">
                {activeProject.details.map((line, idx) => (
                  <li key={idx}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>



      {/* RESEARCH */}
      <section id="research" data-section className="section section-alt">
        <div className="section-inner">
          <h2>Research &amp; Interests</h2>
          <p>
            I&apos;m interested in work that blends RF design, modeling, and
            digital implementation—especially where measurement, math, and
            hardware all have to agree.
          </p>
          <div className="cards cards-2">
            <article className="card">
              <h3>Current Focus</h3>
              <ul>
                <li>RFIC design and RF front-ends.</li>
                <li>High-frequency PCB design and high-speed interfaces.</li>
                <li>Power amplifier design and linearization.</li>
                <li>
                  Dual-band and broadband passive structures (baluns, couplers).
                </li>
                <li>Photonics and RF/photonic front-ends.</li>
              </ul>
            </article>
            <article className="card">
              <h3>What I&apos;m Building Towards</h3>
              <ul>
                <li>
                  RF / Microwave IC or module design roles, ideally with some
                  photonics in the mix.
                </li>
                <li>Verification for high-speed or RF SoCs.</li>
                <li>
                  Tooling that bridges MATLAB/Python models to FPGA/ASIC
                  implementations so the theory actually survives contact with
                  hardware.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" data-section className="section">
        <div className="section-inner contact">
          <h2>Contact</h2>
          <p>
            Open to RF, high-speed, verification, and mixed-signal roles, as well
            as research collaborations.
          </p>
          <div className="contact-links">
            <a href="mailto:ahmedaud@ualberta.ca" className="btn primary">
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/raeedahmedaudri/"
              target="_blank"
              rel="noreferrer"
              className="btn ghost"
            >
              LinkedIn
            </a>
          </div>

          <form
            className="contact-form"
            action="#"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "mailto:ahmedaud@ualberta.ca";
            }}
          >
            <div className="form-row">
              <input type="text" placeholder="Name" required />
              <input type="email" placeholder="Email" required />
            </div>
            <textarea placeholder="Message" rows={4} required />
            <button type="submit" className="btn primary">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <footer className="footer">
        <small>© {new Date().getFullYear()} Raeed Ahmed Audri</small>
      </footer>

      
    </div>
  );
}

export default App;



