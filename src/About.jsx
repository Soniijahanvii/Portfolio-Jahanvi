import React, { useLayoutEffect, useRef } from "react";
import { profile as p, asset } from "./data";
// const gallery =
//   "Lake Studio Mist Coffee Waves Green Code Adventure Sunrise Architecture Stars Flowers Workspace Forest Hills".split(
//     " ",
//   );
const gallery = [
  { image: "1.jpeg", caption: "Exploring Life" },
  { image: "2.jpeg", caption: "Beyond the Code" },
  { image: "3.jpeg", caption: "Just Me &  Sky" },
  { image: "4.jpeg", caption: "My Happy Place" },
  { image: "5.jpeg", caption: "That's Me!" },
  { image: "6.jpeg", caption: "Beyond the Code" },
  { image: "7.jpeg", caption: "Little Moments" },
  { image: "8.jpeg", caption: "Making Memories" },
  { image: "9.jpeg", caption: "Weekend Diaries" },
  { image: "10.jpeg", caption: "My Happy Place" },
  { image: "11.jpeg", caption: "Weekend Diaries" },
  { image: "12.jpeg", caption: "Work Mode On" },
  // { image: "13.jpg", caption: "Good Times" },
  // { image: "14.jpg", caption: "Unfiltered Moments" },
  // { image: "15.jpg", caption: "Still Figuring It Out" },
];
export default function About({ close, contacts }) {
  const page = useRef(),
    ring = useRef(),
    caption = useRef();
  useLayoutEffect(() => {
    const dialog = page.current,
      orbit = ring.current,
      tiles = [...orbit.querySelectorAll("button")];
    dialog.showModal();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = 0,
      goal = 0,
      frame,
      hold = 0,
      last = 0,
      drag = null,
      moved = false;
    function animate(now) {
      const dt = Math.min(50, now - last);
      last = now;
      if (!reduced && now > hold && !drag) goal += dt / 1450;
      angle = reduced
        ? goal
        : angle + (goal - angle) * (1 - Math.exp(-dt / 110));
      const radius = orbit.clientWidth * 0.49;
      tiles.forEach((el, i) => {
        const a = ((i - angle) * Math.PI * 2) / tiles.length,
          c = Math.cos(a),
          z = (c + 1) / 2;
        el.style.transform =
          "translate(" +
          radius * c +
          "px," +
          radius * Math.sin(a) +
          "px) scale(" +
          (0.16 + 0.84 * z ** 2.6) +
          ")";
        el.style.zIndex = Math.round(100 * z) + 1;
      });
      // caption.current.textContent =
      //   gallery[
      //     ((Math.round(angle) % tiles.length) + tiles.length) % tiles.length
      //   ];
      caption.current.textContent =
        gallery[
          ((Math.round(angle) % gallery.length) + gallery.length) %
            gallery.length
        ].caption;
      frame = requestAnimationFrame(animate);
    }
    tiles.forEach(
      (el, i) =>
        (el.onclick = (e) => {
          if (moved && e.detail) return;
          goal = i + Math.round((goal - i) / tiles.length) * tiles.length;
          hold = performance.now() + 2500;
        }),
    );
    orbit.onpointerdown = (e) => {
      moved = false;
      drag = [e.clientX, goal];
      e.target.setPointerCapture(e.pointerId);
    };
    orbit.onpointermove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag[0];
      if (Math.abs(dx) > 4) moved = true;
      goal = drag[1] - dx / 65;
    };
    orbit.onpointerup = orbit.onpointercancel = () => {
      drag = null;
      goal = Math.round(goal);
      hold = performance.now() + 1500;
    };
    dialog.onkeydown = (e) => {
      if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
        goal = Math.round(goal) + (e.key === "ArrowLeft" ? -1 : 1);
        hold = performance.now() + 2000;
      }
    };
    animate(performance.now());
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <dialog id="storyPage" aria-label="About me" ref={page} onClose={close}>
      <button
        className="return"
        aria-label="Back"
        onClick={() => page.current.close()}
      >
        ←
      </button>
      <h2>
        Some where between <br />
        <em>coffee, code and chaos,</em>
        <br />
        I'm exploring new places
        <br />
        and enjoying the little things.
      </h2>
      <div id="orbit" ref={ring}>
        {gallery.map((s) => (
          <button key={s.image} aria-label={s.caption}>
            <img
              src={`${import.meta.env.BASE_URL}photos/${s.image}`}
              alt={s.caption}
            />
          </button>
        ))}
        <div id="caption" ref={caption} />
      </div>
      <div className="bio">
        <p>{p.intro}</p>
        {/* <img
          alt={asset(p.photo) ? p.name : "Code editor"}
          src={asset(p.photo) || asset("photos/jahanvi-profile.jpeg")}
        /> */}
        <img
          src={`${import.meta.env.BASE_URL}photos/jahanvi-profile.jpeg`}
          alt="Jahanvi Soni"
          className="w-full h-full object-cover rounded-xl"
        />
        <p>{p.bio}</p>
      </div>
      <div className="mx-auto mb-24 max-w-4xl px-6 text-center">
        <h2>What’s in my toolkit?</h2>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          {p.skills.map((s) => (
            <span
              className="rounded-full bg-white/80 px-4 py-2 text-sm shadow-sm"
              key={s}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <footer>
        <h2>You bring the idea. I’ll bring the coffee.</h2>
        <div>
          {contacts.map(([, name, icon, url]) => (
            <a key={name} href={url} aria-label={name}>
              {icon}
            </a>
          ))}
        </div>
        <small>Designed & built by {p.name}</small>
      </footer>
    </dialog>
  );
}
