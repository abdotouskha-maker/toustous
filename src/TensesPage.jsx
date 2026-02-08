import React, { useMemo, useState } from "react";
import './TensesPage.css'

/**
 * Plain React (JS) + plain CSS (no Tailwind, no TypeScript).
 * Paste into your app as:
 *  - TensesPage.jsx (this file)
 *  - TensesPage.css (styles below)
 */

// Sample data modeled after the screenshot
const DATA = [
  {
    id: "simple-present",
    type: "group",
    title: "Simple Present",
    subtitle: "Part 1 / Part 2 + Exercises",
    badges: ["3 parts", "+ exercises", "12 min"],
    children: [
      { id: "sp-p1", title: "Part 1", duration: "6 min", action: "play" },
      { id: "sp-p2", title: "Part 2", duration: "6 min", action: "play" },
      { id: "sp-ex", title: "Exercises", duration: "", action: "exercise" },
    ],
  },
  {
    id: "future-cont",
    type: "item",
    title: "Future Continuous",
    subtitle: "Usage + form + examples",
    duration: "8 min",
    action: "play",
  },
  {
    id: "past-simple",
    type: "item",
    title: "Past Simple",
    subtitle: "Timeline + signal words",
    duration: "10 min",
    action: "play",
  },
  {
    id: "present-perfect",
    type: "item",
    title: "Present Perfect",
    subtitle: "Usage + form + signals",
    duration: "12 min",
    action: "doc",
  },
  {
    id: "first-cond",
    type: "item",
    title: "First Conditional",
    subtitle: "Usage + form + examples",
    duration: "9 min",
    action: "play",
  },
];

function IconButton({ title, onClick, children }) {
  return (
    <button className="iconBtn" type="button" onClick={onClick} title={title} aria-label={title}>
      {children}
    </button>
  );
}

function ChevronDown({ rotated }) {
  return (
    <svg
      className={"chev " + (rotated ? "chevRot" : "")}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M8 5v14l11-7L8 5z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 9l4 4 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 21h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function DocIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-6z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M14 2v6h6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M8 13h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 17h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 12h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M19 12h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M5 12h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 21l-4.35-4.35"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function PillArrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function TensesPage() {
  const [tab, setTab] = useState("all"); // "all" | "present" | "past"
  const [pill, setPill] = useState("national"); // "national" | "future"
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState({ "simple-present": true });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATA;
    return DATA.filter((it) => {
      if (it.title.toLowerCase().includes(q)) return true;
      if ((it.subtitle || "").toLowerCase().includes(q)) return true;
      if (it.children && it.children.some((c) => c.title.toLowerCase().includes(q))) return true;
      return false;
    });
  }, [query]);

  function toggleGroup(id) {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function onAction(action, payload) {
    // Hook up your routing / player / downloads here.
    // Kept as a stub so it’s easy to wire later.
    console.log("action:", action, payload);
  }

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div>
            <h1 className="title">Tenses</h1>
            <p className="subtitle">Short lessons + practice + correction.</p>
          </div>
        </header>

        <div className="topRow">
          <div className="leftControls">
            <div className="tabs" role="tablist" aria-label="Tenses tabs">
              <button
                className={"tab " + (tab === "all" ? "tabActive" : "")}
                type="button"
                role="tab"
                aria-selected={tab === "all"}
                onClick={() => setTab("all")}
              >
                All
              </button>
              <button
                className={"tab " + (tab === "present" ? "tabActive" : "")}
                type="button"
                role="tab"
                aria-selected={tab === "present"}
                onClick={() => setTab("present")}
              >
                Present
              </button>
              <button
                className={"tab " + (tab === "past" ? "tabActive" : "")}
                type="button"
                role="tab"
                aria-selected={tab === "past"}
                onClick={() => setTab("past")}
              >
                Past
              </button>
            </div>

            <button
              className={"pill " + (pill === "national" ? "pillActive" : "")}
              type="button"
              onClick={() => setPill("national")}
            >
              National Exams <span className="pillIcon"><PillArrow /></span>
            </button>

            <button
              className={"pill pillGhost " + (pill === "future" ? "pillActiveGhost" : "")}
              type="button"
              onClick={() => setPill("future")}
            >
              Future <span className="pillIcon"><PillArrow /></span>
            </button>
          </div>

          <div className="rightControls">
            <button className="btnOutline" type="button" onClick={() => onAction("summary")}>
              <span className="btnIcon"><DocIcon /></span>
              Summary
            </button>
            <button className="btnOutline" type="button" onClick={() => onAction("exercises")}>
              <span className="btnIcon"><DocIcon /></span>
              Exercises
            </button>
            <button className="btnOutline iconOnly" type="button" onClick={() => onAction("menu")}>
              <MoreIcon />
            </button>
          </div>
        </div>

        <div className="searchRow">
          <div className="search">
            <span className="searchIcon"><SearchIcon /></span>
            <input
              className="searchInput"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search lessons"
            />
          </div>
        </div>

        <main className="list">
          {filtered.map((item) => {
            if (item.type === "group") {
              const isOpen = !!expanded[item.id];
              return (
                <section className="card" key={item.id}>
                  <div className="cardHeader">
                    <div className="cardLeft">
                      <div className="avatar">
                        <PlayIcon />
                      </div>

                      <div className="cardText">
                        <div className="cardTitleRow">
                          <div className="cardTitle">{item.title}</div>
                        </div>
                        <div className="cardSub">{item.subtitle}</div>

                        {item.badges && item.badges.length ? (
                          <div className="badges">
                            {item.badges.map((b) => (
                              <span className="badge" key={b}>
                                {b}
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>

                    <div className="cardRight">
                      <IconButton title="Download" onClick={() => onAction("download", item.id)}>
                        <DownloadIcon />
                      </IconButton>
                      <IconButton title="Notes" onClick={() => onAction("notes", item.id)}>
                        <DocIcon />
                      </IconButton>
                      <button className="btnOutline iconOnly" type="button" onClick={() => toggleGroup(item.id)}>
                        <ChevronDown rotated={isOpen} />
                      </button>
                    </div>
                  </div>

                  {isOpen ? (
                    <div className="children">
                      {item.children.map((c) => (
                        <div className="childRow" key={c.id}>
                          <div className="childLeft">
                            <div className={"childIcon " + (c.action === "exercise" ? "childIconDone" : "")}>
                              {c.action === "exercise" ? <span className="doneDot" /> : <PlayIcon />}
                            </div>
                            <div className="childTitle">{c.title}</div>
                          </div>

                          <div className="childRight">
                            {c.duration ? <span className="duration">{c.duration}</span> : null}

                            {c.action === "play" ? (
                              <button
                                className="btnPrimary"
                                type="button"
                                onClick={() => onAction("play", c.id)}
                              >
                                Play <span className="btnArrow"><PillArrow /></span>
                              </button>
                            ) : (
                              <div className="exerciseActions">
                                <IconButton title="Download exercises" onClick={() => onAction("downloadExercises", c.id)}>
                                  <DownloadIcon />
                                </IconButton>
                                <IconButton title="Open worksheet" onClick={() => onAction("openWorksheet", c.id)}>
                                  <DocIcon />
                                </IconButton>
                                <button
                                  className="btnPrimary"
                                  type="button"
                                  onClick={() => onAction("playExercises", c.id)}
                                >
                                  Play <span className="btnArrow"><PillArrow /></span>
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </section>
              );
            }

            // Single item row card
            return (
              <section className="card cardCompact" key={item.id}>
                <div className="cardHeader">
                  <div className="cardLeft">
                    <div className="avatar">
                      <PlayIcon />
                    </div>

                    <div className="cardText">
                      <div className="cardTitle">{item.title}</div>
                      <div className="cardSub">{item.subtitle}</div>
                    </div>
                  </div>

                  <div className="cardRight">
                    <span className="duration">{item.duration}</span>
                    {item.action === "play" ? (
                      <button className="btnPrimary" type="button" onClick={() => onAction("play", item.id)}>
                        Play <span className="btnArrow"><PillArrow /></span>
                      </button>
                    ) : (
                      <div className="docActions">
                        <IconButton title="Open" onClick={() => onAction("open", item.id)}>
                          <DocIcon />
                        </IconButton>
                        <IconButton title="Notes" onClick={() => onAction("notes", item.id)}>
                          <DocIcon />
                        </IconButton>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </main>
      </div>
    </div>
  );
}
