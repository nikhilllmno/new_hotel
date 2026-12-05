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
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Plus,
  Minus,
  Wifi,
  Presentation,
  Users,
  MoveUpRight,
} from "lucide-react";
import { hotel, rooms } from "./config";
import "./style.css";
const links = [
  ["/", "Home"],
  ["/rooms", "Rooms"],
  ["/meetings", "Meetings"],
  ["/neighborhood", "Neighborhood"],
  ["/contact", "Contact"],
];
function Photo({ name, alt, className = "", eager = false, ...props }) {
  const big = ["exterior", "coast"].includes(name);
  return (
    <img
      className={className}
      src={`/images/${name}-${big ? 1800 : 1200}.jpg`}
      srcSet={`/images/${name}-${big ? 800 : 600}.jpg ${big ? 800 : 600}w, /images/${name}-${big ? 1800 : 1200}.jpg ${big ? 1800 : 1200}w`}
      sizes="(max-width: 700px) 100vw, 65vw"
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      {...props}
    />
  );
}
function ButtonLink({ to, children, light = false }) {
  return (
    <Link className={`button ${light ? "light" : ""}`} to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}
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
    document.title = `${links.find((x) => x[0] === location.pathname)?.[1] || "Not found"} | Alder & Tide — San Diego`;
    window.scrollTo(0, 0);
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
            <NavLink key={to} to={to}>
              {label}
            </NavLink>
          ))}
          <Link className="nav-cta" to="/rooms#availability">
            Find your stay <ArrowUpRight size={15} />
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
          <Route
            path="*"
            element={
              <section className="page-intro">
                <Eyebrow>A little off the beaten path</Eyebrow>
                <h1>Let’s take you home.</h1>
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
function Home() {
  return (
    <>
      <section className="hero">
        <Photo
          name="exterior"
          alt="Warm ochre architecture framed by cacti and greenery in San Diego; concept inspiration"
          eager
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <Eyebrow>California, at your own pace</Eyebrow>
          <h1>
            A boutique stay in
            <br className="desktop" /> San Diego’s Little Italy.
          </h1>
          <p>Rooted in the neighborhood. Inspired by the coast.</p>
          <div className="actions">
            <ButtonLink to="/rooms" light>
              Explore Rooms
            </ButtonLink>
            <Link className="hero-link" to="/meetings">
              Plan a Meeting <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>32°43′ N &nbsp; 117°10′ W</span>
          <span>A LITTLE CITY. A LITTLE SEA.</span>
          <span>DISCOVER BELOW ↓</span>
        </div>
      </section>
      <section className="intro wrap">
        <Eyebrow>Welcome to Alder & Tide</Eyebrow>
        <div>
          <h2>
            Come for the coast.
            <br />
            Stay for the <em>feeling.</em>
          </h2>
          <p>
            Eighty thoughtfully imagined rooms. One wonderfully walkable
            neighborhood. A place where slow mornings meet lively evenings, and
            the best of San Diego is part of your day, not just your itinerary.
          </p>
          <p>Warm by nature. Local at heart. Entirely your kind of stay.</p>
        </div>
        <figure className="lobby-detail">
          <Photo
            name="lobby"
            alt="Warm wood reception desk and softly lit lamp in a welcoming hotel lobby; design inspiration"
          />
          <figcaption>
            A WARM WELCOME
            <br />
            Lobby design inspiration
          </figcaption>
        </figure>
      </section>
      <section className="home-room wrap">
        <div className="image-frame">
          <Photo
            name="corner"
            alt="Light-filled king room with textured furnishings"
          />
          <span className="image-label">01 / A ROOM OF YOUR OWN</span>
        </div>
        <div className="feature-copy">
          <Eyebrow>Rest, thoughtfully arranged</Eyebrow>
          <h2>
            Your own <br />
            quiet corner.
          </h2>
          <p>
            Natural textures, considered comforts, and just the right amount of
            room to do nothing at all. Discover four ways to feel at home.
          </p>
          <Link className="text-link" to="/rooms">
            Find your room <ArrowUpRight size={18} />
          </Link>
          <div className="small-stats">
            <span>
              80<small>INTIMATE ROOMS</small>
            </span>
            <span>
              4<small>WAYS TO STAY</small>
            </span>
          </div>
        </div>
      </section>
      <section className="meeting-feature">
        <div>
          <Eyebrow>Good things happen together</Eyebrow>
          <h2>
            A fresh setting.
            <br />A meeting of minds.
          </h2>
          <p>
            Bring your team, your ideas, and a little curiosity. The Alder Room
            makes space for meaningful conversations.
          </p>
          <ButtonLink to="/meetings" light>
            Meet at Alder & Tide
          </ButtonLink>
        </div>
        <Photo name="meeting" alt="Sunlit meeting room with warm wood table" />
      </section>
      <section className="neighborhood-feature wrap">
        <div>
          <Eyebrow>Our kind of neighborhood</Eyebrow>
          <h2>
            Less itinerary.
            <br />
            <em>More Little Italy.</em>
          </h2>
        </div>
        <div>
          <p>
            Espresso on India Street. Something fresh from the Mercato. An
            unhurried walk toward the bay. Around here, the best plans leave
            room for a detour.
          </p>
          <Link className="text-link" to="/neighborhood">
            Meet the neighborhood <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <div className="ticker" aria-hidden="true">
        SLOW MORNINGS &nbsp; / &nbsp; SALT AIR &nbsp; / &nbsp; GOOD COMPANY
        &nbsp; / &nbsp; LITTLE ITALY
      </div>
    </>
  );
}
function PageIntro({ eyebrow, title, children }) {
  return (
    <section className="page-intro wrap">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <p>{children}</p>
    </section>
  );
}
function Gallery({ room, onClose }) {
  const dialog = useRef();
  useEffect(() => {
    dialog.current.showModal();
    return () => {};
  }, []);
  return (
    <dialog
      ref={dialog}
      className="gallery"
      onKeyDown={(e) => {
        if (e.key === "Tab") {
          e.preventDefault();
          dialog.current.querySelector("button").focus();
        }
      }}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      aria-label={`${room.name} photograph`}
    >
      <button
        className="gallery-close"
        aria-label="Close photograph"
        onClick={() => dialog.current.close()}
      >
        <X />
      </button>
      <Photo
        name={room.image}
        alt={`${room.name} interior inspiration`}
        eager
      />
      <div>
        <h2>{room.name}</h2>
        <p>
          Stock photography illustrates the design mood, not an actual hotel or
          guaranteed room layout.
        </p>
      </div>
    </dialog>
  );
}
function Rooms() {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <PageIntro
        eyebrow="Stay a little longer"
        title={
          <>
            Room to <em>exhale.</em>
          </>
        }
      >
        Four distinct ways to settle in. One thoughtful approach to comfort.
      </PageIntro>
      <div className="room-nav wrap">
        {rooms.map((r, i) => (
          <a href={`#room-${i}`} key={r.name}>
            {r.name}
            <ArrowRight size={15} />
          </a>
        ))}
      </div>
      <section className="room-list wrap">
        {rooms.map((r, i) => (
          <article className="room-detail" id={`room-${i}`} key={r.name}>
            <button
              className="room-image"
              onClick={() => setSelected(r)}
              aria-label={`Enlarge ${r.name} photograph`}
            >
              <Photo name={r.image} alt={`${r.name} design inspiration`} />
              <span>
                View photograph <Plus size={18} />
              </span>
            </button>
            <div>
              <Eyebrow>0{i + 1} / Your place to unwind</Eyebrow>
              <h2>{r.name}</h2>
              <p>{r.description}</p>
              <div className="room-facts">
                {r.bed}
                <span>Up to {r.guests} guests</span>
              </div>
              <p className="amenities">
                {r.amenities}
                <br />
                Wi-Fi · Soft linens · In-room safe
              </p>
              <a className="text-link" href="#availability">
                Explore sample availability <ArrowUpRight size={17} />
              </a>
            </div>
          </article>
        ))}
      </section>
      <p className="photo-note wrap">
        A thoughtfully imagined stay: all photographs are design references, not
        representations of a real property or exact room layouts.
      </p>
      <Availability />
      {selected && (
        <Gallery room={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function Availability() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  return (
    <section id="availability" className="availability">
      <div className="wrap">
        <Eyebrow>A little daydreaming</Eyebrow>
        <h2>Picture your stay.</h2>
        <p>
          Explore illustrative availability. This is a demo, not a live booking
          service.
        </p>
        <form
          onChange={() => {
            setResult(null);
            setError("");
          }}
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const checkin = data.get("checkin"),
              checkout = data.get("checkout");
            if (checkin < today() || checkout <= checkin) {
              setError(
                "Choose a check-in today or later, and a check-out after check-in.",
              );
              return;
            }
            setResult({
              guests: Number(data.get("guests")),
              nights: Math.round(
                (new Date(checkout) - new Date(checkin)) / 86400000,
              ),
            });
          }}
        >
          <label>
            Check-in
            <input type="date" name="checkin" min={today()} required />
          </label>
          <label>
            Check-out
            <input type="date" name="checkout" min={today()} required />
          </label>
          <label>
            Guests
            <select name="guests" aria-label="Guests" defaultValue="2">
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "guest" : "guests"}
                </option>
              ))}
            </select>
          </label>
          <button className="button light">
            View sample stays <ArrowRight size={17} />
          </button>
        </form>
        {error && (
          <p role="alert" className="form-error">
            {error}
          </p>
        )}
        <div aria-live="polite">
          {result && (
            <div className="availability-results">
              <h3>
                Sample stays for {result.nights}{" "}
                {result.nights === 1 ? "night" : "nights"} · {result.guests}{" "}
                {result.guests === 1 ? "guest" : "guests"}
              </h3>
              {rooms
                .filter((r) => r.guests >= result.guests)
                .map((r) => (
                  <div key={r.name}>
                    <span>{r.name}</span>
                    <span>
                      ${r.rate} <small>USD / night</small>
                    </span>
                  </div>
                ))}
              <p>
                Illustrative rates only, excluding taxes and fees. Not live
                inventory, a price quote, or a reservation. No booking or
                payment is available.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
function LayoutDiagram({ theater }) {
  return (
    <div
      className={`diagram ${theater ? "theater" : "boardroom"}`}
      role="img"
      aria-label={
        theater
          ? "Theater layout diagram: forty seats in five rows of eight, facing a screen"
          : "Boardroom layout diagram: twenty chairs around one central table"
      }
    >
      <span className="screen">SCREEN</span>
      {theater ? (
        <div className="chair-grid">
          {Array.from({ length: 40 }, (_, i) => (
            <i key={i} />
          ))}
        </div>
      ) : (
        <>
          <div className="table-shape" />
          <div className="board-chairs">
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
function Meetings() {
  const [theater, setTheater] = useState(false);
  return (
    <>
      <PageIntro
        eyebrow="Gather with intention"
        title={
          <>
            Big ideas.
            <br />
            An <em>intimate setting.</em>
          </>
        }
      >
        One flexible room. A refreshing change of scenery. Make your next
        gathering a little more personal.
      </PageIntro>
      <section className="meeting-main wrap">
        <Photo
          name="meeting"
          alt="Sunlit conference space with a wood table; design inspiration"
          eager
        />
        <div>
          <Eyebrow>Your next meeting, reimagined</Eyebrow>
          <h2>The Alder Room</h2>
          <p>
            For focused board meetings, thoughtful workshops, and presentations
            that spark a conversation. Our single conference room adapts to the
            way you work.
          </p>
          <ul className="icon-list">
            <li>
              <Users />
              20 boardroom / 40 theater
            </li>
            <li>
              <Wifi />
              Wi-Fi for your group
            </li>
            <li>
              <Presentation />
              AV presentation equipment
            </li>
          </ul>
          <a href="#rfp" className="text-link">
            Plan your gathering <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <section className="layouts wrap">
        <div>
          <Eyebrow>One room. Two possibilities.</Eyebrow>
          <h2>Set the scene.</h2>
          <p>Choose a layout to explore the room’s proposed capacity.</p>
          <div className="segmented" aria-label="Room layout">
            <button aria-pressed={!theater} onClick={() => setTheater(false)}>
              Boardroom · 20
            </button>
            <button aria-pressed={theater} onClick={() => setTheater(true)}>
              Theater · 40
            </button>
          </div>
          <p className="fine">
            Conceptual diagrams, not to scale. The photograph is a design
            reference, not a photograph of an operating venue.
          </p>
        </div>
        <LayoutDiagram theater={theater} />
      </section>
      <section className="form-section" id="rfp">
        <div className="wrap form-layout">
          <div>
            <Eyebrow>Let’s bring it together</Eyebrow>
            <h2>
              Tell us what
              <br />
              you have in mind.
            </h2>
            <p>
              From a team of ten to a room full of ideas.
              <br />
              Start with a few details.
            </p>
            <p className="fine">
              Demo only. Nothing is sent, saved, or reserved. Please use
              fictional contact details.
            </p>
          </div>
          <DemoForm meeting />
        </div>
      </section>
    </>
  );
}
function DemoForm({ meeting = false }) {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  return sent ? (
    <div className="confirmation" role="status">
      <span>✓</span>
      <Eyebrow>A thoughtful beginning</Eyebrow>
      <h3>
        {meeting ? "Your gathering, imagined." : "Message preview complete."}
      </h3>
      <p>
        {meeting
          ? "Your demo request is complete."
          : "Your demo message is complete."}{" "}
        Nothing was sent or stored, and no one will contact you. This fictional
        hotel does not accept reservations or event requests.
      </p>
      <button className="text-link" onClick={() => setSent(false)}>
        Try another demo <ArrowRight size={16} />
      </button>
    </div>
  ) : (
    <form
      className="demo-form"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        if (!String(d.get("name")).trim() || !String(d.get("message")).trim()) {
          setError("Please enter a name and a few details (not just spaces).");
          return;
        }
        if (meeting && d.get("eventdate") < today()) {
          setError("Please choose an event date today or later.");
          return;
        }
        setSent(true);
      }}
    >
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            autoComplete="off"
            placeholder="Alex Morgan"
            maxLength="100"
            required
          />
        </label>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="off"
            placeholder="alex@example.com"
            maxLength="254"
            required
          />
        </label>
      </div>
      {meeting ? (
        <>
          <div className="form-row">
            <label>
              Event date
              <input type="date" name="eventdate" min={today()} required />
            </label>
            <label>
              Attendee count
              <input
                type="number"
                name="attendees"
                min="1"
                max="40"
                placeholder="1–40"
                required
              />
            </label>
          </div>
          <label>
            Guest room needs
            <select
              name="guestrooms"
              aria-label="Guest room needs"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select an option
              </option>
              <option>No guest rooms needed</option>
              <option>1–10 rooms</option>
              <option>11–20 rooms</option>
              <option>21–40 rooms</option>
              <option>41–80 rooms</option>
              <option>Not sure yet</option>
            </select>
          </label>
        </>
      ) : (
        <label>
          What’s on your mind?
          <select name="category">
            <option>General inquiry</option>
            <option>Rooms & stays</option>
            <option>Meetings & events</option>
          </select>
        </label>
      )}
      <label>
        {meeting ? "A little about your gathering" : "Your message"}
        <textarea
          name="message"
          rows="4"
          maxLength="2000"
          placeholder={
            meeting
              ? "The occasion, preferred layout, and anything else we should know…"
              : "Tell us a little more…"
          }
          required
        />
      </label>
      <label className="check">
        <input type="checkbox" required />I understand this is a demo and
        nothing will be sent.
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button">
        {meeting ? "Preview meeting request" : "Preview message"}
        <ArrowUpRight size={17} />
      </button>
      <p className="fine">
        All fields are required. Browser-only demo · No data retained.
      </p>
    </form>
  );
}
const places = [
  {
    n: "01",
    type: "The neighborhood living room",
    name: "Piazza della Famiglia",
    text: "A pedestrian piazza on West Date Street, between India and Columbia. Find a table, enjoy something good, and watch Little Italy go by.",
    url: "https://www.littleitalysd.com/go/piazza-della-famiglia",
    link: "Explore the piazza",
  },
  {
    n: "02",
    type: "Wednesday & Saturday ritual",
    name: "Little Italy Mercato",
    text: "Seasonal produce, local makers, and the pleasure of finding something unexpected. The neighborhood’s farmers’ market is a reason to take your time.",
    url: "https://www.littleitalysd.com/Events/mercato",
    link: "Check market details",
  },
  {
    n: "03",
    type: "Pull up a chair",
    name: "A table on India Street",
    text: "Start with an espresso at Caffè Italia, then follow your appetite. Italian dining is part of the neighborhood’s story; Mona Lisa brings a deli and restaurant tradition to the table.",
    url: "https://www.littleitalysd.com/dine",
    link: "Find your next table",
  },
  {
    n: "04",
    type: "Follow the bay breeze",
    name: "Waterfront Park",
    text: "Head west toward the bay to find open lawns and waterfront views at the County’s park on Pacific Highway. A different pace, just beyond Little Italy.",
    url: "https://www.sdparks.org/content/sdparks/en/park-pages/Waterfront.html",
    link: "Explore Waterfront Park",
  },
];
function Neighborhood() {
  return (
    <>
      <PageIntro
        eyebrow="Little Italy, San Diego"
        title={
          <>
            The neighborhood
            <br />
            is part of <em>the stay.</em>
          </>
        }
      >
        A good coffee. A lively piazza. The bay just beyond. Leave a little
        space in your plans.
      </PageIntro>
      <section className="neighborhood-banner">
        <div className="neighborhood-art">
          <span className="map-bay">SAN DIEGO BAY</span>
          <div className="map-road road-one">PACIFIC HIGHWAY</div>
          <div className="map-road road-two">COLUMBIA STREET</div>
          <div className="map-road road-three">INDIA STREET</div>
          <div className="map-date">WEST DATE STREET</div>
          <span className="map-pin piazza">01 · PIAZZA</span>
          <span className="map-pin park">04 · WATERFRONT PARK</span>
          <span className="map-north">N ↑</span>
        </div>
        <div className="map-caption wrap">
          <span>A LOCAL FRAME OF MIND</span>
          <span>
            Neighborhood orientation · Schematic, not to scale · No hotel
            location implied
          </span>
        </div>
      </section>
      <section className="places wrap">
        {places.map((p) => (
          <article key={p.n}>
            <span className="place-number">{p.n}</span>
            <div>
              <Eyebrow>{p.type}</Eyebrow>
              <h2>{p.name}</h2>
            </div>
            <div>
              <p>{p.text}</p>
              <a
                className="text-link"
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                {p.link}
                <ArrowUpRight size={17} />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </article>
        ))}
      </section>
      <section className="local-note wrap">
        <h2>Wander well.</h2>
        <p>
          Little Italy sits north of downtown San Diego, inland from the
          Embarcadero. These are real places to explore; check official websites
          for current hours and accessibility. Alder & Tide is a fictional
          concept, so we don’t give walking times from a made-up address.
        </p>
      </section>
    </>
  );
}
function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="A conversation starts here"
        title={
          <>
            A little hello
            <br />
            goes a <em>long way.</em>
          </>
        }
      >
        Questions about a stay, an occasion, or something else entirely? You’re
        in the right place.
      </PageIntro>
      <section className="contact-grid wrap">
        {[
          [
            "general",
            "Say hello",
            "General questions & thoughtful suggestions",
          ],
          ["reservations", "Make room", "Rooms, stays & a change of scenery"],
          ["meetings", "Come together", "Meetings, groups & good ideas"],
        ].map(([key, title, desc]) => (
          <div key={key}>
            <Eyebrow>
              {key === "general"
                ? "General inquiries"
                : key === "reservations"
                  ? "Rooms & stays"
                  : "Meetings & events"}
            </Eyebrow>
            <h2>{title}</h2>
            <p>{desc}</p>
            <span className="contact-email">{hotel.emails[key]}</span>
          </div>
        ))}
      </section>
      <section className="form-section">
        <div className="wrap form-layout">
          <div>
            <Eyebrow>A note to Alder & Tide</Eyebrow>
            <h2>
              What’s on
              <br />
              your mind?
            </h2>
            <p>Little Italy · San Diego, California</p>
            <p className="fine">
              This is a fictional hotel concept with no street address, phone
              number, or operating email inbox. The .example addresses above are
              placeholders.
            </p>
            <p className="fine">
              Please use fictional details in this browser-only form. No message
              is delivered.
            </p>
          </div>
          <DemoForm />
        </div>
      </section>
    </>
  );
}
function Footer() {
  return (
    <footer>
      <div className="footer-top wrap">
        <Link to="/" className="wordmark">
          ALDER <span>&</span> TIDE<small>A LITTLE CITY. A LITTLE SEA.</small>
        </Link>
        <p>
          An easy kind of elegance.
          <br />
          Little Italy, San Diego.
        </p>
        <div>
          {links.map(([to, label]) => (
            <Link key={to} to={to}>
              {label}
              <ArrowUpRight size={13} />
            </Link>
          ))}
        </div>
        <span className="footer-coordinate">
          32°43′ N<br />
          117°10′ W<small>THE NEIGHBORHOOD</small>
        </span>
      </div>
      <div className="footer-bottom wrap">
        <span>
          © {new Date().getFullYear()} Alder & Tide · A fictional hotel concept.
        </span>
        <span>Photography is illustrative. No reservations or payments.</span>
        <a href="/credits.html">
          Image & font credits <ArrowUpRight size={12} />
        </a>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
