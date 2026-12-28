import { Pond } from "@/components/Pond";

// Add the studio's number with country code, digits only, e.g. "9198XXXXXXXX".
const WHATSAPP_NUMBER = "";

export default function HomePage() {
  return (
    <>
      <header>
        <a className="mark" href="#top">BlueKoi</a>
        <nav aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main id="top">
        <section className="hero">
          <Pond />
          <h1>Swim<br />upstream.</h1>
          <p>BlueKoi makes websites with their own way of moving.</p>
        </section>
        <section id="work" className="work">
          <h2>Start with the page you’re on.</h2>
          <div>
            <p>The water and the koi are drawn live in your browser, with no video behind them. Move across the pond and the koi follows. The lines part around it.</p>
            <p>If your device asks for less motion, the scene holds still.</p>
            <p className="todo">Client work: to be added.</p>
          </div>
        </section>
        <section id="services" className="services">
          <h2>What we pay attention to</h2>
          <dl>
            <div><dt>Type</dt><dd>Chosen and spaced so the page reads well before anything moves.</dd></div>
            <div><dt>Motion</dt><dd>It answers what you do, and stays out of the way of reading.</dd></div>
            <div><dt>Build</dt><dd>Works by keyboard and on small screens, without extra weight.</dd></div>
          </dl>
        </section>
        <footer id="contact">
          <h2>Tell us what you’re making.</h2>
          {WHATSAPP_NUMBER ? (
            <a className="cta" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
          ) : (
            <p className="todo">WhatsApp number: to be added.</p>
          )}
        </footer>
      </main>
    </>
  );
}
