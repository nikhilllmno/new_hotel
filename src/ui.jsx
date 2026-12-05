import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import { reference } from "./lib";

export function Photo({ name, alt, className = "", eager = false, ...props }) {
  const big = name === "exterior";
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
export function ButtonLink({ to, children, light = false }) {
  return (
    <Link className={`button ${light ? "light" : ""}`} to={to}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}
export function PageIntro({ title, children, eyebrow }) {
  return (
    <section className="page-intro wrap">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </section>
  );
}
export function Modal({ label, onClose, children, className = "" }) {
  const dialog = useRef();
  useEffect(() => {
    dialog.current.showModal();
  }, []);
  return (
    <dialog
      ref={dialog}
      className={`gallery ${className}`}
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key !== "Tab") return;
        const f = [
          ...dialog.current.querySelectorAll("button, a[href], input, select"),
        ];
        const i = f.indexOf(document.activeElement);
        const next = f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length];
        e.preventDefault();
        next.focus();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current.close();
      }}
      aria-label={label}
    >
      <button
        className="gallery-close"
        aria-label="Close"
        onClick={() => dialog.current.close()}
      >
        <X />
      </button>
      {children}
    </dialog>
  );
}

/* Form field with inline error */
export function Field({ label, optional, error, children, id }) {
  return (
    <div className="field">
      <label className={error ? "has-error" : ""}>
        <span>
          {label}
          {optional && <em className="opt"> (optional)</em>}
        </span>
        {React.cloneElement(children, {
          id,
          "aria-invalid": error ? "true" : undefined,
          "aria-describedby": error ? `${id}-err` : undefined,
        })}
      </label>
      {error && (
        <span className="field-error" id={`${id}-err`} role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export function InquiryForm({ kind, fields, submitLabel, validate, note }) {
  const [done, setDone] = useState(null);
  const [errors, setErrors] = useState({});
  if (done)
    return (
      <div className="confirmation" role="status">
        <h3>Thank you, {done.name}.</h3>
        <p>
          Your request has been received. Reference <strong>{done.ref}</strong>.
          Our team replies within one business day.
        </p>
        <button className="text-link" onClick={() => setDone(null)}>
          {kind === "meetings"
            ? "Submit another request"
            : "Send another message"}
        </button>
      </div>
    );
  return (
    <form
      className="inquiry-form"
      noValidate
      aria-label={kind === "meetings" ? "Meeting request" : "Contact"}
      onSubmit={(e) => {
        e.preventDefault();
        const d = Object.fromEntries(new FormData(e.currentTarget));
        const errs = validate(d);
        setErrors(errs);
        if (Object.keys(errs).length) {
          const first = Object.keys(errs)[0];
          e.currentTarget.querySelector(`[name=${first}]`)?.focus();
          return;
        }
        setDone({ name: String(d.name).trim(), ref: reference() });
      }}
    >
      {fields(errors)}
      <div className="hp" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex="-1" autoComplete="off" />
        </label>
      </div>
      <button className="button">
        {submitLabel}
        <ArrowUpRight size={17} />
      </button>
      <p className="fine">
        {note}{" "}
        <Link className="inline-link" to="/privacy">
          Privacy policy
        </Link>
      </p>
    </form>
  );
}
