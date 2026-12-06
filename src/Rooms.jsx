import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Plus } from "lucide-react";
import { rooms } from "./config";
import { reservationEmail } from "./lib";
import { Modal, PageIntro, Photo } from "./ui";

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

export default function Rooms() {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <PageIntro title="Rooms & Suites">
        Eighty rooms across four types. Every room has a plush bed, blackout
        drapes, a walk-in shower, and free Wi-Fi.
      </PageIntro>
      <section className="room-list wrap">
        {rooms.map((r, i) => (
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
              </div>
              <div className="room-facts">
                {r.bed}
                <span>{r.size}</span>
                <span>Up to {r.guests} guests</span>
              </div>
              <p>{r.description}</p>
              <p className="amenities">{r.amenities}</p>
              <a
                className="button"
                href={reservationEmail(
                  `Stay inquiry: ${r.name} at Alder & Tide`,
                )}
                aria-label={`Email reservations about ${r.name}`}
              >
                <Mail size={16} /> Email reservations
              </a>
            </div>
          </article>
        ))}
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
            Check-in 3 pm · Check-out 11 am. Contact reservations for rates and
            stay policies.{" "}
            <Link className="inline-link" to="/contact#faq">
              Policies and FAQ
            </Link>
          </p>
        </div>
      </section>
      {selected && (
        <RoomGallery room={selected} onClose={() => setSelected(null)} />
      )}
    </>
  );
}
