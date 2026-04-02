const services = [
  {
    title: 'FixWise Home Services',
    text: 'Reliable small repairs, punch-list work, and recurring maintenance for busy homeowners.',
  },
  {
    title: 'FixWise Renovations',
    text: 'Kitchen, bathroom, flooring, paint, tile, and full interior upgrade projects with professional execution.',
  },
  {
    title: 'FixWise Property Services',
    text: 'Turnover work, rental repairs, make-readies, and ongoing support for property owners and managers.',
  },
];

const steps = [
  'Tell us what you need done.',
  'We review the project and contact you quickly.',
  'We schedule the work and get it handled right.',
];

export default function HomePage() {
  return (
    <main>
      <header className="hero">
        <nav className="nav container">
          <div className="brand">FixWise</div>
          <div className="navLinks">
            <a href="#services">Services</a>
            <a href="#why-us">Why Us</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <section className="container heroGrid">
          <div>
            <p className="eyebrow">FAST. CLEAN. PROFESSIONAL.</p>
            <h1>Your go-to team for repairs, renovations, and property service work.</h1>
            <p className="lead">
              FixWise helps homeowners and property owners get work done without the hassle.
              Simple process, fast response, quality results.
            </p>
            <div className="heroActions">
              <a className="btn btnPrimary" href="#contact">
                Get a Free Quote
              </a>
              <a className="btn btnGhost" href="#services">
                View Services
              </a>
            </div>
          </div>

          <div className="card highlightCard">
            <h2>Need something fixed fast?</h2>
            <p>
              Send your project details and we’ll follow up to discuss scope, timing, and next steps.
            </p>
            <ul className="checkList">
              <li>Small repairs</li>
              <li>Renovation projects</li>
              <li>Rental property work</li>
            </ul>
          </div>
        </section>
      </header>

      <section id="services" className="section container">
        <div className="sectionHeading">
          <p className="eyebrow">SERVICES</p>
          <h2>Three ways FixWise can help</h2>
        </div>
        <div className="grid3">
          {services.map((service) => (
            <article className="card" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="why-us" className="section sectionAlt">
        <div className="container split">
          <div>
            <p className="eyebrow">WHY FIXWISE</p>
            <h2>Built to be easy for customers</h2>
            <p>
              We focus on responsive communication, dependable scheduling, and work that looks
              professional when it is finished.
            </p>
          </div>
          <div className="card">
            <ol className="stepsList">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="contact" className="section container">
        <div className="sectionHeading">
          <p className="eyebrow">CONTACT</p>
          <h2>Ready to start?</h2>
          <p>Edit the phone and email below with your real FixWise contact info.</p>
        </div>

        <div className="contactGrid">
          <div className="card">
            <h3>Call or text</h3>
            <p>
              <a href="tel:+19360000000">(936) 000-0000</a>
            </p>
            <h3>Email</h3>
            <p>
              <a href="mailto:hello@fixwise.com">hello@fixwise.com</a>
            </p>
          </div>

          <form className="card formCard">
            <label>
              Name
              <input type="text" placeholder="Your name" />
            </label>
            <label>
              Email
              <input type="email" placeholder="Your email" />
            </label>
            <label>
              Project details
              <textarea placeholder="Tell us what you need help with" rows={5} />
            </label>
            <button type="button" className="btn btnPrimary fullWidth">
              Replace with your form tool
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
