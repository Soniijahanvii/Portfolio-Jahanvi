import Resume from "./Resume";
import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { profile as p, projects, asset } from "./data";
import { setupLens } from "./lens";
import About from "./About";
import "./base.css";
import "./style.css";
import "./motion.css";
import "./about.css";
import "./custom.css";

const get = (id) => document.getElementById(id);
const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const go = (id, step = 0) =>
  window.scrollTo({
    top: get(id).offsetTop + step * get("stage").offsetHeight,
    behavior: motion ? "smooth" : "instant",
  });
const contacts = [
  ["send me an", "email", "✉", "mailto:" + p.email, p.email, "#bc4838"],
  ["connect on", "LinkedIn", "in", p.linkedin, "Jahanvi Soni", "#0a66c2"],
  ["explore my", "GitHub", "⌘", p.github, "Soniijahanvii", "#171517"],
  ["give me a", "call", "☎", "tel:" + p.phone, p.phone, "#37564a"],
];
function hover(icon, label, color = "#501e25") {
  return {
    className: "hot",
    onPointerMove: (e) => {
      if (e.pointerType === "touch") return;
      const el = get("badge");
      el.firstChild.textContent = icon;
      el.firstChild.style.background = color;
      el.lastChild.textContent = label;
      const half = el.offsetWidth / 2 + 5;
      el.style.left =
        Math.max(half, Math.min(innerWidth - half, e.clientX)) + "px";
      el.style.top = Math.max(30, Math.min(innerHeight - 30, e.clientY)) + "px";
      el.classList.add("live");
    },
    onPointerLeave: () => get("badge").classList.remove("live"),
  };
}
function Front({ copy = false }) {
  return (
    <span className="face front">
      <img
        src={`${import.meta.env.BASE_URL}photos/js.jpeg`}
        alt="Jahanvi Soni"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <b>{p.role}</b>
    </span>
  );
}
function Intro() {
  const [playing, set] = useState(motion && !location.hash);
  const ref = useRef();
  useLayoutEffect(() => {
    if (!playing) return;
    const root = document.documentElement;
    root.classList.add("playing");
    function align() {
      const box = document.querySelector(".deck").getBoundingClientRect();
      Object.assign(ref.current.style, {
        left: box.left + "px",
        top: box.top + "px",
        width: box.width + "px",
        height: box.height + "px",
      });
    }
    const observer = new ResizeObserver(align);
    observer.observe(get("heading"));
    observer.observe(document.querySelector(".deck"));
    align();
    const skip = (e) => {
      if (e.key === "Escape") set(false);
    };
    window.addEventListener("keydown", skip);
    const timeout = setTimeout(() => set(false), 4400);
    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      root.classList.remove("playing");
      window.removeEventListener("keydown", skip);
    };
  }, [playing]);
  return playing ? (
    <div id="introFilm" aria-hidden="true" onClick={() => set(false)}>
      <div className="words">
        <span>Where</span> <span>ideas</span> <span>bloom</span>
      </div>
      <div className="signature">{p.name.split(" ").join("\n")}</div>
      <div
        className="solo"
        ref={ref}
        onAnimationEnd={() => {
          document.documentElement.classList.add("arriving");
          set(false);
          setTimeout(
            () => document.documentElement.classList.remove("arriving"),
            1750,
          );
        }}
      >
        <Front copy />
      </div>
    </div>
  ) : null;
}
function Hero({ index: scrollIndex }) {
  const [index, switchCard] = useState(scrollIndex);
  useEffect(() => switchCard(scrollIndex), [scrollIndex]);
  useEffect(() => {
    if (!motion) return;
    let timer;
    const schedule = () => {
      clearTimeout(timer);
      if (
        document.hidden ||
        document.querySelector("dialog[open],#introFilm") ||
        get("stage").getBoundingClientRect().top < -innerHeight * 0.4
      )
        return;
      timer = setTimeout(() => switchCard((i) => (i + 1) % 3), 5000);
    };
    const watcher = new MutationObserver(schedule);
    watcher.observe(get("root"), { childList: true });
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("scroll", schedule);
    schedule();
    return () => {
      clearTimeout(timer);
      watcher.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, [index]);
  return (
    <div id="track">
      <section id="stage" data-n={index}>
        <div id="heading">
          <i>Hi, I’m Jahanvi, a frontend developer.</i>
          <h1>
            You bring the idea.
            <br />
            I’ll make it click.
          </h1>
        </div>
        <div className="deck">
          <button
            id="card"
            aria-label="Next profile card"
            onClick={() => switchCard((index + 1) % 3)}
          >
            <Front />
            <span className="face back">
              <span id="skills">
                <span>⚛</span>
                <span>JS</span>
                <span>CSS</span>
              </span>
              <i>React · JavaScript · CSS</i>
              <b>My toolkit</b>
            </span>
            <span className="face last">
              <span className="profession-title">
                Websites
                <br />
                Dashboards
                <br />
                E-Commerce
              </span>

              <span className="profession-desc">
                Turning complex ideas into
                <br />
                seamless digital experiences.
              </span>

              <b>FRONTEND DEVELOPER</b>
            </span>
          </button>
          <div id="dots">
            {["Profile", "Tools", "Expertise"].map((label, i) => (
              <button
                key={label}
                aria-label={label}
                className={index === i ? "on" : ""}
                onClick={() => switchCard(i)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
const skills = [
  ["React.js", "Interactive dashboards"],
  ["Tailwind", "Responsive layouts"],
  ["Angular", "Dynamic catalogues"],
  ["WordPress", "Custom websites"],
  ["REST APIs", "Live data integration"],
];
function Story({ second }) {
  return (
    <div id="story">
      <section id="scene" className={second ? "second seen" : "seen"}>
        <div id="stats">
          <p>
            What I bring
            <br />
            <em>to the table</em>
          </p>
          {skills.map(([title, desc]) => (
            <div key={title}>
              <strong>{title}</strong>
              <small>{desc}</small>
              <span>J</span>
            </div>
          ))}
        </div>
        <div id="lab">
          <p>
            My favourite part?
            <br />
            Making the <em>little things</em> move.
          </p>
          <div className="shelf">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                style={{
                  background: [
                    "#ed995a",
                    "#84c2ad",
                    "#facf6f",
                    "#bbabd7",
                    "#80b1ec",
                  ][i % 5],
                  height: 55 + ((i * 17) % 35) + "%",
                }}
              />
            ))}
          </div>
          <div className="orbs">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} style={{ "--i": i }} />
            ))}
          </div>
          <div className="music">
            RIE 2027
            <br />
            Jaipur
            <hr />
            Explore events
            <br />◉
          </div>
          <div className="health">
            My attendance<strong>Punch in</strong>
            <hr />
            My ledger
            <hr />
            Leave requests
            <hr />＋
          </div>
          <div className="mini">HRH Hotels</div>
          <div className="mini">Dfurn</div>
        </div>
        <div id="beats">
          <button aria-label="Skills" onClick={() => go("story")} />
          <button aria-label="Interfaces" onClick={() => go("story", 1.5)} />
        </div>
      </section>
    </div>
  );
}
function Cover({ item }) {
  const k = projects.indexOf(item);
  return (
    <figure data-theme={k % 4}>
      {asset(item.image) ? (
        <img src={asset(item.image)} alt={item.name} />
      ) : (
        <div className={"device " + ([1, 2, 5].includes(k) ? "phone" : "")}>
          <small>● ● ●　 /　{new URL(item.url).hostname}</small>
          <strong>{item.name}</strong>
          <small>{item.category}</small>
          <div>
            {item.tech.slice(0, 3).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          {k === 0 && (
            <aside>
              {Array.from({ length: 22 }, (_, i) => (
                <span key={i} style={{ height: 20 + ((i * 37) % 80) + "%" }} />
              ))}
            </aside>
          )}
        </div>
      )}
    </figure>
  );
}
function Work({ open }) {
  const [atStart, reset] = useState(true);
  const items = projects;
  const filterNames = ["All", "React.js", "Angular", "WordPress"];
  const [current, set] = useState(0),
    start = useRef(0);
  const filter = current === 0 && atStart ? "All" : items[current].tech[0];
  const select = (i) =>
    window.scrollTo({
      top:
        get("rail").offsetTop +
        Math.max(0, Math.min(items.length - 1, i)) * get("work").offsetHeight,
      behavior: "instant",
    });
  useLayoutEffect(() => setupLens(), []);
  useLayoutEffect(() => {
    const grid = get("grid"),
      rail = get("rail");
    let timer;
    function sync() {
      const h = get("work").offsetHeight,
        delta = scrollY - rail.offsetTop;
      const pos = Math.min(items.length - 1, Math.max(0, delta / h));
      set(Math.round(pos));
      if (pos > 0.5) reset(false);
      const width =
        grid.firstChild.getBoundingClientRect().width +
        parseFloat(getComputedStyle(grid).columnGap);
      grid.style.transform = "translate3d(" + -pos * width + "px,0,0)";
      clearTimeout(timer);
      if (Math.abs(pos - Math.round(pos)) > 0.002)
        timer = setTimeout(() => go("rail", Math.round(pos)), 210);
    }
    sync();
    window.addEventListener("scroll", sync);
    window.addEventListener("resize", sync);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return (
    <div id="rail" style={{ height: items.length * 100 + "svh" }}>
      <section
        id="work"
        className="seen"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") select(current - 1);
          if (e.key === "ArrowRight") select(current + 1);
        }}
      >
        <h2>From Figma to live sites</h2>
        <div id="filters">
          {filterNames.map((f) => (
            <button
              className={filter === f ? "on" : ""}
              aria-pressed={filter === f}
              key={f}
              onClick={() => {
                reset(f === "All");
                select(
                  f === "All" ? 0 : items.findIndex((w) => w.tech.includes(f)),
                );
              }}
            >
              {f}
            </button>
          ))}
        </div>
        <div id="lens">
          <div
            id="grid"
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              const d = start.current - e.changedTouches[0].clientX;
              if (Math.abs(d) > 45) select(current + Math.sign(d));
            }}
          >
            {items.map((w, i) => (
              <button
                key={w.name}
                {...hover("↗", "find out more")}
                onClick={() => (i === current ? open(w) : select(i))}
              >
                <Cover item={w} />
                <h3>
                  {w.name}
                  <br />
                  <em>{w.category}</em>
                </h3>
              </button>
            ))}
          </div>
        </div>
        <div id="pages">
          {items.map((w, i) => (
            <button
              key={w.name}
              aria-label={w.name}
              className={i === current ? "active" : ""}
              onClick={() => select(i)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
function Detail({ item, close, next }) {
  const number = projects.indexOf(item);
  const following = projects[(number + 1) % projects.length];
  useLayoutEffect(() => {
    ref.current.scrollTop = 0;
  }, [item]);
  const ref = useRef();
  useLayoutEffect(() => {
    ref.current.showModal();
  }, []);
  const resume = item === "resume";
  return (
    <dialog
      className="projectPage"
      ref={ref}
      onClose={close}
      aria-label={resume ? p.name : item.name}
    >
      <button id="close" aria-label="Back" onClick={() => ref.current.close()}>
        ←
      </button>
      {resume ? (
        <Resume />
      ) : (
        <article>
          <small>{item.category}</small>
          <h2>{item.name}</h2>
          <div className="tech">
            {item.tech.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>

          <video
            controls
            muted
            playsInline
            autoPlay={motion}
            key={item.name}
            src={asset(item.video)}
            poster={asset(item.image) || undefined}
          />

          <p>{item.description}</p>
          <a href={item.url} target="_blank" rel="noreferrer">
            View live project ↗
          </a>
          <button className="nextProject" onClick={() => next(following)}>
            <span>Next project</span>
            <strong>{following.name} →</strong>
          </button>
        </article>
      )}
    </dialog>
  );
}
function Notes() {
  return (
    <section id="notes">
      <h2>A peek behind the build</h2>
      <div id="belt">
        {[0, 1].map((n) => (
          <div key={n} aria-hidden={!!n}>
            {[0, 2, 3, 5].map((i) => {
              const w = projects[i];
              return (
                <div key={i}>
                  <p>{w.description}</p>
                  <aside>
                    <span>{["✳", "◒", "✿", "◈", "✳", "◒"][i]}</span>
                    <div>
                      {w.name}
                      <small>{w.tech[0]}</small>
                    </div>
                  </aside>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
function App() {
  const [modal, setModal] = useState(null),
    [state, setState] = useState({});
  const open = (x) => {
    get("badge").classList.remove("live");
    setModal(x);
  };
  useLayoutEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) =>
          e.target.classList.toggle("seen", e.isIntersecting),
        ),
      { threshold: 0.14 },
    );
    ["notes", "links"].forEach((id) => observer.observe(get(id)));
    function update() {
      const h = get("stage").offsetHeight,
        end = get("contact").getBoundingClientRect().top < 60;
      setState({
        index: Math.min(2, Math.max(0, Math.round(scrollY / h))),
        second: scrollY > 4 * h,
        wine: end || (scrollY > 3 * h - 45 && scrollY < 6 * h - 45),
        end,
        visible: scrollY > 3 * h,
      });
    }
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <>
      <Intro />
      <header className={state.wine ? "wine" : ""}>
        <nav>
          <a href="#home" id="brand">
            <svg
              aria-hidden="true"
              viewBox="0 0 74 38"
              width="64"
              fill="none"
              stroke="currentColor"
              strokeWidth="5.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M7 10L41 5M31 7Q25 35 12 30Q5 28 11 20M65 12C53 -1 33 12 41 16C50 20 67 17 56 28Q46 36 32 26M4 17L69 23" />
            </svg>
            <span>{p.name}</span>
          </a>
          <button id="resume" onClick={() => open("resume")}>
            Resume
          </button>
          <button id="about" onClick={() => open("about")}>
            About me
          </button>
          <a href="#contact">Get in touch</a>
        </nav>
      </header>
      <main id="home">
        <Hero index={state.index || 0} />
        <Story second={state.second} />
        <Work open={open} />
        <Notes />
        <footer id="contact">
          <h2>
            Coffee + ideas? <em>I’m in.</em>
          </h2>
          <div id="links">
            {contacts.map(([text, name, icon, url, label, color]) => (
              <a key={name} href={url} {...hover(icon, label, color)}>
                <span>
                  {text} <em>{name}</em>
                </span>
              </a>
            ))}
          </div>
        </footer>
      </main>
      <a
        id="topper"
        href="#home"
        aria-label="Back to top"
        className={
          (state.visible ? "visible " : "") + (state.end ? "cream" : "")
        }
      >
        ↑
      </a>
      <div id="badge" aria-hidden="true">
        <span />
        <i />
      </div>
      {modal === "about" ? (
        <About contacts={contacts} close={() => setModal(null)} />
      ) : (
        modal && (
          <Detail
            item={modal}
            close={() => setModal(null)}
            next={(item) => {
              setModal(item);
              window.scrollTo({
                top:
                  get("rail").offsetTop +
                  projects.indexOf(item) * get("work").offsetHeight,
                behavior: "instant",
              });
            }}
          />
        )
      )}
    </>
  );
}
createRoot(get("root")).render(<App />);
