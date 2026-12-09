export default function Projects() {
    return (
        <main id="main-content">
            {/* Page Header */}
            <section className="page-header">
                <div className="container">
                    <p className="section-eyebrow">Background, Experience &amp; Projects</p>
                    <h1>Projects &amp; About</h1>
                    <p>
                        My QA engineering background, technical stack, career milestones across Retail Banking and Restaurant POS, and selected test automation work.
                    </p>
                </div>
            </section>

            {/* About Me, Tech Stack, Experience & Education */}
            <section className="section" aria-labelledby="about-heading">
                <div className="container">
                    <div className="about-grid">
                        <div>
                            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
                                <p className="section-eyebrow">About Me</p>
                                <h2 id="about-heading" className="section-title">
                                    Ensuring software reliability through disciplined QA &amp; automation.
                                </h2>
                            </div>
                            <div className="about-bio-layout">
                                <div className="about-portrait-wrap">
                                    <img
                                        className="about-portrait"
                                        src="/images/sangeetha-profile.jpg"
                                        alt="Portrait of Sangeetha M, Software Test Engineer"
                                        width="1200"
                                        height="1500"
                                    />
                                </div>
                                <div className="about-copy">
                                    <p>
                                        I&rsquo;m Sangeetha M, a Software Test Engineer based in Chennai, India, with 5+ years of experience in Manual and Automation Testing. My core expertise spans Selenium WebDriver, Core Java, TestNG, JUnit, and Cucumber, backed by a strong command of SDLC/STLC, defect life-cycle management, and test case design.
                                    </p>
                                    <p>
                                        Earlier in my career, I worked on client engagements for Bank of Ireland (Retail Banking), McDonald&rsquo;s (Restaurant POS), and T-Mobile, handling functional and UI testing, smoke suites, automated regression runs, deployment validation, and store incident resolution.
                                    </p>
                                    <p>
                                        After a planned career break from 2016 to 2023 to focus on family, I actively refreshed my skills through online courses, hands-on practice projects, and a Remote Internship at Accenture (Jan 2023 &ndash; Apr 2023). I am now fully prepared and enthusiastic to contribute effectively in a testing/QA role.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <aside className="stack-panel" aria-label="Technical Skills">
                            <div className="stack-group">
                                <h3 className="stack-group-title">Language &amp; Test Frameworks</h3>
                                <ul className="tag-list">
                                    <li className="tag">Core Java</li>
                                    <li className="tag">Selenium WebDriver</li>
                                    <li className="tag">Cucumber</li>
                                    <li className="tag">TestNG</li>
                                    <li className="tag">JUnit</li>
                                </ul>
                            </div>

                            <div className="stack-group">
                                <h3 className="stack-group-title">Tools, Build &amp; CI/CD</h3>
                                <ul className="tag-list">
                                    <li className="tag">Jenkins</li>
                                    <li className="tag">Git</li>
                                    <li className="tag">Maven</li>
                                    <li className="tag">JIRA</li>
                                    <li className="tag">Eclipse</li>
                                    <li className="tag">Windows</li>
                                </ul>
                            </div>

                            <div className="stack-group">
                                <h3 className="stack-group-title">QA Craft &amp; Domains</h3>
                                <ul className="tag-list">
                                    <li className="tag">SDLC / STLC</li>
                                    <li className="tag">Manual &amp; UI Testing</li>
                                    <li className="tag">Regression &amp; Smoke</li>
                                    <li className="tag">Retail Banking</li>
                                    <li className="tag">Restaurant POS</li>
                                </ul>
                            </div>
                        </aside>
                    </div>

                    {/* Experience & Education */}
                    <div className="resume-grid">
                        <div>
                            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
                                <p className="section-eyebrow">Career History</p>
                                <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
                                    Professional Experience
                                </h2>
                            </div>

                            <div className="timeline-list">
                                <article className="timeline-card">
                                    <div className="timeline-top">
                                        <h3 className="timeline-role">Accenture &mdash; Intern</h3>
                                        <span className="timeline-period">Jan 2023 &ndash; Apr 2023</span>
                                    </div>
                                    <p className="timeline-org">Remote</p>
                                    <ul className="timeline-bullets">
                                        <li>Developed and automated regression test scripts using Selenium and Core Java.</li>
                                        <li>Integrated test scripts with Jenkins to schedule and monitor automated test executions.</li>
                                        <li>Managed source code and collaborated with the team using Git (clone, push, pull, merge).</li>
                                        <li>Participated in Agile ceremonies and maintained test execution reports.</li>
                                    </ul>
                                </article>

                                <article className="timeline-card">
                                    <div className="timeline-top">
                                        <h3 className="timeline-role">T-Mobile (Client) &mdash; Software Engineer</h3>
                                        <span className="timeline-period">Oct 2014 &ndash; Jan 2016</span>
                                    </div>
                                    <p className="timeline-org">Chennai, India</p>
                                    <ul className="timeline-bullets">
                                        <li>Created smoke test cases executed after every build deployment.</li>
                                        <li>Regularly ran automation suites to validate application changes.</li>
                                        <li>Assisted with software deployments and server maintenance.</li>
                                        <li>Monitored and resolved incidents raised by store representatives in collaboration with cross-functional teams.</li>
                                    </ul>
                                </article>

                                <article className="timeline-card">
                                    <div className="timeline-top">
                                        <h3 className="timeline-role">McDonald&rsquo;s (Client) &mdash; Associate Software Engineer</h3>
                                        <span className="timeline-period">Jun 2013 &ndash; Sep 2014</span>
                                    </div>
                                    <p className="timeline-org">Noida, India &middot; Restaurant POS Domain</p>
                                    <ul className="timeline-bullets">
                                        <li>Performed test automation using Selenium WebDriver, Core Java OOP concepts, Cucumber, JUnit, and TestNG.</li>
                                        <li>Used Maven for build automation, JIRA for defect tracking, and Jenkins for continuous integration.</li>
                                        <li>Authored test cases and scenarios within Agile methodologies and ceremonies.</li>
                                        <li>Identified functional defects, supplied developer test cases, and generated reports for codebase changes.</li>
                                    </ul>
                                </article>

                                <article className="timeline-card">
                                    <div className="timeline-top">
                                        <h3 className="timeline-role">Bank of Ireland (Client) &mdash; Customer Support Executive</h3>
                                        <span className="timeline-period">Oct 2010 &ndash; May 2013</span>
                                    </div>
                                    <p className="timeline-org">Chennai, India &middot; Retail Banking Domain</p>
                                    <ul className="timeline-bullets">
                                        <li>Supported retail banking operations and resolved customer inquiries.</li>
                                        <li>Gained hands-on experience in manual functional, regression, and UI testing based on business requirements.</li>
                                    </ul>
                                </article>
                            </div>
                        </div>

                        <aside aria-label="Education">
                            <div className="section-header" style={{ marginBottom: '1.5rem' }}>
                                <p className="section-eyebrow">Academic Background</p>
                                <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
                                    Education
                                </h2>
                            </div>

                            <div className="stack-panel">
                                <div className="edu-list">
                                    <div className="edu-item">
                                        <p className="edu-degree">Master of Computer Applications (MCA)</p>
                                        <p className="edu-meta">Anna University &middot; 2006 &ndash; 2009</p>
                                    </div>
                                    <div className="edu-item">
                                        <p className="edu-degree">Bachelor of Science (B.Sc.) in Mathematics</p>
                                        <p className="edu-meta">Mother Teresa University &middot; 2003 &ndash; 2006</p>
                                    </div>
                                    <div className="edu-item">
                                        <p className="edu-degree">Higher Secondary (12th)</p>
                                        <p className="edu-meta">Completed in 2003</p>
                                    </div>
                                    <div className="edu-item">
                                        <p className="edu-degree">SSLC (10th)</p>
                                        <p className="edu-meta">Completed in 2001</p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* 3-Card Project Showcase Grid */}
            <section className="section projects-section" aria-labelledby="projects-heading">
                <div className="container">
                    <div className="section-header">
                        <p className="section-eyebrow">QA Practice &amp; Domain Showcase</p>
                        <h2 id="projects-heading" className="section-title">Featured Testing Projects</h2>
                        <p className="section-subtitle">
                            Representative automation frameworks and QA test suites built around my core Java, Selenium, CI/CD, and domain experience.
                        </p>
                    </div>

                    <div className="projects-grid">
                        {/* Project Card 1 */}
                        <article className="project-card">
                            <div className="project-preview">
                                <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Selenium and Jenkins CI Regression Suite visual preview">
                                    <rect width="400" height="250" fill="#F1F5F9" />
                                    <rect x="24" y="22" width="352" height="206" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
                                    <rect x="24" y="22" width="88" height="206" rx="10" fill="#0F172A" />
                                    <rect x="40" y="44" width="56" height="8" rx="4" fill="#38BDF8" />
                                    <rect x="40" y="72" width="46" height="6" rx="3" fill="#475569" />
                                    <rect x="40" y="90" width="52" height="6" rx="3" fill="#334155" />
                                    <rect x="40" y="108" width="40" height="6" rx="3" fill="#334155" />
                                    <rect x="132" y="42" width="128" height="10" rx="5" fill="#0F172A" />
                                    <rect x="132" y="68" width="104" height="52" rx="6" fill="#ECFDF5" stroke="#A7F3D0" />
                                    <rect x="250" y="68" width="104" height="52" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
                                    <rect x="132" y="136" width="222" height="72" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
                                    <polyline points="148,188 186,174 220,178 258,156 298,160 338,146" fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <div className="project-body">
                                <h3 className="project-title">Selenium &amp; Jenkins Regression Suite</h3>
                                <p className="project-desc">
                                    Modular regression test automation suite written in Core Java and Selenium WebDriver, integrated with Jenkins jobs and Git workflows for scheduled build verification and test reporting.
                                </p>
                                <ul className="tag-list project-tags" aria-label="Technologies used in Selenium and Jenkins Regression Suite">
                                    <li className="tag">Core Java</li>
                                    <li className="tag">Selenium</li>
                                    <li className="tag">Jenkins</li>
                                    <li className="tag">Git</li>
                                </ul>
                                <div className="project-actions">
                                    <a className="btn btn-primary btn-sm" href="https://example.com/selenium-jenkins-report" target="_blank" rel="noopener noreferrer">
                                        <span>Live Demo</span>
                                    </a>
                                    <a className="btn btn-secondary btn-sm" href="https://github.com/SangeeMay" target="_blank" rel="noopener noreferrer">
                                        <span>GitHub</span>
                                    </a>
                                </div>
                            </div>
                        </article>

                        {/* Project Card 2 */}
                        <article className="project-card">
                            <div className="project-preview">
                                <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Restaurant POS BDD Automation Suite visual preview">
                                    <rect width="400" height="250" fill="#F4F4F5" />
                                    <rect x="32" y="24" width="336" height="202" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
                                    <rect x="32" y="24" width="336" height="34" rx="10" fill="#FAFAFA" />
                                    <line x1="32" y1="58" x2="368" y2="58" stroke="#E2E8F0" />
                                    <circle cx="52" cy="41" r="4" fill="#10B981" />
                                    <circle cx="66" cy="41" r="4" fill="#10B981" />
                                    <circle cx="80" cy="41" r="4" fill="#CBD5E1" />
                                    <rect x="52" y="76" width="150" height="11" rx="4" fill="#0F172A" />
                                    <rect x="52" y="100" width="290" height="7" rx="3.5" fill="#94A3B8" />
                                    <rect x="52" y="115" width="248" height="7" rx="3.5" fill="#CBD5E1" />
                                    <rect x="52" y="138" width="290" height="48" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
                                    <rect x="66" y="152" width="132" height="7" rx="3.5" fill="#2563EB" />
                                    <rect x="66" y="166" width="208" height="6" rx="3" fill="#64748B" />
                                    <rect x="52" y="198" width="96" height="14" rx="7" fill="#0F172A" />
                                </svg>
                            </div>
                            <div className="project-body">
                                <h3 className="project-title">Restaurant POS BDD Test Framework</h3>
                                <p className="project-desc">
                                    Behavior-driven test framework built with Cucumber, TestNG, and Maven to validate POS order workflows, post-deployment smoke checks, and JIRA defect traceability.
                                </p>
                                <ul className="tag-list project-tags" aria-label="Technologies used in Restaurant POS BDD Test Framework">
                                    <li className="tag">Cucumber</li>
                                    <li className="tag">TestNG</li>
                                    <li className="tag">Maven</li>
                                    <li className="tag">JIRA</li>
                                </ul>
                                <div className="project-actions">
                                    <a className="btn btn-primary btn-sm" href="https://example.com/pos-bdd-suite" target="_blank" rel="noopener noreferrer">
                                        <span>Live Demo</span>
                                    </a>
                                    <a className="btn btn-secondary btn-sm" href="https://github.com/SangeeMay" target="_blank" rel="noopener noreferrer">
                                        <span>GitHub</span>
                                    </a>
                                </div>
                            </div>
                        </article>

                        {/* Project Card 3 */}
                        <article className="project-card">
                            <div className="project-preview">
                                <svg viewBox="0 0 400 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Retail Banking Functional and UI Test Pack visual preview">
                                    <rect width="400" height="250" fill="#EFF6FF" />
                                    <rect x="28" y="28" width="160" height="194" rx="10" fill="#FFFFFF" stroke="#DBEAFE" />
                                    <rect x="204" y="28" width="168" height="90" rx="10" fill="#FFFFFF" stroke="#DBEAFE" />
                                    <rect x="204" y="132" width="168" height="90" rx="10" fill="#0F172A" />
                                    <rect x="46" y="48" width="84" height="10" rx="5" fill="#0F172A" />
                                    <rect x="46" y="72" width="124" height="28" rx="6" fill="#2563EB" />
                                    <rect x="46" y="112" width="124" height="28" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                                    <rect x="46" y="156" width="56" height="20" rx="10" fill="#ECFDF5" stroke="#A7F3D0" />
                                    <rect x="110" y="156" width="56" height="20" rx="10" fill="#EFF6FF" stroke="#BFDBFE" />
                                    <rect x="222" y="48" width="92" height="8" rx="4" fill="#0F172A" />
                                    <rect x="222" y="66" width="132" height="6" rx="3" fill="#94A3B8" />
                                    <rect x="222" y="82" width="108" height="6" rx="3" fill="#CBD5E1" />
                                    <rect x="222" y="152" width="74" height="8" rx="4" fill="#F8FAFC" />
                                    <rect x="222" y="170" width="130" height="6" rx="3" fill="#64748B" />
                                    <rect x="222" y="186" width="96" height="6" rx="3" fill="#38BDF8" />
                                </svg>
                            </div>
                            <div className="project-body">
                                <h3 className="project-title">Retail Banking UI &amp; JUnit Test Pack</h3>
                                <p className="project-desc">
                                    Comprehensive manual &amp; automated JUnit test case suite covering retail banking account flows, UI regression matrices, STLC sign-off checklists, and defect life-cycle logs.
                                </p>
                                <ul className="tag-list project-tags" aria-label="Technologies used in Retail Banking UI and JUnit Test Pack">
                                    <li className="tag">JUnit</li>
                                    <li className="tag">Manual QA</li>
                                    <li className="tag">STLC</li>
                                    <li className="tag">Retail Banking</li>
                                </ul>
                                <div className="project-actions">
                                    <a className="btn btn-primary btn-sm" href="https://example.com/banking-qa-pack" target="_blank" rel="noopener noreferrer">
                                        <span>Live Demo</span>
                                    </a>
                                    <a className="btn btn-secondary btn-sm" href="https://github.com/SangeeMay" target="_blank" rel="noopener noreferrer">
                                        <span>GitHub</span>
                                    </a>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            </section>
        </main>
    );
}
