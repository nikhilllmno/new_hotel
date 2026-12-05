import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowUpRight,
  Presentation,
  Users,
  Wifi,
  Coffee,
  Car,
  Dumbbell,
  Dog,
  Luggage,
  Shirt,
  BellRing,
  Zap,
  Wine,
  Accessibility as AccessIcon,
} from "lucide-react";
import { hotel, rooms } from "./config";
import {
  DIRECTIONS_URL,
  MEETINGS_PHONE,
  MEETINGS_PHONE_HREF,
  PHONE,
  PHONE_HREF,
  addDays,
  money,
  today,
} from "./lib";
import { SearchFields, readSearch } from "./Rooms";
import {
  ButtonLink,
  Eyebrow,
  Field,
  InquiryForm,
  PageIntro,
  Photo,
} from "./ui";

function BookingBar() {
  const navigate = useNavigate();
  const [value, setValue] = useState(() => readSearch(new URLSearchParams()));
  return (
    <section className="home-booking wrap" aria-label="Check availability">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const q = new URLSearchParams({
            checkin: value.checkin,
            checkout: value.checkout,
            adults: value.adults,
            children: value.children,
          });
          navigate(`/rooms?${q}#availability`);
        }}
      >
        <SearchFields value={value} onChange={setValue} idPrefix="home" />
        <button className="button">
          Check availability <ArrowUpRight size={16} />
        </button>
      </form>
    </section>
  );
}

export function Home() {
  return (
    <>
      <section className="hero">
        <Photo
          name="exterior"
          alt="A Little Italy street in San Diego with palms, a church tower and the downtown skyline beyond"
          eager
        />
        <div className="hero-shade" />
        <div className="hero-copy">
          <h1>An 80-room hotel in the heart of Little Italy.</h1>
          <p>
            Walnut-paneled rooms, a quiet lobby, and the neighborhood at your
            door.
          </p>
          <div className="actions">
            <ButtonLink to="/rooms#availability" light>
              See rooms and rates
            </ButtonLink>
            <Link className="hero-link" to="/meetings">
              Plan a meeting <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <BookingBar />
      <section className="intro-simple wrap">
        <h2>Walnut, linen, and a lobby worth lingering in.</h2>
        <div>
          <p>
            Alder & Tide is a small, independent hotel on the north side of
            downtown San Diego. Rooms are quiet, beds are generous, and the
            front desk is staffed around the clock.
          </p>
          <p>
            Step outside and you are among the espresso bars, delis and
            restaurants of Little Italy, with the bay a short walk west.
          </p>
          <Link className="text-link" to="/amenities">
            Hotel amenities <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="home-rooms wrap">
        <div className="section-head">
          <h2>Rooms & suites</h2>
          <Link className="text-link" to="/rooms">
            All rooms and rates <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="room-cards">
          {rooms.map((r) => (
            <Link to="/rooms#availability" key={r.name} className="room-card">
              <Photo name={r.image} alt={`${r.name} bedroom`} />
              <h3>{r.name}</h3>
              <p>
                {r.bed} · Sleeps {r.guests}
                <br />
                From {money(r.rate)} per night
              </p>
            </Link>
          ))}
        </div>
      </section>
      <section className="meeting-feature">
        <div>
          <h2>The Alder Room, for up to 40.</h2>
          <p>
            One light-filled meeting room with built-in AV, Wi-Fi and coffee
            service on request. Boardroom for twenty, theater for forty.
          </p>
          <ButtonLink to="/meetings" light>
            Meetings & small events
          </ButtonLink>
        </div>
        <Photo name="meeting" alt="The Alder Room set with a long wood table" />
      </section>
      <section className="neighborhood-feature-new wrap">
        <Photo
          name="piazza"
          alt="Fountain and café umbrellas on a Little Italy piazza"
        />
        <div>
          <h2>Everything on India Street, a few steps away.</h2>
          <p>
            Coffee and gelato to start, dinner on a patio, and the Wednesday and
            Saturday Mercato for the morning after. Our concierge keeps a short
            list of favorites.
          </p>
          <Link className="text-link" to="/neighborhood">
            Explore the neighborhood <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="good-to-know">
        <div className="wrap">
          <h2>Good to know</h2>
          <dl>
            {[
              ["Check-in", "3 pm"],
              ["Check-out", "11 am"],
              ["Front desk", "Open 24 hours"],
              ["Parking", "Valet, $48 per night"],
              ["Pets", "Dogs welcome, $75 per stay"],
              ["Wi-Fi", "Free throughout"],
            ].map(([a, b]) => (
              <div key={a}>
                <dt>{a}</dt>
                <dd>{b}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

const amenityGroups = [
  {
    title: "At the hotel",
    items: [
      [BellRing, "Front desk and concierge", "Staffed 24 hours a day."],
      [Wine, "Lobby bar", "Local beer, wine and cocktails, 4 pm to midnight."],
      [
        Coffee,
        "Morning coffee",
        "Coffee, tea and pastries in the lobby, 6 to 10 am.",
      ],
      [
        Dumbbell,
        "Fitness room",
        "Cardio, free weights and mats. Open 24 hours.",
      ],
      [
        Luggage,
        "Luggage storage",
        "Before check-in and after check-out, at no charge.",
      ],
      [Shirt, "Laundry", "Same-day laundry and dry cleaning on weekdays."],
    ],
  },
  {
    title: "Getting around",
    items: [
      [Car, "Valet parking", "$48 per night with in and out privileges."],
      [
        Zap,
        "EV charging",
        "Two Level 2 chargers in the garage, first come, first served.",
      ],
      [
        Dog,
        "Pet friendly",
        "Dogs up to 50 lb are welcome for a $75 fee per stay.",
      ],
      [
        AccessIcon,
        "Accessible rooms",
        "Roll-in shower and mobility-accessible rooms; please ask when booking.",
      ],
    ],
  },
  {
    title: "In every room",
    items: [
      [Wifi, "Free Wi-Fi", "High-speed, throughout the hotel."],
      [
        Coffee,
        "Coffee and tea",
        "Single-cup brewer and a selection of local roasts.",
      ],
    ],
  },
];

export function Amenities() {
  return (
    <>
      <PageIntro title="Amenities">
        What is included with your stay and what we can arrange for you.
      </PageIntro>
      <section className="amenities-top wrap">
        <Photo
          name="lobby"
          alt="Reception desk and lamp in the Alder & Tide lobby"
        />
        <div>
          {amenityGroups.map((g) => (
            <section key={g.title} className="amenity-group">
              <h2>{g.title}</h2>
              <ul>
                {g.items.map(([Icon, t, d]) => (
                  <li key={t}>
                    <Icon size={20} aria-hidden="true" />
                    <div>
                      <strong>{t}</strong>
                      <span>{d}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
      <section className="includes">
        <div className="wrap">
          <h2>Questions about a specific need?</h2>
          <p>
            Call the front desk at{" "}
            <a className="inline-link" href={PHONE_HREF}>
              {PHONE}
            </a>{" "}
            or see the{" "}
            <Link className="inline-link" to="/contact#faq">
              FAQ
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}

function LayoutDiagram({ theater }) {
  return (
    <div
      className={`diagram ${theater ? "theater" : "boardroom"}`}
      role="img"
      aria-label={
        theater
          ? "Theater layout: forty seats in five rows of eight, facing a screen"
          : "Boardroom layout: twenty chairs around one central table"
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

function validateMeeting(d) {
  const e = {};
  if (!String(d.name).trim()) e.name = "Please enter your name.";
  if (!String(d.company).trim())
    e.company = "Please enter your company or organization.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email).trim()))
    e.email = "Please enter an email address like name@company.com.";
  if (!d.eventdate) e.eventdate = "Please choose an event date.";
  else if (d.eventdate < today())
    e.eventdate = "Please choose a date today or later.";
  const n = Number(d.attendees);
  if (!n || n < 1) e.attendees = "Please enter the number of attendees.";
  else if (n > 40)
    e.attendees =
      "The Alder Room holds up to 40. For larger groups, please call us.";
  return e;
}

export function Meetings() {
  const [theater, setTheater] = useState(false);
  return (
    <>
      <PageIntro title="Meetings & Small Events">
        One room for boardroom meetings, workshops and presentations of up to
        forty, with overnight rooms for your group upstairs.
      </PageIntro>
      <section className="meeting-main wrap">
        <Photo
          name="meeting"
          alt="The Alder Room with a long wood table and floor-to-ceiling windows"
          eager
        />
        <div>
          <h2>The Alder Room</h2>
          <p>
            A single, flexible room with floor-to-ceiling windows, built-in
            presentation equipment and a dedicated entrance from the lobby.
          </p>
          <ul className="icon-list">
            <li>
              <Users />
              Boardroom for 20, theater for 40
            </li>
            <li>
              <Wifi />
              Dedicated Wi-Fi for your group
            </li>
            <li>
              <Presentation />
              86-inch display, wireless presenting, video-conference camera
            </li>
          </ul>
        </div>
      </section>
      <section className="specs wrap">
        <table>
          <caption className="sr-only">The Alder Room specifications</caption>
          <tbody>
            <tr>
              <th scope="row">Room size</th>
              <td>1,100 sq ft</td>
            </tr>
            <tr>
              <th scope="row">Capacity</th>
              <td>Boardroom 20 · U-shape 16 · Theater 40</td>
            </tr>
            <tr>
              <th scope="row">Equipment</th>
              <td>
                86-inch display, wireless presenting, camera, ceiling
                microphones, whiteboard
              </td>
            </tr>
            <tr>
              <th scope="row">Catering</th>
              <td>Coffee service, working lunch and reception menus</td>
            </tr>
            <tr>
              <th scope="row">Packages</th>
              <td>
                Day meeting from $65 per person · Half day from $45 per person
              </td>
            </tr>
            <tr>
              <th scope="row">Access</th>
              <td>Step-free entrance and accessible restrooms nearby</td>
            </tr>
            <tr>
              <th scope="row">Events team</th>
              <td>
                <a className="inline-link" href={MEETINGS_PHONE_HREF}>
                  {MEETINGS_PHONE}
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
      <section className="layouts wrap">
        <div>
          <h2>Room layouts</h2>
          <p>Choose a layout to see how the room seats.</p>
          <div className="segmented" role="group" aria-label="Room layout">
            <button aria-pressed={!theater} onClick={() => setTheater(false)}>
              Boardroom, up to 20
            </button>
            <button aria-pressed={theater} onClick={() => setTheater(true)}>
              Theater, up to 40
            </button>
          </div>
        </div>
        <LayoutDiagram theater={theater} />
      </section>
      <section className="form-section" id="rfp">
        <div className="wrap form-layout">
          <div>
            <h2>Request a proposal</h2>
            <p>
              Tell us about your event and the events team will send a proposal
              with pricing and availability within one business day.
            </p>
            <p>
              Prefer to talk it through? Call{" "}
              <a className="inline-link" href={MEETINGS_PHONE_HREF}>
                {MEETINGS_PHONE}
              </a>{" "}
              or write to{" "}
              <a
                className="inline-link"
                href={`mailto:${hotel.emails.meetings}`}
              >
                {hotel.emails.meetings}
              </a>
              .
            </p>
          </div>
          <InquiryForm
            kind="meetings"
            submitLabel="Request a proposal"
            validate={validateMeeting}
            note="Fields marked optional can be left blank."
            fields={(er) => (
              <>
                <div className="form-row">
                  <Field id="m-name" label="Your name" error={er.name}>
                    <input name="name" autoComplete="name" maxLength="100" />
                  </Field>
                  <Field id="m-company" label="Company" error={er.company}>
                    <input
                      name="company"
                      autoComplete="organization"
                      maxLength="120"
                    />
                  </Field>
                </div>
                <div className="form-row">
                  <Field id="m-email" label="Email address" error={er.email}>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength="254"
                    />
                  </Field>
                  <Field id="m-phone" label="Phone" optional>
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength="30"
                    />
                  </Field>
                </div>
                <div className="form-row">
                  <Field id="m-date" label="Event date" error={er.eventdate}>
                    <input type="date" name="eventdate" min={today()} />
                  </Field>
                  <Field
                    id="m-attendees"
                    label="Attendee count"
                    error={er.attendees}
                  >
                    <input
                      type="number"
                      name="attendees"
                      min="1"
                      placeholder="1–40"
                    />
                  </Field>
                </div>
                <label className="check">
                  <input type="checkbox" name="flexible" />
                  My dates are flexible
                </label>
                <div className="form-row">
                  <Field id="m-layout" label="Room layout" optional>
                    <select name="layout" defaultValue="Not sure yet">
                      <option>Boardroom</option>
                      <option>Theater</option>
                      <option>U-shape</option>
                      <option>Not sure yet</option>
                    </select>
                  </Field>
                  <Field id="m-catering" label="Catering" optional>
                    <select name="catering" defaultValue="Not sure yet">
                      <option>Yes</option>
                      <option>No</option>
                      <option>Not sure yet</option>
                    </select>
                  </Field>
                </div>
                <div className="form-row">
                  <Field id="m-rooms" label="Guest room needs" optional>
                    <select
                      name="guestrooms"
                      defaultValue="No guest rooms needed"
                    >
                      <option>No guest rooms needed</option>
                      <option>1–10 rooms</option>
                      <option>11–20 rooms</option>
                      <option>21–40 rooms</option>
                      <option>41–80 rooms</option>
                    </select>
                  </Field>
                  <Field id="m-budget" label="Budget range" optional>
                    <select name="budget" defaultValue="Not sure yet">
                      <option>Under $2,500</option>
                      <option>$2,500–$5,000</option>
                      <option>$5,000–$10,000</option>
                      <option>Over $10,000</option>
                      <option>Not sure yet</option>
                    </select>
                  </Field>
                </div>
                <Field
                  id="m-details"
                  label="Anything else we should know"
                  optional
                >
                  <textarea name="message" rows="4" maxLength="2000" />
                </Field>
              </>
            )}
          />
        </div>
      </section>
    </>
  );
}

const picks = [
  [
    "Coffee",
    "Caffè Italia",
    "A neighborhood espresso bar on India Street. Order a cappuccino and watch the street wake up.",
  ],
  [
    "Coffee",
    "Pappalecco",
    "Italian-style gelato and espresso in one stop. Go for the gelato after dinner as well.",
  ],
  [
    "Dinner",
    "Bencotto Italian Kitchen",
    "A Little Italy staple for a long, unhurried Italian dinner. Reserve ahead on weekends.",
  ],
  [
    "Dinner",
    "Ironside Fish & Oyster",
    "Seafood in a lively, high-ceilinged room. A good match for the bay just down the hill.",
  ],
  [
    "Dinner",
    "Filippi’s Pizza Grotto",
    "A long-running neighborhood pizza place with a deli counter at the front. Casual and easy with a group.",
  ],
  [
    "Cocktails",
    "Craft & Commerce",
    "A relaxed cocktail bar that rewards a second round. Come early if you want a table.",
  ],
  [
    "Families",
    "USS Midway Museum",
    "A retired aircraft carrier on the Embarcadero, easy to reach from Little Italy. Plan on a few hours.",
  ],
  [
    "Rainy day",
    "Museum of Contemporary Art San Diego",
    "The downtown location is an easy walk away and a good way to spend an overcast afternoon.",
  ],
  [
    "Morning",
    "Little Italy Mercato",
    "The neighborhood’s farmers’ market runs on Wednesdays and Saturdays. Bring a bag and an appetite.",
  ],
  [
    "Evening walk",
    "Waterfront Park",
    "Wide lawns and fountains on the bay, a short walk west of Little Italy at sunset.",
  ],
];

const faq = [
  [
    "What are check-in and check-out times?",
    "Check-in begins at 3 pm and check-out is at 11 am. If your room is ready earlier, we will happily let you in.",
  ],
  [
    "Can I check in early or store luggage?",
    "Early check-in is subject to availability. We store luggage before check-in and after check-out at no charge.",
  ],
  [
    "Is there parking and EV charging?",
    "Valet parking is $48 per night with in and out privileges. Two Level 2 EV chargers are available in the garage on a first-come basis.",
  ],
  [
    "Are pets welcome?",
    "Dogs up to 50 lb are welcome for a $75 fee per stay. Please let us know in advance. Service animals stay free.",
  ],
  [
    "Is the hotel accessible?",
    "We offer mobility-accessible rooms, including roll-in showers, and hearing-accessible kits. Please ask when you book so we can reserve the right room. Read our Accessibility statement for more.",
  ],
  [
    "What is the cancellation policy?",
    "Flexible rates can be canceled free of charge until 48 hours before arrival. Advance Purchase rates save 15% and are non-refundable.",
  ],
  [
    "Is there a minimum age to check in?",
    "Guests must be 21 or older to check in with a valid photo ID and a credit card.",
  ],
  [
    "Is a deposit required?",
    "A card is requested at check-in for incidentals. A temporary hold of $50 per night may be placed on it.",
  ],
  [
    "Is smoking allowed?",
    "The hotel is entirely smoke-free, including balconies and vaping. A cleaning fee applies to violations.",
  ],
  [
    "Do you offer an airport shuttle?",
    "We do not run a shuttle. San Diego International Airport is a short taxi or rideshare away, and our front desk can help arrange a ride.",
  ],
  [
    "Can you provide a crib or rollaway?",
    "Yes. Cribs are free and rollaway beds are $35 per night, subject to room type and availability.",
  ],
];

function validateContact(d) {
  const e = {};
  if (!String(d.name).trim()) e.name = "Please enter your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(d.email).trim()))
    e.email = "Please enter an email address like name@example.com.";
  if (!String(d.message).trim()) e.message = "Please add a short message.";
  return e;
}

export function Neighborhood() {
  const groups = [...new Set(picks.map((p) => p[0]))];
  return (
    <>
      <PageIntro title="Everything worth doing is a walk away.">
        Little Italy is one of San Diego’s most walkable neighborhoods, with
        restaurants, cafés, boutiques and a bay-front park close together.
      </PageIntro>
      <section className="hood-hero wrap">
        <Photo
          name="bay"
          alt="Looking down a Little Italy street toward San Diego Bay"
          eager
        />
        <div className="hood-cta">
          <a
            className="button"
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
          >
            Directions to Little Italy
            <ArrowUpRight size={17} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
      <section className="picks wrap" id="picks">
        <h2>Our picks</h2>
        <p className="lede">
          Where our concierge sends guests. Hours change, so it is worth calling
          ahead.
        </p>
        {groups.map((g) => (
          <div className="pick-group" key={g}>
            <h3>{g}</h3>
            <ul>
              {picks
                .filter((p) => p[0] === g)
                .map(([, name, text]) => (
                  <li key={name}>
                    <strong>{name}</strong>
                    <span>{text}</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="getting-here" id="getting-here">
        <div className="wrap">
          <h2>Getting here</h2>
          <div className="gh-grid">
            <div>
              <h3>By air</h3>
              <p>
                San Diego International Airport (SAN) is about ten minutes away
                by car, depending on traffic. Taxis and rideshares serve both
                terminals.
              </p>
            </div>
            <div>
              <h3>By trolley</h3>
              <p>
                The County Center/Little Italy stop on the San Diego Trolley
                puts you in the neighborhood in minutes from downtown.
              </p>
            </div>
            <div>
              <h3>By train</h3>
              <p>
                Santa Fe Depot, served by Amtrak Pacific Surfliner and Coaster
                trains, is a short rideshare or trolley trip away.
              </p>
            </div>
            <div>
              <h3>By car</h3>
              <p>
                Valet parking is available at the hotel for $48 per night.
                Rideshares and taxis can drop off at our front entrance.
              </p>
            </div>
          </div>
          <a
            className="text-link"
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
          >
            Open directions to Little Italy
            <ArrowUpRight size={17} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>
    </>
  );
}

export function Contact() {
  const depts = [
    [
      "Front desk",
      "Open 24 hours",
      PHONE,
      PHONE_HREF,
      hotel.emails.general,
      "Questions about your stay, lost property, anything else.",
    ],
    [
      "Reservations",
      "Daily, 7 am – 10 pm Pacific",
      PHONE,
      PHONE_HREF,
      hotel.emails.reservations,
      "Rooms, rates and changes to a booking. We reply within one business day.",
    ],
    [
      "Meetings & events",
      "Weekdays, 9 am – 5 pm Pacific",
      MEETINGS_PHONE,
      MEETINGS_PHONE_HREF,
      hotel.emails.meetings,
      "Groups, meetings and small events. We reply within one business day.",
    ],
  ];
  return (
    <>
      <PageIntro title="Contact & Directions">
        Call the front desk any hour, or write to the team that can help.
      </PageIntro>
      <section className="contact-band wrap">
        <div>
          <h2>Find us</h2>
          <p>
            Little Italy
            <br />
            San Diego, California
          </p>
          <a
            className="text-link"
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
          >
            Get directions
            <ArrowUpRight size={17} />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <div>
          <h2>Call</h2>
          <p>
            <a className="inline-link big" href={PHONE_HREF}>
              {PHONE}
            </a>
            <br />
            Front desk open 24 hours
          </p>
        </div>
      </section>
      <section className="contact-grid wrap">
        {depts.map(([title, hours, tel, telHref, email, desc]) => (
          <div key={title}>
            <h2>{title}</h2>
            <p>{desc}</p>
            <p className="dept-lines">
              <span>{hours}</span>
              <a className="inline-link" href={telHref}>
                {tel}
              </a>
              <a className="inline-link contact-email" href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          </div>
        ))}
      </section>
      <section className="faq wrap" id="faq">
        <h2>Frequently asked questions</h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="form-section">
        <div className="wrap form-layout">
          <div>
            <h2>Send us a message</h2>
            <p>We reply within one business day.</p>
          </div>
          <InquiryForm
            kind="contact"
            submitLabel="Send message"
            validate={validateContact}
            note="We use your details only to reply to you."
            fields={(er) => (
              <>
                <div className="form-row">
                  <Field id="c-name" label="Your name" error={er.name}>
                    <input name="name" autoComplete="name" maxLength="100" />
                  </Field>
                  <Field id="c-email" label="Email address" error={er.email}>
                    <input
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength="254"
                    />
                  </Field>
                </div>
                <Field id="c-topic" label="Topic">
                  <select name="category">
                    <option>General question</option>
                    <option>Rooms and stays</option>
                    <option>Meetings and events</option>
                    <option>Feedback</option>
                  </select>
                </Field>
                <Field id="c-message" label="Your message" error={er.message}>
                  <textarea name="message" rows="5" maxLength="2000" />
                </Field>
              </>
            )}
          />
        </div>
      </section>
    </>
  );
}

const legal = {
  accessibility: {
    title: "Accessibility",
    updated: "Updated January 2026",
    body: [
      [
        "Our commitment",
        "Alder & Tide welcomes every guest. We work to make our hotel and this website usable by everyone, and we aim for this site to meet the Web Content Accessibility Guidelines (WCAG) 2.1 level AA.",
      ],
      [
        "At the hotel",
        "We offer mobility-accessible rooms with roll-in showers, as well as rooms with visual and hearing-accessible features. Accessible rooms are held for guests who need them, so please mention your needs when you book. Service animals are always welcome.",
      ],
      [
        "Feedback",
        `If you have trouble using any part of this website or the hotel, please call ${PHONE} or write to ${hotel.emails.general}. We will respond within one business day and do our best to help.`,
      ],
    ],
  },
  privacy: {
    title: "Privacy",
    updated: "Updated January 2026",
    body: [
      [
        "What this website collects",
        "This website does not use cookies, advertising trackers or analytics, and it does not retain what you type into its forms after you leave the page.",
      ],
      [
        "How we use your details",
        "Details you give us in a form, such as your name and email, are used only to respond to your request. We do not sell or share them.",
      ],
      [
        "Your choices",
        `To ask a question about your information, call ${PHONE} or write to ${hotel.emails.general}.`,
      ],
    ],
  },
  terms: {
    title: "Terms of use",
    updated: "Updated January 2026",
    body: [
      [
        "Using this website",
        "The content on this website is provided for general information about Alder & Tide. Rates and availability shown are subject to change and are confirmed by our reservations team.",
      ],
      [
        "Reservations",
        "Rates are in US dollars and exclude taxes and fees. Flexible rates can be canceled until 48 hours before arrival. Advance Purchase rates are non-refundable. Guests must be 21 or older to check in.",
      ],
      [
        "Content",
        "Photographs and text are the property of their respective owners and may not be reproduced without permission. See our credits page for image sources and licenses.",
      ],
    ],
  },
  careers: {
    title: "Careers",
    updated: "",
    body: [
      [
        "Work with us",
        `We hire locally for front desk, housekeeping, food and beverage, and engineering roles. To introduce yourself, send a short note and your resume to ${hotel.emails.general} with the role in the subject line.`,
      ],
      [
        "What we offer",
        "Competitive pay, a meal on every shift, team stay nights at hotels we love, and a team that has your back.",
      ],
    ],
  },
  press: {
    title: "Press",
    updated: "",
    body: [
      [
        "Media inquiries",
        `For interviews, images or a hotel fact sheet, contact ${hotel.emails.general} or call ${PHONE}.`,
      ],
      [
        "Fact sheet",
        "Alder & Tide is an independent, 80-room hotel in San Diego’s Little Italy, with four room types, a lobby bar and a single meeting room for up to 40 guests.",
      ],
    ],
  },
};
export const legalPages = Object.keys(legal);
export function Legal({ page }) {
  const p = legal[page];
  return (
    <>
      <PageIntro title={p.title}>{p.updated}</PageIntro>
      <section className="legal wrap">
        {p.body.map(([h, t]) => (
          <div key={h}>
            <h2>{h}</h2>
            <p>{t}</p>
          </div>
        ))}
      </section>
    </>
  );
}
