"use client";

import { useState } from "react";
import { Check, Search } from "lucide-react";
import { DEMO_IDS, DEMO_TEAMS, findTeam, type Team } from "@/lib/teams";
import { TEAM_STAGES } from "@/lib/data";
import { Starburst } from "./BrandShapes";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function TeamStatus() {
  const [query, setQuery] = useState(DEMO_TEAMS[0].id);
  const [team, setTeam] = useState<Team | null>(DEMO_TEAMS[0]);
  const [missing, setMissing] = useState(false);
  const [scanning, setScanning] = useState(false);

  const scan = async (raw?: string) => {
    const value = (raw ?? query).trim().toUpperCase();
    if (!value) return;
    setQuery(value);
    setScanning(true);
    setMissing(false);
    const result = await findTeam(value);
    setTeam(result);
    setMissing(!result);
    setScanning(false);
  };

  return (
    <section
      className="band band-dark sheet-top sheet-overlap"
      id="status"
      data-surface="dark"
    >
      <div className="wrap">
        <div className="status-head">
          <Reveal className="status-head-left">
            <span className="label">
              <span className="label-dot" /> 06 — Live Signal
            </span>
            <h2 className="h2 star-hover-parent" style={{ marginTop: 18 }}>
              Team <span className="kw accent-dark">status.</span>{" "}
              <span className="star-mark">
                <Starburst size={28} />
              </span>
            </h2>
          </Reveal>
          <Reveal className="status-head-right" delay={100}>
            <p className="body-copy">
              Every squad has a signal. Enter your team ID to see where you
              stand in the dark — stage, score, rank and the road ahead.
            </p>
          </Reveal>
        </div>

        <div className="status-layout">
          <div className="status-left">
            <Reveal>
              <div className="status-search">
                <label htmlFor="team-id">Enter your team ID</label>
                <div className="status-input-row">
                  <input
                    id="team-id"
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value.toUpperCase())}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") scan();
                    }}
                    placeholder="LFC-XXXX"
                    autoComplete="off"
                    spellCheck={false}
                    maxLength={12}
                  />
                  <MagneticButton
                    variant="primary"
                    size="sm"
                    onClick={() => scan()}
                    disabled={scanning}
                    arrow={false}
                    magnetic={false}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      {scanning ? "Scanning" : "Scan"} <Search size={14} />
                    </span>
                  </MagneticButton>
                </div>
                <div className="status-demo">
                  <span>Try</span>
                  {DEMO_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="demo-id"
                      onClick={() => scan(id)}
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="status-info-cards">
                <div className="status-info-card">
                  <strong>Live updates</strong>
                  <span>
                    Status refreshes every time a round closes — no reload needed.
                  </span>
                </div>
                <div className="status-info-card">
                  <strong>Need help?</strong>
                  <span>
                    Ping the help desk at NIT Patna or write to hello@loveforcode.in.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="status-right" delay={120}>
            <div className="status-dash" aria-live="polite">
              {scanning ? (
                <div className="dash-scanning">
                  <div className="dash-top">
                    <span className="dash-signal">
                      <i /> Scanning the dark
                    </span>
                  </div>
                  <div className="scan-line" />
                  <div className="scan-line" style={{ width: "68%" }} />
                  <span>Looking up {query || "team"}…</span>
                </div>
              ) : missing ? (
                <>
                  <div className="dash-top">
                    <span className="dash-signal">
                      <i /> Signal lost
                    </span>
                    <span className="dash-status is-miss">Not found</span>
                  </div>
                  <div className="dash-missing">
                    <span className="kw accent-dark" style={{ fontSize: "2.4rem" }}>
                      Silence.
                    </span>
                    <h3>No team found with that ID.</h3>
                    <p>
                      Check the spelling — IDs look like LFC-0427 and are shared
                      in your registration confirmation. Try one of the demo IDs
                      to see a live signal.
                    </p>
                  </div>
                </>
              ) : team ? (
                <TeamDashboard team={team} />
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function TeamDashboard({ team }: { team: Team }) {
  const stageNumber = `${String(team.stageIndex + 1).padStart(2, "0")} / 05`;
  return (
    <>
      <div className="dash-top">
        <span className="dash-signal">
          <i /> Signal acquired
        </span>
        <span className="dash-status">Active</span>
      </div>

      <h3 className="dash-team">{team.name}</h3>
      <div className="dash-sub">
        <span>
          ID · <b>{team.id}</b>
        </span>
        <span>
          Track · <b>{team.track}</b>
        </span>
      </div>

      <div className="dash-stats">
        <div className="dash-stat">
          <span>Current stage</span>
          <strong className="is-accent">{stageNumber}</strong>
        </div>
        <div className="dash-stat">
          <span>Review score</span>
          <strong>{team.score !== null ? team.score.toFixed(1) : "—"}</strong>
        </div>
        <div className="dash-stat">
          <span>Overall rank</span>
          <strong>{team.rank !== null ? `#${team.rank}` : "—"}</strong>
        </div>
      </div>

      <div className="dash-progress">
        <div className="dash-progress-title">Journey to the finale</div>
        <div className="dash-steps">
          {TEAM_STAGES.map((stage, i) => {
            const state =
              i < team.stageIndex ? "done" : i === team.stageIndex ? "current" : "todo";
            return (
              <div key={stage} className={`dash-step ${state}`}>
                <span className="step-dot">
                  {state === "done" ? <Check size={14} strokeWidth={2.5} aria-hidden="true" /> : null}
                </span>
                <span className="step-name">{stage}</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="dash-members">
        <div>
          <div className="dash-members-label">The squad</div>
          <div className="member-list">
            {team.members.map((member) => (
              <span key={member.name} className="member-chip" title={member.role}>
                <span className="member-avatar" aria-hidden="true">
                  {initials(member.name)}
                </span>
                {member.name}
              </span>
            ))}
          </div>
        </div>
        <div className="dash-mentor">
          <b>Mentor</b>
          {team.mentor}
          <br />
          {team.room}
          <br />
          Updated {team.updated}
        </div>
      </div>
    </>
  );
}
