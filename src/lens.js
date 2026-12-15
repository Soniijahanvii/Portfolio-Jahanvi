// A stationary displacement field bends the moving rail only at the viewport edges.
export function setupLens() {
  const lens = document.getElementById("lens");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.innerHTML =
    '<defs><filter id="glass" x="0%" y="-25%" width="100%" height="150%" color-interpolation-filters="sRGB"><feImage x="0%" y="-25%" width="100%" height="150%" preserveAspectRatio="none" result="field"/><feDisplacementMap in="SourceGraphic" in2="field" xChannelSelector="R" yChannelSelector="G"/></filter></defs>';
  document.body.append(svg);
  const map = svg.querySelector("feImage"),
    warp = svg.querySelector("feDisplacementMap");
  const canvas = document.createElement("canvas"),
    ctx = canvas.getContext("2d");
  function draw() {
    const w = lens.offsetWidth,
      h = lens.offsetHeight;
    if (!h) return;
    const edge = Math.min(155, w * 0.105),
      scale = h * 0.47;
    const W = (canvas.width = Math.round(w / 2)),
      H = (canvas.height = 160);
    const img = ctx.createImageData(W, H);
    for (let j = 0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const x = i / (W - 1),
          y = (j / (H - 1)) * 1.5 - 0.25;
        const d = Math.max(0, 1 - (Math.min(x, 1 - x) * w) / edge);
        const k = d ** 2.65;
        const n = (j * W + i) * 4;
        img.data[n] =
          127.5 + (((x < 0.5 ? 1 : -1) * k * edge * 0.09) / scale) * 255;
        img.data[n + 1] = 127.5 - (((y - 0.4) * k * 0.225 * h) / scale) * 255;
        img.data[n + 3] = 255;
      }
    ctx.putImageData(img, 0, 0);
    for (const el of [map, svg.querySelector("filter")]) {
      for (const [key, val] of Object.entries({
        x: 0,
        y: -h * 0.25,
        width: w,
        height: h * 1.5,
      }))
        el.setAttribute(key, val);
    }
    svg.querySelector("filter").setAttribute("filterUnits", "userSpaceOnUse");
    map.setAttribute("href", canvas.toDataURL());
    warp.setAttribute("scale", scale);
    map.setAttributeNS(
      "http://www.w3.org/1999/xlink",
      "xlink:href",
      canvas.toDataURL(),
    );
    lens.style.filter = "url(#glass)";
  }
  const observer = new ResizeObserver(draw);
  observer.observe(lens);
  draw();
  return () => {
    observer.disconnect();
    svg.remove();
  };
}
