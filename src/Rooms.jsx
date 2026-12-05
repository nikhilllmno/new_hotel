import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight, Plus, Phone, Mail } from "lucide-react";
import { hotel, rooms } from "./config";
import {
  MAX_NIGHTS,
  PHONE,
  PHONE_HREF,
  addDays,
  fmtDay,
  money,
  nextAvailable,
  nightsBetween,
  stayInfo,
  today,
} from "./lib";
import { Eyebrow, Modal, PageIntro, Photo } from "./ui";

const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

export function readSearch(params) {
  const t = today();
  let checkin = params.get("checkin") || t;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkin) || checkin < t) checkin = t;
  let checkout = params.get("checkout") || addDays(checkin, 1);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkout) || checkout <= checkin)
    checkout = addDays(checkin, 1);
  const adults = Math.min(4, Math.max(1, Number(params.get("adults")) || 2));
  const children = Math.min(
    3,
    Math.max(0, Number(params.get("children")) || 0),
  );
  return { checkin, checkout, adults, children };
}

export function SearchFields({ value, onChange, idPrefix }) {
  const { checkin, checkout, adults, children } = value;
  return (
    <>
      <label>
        Check-in
        <input
          type="date"
          name="checkin"
          min={today()}
          value={checkin}
          required
          onChange={(e) => {
            const v = e.target.value;
            if (!v) return;
            const next = { ...value, checkin: v };
            if (checkout <= v) next.checkout = addDays(v, 1);
            onChange(next);
          }}
        />
      </label>
      <label>
        Check-out
        <input
          type="date"
          name="checkout"
          min={addDays(checkin, 1)}
          value={checkout}
          required
          onChange={(e) =>
            e.target.value && onChange({ ...value, checkout: e.target.value })
          }
        />
      </label>
      <label>
        Adults
        <select
          name="adults"
          value={adults}
          onChange={(e) =>
            onChange({ ...value, adults: Number(e.target.value) })
          }
        >
          {[1, 2, 3, 4].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label>
        Children
        <select
          name="children"
          value={children}
          onChange={(e) =>
            onChange({ ...value, children: Number(e.target.value) })
          }
        >
          {[0, 1, 2, 3].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>
      {children > 0 && (
        <p className="child-note" id={`${idPrefix}-ages`}>
          Children of all ages stay free in existing bedding.
        </p>
      )}
    </>
  );
}

function RoomGallery({ room, onClose }) {
  return (
    <Modal label={`${room.name} photograph`} onClose={onClose}>
      <Photo name={room.image} alt={`${room.name} at Alder & Tide`} eager />
      <div>
        <h2>{room.name}</h2>
        <p>
          {room.bed} · {room.size} · Up to {room.guests} guests
        </p>
      </div>
    </Modal>
  );
}

function ReserveDialog({ pick, onClose }) {
  const { room, plan, search, nights, total } = pick;
  return (
    <Modal label="Reservations" onClose={onClose} className="reserve">
      <div className="reserve-body">
        <Eyebrow>Your selection</Eyebrow>
        <h2>Online reservations open soon.</h2>
        <p>
          {room.name}, {plan} rate · {fmtDay(search.checkin)} –{" "}
          {fmtDay(search.checkout)} · {plural(nights, "night")} ·{" "}
          {plural(search.adults + search.children, "guest")} · {money(total)}{" "}
          plus taxes and fees
        </p>
        <p>
          Our reservations team will book this stay for you today. Call{" "}
          <a className="inline-link" href={PHONE_HREF}>
            {PHONE}
          </a>{" "}
          (7 am – 10 pm Pacific, daily) or write to{" "}
          <a
            className="inline-link"
            href={`mailto:${hotel.emails.reservations}?subject=${encodeURIComponent(`Reservation request: ${room.name}, ${search.checkin} to ${search.checkout}`)}`}
          >
            {hotel.emails.reservations}
          </a>
          .
        </p>
        <div className="reserve-actions">
          <a className="button" href={PHONE_HREF}>
            <Phone size={16} /> Call {PHONE}
          </a>
          <a
            className="button light-outline"
            href={`mailto:${hotel.emails.reservations}`}
          >
            <Mail size={16} /> Email reservations
          </a>
        </div>
      </div>
    </Modal>
  );
}

export default function Rooms() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(() => readSearch(params));
  const [draft, setDraft] = useState(search);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);
  const [pick, setPick] = useState(null);
  const editButton = useRef();
  useEffect(() => {
    const s = readSearch(params);
    setSearch(s);
    setDraft(s);
  }, [params]);

  const nights = nightsBetween(search.checkin, search.checkout);
  const guests = search.adults + search.children;
  const tooMany = nights > MAX_NIGHTS;
  const results = rooms.map((r) => ({
    room: r,
    fits: r.guests >= guests,
    info: tooMany ? null : stayInfo(r, search.checkin, nights),
  }));
  const fitting = results.filter((r) => r.fits);

  function apply(e) {
    e.preventDefault();
    const n = nightsBetween(draft.checkin, draft.checkout);
    if (draft.checkin < today() || n < 1) {
      setError("Choose a check-in date today or later and a later check-out.");
      return;
    }
    if (n > MAX_NIGHTS) {
      setError(`For stays longer than ${MAX_NIGHTS} nights, please call us.`);
      return;
    }
    setError("");
    setEditing(false);
    setParams({
      checkin: draft.checkin,
      checkout: draft.checkout,
      adults: draft.adults,
      children: draft.children,
    });
    requestAnimationFrame(() => editButton.current?.focus());
  }

  return (
    <>
      <PageIntro title="Rooms & Suites">
        Eighty rooms across four types. Every room has a plush bed, blackout
        drapes, a walk-in shower, and free Wi-Fi.
      </PageIntro>
      <section
        id="availability"
        className="booking wrap"
        aria-label="Availability"
      >
        <div className="summary-bar">
          <div className="summary-text" aria-live="polite">
            <strong>
              {fmtDay(search.checkin)} – {fmtDay(search.checkout)}
            </strong>
            <span>
              {plural(nights, "night")} · {plural(guests, "guest")}
            </span>
          </div>
          <button
            ref={editButton}
            className="button light-outline"
            aria-expanded={editing}
            aria-controls="edit-search"
            onClick={() => setEditing(!editing)}
          >
            {editing ? "Cancel" : "Edit"}
          </button>
        </div>
        {editing && (
          <form
            id="edit-search"
            className="edit-search"
            onSubmit={apply}
            noValidate
          >
            <SearchFields value={draft} onChange={setDraft} idPrefix="edit" />
            <button className="button">Update stay</button>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
          </form>
        )}
        {tooMany ? (
          <p className="notice">
            For stays longer than {MAX_NIGHTS} nights, please call{" "}
            <a className="inline-link" href={PHONE_HREF}>
              {PHONE}
            </a>
            .
          </p>
        ) : fitting.length === 0 ? (
          <p className="notice">
            Our largest rooms sleep four. For larger parties, please call{" "}
            <a className="inline-link" href={PHONE_HREF}>
              {PHONE}
            </a>{" "}
            and we will arrange adjoining rooms.
          </p>
        ) : null}
      </section>
      <section className="room-list wrap">
        {fitting.map(({ room: r, info }, i) => {
          const soldOut = info && info.left === 0;
          const alt = soldOut ? nextAvailable(r, search.checkin, nights) : null;
          return (
            <article className="room-detail" id={`room-${i}`} key={r.name}>
              <button
                className="room-image"
                onClick={() => setSelected(r)}
                aria-label={`Enlarge ${r.name} photograph`}
              >
                <Photo name={r.image} alt={`${r.name} bedroom`} />
                <span>
                  View photograph <Plus size={18} />
                </span>
              </button>
              <div className="room-body">
                <div className="room-head">
                  <h2>{r.name}</h2>
                  {info && info.left > 0 && info.left <= 2 && (
                    <span className="badge low">Only {info.left} left</span>
                  )}
                  {soldOut && <span className="badge out">Sold out</span>}
                </div>
                <div className="room-facts">
                  {r.bed}
                  <span>{r.size}</span>
                  <span>Up to {r.guests} guests</span>
                </div>
                <p>{r.description}</p>
                <p className="amenities">{r.amenities}</p>
                {info && !soldOut && (
                  <div className="plans">
                    {[
                      [
                        "Flexible",
                        "Free cancellation until 48 hours before arrival",
                        info.flexible,
                      ],
                      [
                        "Advance Purchase",
                        "Save 15% · Non-refundable",
                        info.advance,
                      ],
                    ].map(([plan, terms, price]) => (
                      <div className="plan" key={plan}>
                        <div>
                          <h3>{plan}</h3>
                          <p>{terms}</p>
                        </div>
                        <div className="price">
                          <strong>{money(price.night)}</strong>
                          <span> per night</span>
                          <small>
                            {money(price.total)} total for{" "}
                            {plural(nights, "night")}
                          </small>
                          <small>plus taxes and fees</small>
                        </div>
                        <button
                          className="button"
                          aria-label={`Reserve ${r.name}, ${plan} rate`}
                          onClick={() =>
                            setPick({
                              room: r,
                              plan,
                              search,
                              nights,
                              total: price.total,
                            })
                          }
                        >
                          Reserve <ArrowUpRight size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                {soldOut && (
                  <p className="sold-out-note">
                    Sold out for these dates.
                    {alt ? (
                      <>
                        {" "}
                        <button
                          className="inline-link"
                          onClick={() =>
                            setParams({
                              checkin: alt,
                              checkout: addDays(alt, nights),
                              adults: search.adults,
                              children: search.children,
                            })
                          }
                        >
                          Try arriving {fmtDay(alt)}
                        </button>
                        .
                      </>
                    ) : (
                      " Please try different dates."
                    )}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </section>
      <section className="includes">
        <div className="wrap">
          <h2>Every room includes</h2>
          <ul>
            {[
              "Free high-speed Wi-Fi",
              "Walk-in rain shower",
              "Coffee and tea service",
              "Blackout drapes",
              "In-room safe",
              "Mini fridge",
              "Smart TV with streaming",
              "Iron and board on request",
            ].map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <p>
            Check-in 3 pm · Check-out 11 am · Rates in US dollars; taxes and
            fees are added at booking.{" "}
            <Link className="inline-link" to="/contact#faq">
              Policies and FAQ
            </Link>
          </p>
        </div>
      </section>
      {selected && (
        <RoomGallery room={selected} onClose={() => setSelected(null)} />
      )}
      {pick && <ReserveDialog pick={pick} onClose={() => setPick(null)} />}
    </>
  );
}
