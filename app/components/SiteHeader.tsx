"use client";

const BASE = "https://darkorchid-marten-538695.hostingersite.com";

const navLinks = {
  about: `${BASE}/about-us-2/`,
  careers: `${BASE}/career-02/`,
  contact: `${BASE}/contactus-02/`,
};

const ongoingProjects = [
  { name: "The Residences (Bareilly)", url: `${BASE}/the-residence/` },
  { name: "Aurika Avenue (Bareilly)", url: `${BASE}/avenue/` },
  { name: "Veda (Ayodhya)", url: `${BASE}/veda/` },
  { name: "Amara Villas (Bareilly)", url: `${BASE}/` },
];

const upcomingProjects = [
  { name: "Ghaziabad" },
  { name: "Lucknow" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand-mark" href="/" aria-label="Ourika Estates home">
          <img src="/ourika-estates-logo.png" alt="Ourika Estates" />
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          <a className="site-nav__link" href={navLinks.about}>
            About Us
          </a>

          <div className="site-nav__dropdown">
            <button
              type="button"
              className="site-nav__link site-nav__trigger"
              aria-haspopup="true"
              aria-expanded="false"
            >
              Projects
              <span className="site-nav__caret" aria-hidden="true" />
            </button>

            <div className="projects-dropdown-panel">
              <div className="projects-dropdown">
                <div className="projects-dropdown__col">
                  <p className="projects-dropdown__heading">Ongoing Projects</p>
                  <ul>
                    {ongoingProjects.map((project) => (
                      <li key={project.name}>
                        <a href={project.url}>{project.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="projects-dropdown__col">
                  <p className="projects-dropdown__heading">Upcoming Projects</p>
                  <ul>
                    {upcomingProjects.map((project) => (
                      <li key={project.name}>
                        <span className="projects-dropdown__soon">{project.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <a className="site-nav__link" href={navLinks.careers}>
            Careers
          </a>
        </nav>

        <a className="contact-btn" href={navLinks.contact}>
          Contact Us
        </a>
      </div>
    </header>
  );
}
