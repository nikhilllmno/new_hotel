import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import { ArrowUpRight, Instagram, Menu, Phone, X } from "lucide-react";
import { hotel } from "./config";
import { DIRECTIONS_URL, INSTAGRAM_URL, PHONE, PHONE_HREF } from "./lib";
import { ButtonLink } from "./ui";
import Rooms from "./Rooms";
import {
  Amenities,
  Contact,
  Home,
  Legal,
  Meetings,
  Neighborhood,
  legalPages,
} from "./pages";
import "./style.css";

const links = [
  ["/", "Home"],
  ["/rooms", "Rooms"],
  ["/meetings", "Meetings"],
  ["/neighborhood", "Neighborhood"],
  ["/contact", "Contact"],
];
const titles = {
  "/amenities": "Amenities",
  "/accessibility": "Accessibility",
  "/privacy": "Privacy",
  "/terms": "Terms of use",
  "/careers": "Careers",
  "/press": "Press",
  "/rooms": "Rooms & Suites",
  "/meetings": "Meetings & Small Events",
  "/neighborhood": "Neighborhood",
  "/contact": "Contact & Directions",
};

function App() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const menu = useRef();
  const first = useRef(true);
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    }
  }, [location.pathname, location.hash]);
  useEffect(() => {
    setOpen(false);
    const t =
      location.pathname === "/"
        ? "Little Italy, San Diego"
        : titles[location.pathname] || "Page not found";
    document.title = `${location.pathname === "/" ? "Alder & Tide Hotel" : `${t} | Alder & Tide Hotel`}${location.pathname === "/" ? " | Little Italy, San Diego" : ""}`;
    if (!location.hash) window.scrollTo(0, 0);
    if (!first.current) document.querySelector("main")?.focus();
    first.current = false;
  }, [location.pathname]);
  useEffect(() => {
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        menu.current?.focus();
      }
    }
    if (open) document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <Link to="/" className="wordmark" aria-label="Alder and Tide home">
          ALDER <span>&</span> TIDE<small>LITTLE ITALY · SAN DIEGO</small>
        </Link>
        <button
          ref={menu}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
          <span>{open ? "Close" : "Menu"}</span>
        </button>
        <nav
          id="navigation"
          className={open ? "open" : ""}
          aria-label="Main navigation"
        >
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"}>
              {label}
            </NavLink>
          ))}
          <a className="nav-phone" href={PHONE_HREF}>
            <Phone size={14} aria-hidden="true" /> {PHONE}
          </a>
          <Link className="nav-cta" to="/rooms#availability">
            Book Now
          </Link>
        </nav>
      </header>
      <main id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rooms" element={<Rooms />} />
          <Route path="/meetings" element={<Meetings />} />
          <Route path="/neighborhood" element={<Neighborhood />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/amenities" element={<Amenities />} />
          {legalPages.map((p) => (
            <Route key={p} path={`/${p}`} element={<Legal page={p} />} />
          ))}
          <Route
            path="*"
            element={
              <section className="page-intro wrap">
                <h1>We can’t find that page.</h1>
                <p>
                  It may have moved. Try the home page or call the front desk.
                </p>
                <ButtonLink to="/">Return home</ButtonLink>
              </section>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

function Newsletter() {
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  if (done)
    return (
      <p className="news-thanks" role="status">
        Thank you. You are on the list for offers and neighborhood news.
      </p>
    );
  return (
    <form
      className="newsletter"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const v = String(new FormData(e.currentTarget).get("email")).trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) {
          setErr("Please enter a valid email address.");
          return;
        }
        setDone(true);
      }}
    >
      <label htmlFor="news-email">Offers and neighborhood news, monthly</label>
      <div>
        <input
          id="news-email"
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={err ? "true" : undefined}
          aria-describedby={err ? "news-err" : undefined}
        />
        <button className="button">Subscribe</button>
      </div>
      {err && (
        <span id="news-err" role="alert" className="field-error">
          {err}
        </span>
      )}
    </form>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-grid wrap">
        <div className="footer-brand">
          <Link to="/" className="wordmark">
            ALDER <span>&</span> TIDE<small>LITTLE ITALY · SAN DIEGO</small>
          </Link>
          <address>
            Little Italy, San Diego, California
            <br />
            <a href={DIRECTIONS_URL} target="_blank" rel="noreferrer">
              Directions<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </address>
        </div>
        <div className="footer-contact">
          <h2>Contact</h2>
          <p>
            <a href={PHONE_HREF}>{PHONE}</a>
            <br />
            Front desk open 24 hours
            <br />
            Reservations daily, 7 am – 10 pm
          </p>
          <p>
            <a href={`mailto:${hotel.emails.reservations}`}>
              {hotel.emails.reservations}
            </a>
          </p>
          <a
            className="social"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={16} aria-hidden="true" /> Instagram
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <h2>Explore</h2>
          <Link to="/rooms">Rooms & rates</Link>
          <Link to="/amenities">Amenities</Link>
          <Link to="/meetings">Meetings</Link>
          <Link to="/neighborhood">Neighborhood</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/press">Press</Link>
        </nav>
        <Newsletter />
      </div>
      <div className="footer-bottom wrap">
        <span>
          © {new Date().getFullYear()} Alder & Tide. Alder & Tide is a fictional
          hotel concept.
        </span>
        <nav aria-label="Legal">
          <Link to="/accessibility">Accessibility</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <a className="credits" href="/credits.html">
            Credits
          </a>
        </nav>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
