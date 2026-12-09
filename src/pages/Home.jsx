import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <main id="main-content">
            {/* Hero Section */}
            <section className="hero" aria-labelledby="hero-heading">
                <div className="container hero-grid">
                    <div>
                        <div className="status-pill">
                            <span className="status-dot" aria-hidden="true"></span>
                            <span>Open to QA &amp; Testing Roles &middot; Chennai, India</span>
                        </div>
                        <h1 id="hero-heading" className="hero-title">Sangeetha M</h1>
                        <p className="hero-role">Software Test Engineer &mdash; Manual &amp; Automation QA</p>
                        <p className="hero-bio">
                            Software Test Engineer with 5+ years of experience in Manual and Automation Testing using Selenium, Core Java, TestNG, and Cucumber. Grounded in SDLC/STLC, defect life cycle management, and test case design across Retail Banking, Telecom, and Restaurant POS domains.
                        </p>
                        <div className="hero-actions">
                            <Link className="btn btn-primary" to="/projects">
                                <span>View Projects</span>
                                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <line x1="5" y1="12" x2="19" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </Link>
                            <Link className="btn btn-secondary" to="/contact">Contact Me</Link>
                        </div>
                    </div>

                    <aside className="hero-card" aria-label="Quick Profile Snapshot">
                        <div className="hero-portrait-wrap">
                            <img
                                className="hero-portrait"
                                src="/images/sangeetha-profile.jpg"
                                alt="Portrait of Sangeetha M, Software Test Engineer"
                                width="1200"
                                height="1500"
                            />
                        </div>
                        <p className="hero-card-label">At a Glance</p>
                        <div className="metrics-list">
                            <div className="metric-item">
                                <span className="metric-value">5+ yrs</span>
                                <span className="metric-label">Manual &amp; Automation Testing</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-value">4 Roles</span>
                                <span className="metric-label">Accenture, T-Mobile, McDonald&rsquo;s, Bank of Ireland</span>
                            </div>
                            <div className="metric-item">
                                <span className="metric-value">MCA</span>
                                <span className="metric-label">Anna University (Computer Applications)</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </section>

            {/* Featured Skills Grid */}
            <section className="section" aria-labelledby="skills-heading">
                <div className="container">
                    <div className="section-header">
                        <p className="section-eyebrow">Technical Skills</p>
                        <h2 id="skills-heading" className="section-title">Featured QA &amp; Engineering Skills</h2>
                        <p className="section-subtitle">
                            Hands-on test automation, CI/CD pipeline integration, and structured manual quality assurance across enterprise business domains.
                        </p>
                    </div>

                    <div className="skills-grid">
                        <article className="skill-card">
                            <div className="skill-icon-wrap" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="16 18 22 12 16 6" />
                                    <polyline points="8 6 2 12 8 18" />
                                </svg>
                            </div>
                            <h3 className="skill-card-title">Core Java &amp; Selenium</h3>
                            <p className="skill-card-desc">
                                Strong foundation in Core Java OOP concepts and Selenium WebDriver methods for building maintainable automated browser regression suites.
                            </p>
                            <ul className="tag-list" aria-label="Java and Selenium skills">
                                <li className="tag">Core Java</li>
                                <li className="tag">Selenium WebDriver</li>
                                <li className="tag">Eclipse</li>
                            </ul>
                        </article>

                        <article className="skill-card">
                            <div className="skill-icon-wrap" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                            </div>
                            <h3 className="skill-card-title">Test Automation Frameworks</h3>
                            <p className="skill-card-desc">
                                Experience structuring BDD feature files, test suites, assertions, and execution reports with industry-standard Java test frameworks.
                            </p>
                            <ul className="tag-list" aria-label="Test frameworks">
                                <li className="tag">Cucumber</li>
                                <li className="tag">TestNG</li>
                                <li className="tag">JUnit</li>
                            </ul>
                        </article>

                        <article className="skill-card">
                            <div className="skill-icon-wrap" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M9 11l3 3L22 4" />
                                    <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                                </svg>
                            </div>
                            <h3 className="skill-card-title">Manual Testing &amp; STLC</h3>
                            <p className="skill-card-desc">
                                Thorough command of SDLC/STLC, test scenario authoring, functional, smoke, regression, UI testing, and defect life-cycle tracking.
                            </p>
                            <ul className="tag-list" aria-label="Manual testing skills">
                                <li className="tag">SDLC / STLC</li>
                                <li className="tag">Smoke &amp; Regression</li>
                                <li className="tag">Test Case Design</li>
                            </ul>
                        </article>

                        <article className="skill-card">
                            <div className="skill-icon-wrap" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="18" cy="18" r="3" />
                                    <circle cx="6" cy="6" r="3" />
                                    <path d="M13 6h3a2 2 0 0 1 2 2v7" />
                                    <line x1="6" y1="9" x2="6" y2="21" />
                                </svg>
                            </div>
                            <h3 className="skill-card-title">CI/CD &amp; Version Control</h3>
                            <p className="skill-card-desc">
                                Configuring Jenkins jobs, triggering and monitoring automated test builds, managing Maven dependencies, and collaborating via Git workflows.
                            </p>
                            <ul className="tag-list" aria-label="CI/CD and build tools">
                                <li className="tag">Jenkins</li>
                                <li className="tag">Git</li>
                                <li className="tag">Maven</li>
                            </ul>
                        </article>

                        <article className="skill-card">
                            <div className="skill-icon-wrap" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                    <line x1="3" y1="9" x2="21" y2="9" />
                                    <line x1="9" y1="21" x2="9" y2="9" />
                                </svg>
                            </div>
                            <h3 className="skill-card-title">Agile &amp; Defect Management</h3>
                            <p className="skill-card-desc">
                                Active contributor in Agile ceremonies, logging reproducible defects in JIRA, reproducing store incidents, and delivering clear test reports.
                            </p>
                            <ul className="tag-list" aria-label="Agile and tracking tools">
                                <li className="tag">JIRA</li>
                                <li className="tag">Agile Ceremonies</li>
                                <li className="tag">Test Reporting</li>
                            </ul>
                        </article>

                        <article className="skill-card">
                            <div className="skill-icon-wrap" aria-hidden="true">
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                                    <line x1="12" y1="22.08" x2="12" y2="12" />
                                </svg>
                            </div>
                            <h3 className="skill-card-title">Domain &amp; Environment</h3>
                            <p className="skill-card-desc">
                                Practical domain knowledge in Retail Banking and Restaurant POS systems alongside deployment support on Windows environments.
                            </p>
                            <ul className="tag-list" aria-label="Domain expertise">
                                <li className="tag">Retail Banking</li>
                                <li className="tag">Restaurant POS</li>
                                <li className="tag">Windows</li>
                            </ul>
                        </article>
                    </div>
                </div>
            </section>
        </main>
    );
}