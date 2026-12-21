"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, Check, MapPin, Users } from "lucide-react";
import { TRACKS } from "@/lib/data";

type StoredRegistration = {
  id: string;
  fullName: string;
  email: string;
  teamName: string;
  track: string;
  at: string;
};

const STORAGE_KEY = "lfc-zero-hour-registration";

const EMPTY = {
  fullName: "",
  email: "",
  phone: "",
  college: "",
  teamName: "",
  teamSize: "4",
  track: TRACKS[0].name,
  idea: "",
  agree: false,
};

export function RegisterForm() {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState<StoredRegistration | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredRegistration;
        if (parsed && parsed.id) setSaved(parsed);
      }
    } catch {
      /* ignore corrupt storage */
    }
  }, []);

  const setField = <K extends keyof typeof EMPTY>(
    key: K,
    value: (typeof EMPTY)[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.college.trim() ||
      !form.teamName.trim()
    ) {
      setError("Please fill in every field so we can reach you.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("That email doesn't look right. Check it and try again.");
      return;
    }
    if (!/^[0-9+\-\s]{8,16}$/.test(form.phone.trim())) {
      setError("Enter a valid phone number (8–15 digits).");
      return;
    }
    if (!form.agree) {
      setError("Please accept the code of conduct to continue.");
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      const id = `LFC-${String(
        1000 + Math.floor(Math.random() * 9000)
      )}`;
      const record: StoredRegistration = {
        id,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        teamName: form.teamName.trim(),
        track: form.track,
        at: new Date().toISOString(),
      };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
      } catch {
        /* storage may be unavailable; still show success */
      }
      setSaved(record);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 800);
  };

  const registerAnother = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setForm(EMPTY);
    setSaved(null);
    setError(null);
  };

  return (
    <div className="register-page">
      <div className="container-x">
        <div className="register-grid">
          <div className="register-intro">
            <span className="section-eyebrow">Registration · Zero Hour</span>
            <h1 className="section-title">
              CLAIM YOUR
              <span className="script-gold">spot in the dark.</span>
            </h1>
            <p>
              One form, one team, thirty-six hours. Tell us who you are and what
              you want to build — we will take care of the rest, from mentors to
              midnight chai.
            </p>
            <div className="register-meta">
              <div className="register-meta-row">
                <span>
                  <CalendarDays size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 8 }} />
                  Dates
                </span>
                <strong>12 — 14 Feb 2027</strong>
              </div>
              <div className="register-meta-row">
                <span>
                  <MapPin size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 8 }} />
                  Venue
                </span>
                <strong>NIT Patna · Bihar</strong>
              </div>
              <div className="register-meta-row">
                <span>
                  <Users size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 8 }} />
                  Team size
                </span>
                <strong>2 — 4 members</strong>
              </div>
              <div className="register-meta-row">
                <span>Last date</span>
                <strong>20 Jan 2027</strong>
              </div>
            </div>
          </div>

          <div className="register-panel">
            <div className="register-panel-head">
              <h2>{saved ? "You're in." : "Team Registration"}</h2>
              <span>{saved ? "Confirmed" : "Zero Hour · 2.0"}</span>
            </div>

            {saved ? (
              <div className="reg-success" aria-live="polite">
                <span className="success-mark">
                  <Check size={26} strokeWidth={2} />
                </span>
                <h3>See you at Zero Hour, {saved.fullName.split(" ")[0]}.</h3>
                <p>
                  Your spot for <strong>{saved.teamName}</strong> in{" "}
                  <strong>{saved.track}</strong> is locked in. We have sent the
                  confirmation details to {saved.email}. Keep your team ID safe —
                  you will need it for updates and check-in.
                </p>
                <div className="reg-success-id">{saved.id}</div>
                <div className="reg-success-actions">
                  <a href="/#id-card" className="btn btn-gold">
                    Make your ID Card <ArrowRight size={15} />
                  </a>
                  <Link href="/" className="btn btn-outline">
                    <ArrowLeft size={15} /> Back to home
                  </Link>
                </div>
                <button
                  type="button"
                  className="demo-id"
                  onClick={registerAnother}
                >
                  Register another team
                </button>
              </div>
            ) : (
              <form className="reg-form" onSubmit={submit} noValidate>
                <div className="field">
                  <label htmlFor="reg-name">Team lead · full name</label>
                  <input
                    id="reg-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                    placeholder="Aarav Sharma"
                    autoComplete="name"
                  />
                </div>
                <div className="field">
                  <label htmlFor="reg-email">Email</label>
                  <input
                    id="reg-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    placeholder="you@college.edu"
                    autoComplete="email"
                  />
                </div>
                <div className="field">
                  <label htmlFor="reg-phone">Phone (WhatsApp)</label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    placeholder="+91 98765 43210"
                    autoComplete="tel"
                  />
                </div>
                <div className="field">
                  <label htmlFor="reg-college">College / University</label>
                  <input
                    id="reg-college"
                    type="text"
                    value={form.college}
                    onChange={(e) => setField("college", e.target.value)}
                    placeholder="NIT Patna"
                    autoComplete="organization"
                  />
                </div>
                <div className="field">
                  <label htmlFor="reg-team">Team name</label>
                  <input
                    id="reg-team"
                    type="text"
                    value={form.teamName}
                    onChange={(e) => setField("teamName", e.target.value)}
                    placeholder="Night Owls"
                    autoComplete="off"
                  />
                </div>
                <div className="field">
                  <label htmlFor="reg-size">Team size</label>
                  <select
                    id="reg-size"
                    value={form.teamSize}
                    onChange={(e) => setField("teamSize", e.target.value)}
                  >
                    <option value="2">2 members</option>
                    <option value="3">3 members</option>
                    <option value="4">4 members</option>
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="reg-track">Preferred track</label>
                  <select
                    id="reg-track"
                    value={form.track}
                    onChange={(e) => setField("track", e.target.value)}
                  >
                    {TRACKS.map((t) => (
                      <option key={t.index} value={t.name}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field full">
                  <label htmlFor="reg-idea">Idea in one line (optional)</label>
                  <textarea
                    id="reg-idea"
                    value={form.idea}
                    onChange={(e) => setField("idea", e.target.value)}
                    placeholder="A realtime agent that debugs production at 3 a.m.…"
                    maxLength={240}
                  />
                </div>

                <label className="reg-check">
                  <input
                    type="checkbox"
                    checked={form.agree}
                    onChange={(e) => setField("agree", e.target.checked)}
                  />
                  <span>
                    We agree to the Love For Code code of conduct — original work,
                    open collaboration and zero tolerance for harassment.
                  </span>
                </label>

                {error ? (
                  <div className="reg-error" role="alert">
                    {error}
                  </div>
                ) : null}

                <button
                  type="submit"
                  className="btn btn-gold reg-submit"
                  disabled={submitting}
                >
                  {submitting ? "Locking your spot…" : "Complete Registration"}
                  {submitting ? null : <ArrowRight size={15} />}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
