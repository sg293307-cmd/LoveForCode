"use client";

import { useState } from "react";
import { Check, Search } from "lucide-react";
import { DEMO_IDS, DEMO_TEAMS, findTeam, type Team } from "@/lib/teams";
import { TEAM_STAGES } from "@/lib/data";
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
    <section className="section section-status" id="status">
      <div className="container-x">
        <div className="status-head">
          <Reveal>
            <span className="section-eyebrow">
              <span className="num">06</span> — Live Signal
            </span>
            <h2 className="section-title">
              TEAM
              <span className="line gold-text">STATUS.</span>
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="section-lede">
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
                  <button
                    type="button"
                    className="status-scan"
                    onClick={() => scan()}
                    disabled={scanning}
                  >
                    {scanning ? "Scanning" : "Scan"} <Search size={13} aria-hidden="true" />
                  </button>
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

            <Reveal delay={100}>
              <div className="status-info-cards">
                <div className="status-info-card">
                  <strong>Live updates</strong>
                  <span>
                    Status refreshes every time a round closes — no need to
                    reload anything on your end.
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

          <Reveal delay={140}>
            <div className="status-dash" aria-live="polite">
              {scanning ? (
                <div className="dash-scanning">
                  <div className="dash-top">
                    <span className="dash-signal">
                      <i /> Scanning the dark
                    </span>
                  </div>
                  <div className="scan-line" />
                  <div className="scan-line" style={{ width: "70%" }} />
                  <span>Looking up {query || "team"}…</span>
                </div>
              ) : missing ? (
                <>
                  <div className="dash-top">
                    <span className="dash-signal">
                      <i /> Signal lost
                    </span>
                    <span className="dash-status">
                      <i /> Not found
                    </span>
                  </div>
                  <div className="dash-missing">
                    <span className="script-fail">Silence.</span>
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
        <span className="dash-status">
          <i /> Active
        </span>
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
          <strong className="gold">{stageNumber}</strong>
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
            const state = i < team.stageIndex ? "done" : i === team.stageIndex ? "current" : "todo";
            return (
              <div key={stage} className={`dash-step ${state}`}>
                <span className="step-dot">
                  {state === "done" ? <Check aria-hidden="true" /> : null}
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
