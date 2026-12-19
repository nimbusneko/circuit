const icons = {
  triangle:
    '<path d="M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />',
  layers:
    '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
  hexagon:
    '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16" />',
  aperture:
    '<circle cx="12" cy="12" r="10" /><path d="m14.31 8 5.74 9.94" /><path d="M9.69 8h11.48" /><path d="m7.38 12 5.74-9.94" /><path d="M9.69 16 3.95 6.06" /><path d="M14.31 16H2.83" /><path d="m16.62 12-5.74 9.94" />',
  square: '<rect width="18" height="18" x="3" y="3" rx="2" />',
  box: '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" /><path d="m3.3 7 8.7 5 8.7-5" /><path d="M12 22V12" />',
  "layout-dashboard":
    '<rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" />',
  waypoints:
    '<path d="m10.586 5.414-5.172 5.172" /><path d="m18.586 13.414-5.172 5.172" /><path d="M6 12h12" /><circle cx="12" cy="20" r="2" /><circle cx="12" cy="4" r="2" /><circle cx="20" cy="12" r="2" /><circle cx="4" cy="12" r="2" />',
  files:
    '<path d="M15 2h-4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" /><path d="M16.706 2.706A2.4 2.4 0 0 0 15 2v5a1 1 0 0 0 1 1h5a2.4 2.4 0 0 0-.706-1.706z" /><path d="M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1" />',
  "flask-conical":
    '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M6.453 15h11.094" /><path d="M8.5 2h7" />',
  route:
    '<path d="M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15" /><circle cx="18" cy="19" r="3" /><circle cx="6" cy="5" r="3" />',
  "shield-check":
    '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" /><path d="m9 12 2 2 4-4" />',
  link: '<path d="m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13" /><path d="m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11" /><path d="m9 15 6-6" />',
  ghost:
    '<path d="M15 10v1" /><path d="M7.528 20.472a1.6 1.6 0 0 1 2.277 0l1.057 1.056a1.6 1.6 0 0 0 2.276 0l1.057-1.056a1.6 1.6 0 0 1 2.277 0l1.114 1.114a1.4 1.4 0 0 0 2.414-1V10a8 8 0 0 0-16 0v10.586a1.4 1.4 0 0 0 2.414 1z" /><path d="M9 10v1" />',
  "arrow-right": '<path d="M5 12h14" /><path d="m12 5 7 7-7 7" />',
  home: '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  "circle-check":
    '<circle cx="12" cy="12" r="10" /><path d="m16 9-5.5 5.5L8 12" />',
  "triangle-alert":
    '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" /><path d="M12 9v4" /><path d="M12 17h.01" />',
  network:
    '<rect x="16" y="16" width="6" height="6" rx="1" /><rect x="2" y="16" width="6" height="6" rx="1" /><rect x="9" y="2" width="6" height="6" rx="1" /><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" /><path d="M12 12V8" />',
  "chevrons-up-down": '<path d="m7 15 5 5 5-5" /><path d="m7 9 5-5 5 5" />',
  "circle-help":
    '<circle cx="12" cy="12" r="10" /><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /><path d="M12 17h.01" />',
  "settings-2":
    '<path d="M14 17H5" /><path d="M19 7h-9" /><circle cx="17" cy="17" r="3" /><circle cx="7" cy="7" r="3" />',
  settings:
    '<path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915" /><circle cx="12" cy="12" r="3" />',
  "user-round":
    '<circle cx="12" cy="8" r="5" /><path d="M20 21a8 8 0 0 0-16 0" />',
  info: '<circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />',
  save: '<path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" /><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" /><path d="M7 3v4a1 1 0 0 0 1 1h7" />',
  "bookmark-plus":
    '<path d="M12 7v6" /><path d="M15 10H9" /><path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />',
  download:
    '<path d="M12 15V3" /><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5" />',
  "rotate-ccw":
    '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" />',
  "chevron-down": '<path d="m6 9 6 6 6-6" />',
  "chevron-right": '<path d="m9 18 6-6-6-6" />',
  "circle-dot":
    '<circle cx="12" cy="12" r="1" /><circle cx="12" cy="12" r="10" />',
  circle: '<circle cx="12" cy="12" r="10" />',
  "file-text":
    '<path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" /><path d="M14 2v5a1 1 0 0 0 1 1h5" /><path d="M10 9H8" /><path d="M16 13H8" /><path d="M16 17H8" />',
  menu: '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
  filter:
    '<path d="M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z" />',
  "list-checks":
    '<path d="M13 5h8" /><path d="M13 12h8" /><path d="M13 19h8" /><path d="m3 17 2 2 4-4" /><path d="m3 7 2 2 4-4" />',
  "git-compare":
    '<circle cx="18" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><path d="M13 6h3a2 2 0 0 1 2 2v7" /><path d="M11 18H8a2 2 0 0 1-2-2V9" />',
  "hard-drive":
    '<path d="M10 16h.01" /><path d="M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /><path d="M21.946 12.013H2.054" /><path d="M6 16h.01" />',
  bookmark:
    '<path d="M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z" />',
  "maximize-2":
    '<path d="M15 3h6v6" /><path d="m21 3-7 7" /><path d="m3 21 7-7" /><path d="M9 21H3v-6" />',
  "arrow-up-right": '<path d="M7 7h10v10" /><path d="M7 17 17 7" />',
  "arrow-down": '<path d="M12 5v14" /><path d="m19 12-7 7-7-7" />',
  minus: '<path d="M5 12h14" />',
  plus: '<path d="M5 12h14" /><path d="M12 5v14" />',
  "arrow-up": '<path d="m5 12 7-7 7 7" /><path d="M12 19V5" />',
  frame:
    '<line x1="22" x2="2" y1="6" y2="6" /><line x1="22" x2="2" y1="18" y2="18" /><line x1="6" x2="6" y1="2" y2="22" /><line x1="18" x2="18" y1="2" y2="22" />',
  heading: '<path d="M18 20V4" /><path d="M6 12h12" /><path d="M6 20V4" />',
  delete:
    '<path d="M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" /><path d="m12 9 6 6" /><path d="m18 9-6 6" />',
  scroll:
    '<path d="M19 17V5a2 2 0 0 0-2-2H4" /><path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />',
};
const circuitArt = {
  mark: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" role="img" aria-label="CIRCUIT"><path fill="#1640EE" d="M96 30H50A37.07 37.07 0 0 0 18 85.78A48 48 0 0 1 50 2H68ZM96 70 68 98H54A29.5 29.5 0 0 1 54 39H76L63 52H54A9 9 0 0 0 54 70Z"/></svg>',
  logo: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 426 100" width="426" height="100" role="img" aria-label="CIRCUIT"><path fill="#1640EE" d="M96 30H50A37.07 37.07 0 0 0 18 85.78A48 48 0 0 1 50 2H68ZM96 70 68 98H54A29.5 29.5 0 0 1 54 39H76L63 52H54A9 9 0 0 0 54 70Z"/><g fill="#141925"><path transform="translate(124)" d="M49 39 38 44C36 38 32 35 26 35C18 35 13 41 13 50S18 65 26 65C32 65 36 62 38 56L49 61C45 71 37 76 26 76C11 76 0 65 0 50S11 24 26 24C37 24 45 29 49 39Z"/><path transform="translate(181)" d="M0 25H12V75H0Z"/><path transform="translate(204)" d="M0 25H23C35 25 42 31 42 42C42 49 38 55 31 57L44 75H30L19 59H12V75H0ZM12 35V49H22C27 49 30 46 30 42S27 35 22 35Z"/><path transform="translate(251)" d="M49 39 38 44C36 38 32 35 26 35C18 35 13 41 13 50S18 65 26 65C32 65 36 62 38 56L49 61C45 71 37 76 26 76C11 76 0 65 0 50S11 24 26 24C37 24 45 29 49 39Z"/><path transform="translate(307)" d="M0 25H12V54C12 62 16 65 22 65S32 62 32 54V25H44V54C44 68 36 76 22 76S0 68 0 54Z"/><path transform="translate(362)" d="M0 25H12V75H0Z"/><path transform="translate(382)" d="M0 25H44V36H28V75H16V36H0Z"/></g></svg>',
};
function svgString(n) {
  if (n.brand)
    return n.svg.replace(
      /width="\d+" height="100"/,
      'width="' + n.w + '" height="' + n.h + '"',
    );
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    n.w +
    '" height="' +
    n.h +
    '" viewBox="0 0 ' +
    (n.icon ? "24 24" : n.w + " " + n.h) +
    '" fill="none" ' +
    (n.icon
      ? 'stroke="' +
        n.color +
        '" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
        n.sw +
        '"'
      : "") +
    ">" +
    (n.icon ? icons[n.icon] : n.svg) +
    "</svg>"
  );
}

function ribbon(w, h, total) {
  const done = total > 0,
    small = w < 550,
    x = small ? (w < 340 ? 43 : 51) : Math.round(w * 0.105),
    mid = w / 2,
    y = h - (small ? 56 : 64),
    t = small ? 42 : 54,
    layers = [],
    scale = (w - 2 * x) / 800,
    sy = (y - t) / 546;
  const left = [0, 546],
    top = [410, 0],
    right = [800, 546];
  let art = "",
    count = 0;
  function weave(origin, a, b, c, steps, strength, tint) {
    const range = [origin, ...a],
      r = [origin, ...b],
      z = [origin, ...c],
      id = "sheen" + ++count;
    function curve(q) {
      const p = range.map((u, i) =>
        [0, 1]
          .map((d) =>
            (
              (d ? sy : scale) *
                ((1 - q) * (1 - q) * u[d] +
                  2 * q * (1 - q) * r[i][d] +
                  q * q * z[i][d]) +
              (d ? t : x)
            ).toFixed(2),
          )
          .join(" "),
      );
      return "M" + p[0] + " C" + p.slice(1).join(" ");
    }
    let bottom =
      (origin === left && a[a.length - 1][1] > 500) ||
      (origin === right && a[a.length - 1][1] > 500);
    let end = a[a.length - 1];
    art +=
      '<defs><linearGradient id="' +
      id +
      '" x1="' +
      (origin[0] < end[0] ? "0%" : "100%") +
      '" y1="' +
      (bottom ? "0%" : "100%") +
      '" x2="' +
      (origin[0] < end[0] ? "100%" : "0%") +
      '" y2="0%"><stop stop-color="#0C32EE" stop-opacity=".9"/><stop offset=".28" stop-color="#7284FF" stop-opacity=".41"/><stop offset=".58" stop-color="' +
      tint +
      '" stop-opacity=".8"/><stop offset=".8" stop-color="#8898FF" stop-opacity=".44"/><stop offset="1" stop-color="' +
      (bottom ? "#7781FF" : "#143BFF") +
      '" stop-opacity="' +
      (bottom ? ".35" : ".96") +
      '"/></linearGradient></defs>';
    for (let a = 0; a < 5; a++) {
      let f = a / 5,
        g = (a + 1) / 5,
        p = curve(f),
        r1 = curve(g).split(" C")[1].split(" "),
        xy = [];
      for (let k = r1.length - 4; k >= 0; k -= 2) xy.push(r1[k], r1[k + 1]);
      art +=
        '<path d="' +
        p +
        " C" +
        xy.join(" ") +
        " " +
        curve(f).split(" C")[0].slice(1) +
        ' Z" fill="url(#' +
        id +
        ')" fill-opacity=".23"/>';
    }
    for (let j = 0; j <= steps; j++) {
      let u = j / steps,
        q = u * 0.38 + 0.62 * u * u * (3 - 2 * u),
        thick = (small ? 0.86 : 1.35) * strength;
      art +=
        '<path d="' +
        curve(q) +
        '" stroke="url(#' +
        id +
        ')" stroke-width="' +
        thick.toFixed(2) +
        '" stroke-opacity="' +
        (0.42 + 0.23 * Math.sin(u * Math.PI)).toFixed(2) +
        '" fill="none" stroke-linecap="round"/>';
    }
  }
  weave(
    left,
    [[-25, 407], [98, 256], [240, 205], [368, 158], [346, 42], top],
    [[34, 464], [120, 380], [187, 290], [271, 176], [308, 26], top],
    [[182, 470], [85, 359], [154, 254], [222, 150], [398, 82], top],
    58,
    0.93,
    "#355AFB",
  );
  weave(
    left,
    [[-75, 507], [138, 354], [206, 284], [295, 191], [245, 76], top],
    [[28, 409], [163, 410], [253, 243], [292, 170], [304, 29], top],
    [[5, 425], [132, 445], [290, 239], [380, 122], [322, 202], top],
    49,
    0.65,
    "#294EFF",
  );
  weave(
    left,
    [[-12, 436], [96, 409], [130, 311], [173, 191], [390, 221], top],
    [[5, 422], [146, 358], [154, 252], [236, 198], [414, 159], top],
    [[5, 406], [134, 258], [218, 182], [326, 86], [388, 52], top],
    36,
    0.52,
    "#1644FF",
  );
  weave(
    right,
    [[880, 433], [674, 291], [573, 218], [455, 134], [416, 90], top],
    [[798, 408], [689, 354], [635, 250], [601, 182], [502, 48], top],
    [[690, 470], [811, 342], [607, 180], [510, 104], [489, 95], top],
    60,
    0.98,
    "#233AFF",
  );
  weave(
    right,
    [[823, 429], [630, 428], [574, 320], [533, 241], [569, 75], top],
    [[716, 433], [631, 445], [574, 288], [542, 194], [482, 148], top],
    [[590, 399], [723, 367], [582, 270], [450, 179], [400, 125], top],
    48,
    0.96,
    "#596AFF",
  );
  weave(
    right,
    [[900, 497], [632, 311], [580, 270], [507, 213], [407, 154], top],
    [[739, 371], [623, 326], [553, 211], [474, 114], [452, 101], top],
    [[730, 482], [770, 333], [599, 176], [481, 71], [458, 74], top],
    40,
    0.59,
    "#2442FD",
  );
  weave(
    left,
    [[-27, 383], [242, 416], [288, 244], [354, 142], [384, 54], top],
    [[33, 436], [159, 360], [212, 258], [258, 181], [413, 134], top],
    [[36, 276], [163, 290], [201, 219], [260, 192], [387, 132], top],
    43,
    0.64,
    "#536FFF",
  );
  weave(
    right,
    [[835, 419], [662, 297], [566, 238], [474, 181], [438, 92], top],
    [[725, 385], [606, 398], [562, 237], [508, 160], [452, 78], top],
    [[613, 444], [572, 385], [550, 249], [513, 140], [477, 61], top],
    42,
    0.59,
    "#4969FA",
  );
  for (let side = 0; side < 2; side++) {
    let edge = side ? right : left,
      cut = done ? 400 : 358;
    let mirror = (arr) => arr.map(([a, b]) => [side ? 800 - a : a, b]);
    let bot = (a, b, c, n, f) =>
      weave(edge, mirror(a), mirror(b), mirror(c), n, f, "#354AFE");
    bot(
      [
        [76, 500],
        [210, 552],
        [cut - 66, 538],
        [cut - 36, 541],
        [cut, 560],
        [cut, 558],
      ],
      [
        [128, 595],
        [203, 537],
        [cut - 69, 552],
        [cut - 34, 550],
        [cut, 558],
        [cut, 558],
      ],
      [
        [85, 564],
        [235, 594],
        [cut - 47, 566],
        [cut - 27, 562],
        [cut, 563],
        [cut, 558],
      ],
      38,
      0.74,
    );
    bot(
      [
        [110, 446],
        [206, 524],
        [cut - 45, 534],
        [cut - 19, 541],
        [cut, 545],
        [cut, 558],
      ],
      [
        [100, 553],
        [191, 601],
        [cut - 60, 547],
        [cut - 34, 540],
        [cut, 551],
        [cut, 558],
      ],
      [
        [173, 490],
        [162, 614],
        [cut - 62, 569],
        [cut - 33, 562],
        [cut, 569],
        [cut, 558],
      ],
      47,
      1.04,
    );
    bot(
      [
        [84, 523],
        [148, 612],
        [cut - 68, 548],
        [cut - 32, 540],
        [cut, 553],
        [cut, 558],
      ],
      [
        [92, 604],
        [186, 504],
        [cut - 44, 555],
        [cut - 25, 568],
        [cut, 557],
        [cut, 558],
      ],
      [
        [115, 571],
        [187, 596],
        [cut - 60, 571],
        [cut - 22, 562],
        [cut, 570],
        [cut, 558],
      ],
      38,
      0.83,
    );
  }
  if (done)
    weave(
      left,
      [[105, 490], [261, 600], [400, 552], [600, 479], [640, 597], right],
      [[182, 565], [252, 504], [400, 561], [531, 610], [648, 549], right],
      [[150, 604], [272, 533], [400, 582], [523, 615], [688, 485], right],
      52,
      0.8,
      "#244FFC",
    );
  if (!done)
    art +=
      '<path d="M' +
      (mid - 35 * scale) +
      " " +
      (y + 10 * sy) +
      "h" +
      70 * scale +
      '" stroke="#C86A07" stroke-width="2.5" stroke-dasharray="' +
      (small ? "4 3" : "9 7") +
      '"/>';
  layers.push(at(draw("Silk invoice ribbons", w, h, art), 0, 0));
  for (let [u, a, b] of [
    ["A", x, y],
    ["B", x + 410 * scale, t],
    ["C", w - x, y],
  ]) {
    let size = small ? 22 : Math.round(w * 0.043),
      ww = u === "B" ? w * 0.4 : 2 * x;
    layers.push(
      at(
        R(
          "Company " + u,
          size,
          size,
          [box(size * 0.45, size * 0.45, "#1136F7", 22)],
          { ...center, r: 28, bg: paper, shadow: true, action: "firm" + u },
        ),
        a - size / 2,
        b - size / 2,
      ),
    );
    layers.push(
      at(
        R(
          firms[u],
          ww,
          small ? 24 : 34,
          [
            T(
              firms[u],
              small ? (w < 340 ? 12 : 14) : w < 640 ? 18 : 20,
              700,
              "#070811",
            ),
          ],
          { ...center, action: "firm" + u },
        ),
        a - ww / 2,
        b +
          (u === "B"
            ? small
              ? -39
              : -size * 0.5 - 36
            : small
              ? 13
              : size * 0.5 + 4),
      ),
    );
  }
  const fs = small
      ? done
        ? w * 0.052
        : Math.min(44, w * 0.12)
      : Math.round(w * (done ? 0.05 : 0.126)),
    th = small ? 75 : Math.round(w * 0.196);
  layers.push(
    at(
      C(
        "Current offset",
        w,
        th,
        [
          T(fmt(total), fs, 700, done ? blue : "#070811", {
            live: true,
            h: fs * 1.1,
            lh: fs * 1.1,
          }),
          T("Current offset", small ? 14 : 16, 500, "#545563"),
        ],
        { ...center, gap: small ? 1 : 1 },
      ),
      0,
      t + (y - t) * (small ? 0.655 : 0.64) - th * 0.5,
    ),
  );
  layers.push(
    at(
      R(
        "Invoice CA",
        w * 0.36,
        small ? 28 : 34,
        [
          T(
            done ? "CA resolved" : "CA disputed",
            small ? 12 : 14,
            600,
            done ? green : "#B65B00",
          ),
        ],
        { ...center, action: "demo" },
      ),
      mid - w * 0.18,
      y + (small ? 11 : done ? 28 : 20),
    ),
  );
  return R("Invoice loop", w, h, layers, { free: true, bg: paper });
}
const ink = "#141925",
  muted = "#5E6778",
  dim = "#747D8E",
  line = "#E3E6EC",
  paper = "#FFFFFF",
  canvas = "#F7F8FA",
  blue = "#344EE8",
  pale = "#EDF1FF",
  pencil = "#283FCD",
  amber = "#9E560F",
  green = "#14765B",
  mint = "#E7F6F0",
  light = "#F1F3F7";
const firms = {
    A: "Aster Parts",
    B: "Bora Steel",
    C: "Cedar Tools",
    D: "Daya Works",
    E: "Elm Textiles",
    F: "Fern Print",
    G: "Grove Goods",
    H: "Hill Trade",
  },
  mark = {
    A: "triangle",
    B: "layers",
    C: "hexagon",
    D: "aperture",
    E: "square",
    F: "box",
    G: "layers",
    H: "triangle",
  };
const cases = [
  ["Shared Capacity", "AB100 BC100 CA100* CD80 DA80*"],
  ["Interdependent Disputes", "AB100 BC100* CA100*"],
  ["Review Budget", "AB50 BC50* CD50* DA50* EF40 FE40*"],
  ["Industrial Cluster", "AB500 BC400 CA300* CD100 DA100*"],
  ["First loop", "AB100 BC100 CA100*"],
  ["Imported CSV", ""],
];
// Cache complete server calculations per network revision. Budget changes are local lookups.
let samples,
  storageMode,
  busy = false;
function data(index) {
  return samples[index].invoices;
}
function activeData() {
  return S.custom?.invoices || data(S.idx);
}
function resultFor(e) {
  return S.custom?.invoices === e
    ? S.custom
    : samples.find((s) => s.invoices === e);
}
function rank(e, k) {
  return resultFor(e).plans.filter((p) => p.ids.length <= k);
}
function solve(e, ids) {
  const r = resultFor(e),
    key = [...ids].sort().join("+");
  const selected = r.plans.find((p) => p.ids.join("+") === key);
  if (selected) return selected;
  if (key === r.all.ids.join("+")) return r.all;
  throw new Error("Unavailable review set");
}
async function request(body) {
  const response = await fetch("/api/circuit", {
    method: body ? "POST" : "GET",
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(16000),
  });
  const value = await response.json();
  if (!response.ok)
    throw Object.assign(new Error(value.error || "Request failed"), {
      status: response.status,
    });
  return value;
}
function savedList(rows) {
  return rows.map((row) => ({
    ...row,
    time:
      new Date(row.created).toLocaleString("en-GB", {
        timeZone: "Asia/Kolkata",
        dateStyle: "short",
        timeStyle: "short",
      }) + " IST",
  }));
}
function storageText() {
  return storageMode === "preview"
    ? "Preview mode. Connect MongoDB to save plans."
    : "Your guest cookie opens the latest 25 saved plans. Access expires after 30 days without saving. Export before changing browsers.";
}
async function runTask(label, action) {
  if (busy) return;
  busy = true;
  root.inert = true;
  root.setAttribute("aria-busy", "true");
  say(label);
  try {
    await action();
    note.textContent = "";
  } catch (err) {
    if (dialog.open) dialog.close();
    modal(
      "Request failed",
      err.message + " Your existing plan is unchanged. Retry when connected.",
    );
  } finally {
    busy = false;
    root.inert = false;
    root.removeAttribute("aria-busy");
  }
}
async function boot() {
  try {
    const r = await request();
    samples = r.seeds;
    storageMode = r.mode;
    S.saved = savedList(r.saved);
    window.onpopstate = start;
    window.onresize = () => paint();
    start();
  } catch (err) {
    root.innerHTML =
      '<section class="boot"><h1>Unable to load CIRCUIT</h1><p>Check connectivity and database configuration.</p><button>Retry</button></section>';
    root.querySelector("button").onclick = boot;
  }
}
function importNetwork() {
  modal(
    "Import a simulation",
    "Use fictional INR invoices. Replace the draft with up to 16 rows and 8 disputes. Assign each firm a letter A–H. Use a single row per directed pair.",
  );
  const form = document.createElement("form");
  form.className = "edit";
  form.innerHTML =
    '<a href="/example.csv" download>Download CSV template</a><input aria-label="Invoice CSV" type="file" accept=".csv"><label>Paste CSV<textarea required rows="6" spellcheck="false" placeholder="debtor,creditor,amount,disputed"></textarea></label><div role="alert"></div><button class="main">Replace draft and calculate</button>';
  const area = form.querySelector("textarea"),
    error = form.querySelector("div");
  form.querySelector("input").onchange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    area.value = "";
    if (file.size > 16384) {
      error.textContent = "Choose a CSV under 16 KB.";
      return;
    }
    error.textContent = "";
    area.value = await file.text();
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    try {
      const lines = area.value.trim().split(/\r?\n/);
      if (
        lines.shift().trim().toLowerCase() !== "debtor,creditor,amount,disputed"
      )
        throw Error("Use the exact header from the template.");
      const seen = new Set();
      const invoices = lines.map((line, i) => {
        const values = line.split(",").map((t) => t.trim().toUpperCase());
        const [a, b, value, state] = values;
        if (
          values.length !== 4 ||
          !(/^[A-H]$/.test(a) && /^[A-H]$/.test(b)) ||
          a === b ||
          seen.has(a + b) ||
          !/^\d{1,7}(\.\d{1,2})?$/.test(value) ||
          Number(value) <= 0 ||
          !["YES", "NO"].includes(state)
        )
          throw Error(
            "Check line " +
              (i + 2) +
              ". Use unique pairs, positive amounts up to 9999999.99 and yes/no.",
          );
        seen.add(a + b);
        return {
          id: a + b,
          v: Math.round(Number(value) * 100),
          d: state === "YES",
        };
      });
      if (
        !invoices.length ||
        invoices.length > 16 ||
        invoices.filter((i) => i.d).length > 8
      )
        throw Error("Use 1–16 rows with up to 8 disputed invoices.");
      dialog.close();
      runTask("Optimising invoices…", async () => {
        const next = await request({ action: "solve", invoices });
        Object.assign(S, {
          custom: next,
          idx: 5,
          k: 1,
          select: null,
          lab: [],
          filter: 0,
          dirty: true,
        });
        update();
        visit("overview");
      });
    } catch (err) {
      error.textContent = err.message;
    }
  };
  dialog.insertBefore(form, dialog.lastChild);
  area.focus();
}
// The original ribbon diagrams encode fixed topologies. Imported networks use circular placement.
function importedArt(e, result, view) {
  const nodes = names(e),
    points = {};
  nodes.forEach((id, i) => {
    const a = (i * 2 * Math.PI) / nodes.length - Math.PI / 2;
    points[id] = [300 + 212 * Math.cos(a), 250 + 190 * Math.sin(a)];
  });
  let art = '<svg viewBox="0 0 600 500" aria-label="Imported network">';
  e.forEach(({ id, v, d }, i) => {
    const [x, y] = points[id[0]],
      [u, w] = points[id[1]];
    const length = Math.hypot(u - x, w - y),
      angle = (Math.atan2(w - y, u - x) * 180) / Math.PI;
    const col = d && !result.ids.includes(id) ? "#a3590c" : "#344ee8";
    const val = fmt([v, result.x[i], v - result.x[i]][view]);
    art +=
      '<g class="route" data-key="' +
      id +
      '" role="button" tabindex="0" aria-label="' +
      id +
      " " +
      val +
      '" transform="translate(' +
      x +
      " " +
      y +
      ") rotate(" +
      angle +
      ') translate(0 10)"><path d="M30 0 H' +
      (length - 40) +
      '" stroke="' +
      col +
      '" stroke-width="4"/><path d="M' +
      (length - 30) +
      ' 0 l-17 -9 v18Z" fill="' +
      col +
      '"/><text transform="translate(' +
      length * 0.44 +
      " 0) rotate(" +
      -angle +
      ')" fill="' +
      col +
      '" stroke="white" stroke-width="5" paint-order="stroke" text-anchor="middle" font-size="17">' +
      (e.length > 6 ? id : val) +
      "</text></g>";
  });
  for (const id of nodes)
    art +=
      '<g class="company" role="button" tabindex="0" data-firm="' +
      id +
      '" transform="translate(' +
      points[id].join(" ") +
      ')" aria-label="' +
      firms[id] +
      '"><circle r="29" fill="#edf1ff" stroke="#344ee8"/><text y="7" text-anchor="middle" font-size="23" fill="#344ee8">' +
      id +
      "</text></g>";
  return art + "</svg>";
}

function editInvoice(id) {
  const inv = activeData().find((row) => row.id === id);
  modal(
    "Edit invoice " + id,
    "Change the simulation only. Save a scenario to retain the result.",
  );
  const form = document.createElement("form");
  form.className = "edit";
  form.innerHTML =
    '<label>Outstanding amount (₹)<input required type="number" name="amount" step="0.01" min="0.01" max="9999999.99"></label><label><input type="checkbox" name="disputed"> Disputed</label><button class="main" type="submit">Recalculate</button>';
  form.elements.amount.value = (inv.v / 100).toFixed(2);
  form.elements.disputed.checked = inv.d;
  dialog.insertBefore(form, dialog.lastChild);
  form.elements.amount.focus();
  form.onsubmit = (event) => {
    event.preventDefault();
    const invoices = activeData().map((r) =>
      r.id === id
        ? {
            id,
            v: Math.round(Number(form.elements.amount.value) * 100),
            d: form.elements.disputed.checked,
          }
        : r,
    );
    dialog.close();
    runTask("Calculating plans…", async () => {
      const next = await request({ action: "solve", invoices });
      S.custom = next;
      S.dirty = true;
      S.select = null;
      S.lab = [];
      S.filter = 0;
      update();
      saveState();
      paint(true);
    });
  };
}
const fmt = (p) => {
  let n = Math.abs(p),
    dec = n % 100,
    a = String(Math.floor(n / 100)),
    left = a.slice(0, -3);
  return (
    (p < 0 ? "−" : "") +
    "₹" +
    (left ? left.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + "," : "") +
    a.slice(-3) +
    (dec ? "." + String(dec).padStart(2, "0") : "")
  );
};
const sum = (a) => a.reduce((b, c) => b + c, 0),
  names = (e) =>
    [
      ...new Set(
        e
          .map((x) => x.id)
          .join("")
          .split(""),
      ),
    ].sort();
const routeNames = {
    overview: "Overview",
    network: "Network",
    invoices: "Invoices",
    lab: "Intervention Lab",
    planner: "Resolution Planner",
    scenarios: "Scenarios",
    verify: "Verification",
  },
  navIcons = [
    "layout-dashboard",
    "waypoints",
    "files",
    "flask-conical",
    "route",
    "layers",
    "shield-check",
  ];
// Font metrics are independent of the height of the row or button that contains the text.
const typeLines = {
  12: 16,
  13: 18,
  14: 20,
  16: 22,
  18: 24,
  20: 28,
  24: 32,
  26: 34,
  28: 36,
  32: 40,
  36: 44,
  40: 48,
  44: 52,
  52: 60,
};
const lineFor = (size) => typeLines[size] ?? Math.round(size * 1.15);
const R = (name, w, h, children, o = {}) => ({
    name,
    w,
    h,
    children: children.filter(Boolean),
    ...o,
  }),
  C = (...a) => ({ ...R(...a), vertical: true }),
  T = (text, size = 14, weight = 500, color = ink, o = {}) => ({
    text: String(text),
    name: String(text).slice(0, 48),
    size,
    weight,
    color,
    h: lineFor(size),
    lh: lineFor(size),
    tracking:
      size >= 24 ? -size * 0.04 : size >= 16 ? -size * 0.025 : -size * 0.01,
    ...o,
  }),
  I = (icon, w = 17, color = muted, sw = 1.8) => ({
    icon,
    name: icon,
    w,
    h: w,
    color,
    sw,
  }),
  box = (w, h, bg = "", r = 0) => ({ w, h, bg, r, name: "Space" }),
  G = () => ({ ...box(1, 1), grow: true }),
  rule = (w) => box(w, 1, line),
  draw = (name, w, h, svg) => ({ name, w, h, svg }),
  at = (item, x, y) => ({ ...item, x, y }),
  center = { align: "center", justify: "center" };
function B(label, action, icon = "", kind = "normal", opts = {}) {
  let main = kind === "main",
    link = kind === "link",
    ghost = kind === "ghost" || link,
    shade = main ? paper : link ? pencil : ink;
  return R(
    label || action,
    undefined,
    ghost ? 32 : 38,
    [icon && I(icon, 16, shade), label && T(label, 14, 600, shade)],
    {
      ...center,
      gap: 8,
      pad: ghost ? 0 : 14,
      bg: main ? blue : ghost ? "" : paper,
      stroke: ghost || main ? "" : line,
      r: 8,
      action,
      key: "button / " + (label || action) + " / " + kind,
      ...opts,
    },
  );
}
const arrow = (s, action) =>
  R(s, null, 32, [T(s, 14, 600, pencil), I("arrow-right", 16, pencil, 2)], {
    gap: 7,
    action,
    r: 6,
  });
const textRow = (s, w, h = 22, size = 14, color = muted) =>
  T(s, size, 400, color, { w, h, wrap: true });
const position = (x, y, w, h) =>
  "M" + x + " " + y + "h" + w + "v" + h + "h-" + w + "Z";
function brandGraphic(h, compact = false) {
  return {
    ...draw(
      "CIRCUIT",
      compact ? h : h * 4.26,
      h,
      compact ? circuitArt.mark : circuitArt.logo,
    ),
    brand: true,
  };
}
function brand() {
  return R("CIRCUIT", null, 36, [brandGraphic(30)], {
    action: "home",
    key: "CIRCUIT wordmark",
  });
}
const invoiceColors = {
  active: "#1640EE",
  blocked: "#BF5C07",
  blockedText: "#AD5005",
};
const statusStyles = {
  Eligible: ["circle-check", green, muted],
  Disputed: [
    "triangle-alert",
    invoiceColors.blocked,
    invoiceColors.blockedText,
  ],
  Selected: ["circle-check", invoiceColors.active, invoiceColors.active],
};
function statusBadge(label, small) {
  const [symbol, stroke, fg] = statusStyles[label];
  return R(
    label,
    small ? 86 : 92,
    small ? 25 : 27,
    [I(symbol, small ? 14 : 15, stroke, 2), T(label, small ? 12 : 13, 600, fg)],
    {
      pad: 0,
      gap: small ? 5 : 6,
      key: "Status / " + label,
    },
  );
}
function seg(a, idx, action, width, h = 32) {
  return R(
    "Choose " + action,
    width * a.length + 6,
    h + 6,
    a.map((s, i) =>
      R(s, width, h, [T(s, 13, 600, i === idx ? ink : muted)], {
        ...center,
        r: 6,
        bg: i === idx ? paper : "",
        shadow: i === idx,
        action: action + i,
      }),
    ),
    { pad: 3, r: 8, bg: "#EEF0F4" },
  );
}
const defaults = {
  page: "overview",
  idx: 0,
  k: 1,
  select: null,
  mode: 0,
  filter: 0,
  lab: [],
  saved: [],
  time: "11:30 IST",
};
function screen(state = {}, W = 1440, viewH = 960) {
  let { page, idx, k, select, mode, filter, lab, saved, time } = Object.assign(
    {},
    defaults,
    state,
  );
  let e = activeData(),
    v = names(e),
    gross = sum(e.map((a) => a.v)),
    disputed = sum(e.filter((a) => a.d).map((a) => a.v)),
    plans = rank(e, k),
    best = plans[0],
    p = plans.find((a) => a.ids.join("+") === select) || best,
    base = solve(e, []),
    all = solve(
      e,
      e.filter((a) => a.d).map((a) => a.id),
    ),
    isDemo = page === "home",
    m = W < 760,
    compact = W < 1120,
    side = m ? 0 : compact ? 72 : 222,
    space = m ? 16 : compact ? 24 : W > 1320 ? 48 : 32,
    inner = W - side - 2 * space,
    plan = page === "planner",
    net = page === "network",
    overview = page === "overview",
    ledger = page === "invoices";
  if (page === "lab") p = solve(e, lab);
  const total = p.total,
    gain = total - base.total,
    left = gross - total,
    chosen = p.ids.join(" + "),
    pct = gross ? (total * 100) / gross : 0,
    choose = (id) => p.ids.includes(id);
  function nav() {
    const item = (s, ic, a, on = false) =>
      R(
        s,
        side - 28,
        42,
        [
          I(ic, 18, on ? pencil : "#606A7B", on ? 2 : 1.75),
          !compact && T(s, 14, on ? 600 : 500, on ? pencil : "#40495B"),
        ],
        {
          gap: 12,
          pad: compact ? 0 : 12,
          justify: compact ? "center" : "",
          action: a,
          r: 8,
          bg: on ? "#E7ECFF" : "",
          key: "Navigation / " + s + (on ? " / active" : ""),
        },
      );
    return C(
      "Workspace navigation",
      side - 1,
      null,
      [
        R("Home", side - 28, 40, [compact ? brandGraphic(30, true) : brand()], {
          justify: compact ? "center" : "",
          pad: compact ? 0 : 6,
          action: compact ? "home" : "",
        }),
        box(1, 21),
        R(
          "Switch network",
          side - 28,
          compact ? 42 : 58,
          [
            I("box", 18, muted),
            !compact &&
              C(
                "Active network",
                113,
                48,
                [
                  T(cases[idx][0], 13, 600, ink, {
                    wrap: true,
                    lh: 16,
                    h: null,
                    w: 113,
                  }),
                  T(S.custom ? "Edited" : "Original", 12, 400, muted, {
                    h: 16,
                  }),
                ],
                { justify: "center" },
              ),
            !compact && I("chevrons-up-down", 15),
          ],
          {
            justify: compact ? "center" : "",
            pad: compact ? 0 : 12,
            gap: 12,
            r: 9,
            bg: paper,
            stroke: line,
            action: "samples",
          },
        ),
        box(1, 24),
        ...Object.keys(routeNames).flatMap((a, i) => [
          item(routeNames[a], navIcons[i], a, page === a),
          box(1, 3),
        ]),
        G(),
        item("How it works", "circle-help", "help"),
        item("Preferences", "settings-2", "settings"),
        box(1, 16),
        rule(side - 28),
        box(1, 16),
        R(
          "Guest storage",
          side - 28,
          44,
          [
            R("Guest", 32, 32, [I("user-round", 17, "#495471")], {
              ...center,
              r: 16,
              bg: "#E6EAF2",
            }),
            !compact &&
              C(
                "Session",
                null,
                42,
                [
                  T("Guest workspace", 14, 600),
                  T(
                    storageMode === "mongodb"
                      ? "MongoDB connected"
                      : storageMode === "file"
                        ? "Local server"
                        : "Preview mode",
                    12,
                    400,
                    muted,
                  ),
                ],
                { justify: "center" },
              ),
          ],
          {
            justify: compact ? "center" : "",
            pad: compact ? 0 : 5,
            gap: 9,
            action: "settings",
          },
        ),
      ],
      { pad: 14, py: 24, bg: canvas },
    );
  }
  function graph(w, h) {
    const full = net,
      stack = full && w < 868,
      detail = full && !stack ? 296 : 0;
    const chartW = w - detail,
      six = v.length === 6;
    let chartH = full
      ? Math.max(six ? 642 : 520, Math.min(620, Math.round(chartW * 0.61) + 92))
      : h;
    if (full && stack)
      chartH = Math.max(
        six ? 545 : 415,
        Math.min(544, Math.round(w * 0.95) + 65),
      );
    return {
      name: "Invoice network",
      network: true,
      w,
      h: stack ? null : chartH,
      inset: rowPad,
      chartW,
      chartH,
      full,
      stack,
      mode,
      invoices: e,
      result: p,
      gross,
      idx,
      time,
    };
  }
  function meter(w) {
    let n = Math.floor(w / 6),
      bars = "",
      rem = "";
    for (let i = 0; i < n; i++) {
      let a = position(i * 6, 0, 3.5, 20);
      if ((i + 0.5) / n <= pct / 100) bars += a;
      else rem += a;
    }
    return draw(
      "Share of gross obligations",
      w,
      20,
      (bars ? '<path d="' + bars + '" fill="' + blue + '"/>' : "") +
        (rem ? '<path d="' + rem + '" fill="#E0E4EC"/>' : ""),
    );
  }
  function description() {
    if (S.custom)
      return (
        p.x.filter(Boolean).length +
        " invoices have an offset. This edited network preserves each company’s net position."
      );
    if (idx === 0 && chosen === "DA" && k > 1)
      return "DA alone offsets ₹3,20,000. With a second review, CA can add ₹60,000 on the same two shared invoices.";
    if (idx === 0 && chosen === "DA")
      return "Resolving the ₹80,000 dispute closes a four-business loop. That offsets ₹20,000 more than reviewing CA.";
    if (idx === 0 && chosen === "CA" && k > 1)
      return "CA alone closes the shorter loop. Including DA as well adds ₹80,000 to the total offset.";
    if (idx === 0 && chosen === "CA")
      return "CA closes a three-business loop. Reviewing DA instead would offset ₹20,000 more.";
    if (idx === 0 && chosen === "CA + DA")
      return "Both loops share AB and BC. After ₹80,000 each goes to the longer loop, ₹20,000 each can still go to the shorter one.";
    if (!chosen)
      return k === 0
        ? "No disputes can be reviewed at this budget. Increase it to test a resolution."
        : best.total
          ? "The selected plan leaves all disputes open. You can still compare the best plan."
          : "No single review closes the loop. Both disputed invoices must be resolved together.";
    if (idx === 4 && chosen === "CA")
      return "Each business offsets ₹1,00,000. All three invoices reach zero and nobody’s net position changes.";
    if (idx === 2 && chosen === "FE")
      return "FE closes the two-business loop. With three reviews, the four-business loop would offset more.";
    return (
      "If these disputes are resolved, " +
      p.x.filter((a) => a).length +
      " invoices can be offset. Each business keeps its original net position."
    );
  }
  function hero() {
    let hw = panelWidth,
      pad = rowPad,
      iw = hw - 2 * pad,
      h = m ? null : v.length === 6 ? 456 : iw < 330 ? 406 : 396,
      gh = m ? mobileGraphHeight : h;
    let leftPanel = C(
      "Offset recommendation",
      hw,
      h,
      [
        R(
          "Proposed offset",
          iw,
          38,
          [T("Proposed offset", 16, 600, muted), I("info", 15, dim)],
          { gap: 7, action: "assume" },
        ),
        T(fmt(total), m ? (W < 360 ? 36 : 40) : iw < 320 ? 44 : 52, 600, ink, {
          h: m ? 56 : 64,
          live: true,
        }),
        R(
          "Coverage",
          iw,
          22,
          [
            T(pct.toFixed(1) + "%", 14, 600, pencil),
            T("of " + fmt(gross) + " outstanding", 14, 400, muted),
          ],
          { gap: 5 },
        ),
        box(1, 14),
        meter(iw),
        box(1, 20),
        rule(iw),
        box(1, 18),
        R(
          "Recommendation",
          iw,
          26,
          [
            I("route", 19, blue, 2),
            T(
              !chosen
                ? "No review selected"
                : (p === best ? "Review " : "Preview ") +
                    (p.ids.length === 1 ? "invoice " : "") +
                    chosen,
              16,
              600,
            ),
          ],
          { gap: 9 },
        ),
        box(1, 6),
        textRow(description(), iw, null),
        m ? box(1, 12) : G(),
        arrow("Compare plans", "planner"),
      ],
      { pad, py: panelY },
    );
    return (m ? C : R)(
      "Offset overview",
      inner,
      h,
      [
        leftPanel,
        box(m ? inner : 1, m ? 1 : h, line),
        graph(m ? inner : inner - hw - 1, gh),
      ],
      { stroke: "#DCE1EC", r: 16, clip: true, bg: paper },
    );
  }
  function title() {
    let primary = B("Save scenario", "save", "bookmark-plus", "main"),
      exp = B("Export", "export", "download");
    let right = ledger
      ? [B("Export CSV", "export", "download")]
      : page === "scenarios"
        ? [B("Save current", "save", "bookmark-plus", "main")]
        : page === "verify"
          ? [exp]
          : page === "lab"
            ? [B("Reset", "resetLab", "rotate-ccw"), primary]
            : [!compact && exp, primary];
    return C(
      "Page heading",
      inner,
      m ? 104 : 70,
      [
        R(
          "Title and actions",
          inner,
          42,
          [
            T(routeNames[page], m ? (W < 360 ? 24 : 26) : 32, 600, ink, {
              h: 42,
              level: 1,
            }),
            G(),
            ...(m
              ? [
                  B(
                    "",
                    page === "verify" || ledger ? "export" : "save",
                    page === "verify" || ledger ? "download" : "bookmark-plus",
                    "main",
                    {
                      w: 42,
                      h: 42,
                      pad: 0,
                      name:
                        page === "verify" || ledger
                          ? "Export"
                          : "Save scenario",
                    },
                  ),
                ]
              : right),
          ],
          { gap: 10 },
        ),
        R(
          "Simulation scope",
          inner,
          22,
          [
            T(v.length + " businesses", W < 360 ? 12 : 13, 500, muted),
            T("·", W < 360 ? 12 : 13, 500, dim),
            T(e.length + " invoices", W < 360 ? 12 : 13, 500, muted),
            T("·", W < 360 ? 12 : 13, 500, dim),
            T("Calculated " + time, W < 360 ? 12 : 13, 500, muted),
          ],
          { gap: W < 360 ? 5 : 7 },
        ),
        m &&
          R(
            "Choose sample",
            inner,
            36,
            [
              I("box", 15),
              T(cases[idx][0], W < 360 ? 12 : 14, 600),
              I("chevron-down", 14),
              G(),
              T(S.custom ? "Edited" : "Original", 12, 400, muted),
            ],
            { gap: 6, action: "samples" },
          ),
      ],
      { gap: m ? 2 : 4 },
    );
  }
  function status(a) {
    return statusBadge(
      choose(a.id) ? "Selected" : a.d ? "Disputed" : "Eligible",
      m || inner < 870,
    );
  }
  const tightTable = inner < 870,
    rowPad = tightTable ? 14 : 20,
    chevronSize = m ? 14 : 16;
  const endSlot = m ? 20 : tightTable ? 22 : 28;
  const panelWidth = m
    ? inner
    : Math.min(418, Math.max(332, Math.floor(inner * 0.38)));
  const panelY = m ? 14 : 18,
    mobileGraphHeight = v.length === 6 ? 472 : 390;
  function trailingCell(action, height) {
    return R(
      "Row action",
      endSlot,
      height,
      [action && I("chevron-right", chevronSize, dim)],
      { justify: "end" },
    );
  }
  // Shared column edges keep amounts aligned across the ledger and verification.
  const usable = inner - 2 * rowPad - endSlot;
  const stops = (
    tightTable
      ? [0, 10, 26, 42, 57, 71, 86, 100]
      : [0, 10, 26, 42, 56, 71, 87, 100]
  ).map((s) => Math.round((s * usable) / 100));
  const widths = stops.slice(1).map((end, i) => end - stops[i]);
  function table(rows) {
    const tight = tightTable,
      head = [
        "Invoice",
        "Debtor",
        "Creditor",
        "Status",
        "Outstanding",
        ledger || tight ? "Offset" : "Proposed offset",
        "Remaining",
      ];
    const pad = rowPad;
    function row(a) {
      let h = !a ? 40 : m ? 80 : 53,
        on = a && choose(a.id),
        j = e.indexOf(a),
        id = a ? a.id : "",
        fg = on ? pencil : ink;
      let cell = (child, i) =>
          R(head[i], widths[i], h, [child], { justify: i >= 4 ? "end" : "" }),
        values = a
          ? [
              T(id, 14, 500, fg, { mono: true }),
              T(firms[id[0]], tight ? 13 : 14, 500),
              T(firms[id[1]], tight ? 13 : 14, 500),
              status(a),
              T(fmt(a.v), 14, 500),
              T(fmt(p.x[j]), 14, 600, p.x[j] ? pencil : muted),
              T(fmt(a.v - p.x[j]), 14, 500),
            ]
          : head.map((s, i) => T(s, tight ? 12 : 13, 500, muted));
      let opts = {
        bg: on ? "#F4F6FF" : !a ? canvas : paper,
        pad,
        action: a ? "bill" + id : "",
        key: a ? "" : "Allocation columns " + inner + " " + ledger,
      };
      if (m)
        return !a
          ? null
          : C(
              "Invoice " + id,
              inner,
              h,
              [
                R(
                  "Parties",
                  inner - 2 * pad,
                  28,
                  [
                    W > 350 && T(id, 13, 500, fg, { mono: true }),
                    T(
                      firms[id[0]] + " → " + firms[id[1]],
                      W < 375 ? 12 : 13,
                      500,
                    ),
                    G(),
                    values[3],
                  ],
                  { gap: 8 },
                ),
                R(
                  "Allocation",
                  inner - 2 * pad,
                  24,
                  [
                    T(fmt(a.v) + " due", 13, 500, muted),
                    G(),
                    T(fmt(p.x[j]) + " offset", 13, 600, pencil),
                    trailingCell(true, 24),
                  ],
                  { gap: 0 },
                ),
              ],
              { ...opts, justify: "center", gap: 5 },
            );
      return R(
        id ? "Invoice " + id : "Column headings",
        inner,
        h,
        [...values.map(cell), trailingCell(!!a, h)],
        opts,
      );
    }
    let lines = [!m && row(null), ...rows.map(row)].filter(Boolean);
    return C(
      "Invoice ledger",
      inner,
      sum(lines.map((l) => l.h)) + lines.length - 1,
      lines.flatMap((a, i) => (i ? [rule(inner), a] : [a])),
      { r: 12, clip: true, stroke: line },
    );
  }
  function section(s, child) {
    return R(
      s,
      inner,
      38,
      [T(s, m ? 18 : 20, 600, ink, { level: 2 }), G(), child],
      { sectionHeading: true },
    );
  }
  function stats(items) {
    let n = items.length,
      h = m ? 76 : 88,
      cellw = inner / (m ? 2 : n),
      group = (a) =>
        R(
          "Totals",
          inner,
          h,
          a.map(([s, t]) =>
            C(s, cellw, h, [T(s, 13, 500, muted), T(t, m ? 20 : 24, 600)], {
              pad: rowPad,
              gap: 3,
              justify: "center",
            }),
          ),
        );
    return C(
      "Summary",
      inner,
      m && n > 2 ? h * 2 : h,
      m && n > 2
        ? [group(items.slice(0, 2)), group(items.slice(2))]
        : [group(items)],
      { stroke: line, r: 12, bg: canvas },
    );
  }
  function planBlock() {
    let a = panelWidth,
      pad = rowPad,
      w = a - 2 * pad,
      opts = plans.slice(0, 4);
    if (!opts.includes(p)) opts[3] = p;
    let h = m
      ? null
      : Math.max(
          v.length === 6 ? 456 : w < 330 ? 406 : 396,
          221 + opts.length * 61,
        );
    function option(z, i) {
      let selected = z === p,
        isBest = z === best,
        txt = z.ids.join(" + ") || "No action";
      return R(
        "Preview " + txt,
        w,
        53,
        [
          I(selected ? "circle-dot" : "circle", 17, selected ? blue : dim),
          T(txt, 14, 600),
          isBest && w > 260 && T("Best", 12, 600, pencil),
          G(),
          T(fmt(z.total), 14, 600, selected ? pencil : ink),
        ],
        {
          gap: 7,
          pad: 12,
          stroke: selected ? blue : line,
          bg: selected ? "#F4F6FF" : paper,
          r: 9,
          action: "pick" + z.ids.join("+"),
        },
      );
    }
    return (m ? C : R)(
      "Plan comparison",
      inner,
      h,
      [
        C(
          "Review options",
          a,
          h,
          [
            R(
              "Review limit",
              w,
              38,
              [
                T("Review limit", 16, 600),
                G(),
                seg(["0", "1", "2", "3"], k, "budget", w < 300 ? 32 : 36),
              ],
              {},
            ),
            box(1, 16),
            ...opts.flatMap((z, i) => [option(z, i), box(1, 8)]),
            box(1, 6),
            textRow(description(), w, null),
            m ? box(1, 12) : G(),
            arrow("Inspect allocations", "invoices"),
          ],
          { pad, py: panelY },
        ),
        box(m ? inner : 1, m ? 1 : h, line),
        graph(m ? inner : inner - a - 1, m ? mobileGraphHeight : h),
      ],
      { stroke: line, r: 16, clip: true },
    );
  }
  function msg(name, s, action, ic = "info", fg = muted) {
    const gap = m ? 8 : 12,
      size = m ? 14 : 16;
    const width = inner - 2 * rowPad - 19 - gap - (action ? size + gap : 0);
    return R(
      name,
      inner,
      null,
      [
        I(ic, 19, fg),
        textRow(s, width, null, 14, fg),
        action && I("chevron-right", size, fg),
      ],
      {
        pad: rowPad,
        py: m ? 12 : 16,
        gap,
        bg: fg === green ? mint : canvas,
        r: 12,
        action,
      },
    );
  }
  function paperRows(rows) {
    const h = m ? 88 : 72,
      gap = m ? 8 : 12,
      iconW = 19;
    const valWidth = m ? 76 : Math.min(235, Math.floor(inner * 0.32));
    const content =
      inner - 2 * rowPad - endSlot - valWidth - gap - (m ? 0 : iconW + gap);
    const r = rows.map(([name, sub, value, action, icon]) => {
      const label = T(name, m ? 13 : 14, 600, ink, {
        w: content,
        wrap: true,
        h: null,
      });
      const detail = textRow(sub, content, null, m ? 12 : 13);
      const record = C("Record", content, h, [label, detail], {
        gap: 3,
        justify: "center",
      });
      const amount = R(
        "Result",
        valWidth,
        h,
        [T(value, m ? 13 : 14, 600, action ? pencil : ink)],
        { justify: "end" },
      );
      return R(
        name,
        inner,
        h,
        [
          !m && I(icon || "file-text", iconW),
          !m && box(gap, 1),
          record,
          box(gap, 1),
          amount,
          trailingCell(!!action, h),
        ],
        { pad: rowPad, action },
      );
    });
    return C(
      "Records",
      inner,
      sum(r.map((a) => a.h)) + r.length - 1,
      r.flatMap((a, i) => (i ? [rule(inner), a] : [a])),
      { r: 12, clip: true, stroke: line },
    );
  }
  function balanceTable() {
    const business = stops[4],
      numeric = widths.slice(4);
    const numbers = (name, w, h, child) =>
      R(name, w, h, [child], { justify: "end" });
    const headings = ["Business", "Before", "After", "Change"];
    const rows = [];
    if (!m)
      rows.push(
        R(
          "Column headings",
          inner,
          40,
          [
            R("Business", business, 40, [
              T(headings[0], tightTable ? 12 : 13, 500, muted),
            ]),
            ...headings
              .slice(1)
              .map((s, i) =>
                numbers(
                  s,
                  numeric[i],
                  40,
                  T(s, tightTable ? 12 : 13, 500, muted),
                ),
              ),
            trailingCell(false, 40),
          ],
          { pad: rowPad, bg: canvas },
        ),
      );
    for (let [u, a, b] of p.balances) {
      const action = "firm" + u,
        delta = fmt(b - a);
      if (m) {
        const wide = inner - rowPad * 2,
          col = Math.floor((usable - 12) / 2);
        const mobileValue = (label, value) =>
          R(
            label,
            col,
            22,
            [T(label, 12, 500, muted), G(), T(fmt(value), 12, 500)],
            { gap: 4 },
          );
        rows.push(
          C(
            firms[u],
            inner,
            80,
            [
              R("Business", wide, 24, [
                T(firms[u], 14, 600),
                G(),
                T(delta + " change", 12, 600, pencil),
                trailingCell(true, 24),
              ]),
              R("Balances", usable, 22, [
                mobileValue("Before", a),
                G(),
                mobileValue("After", b),
              ]),
            ],
            { pad: rowPad, gap: 6, justify: "center", action },
          ),
        );
      } else {
        rows.push(
          R(
            firms[u],
            inner,
            53,
            [
              R(
                "Business",
                business,
                53,
                [I(mark[u], 19), T(firms[u], 14, 600)],
                { gap: 12 },
              ),
              numbers("Before", numeric[0], 53, T(fmt(a), 14, 500)),
              numbers("After", numeric[1], 53, T(fmt(b), 14, 500)),
              numbers("Change", numeric[2], 53, T(delta, 14, 600, pencil)),
              trailingCell(true, 53),
            ],
            { pad: rowPad, action },
          ),
        );
      }
    }
    return C(
      "Balance table",
      inner,
      sum(rows.map((a) => a.h)) + rows.length - 1,
      rows.flatMap((a, i) => (i ? [rule(inner), a] : [a])),
      { r: 12, clip: true, stroke: line },
    );
  }
  // Keep the heading and its content together, with more room between sections.
  const layout = [];
  function add(item, space) {
    const last = layout.at(-1);
    if (last) {
      const gap =
        space ??
        (item.sectionHeading
          ? m
            ? 20
            : 24
          : last.sectionHeading
            ? m
              ? 10
              : 12
            : 16);
      if (gap) layout.push(box(1, gap));
    }
    layout.push(item);
  }
  if (m)
    add(
      R("Mobile header", inner, 48, [
        brand(),
        G(),
        B("", "menu", "menu", "normal", {
          name: "Open navigation",
          w: 42,
          h: 42,
          pad: 0,
        }),
      ]),
    );
  add(title(), 16);
  let summary = () =>
    stats([
      ["Current offset", fmt(base.total)],
      ["Proposed offset", fmt(total)],
      ["Additional offset", "+" + fmt(gain)],
      ["Remaining", fmt(left)],
    ]);
  if (overview) {
    add(hero(), 20);
    add(
      msg(
        "Clearing round",
        "Open monthly clearing round · Reconcile a credit note and verify the revised plan.",
        "round",
        "route",
        pencil,
      ),
      12,
    );
    add(section("Validation", arrow("View evidence", "proof")));
    add(section("Invoice allocations", arrow("View ledger", "invoices")));
    add(table(e));
    add(
      R(
        "Totals",
        inner,
        32,
        [
          T("Remaining", 14, 500, muted),
          T(fmt(left), 14, 600),
          G(),
          arrow("Verify plan", "verify"),
        ],
        { gap: 10 },
      ),
      12,
    );
    add(
      msg(
        "Assumptions",
        "Simulation only. Offsets reduce gross obligations and leave net positions unchanged. No money moves.",
        "assume",
      ),
    );
  }
  if (plan) {
    add(planBlock(), 20);
    add(summary());
    if (plans.length > 4) {
      add(section("All review options", null));
      add(
        paperRows(
          plans.map((o) => [
            o.ids.join(" + ") || "No action",
            o === best ? "Best plan" : o === p ? "Selected" : "Preview",
            fmt(o.total),
            "pick" + o.ids.join("+"),
            "route",
          ]),
        ),
      );
    }
    add(section("Review budgets", arrow("Verify plan", "verify")));
    add(
      paperRows(
        [0, 1, 2, 3].map((j) => {
          let b = rank(e, j)[0];
          return [
            j + " review" + (j === 1 ? "" : "s"),
            b.ids.join(" + ") || "No action",
            fmt(b.total),
            "budget" + j,
            "route",
          ];
        }),
      ),
    );
  }
  if (net) {
    let network = graph(inner, 510);
    add(
      R("Network detail", inner, network.h, [network], {
        clip: true,
        stroke: line,
        r: 16,
      }),
      20,
    );
    add(
      msg(
        "Direction",
        "Arrows run from debtor to creditor. Select a business or an amount for details.",
        "assume",
      ),
    );
    add(section("Invoice allocations", arrow("View ledger", "invoices")));
    add(table(e));
  }
  if (ledger) {
    add(
      msg(
        "Round",
        "Reconcile invoices in a clearing round",
        "round",
        "route",
        pencil,
      ),
    );
    add(section("Edit any invoice", arrow("Import CSV", "importCSV")), 16);
    if (S.custom)
      add(
        section(
          "Edited draft",
          arrow(idx === 5 ? "Reset sample" : "Restore original", "restoreSeed"),
        ),
      );
    add(
      stats([
        ["Outstanding", fmt(gross)],
        ["Eligible", fmt(gross - disputed)],
        ["Disputed", fmt(disputed)],
        ["Remaining", fmt(left)],
      ]),
      20,
    );
    add(
      section(
        m ? "Filter" : "Invoice status",
        seg(["All", "Eligible", "Disputed"], filter, "filter", m ? 68 : 82),
      ),
    );
    let rows = e.filter((a) => filter === 0 || a.d === (filter === 2));
    add(
      rows.length
        ? table(rows)
        : msg(
            "Empty",
            "No invoices match this status. Show all invoices.",
            "filter0",
          ),
    );
    add(
      msg(
        "Selection",
        "Selected invoices are disputed. The plan assumes their disputes are resolved.",
        "planner",
        "circle-check",
        pencil,
      ),
    );
    add(section("Proposed offset", arrow("Compare plans", "planner")));
    add(summary());
  }
  if (page === "lab") {
    add(
      msg(
        "Draft",
        "Test any combination of disputes here. The saved network stays unchanged.",
        "assume",
      ),
      20,
    );
    add(section("Simulate resolution", arrow("See best plan", "planner")));
    if (!e.some((a) => a.d))
      add(
        msg(
          "Eligible",
          "No disputes. Edit an invoice to simulate one.",
          "invoices",
        ),
      );
    else
      add(
        paperRows(
          e
            .filter((a) => a.d)
            .map((a) => [
              a.id + " · " + fmt(a.v),
              firms[a.id[0]] + " → " + firms[a.id[1]],
              choose(a.id) ? "Remove" : "Resolve",
              "lab" + a.id,
              choose(a.id) ? "circle-check" : "circle",
            ]),
        ),
      );
    add(summary());
    let joint = gain - sum(lab.map((id) => solve(e, [id]).total - base.total));
    if (lab.length > 1)
      add(
        msg(
          "Joint effect",
          joint < 0
            ? "The loops compete for invoice capacity. The combined gain is " +
                fmt(-joint) +
                " below the sum of separate gains."
            : joint
              ? "Resolving these disputes together adds " +
                fmt(joint) +
                " beyond their separate gains."
              : "These individual gains add up exactly.",
          "assume",
        ),
      );
    add(section("Draft allocations", null));
    add(table(e));
  }
  if (page === "verify") {
    add(section("Validation", arrow("View evidence", "proof")));
    add(
      msg(
        "Round",
        "Monthly clearing round · Check revisions and download a certificate.",
        "round",
        "shield-check",
        pencil,
      ),
    );
    let ok = p.verified && p.ids.length <= k;
    add(
      msg(
        "Check status",
        ok
          ? "Allocation checks passed. Every business keeps the same net position."
          : "The plan needs review. Return to the planner to choose a feasible set.",
        "planner",
        ok ? "shield-check" : "triangle-alert",
        ok ? green : amber,
      ),
      20,
    );
    add(summary());
    add(
      section(
        W < 380 ? "Net positions" : "Net position by business",
        arrow("See invoices", "invoices"),
      ),
    );
    add(balanceTable());
    add(section("Calculation checks", arrow("Methodology", "assume")));
    add(
      paperRows([
        [
          "Invoice capacity",
          "Each offset is within the eligible balance.",
          p.verified ? "Passed" : "Check",
          "",
          "list-checks",
        ],
        [
          "Review limit",
          p.ids.length +
            " of " +
            k +
            (k === 1 ? " review used" : " reviews used"),
          p.ids.length <= k ? "Passed" : "Check",
          "",
          "route",
        ],
        [
          "Best feasible offset",
          plans.length +
            " sets checked. Best result is " +
            fmt(best.total) +
            ".",
          best.total === total ? "Best plan" : "Alternative",
          "planner",
          "git-compare",
        ],
      ]),
    );
  }
  if (page === "scenarios") {
    add(msg("Storage", storageText(), "settings", "hard-drive"), 20);
    add(section("Saved scenarios", null));
    add(
      saved.length
        ? paperRows(
            saved.map((s, i) => [
              cases[s.idx][0] + " · " + (s.ids.join(" + ") || "No reviews"),
              s.time,
              fmt(s.total),
              "open" + i,
              "bookmark",
            ]),
          )
        : C(
            "Empty library",
            inner,
            m ? 232 : 260,
            [
              I("bookmark", 28, blue),
              T("No saved scenarios", 16, 600),
              T(
                "Save a plan to revisit its invoice allocations.",
                m ? 13 : 14,
                400,
                muted,
              ),
              B("Save scenario", "save", "bookmark-plus", "main"),
            ],
            { ...center, gap: 12, bg: canvas, r: 12 },
          ),
    );
    add(section("Sample networks", arrow("All examples", "samples")));
    add(
      paperRows(
        cases
          .slice(0, 4)
          .map(([n], i) => [
            n,
            data(i).length + " invoices",
            fmt(sum(data(i).map((a) => a.v))),
            "case" + i,
            "box",
          ]),
      ),
    );
  }
  // Natural height lets messages, recommendations and stacked panels wrap freely.
  return R(
    routeNames[page],
    W,
    null,
    [
      !m && nav(),
      !m && box(1, null, line),
      C("Main", W - side, null, layout, {
        pad: space,
        py: m ? 10 : 32,
        pb: m ? 32 : 40,
      }),
    ],
    { bg: paper, align: "stretch" },
  );
}
function networkArt(invoices, result, view, width, height, full) {
  if (S.idx === 5) return importedArt(invoices, result, view);
  const selected = new Set(result.ids);
  function text(x, y, str, size, weight, color = ink) {
    return (
      '<text x="' +
      x +
      '" y="' +
      y +
      '" text-anchor="middle" font-weight="' +
      weight +
      '" font-size="' +
      size +
      '" fill="' +
      color +
      '">' +
      str +
      "</text>"
    );
  }
  const phone = width < 505 && (height - 100) / width > 0.69,
    narrow = width < 610,
    six = invoices.length === 6,
    three = invoices.length === 3;
  const compactSix = six && !full;
  const w = phone ? 440 : narrow ? 720 : 880,
    h = compactSix ? (phone ? 380 : 400) : phone ? 450 : narrow ? 456 : 502,
    c = w / 2,
    v = three ? h - (phone ? 94 : 107) : h / 2,
    x = phone ? (six ? 99 : 90) : narrow ? 147 : 162,
    t = phone ? 63 : 73;
  const points = { A: [x, v], B: [c, t], C: [w - x, v] };
  if (!three) points.D = [c, h - t];
  const symbols = Object.fromEntries(
    Object.entries(mark).map(([id, key]) => [
      id,
      svgString(I(key, 24, "#153eeb", 2)),
    ]),
  );
  const ext = six ? 188 : 0;
  // Keep labels legible when the chart scales down inside a summary card.
  const viewport = document.documentElement.clientWidth,
    smallScreen = viewport <= 515;
  const header = viewport < 760 ? 56 : 60,
    legend = full || viewport < 760 ? 46 : 56;
  const plotW = width - (smallScreen ? 6 : 24),
    plotH = height - header - legend - (smallScreen ? 6 : 16);
  const scale = Math.min(plotW / w, plotH / (h + ext));
  const labelSize = Math.max(phone ? 16 : 20, Math.ceil(12 / scale));
  const noteSize = Math.max(phone ? 14 : 16, Math.ceil(12 / scale));
  const splitNames =
    phone || x + (plotW / scale - w) / 2 < 42 + labelSize * 5.7;
  let art =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' +
    w +
    " " +
    (h + ext) +
    '" aria-label="' +
    invoices.length +
    ' invoices"><defs><filter id="lift" x="-80%" y="-80%" width="260%" height="260%"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#142d70" flood-opacity=".14"/></filter>';
  for (let [id, a, b] of [
    ["b", "#123df4", "#6c92ff"],
    ["a", "#e37113", "#ffb44f"],
  ])
    art +=
      '<linearGradient id="' +
      id +
      '" x1="0" x2="1" y1="0" y2="0"><stop stop-color="' +
      a +
      '"/><stop offset=".32" stop-color="' +
      b +
      '"/><stop offset=".56" stop-color="' +
      a +
      '"/><stop offset=".8" stop-color="' +
      b +
      '"/><stop offset="1" stop-color="' +
      a +
      '"/></linearGradient>';
  art += "</defs>";
  invoices.forEach(({ id, d, v: amt }, j) => {
    if (id === "EF" || id === "FE") return;
    let blocked = d && !selected.has(id),
      n = [amt, result.x[j], amt - result.x[j]][view],
      clr = blocked ? invoiceColors.blocked : invoiceColors.active,
      stroke = blocked ? "a" : "b",
      center = id === "CA",
      flip = id === "BC" || id === "CD",
      lower = id === "CD" || id === "DA",
      reverse = id === "BC" || id === "DA",
      bh = v - t,
      bw = c - x;
    function P(u, z) {
      return [x + (flip ? 2 - u : u) * bw, v + (lower ? 1 : -1) * z * bh];
    }
    function path(a, b) {
      let pts = center
        ? [
            [w - x, v],
            [c + bw * 0.38, v + a * 55],
            [c + bw * 0.28, v + b * 53],
            [c, v + b * 18],
            [c - bw * 0.33, v - b * 49],
            [c - bw * 0.45, v - a * 65],
            [x, v],
          ]
        : [
            P(0, 0),
            P(0.19 + a * 0.12, 0.45 + b * 0.33),
            P(0.28 + a * 0.06, 0.48 - b * 0.09),
            P(0.51 + a * 0.025, 0.625 + b * 0.14),
            P(0.71 - b * 0.06, 0.74 + b * 0.31),
            P(0.82 - a * 0.13, 1 + a * 0.12),
            P(1, 1),
          ];
      if (reverse) pts.reverse();
      return (
        "M" +
        pts
          .map((p) => p.map((q) => q.toFixed(2)).join(" "))
          .join(" ")
          .replace(/^([^ ]+ [^ ]+) /, "$1 C")
      );
    }
    let desc =
      firms[id[0]] +
      " owes " +
      firms[id[1]] +
      " " +
      fmt(amt) +
      (blocked ? " · Disputed" : "");
    art +=
      '<g class="route" data-key="' +
      id +
      '" role="button" aria-label="' +
      desc +
      '" tabindex="0"><title>' +
      desc +
      "</title>";
    let spine = path(0, 0),
      k = phone ? 0.56 : narrow ? 0.71 : 0.89;
    art +=
      '<path d="' +
      spine +
      '" stroke="transparent" stroke-width="42" fill="none"/><g pointer-events="none" fill="none" stroke="url(#' +
      stroke +
      ')" opacity="' +
      (n ? 1 : 0.17) +
      '">';
    for (let i = 0; i <= 55; i++) {
      let q = (i / 55) * 2 - 1;
      art +=
        '<path d="' +
        path(k * q, k * Math.sin(q * 2.28 + 0.49)) +
        '" stroke-width="1.18" opacity=".45"/><path d="' +
        path(-q * k * 0.7, q * k * 1.07) +
        '" stroke-width="1" opacity=".39"/>';
    }
    art +=
      '</g><path d="' +
      spine +
      '" fill="none" stroke="' +
      clr +
      '" opacity="' +
      (n ? 0.83 : 0.22) +
      '" stroke-width="2" ' +
      (blocked ? 'stroke-dasharray="6 6"' : "") +
      "/>";
    const [ax, ay] = center ? [c, v] : P(0.51, 0.625),
      angle = center
        ? 180
        : (Math.atan2(
            (lower ? 1 : -1) * (reverse ? -1 : 1) * bh * 0.5,
            (flip ? -1 : 1) * (reverse ? -1 : 1) * bw,
          ) *
            180) /
          Math.PI;
    art +=
      '<g transform="translate(' +
      ax +
      " " +
      ay +
      ") rotate(" +
      angle +
      ')"><circle class="circle" r="' +
      (phone ? 13 : 15) +
      '" fill="' +
      clr +
      '" stroke="#fff" stroke-width="2.5"/><path d="M-6 0H6M1 -5L6 0L1 5" stroke="white" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2"/></g>';
    let [lx, ly] = center
        ? [c, v - (phone ? 63 : 76)]
        : P(
            phone ? (six ? -0.12 : 0.02) : six ? 0.16 : 0.24,
            phone && !six ? 0.9 : 1,
          ),
      sz = labelSize;
    art += text(lx, ly + 5, fmt(n), sz, 600, ink);
    if (blocked)
      art += text(
        lx,
        ly + (labelSize + 7),
        "Disputed",
        noteSize,
        600,
        invoiceColors.blockedText,
      );
    art += "</g>";
  });
  for (let [key, [a, b]] of Object.entries(points)) {
    let r = phone ? 21 : 27;
    art +=
      '<g class="company" tabindex="0" role="button" data-firm="' +
      key +
      '" aria-label="Inspect ' +
      firms[key] +
      '"><g transform="translate(' +
      a +
      " " +
      b +
      ')" color="#153eeb"><circle r="' +
      r +
      '" fill="#fff" stroke="#e0e6f4" filter="url(#lift)"/><g transform="translate(-12 -12)">' +
      symbols[key] +
      "</g></g>";
    if (key === "A" || key === "C") {
      let side = splitNames
          ? phone
            ? six
              ? 39
              : 35
            : 65
          : x - 40 - labelSize * 2.65,
        xx = key === "A" ? side : w - side;
      art += splitNames
        ? firms[key]
            .split(" ")
            .map((z, i) =>
              text(xx, b - 3 + (labelSize + 1) * i, z, labelSize, 700),
            )
            .join("")
        : text(xx, b + 7, firms[key], labelSize, 700);
    } else
      art += text(
        a,
        b + (key === "B" ? -r - 14 : r + (phone ? 24 : 30)),
        firms[key],
        labelSize,
        700,
      );
    art += "</g>";
  }

  if (six) {
    let y = h + 95,
      L = phone ? 110 : x,
      H = w - L;
    art += '<path d="M24 ' + (h + 6) + "H" + (w - 24) + '" stroke="#e5e9f4"/>';
    for (let [key, xx] of [
      ["E", L],
      ["F", H],
    ]) {
      let name = key === "E" ? (phone ? 40 : L - 81) : phone ? w - 40 : H + 81;
      art +=
        '<g class="company" tabindex="0" role="button" data-firm="' +
        key +
        '" aria-label="Inspect ' +
        firms[key] +
        '"><circle cx="' +
        xx +
        '" cy="' +
        y +
        '" r="22" fill="white" filter="url(#lift)"/><g transform="translate(' +
        (xx - 12) +
        " " +
        (y - 12) +
        ')">' +
        symbols[key] +
        "</g>" +
        firms[key]
          .split(" ")
          .map((s, i) =>
            text(name, y - 3 + (labelSize + 1) * i, s, labelSize, 700),
          )
          .join("") +
        "</g>";
    }
    for (let j of [4, 5]) {
      let { id, v: amt, d } = invoices[j],
        unresolved = d && !selected.has(id),
        sg = j === 4 ? -1 : 1,
        clr = unresolved ? invoiceColors.blocked : invoiceColors.active,
        a = [amt, result.x[j], amt - result.x[j]][view];
      let path = (dy) =>
        "M" +
        (j === 4 ? L + 16 : H - 16) +
        " " +
        (y + sg * 15) +
        " Q" +
        c +
        " " +
        (y + sg * (56 + dy)) +
        " " +
        (j === 4 ? H - 16 : L + 16) +
        " " +
        (y + sg * 15);
      art +=
        '<g class="route" tabindex="0" role="button" data-key="' +
        id +
        '" aria-label="' +
        firms[id[0]] +
        " owes " +
        firms[id[1]] +
        " " +
        fmt(amt) +
        '"><path d="' +
        path(0) +
        '" fill="none" stroke="transparent" stroke-width="40"/>';
      for (let k = -17; k <= 17; k++)
        art +=
          '<path d="' +
          path(k * 1.6) +
          '" fill="none" stroke="' +
          clr +
          '" stroke-width="1.4" opacity="' +
          (a ? 0.2 : 0.04) +
          '"/>';
      art +=
        '<path d="' +
        path(0) +
        '" fill="none" stroke="' +
        clr +
        '" stroke-width="2" ' +
        (unresolved ? 'stroke-dasharray="6 6"' : "") +
        '/><g transform="translate(' +
        c +
        " " +
        (y + sg * 35.5) +
        ") rotate(" +
        (j === 4 ? 0 : 180) +
        ')"><circle class="circle" r="14" stroke="white" stroke-width="2" fill="' +
        clr +
        '"/><path d="M-6 0H6M1 -5L6 0L1 5" stroke="white" stroke-width="2.2" fill="none"/></g>' +
        text(
          c,
          y + sg * 69 + 6,
          fmt(a) + (unresolved ? " · Disputed" : ""),
          labelSize,
          600,
          unresolved ? invoiceColors.blockedText : ink,
        ) +
        "</g>";
    }
  }
  return art + "</svg>";
}
function renderNetwork({
  invoices,
  result,
  mode,
  w,
  inset,
  chartH,
  chartW,
  full,
  stack,
  gross,
  idx,
}) {
  let host = document.createElement("div"),
    left = gross - result.total;
  host.className =
    "invoiceMap" +
    (full ? " expandedMap" : "") +
    (stack ? " stackedMap" : "") +
    (chartW < 518 ? " tightMap" : "");
  host.style.cssText =
    "width:" +
    w +
    "px;--inset:" +
    inset +
    "px;--cw:" +
    chartW +
    "px;--ch:" +
    chartH +
    "px";
  const icon = (name, size = 16) =>
    svgString(I(name, size, "currentColor", 1.85));
  let filters = ["Original", "Offset", "Remaining"]
    .map(
      (s, i) =>
        '<button data-act="mode' +
        i +
        '" aria-pressed="' +
        (mode === i) +
        '">' +
        s +
        "</button>",
    )
    .join("");
  let detail = "",
    choices = invoices.filter((a) => a.d).reverse();
  if (full) {
    let more =
      !S.custom && idx === 0
        ? [
            "Both return paths are blocked. Resolving either dispute closes a loop.",
            "Both loops share two invoices. Resolving both adds ₹60,000 over resolving DA alone.",
            "Daya’s invoice closes a four-business loop. Each invoice offsets ₹80,000.",
            "Three businesses can each offset ₹1,00,000. Daya’s invoice is still disputed.",
          ][
            !result.ids.length
              ? 0
              : result.ids.length > 1
                ? 1
                : result.ids.includes("DA")
                  ? 2
                  : 3
          ]
        : result.total
          ? result.x.filter(Boolean).length +
            " invoices can be offset. No money changes hands."
          : "A complete loop of eligible invoices is needed for an offset.";
    detail =
      '<aside><div class="mapChoices"><div class="mapRow"><strong>Resolve a dispute</strong><button data-act="resetNetwork" aria-label="Reset all disputes" title="Reset all disputes">' +
      icon("rotate-ccw") +
      "</button></div><p>Simulate a resolution to see how much the network could offset.</p>" +
      choices
        .map(
          ({ id, v }) =>
            '<button role="switch" class="mapSwitch" data-act="review' +
            id +
            '" aria-checked="' +
            result.ids.includes(id) +
            '"><span>' +
            firms[id[0]] +
            " → " +
            firms[id[1]] +
            "<small>" +
            fmt(v) +
            " &nbsp;·&nbsp; " +
            id +
            "</small></span><i></i></button>",
        )
        .join("") +
      '</div><div class="mapResult" aria-live="polite">Total offset<strong>' +
      fmt(result.total) +
      '</strong><div class="capacity"><div style="width:' +
      (result.total / gross) * 100 +
      '%"></div></div>' +
      [
        ["Outstanding", fmt(gross)],
        ["Remaining", fmt(left)],
        ["Net positions", "Unchanged"],
      ]
        .map(([s, v]) => '<div class="mapRow">' + s + "<b>" + v + "</b></div>")
        .join("") +
      "<p>" +
      icon("info", 15) +
      more +
      "</p></div></aside>";
  }
  host.innerHTML =
    '<section><div class="mapHead">' +
    (chartW >= 518 ? "<b>Invoice network</b>" : "") +
    '<div role="group" aria-label="Shown amounts">' +
    filters +
    "</div>" +
    (!full
      ? '<button title="Expand network" aria-label="Expand network" data-act="network">' +
        icon("maximize-2") +
        "</button>"
      : "") +
    '</div><div class="ribbonPlot">' +
    networkArt(invoices, result, mode, chartW, chartH, full) +
    '</div><div class="mapKey"><span>Eligible</span><span>Disputed</span>' +
    (chartW > 605 ? "<small>Select an arrow to trace an invoice</small>" : "") +
    "</div></section>" +
    detail;
  host
    .querySelectorAll("button[data-act]")
    .forEach((b) => (b.onclick = () => go(b.dataset.act)));
  const lines = [...host.querySelectorAll(".route")],
    legend = host.querySelector(".mapKey"),
    ordinary = legend.innerHTML;
  function highlight(id) {
    lines.forEach((a) =>
      a.classList.toggle("mutedEdge", !!id && a.dataset.key !== id),
    );
    let i = invoices.findIndex((a) => a.id === id);
    if (i < 0) {
      legend.innerHTML = ordinary;
      return;
    }
    let inv = invoices[i];
    legend.textContent =
      firms[id[0]] +
      " owes " +
      firms[id[1]] +
      " " +
      fmt(inv.v) +
      (chartW > 548
        ? " · " +
          fmt(result.x[i]) +
          " offset · " +
          fmt(inv.v - result.x[i]) +
          " remaining"
        : "");
  }
  for (let a of [...lines, ...host.querySelectorAll(".company")]) {
    let id = a.dataset.key;
    a.onclick = () => go(id ? "bill" + id : "firm" + a.dataset.firm);
    a.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        a.onclick();
      }
    };
    if (id) {
      a.onmouseenter = a.onfocus = () => highlight(id);
      a.onmouseleave = a.onblur = () => highlight("");
    }
  }
  return host;
}

function miniNetwork(i) {
  const [points, edges] = [
    [
      [
        [32, 65],
        [108, 14],
        [184, 65],
        [108, 116],
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [2, 0],
      ],
    ],
    [
      [
        [36, 102],
        [108, 20],
        [180, 102],
      ],
      [
        [0, 1],
        [1, 2],
        [2, 0],
      ],
    ],
    [
      [
        [18, 65],
        [71, 16],
        [124, 65],
        [71, 114],
        [166, 30],
        [199, 98],
      ],
      [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [4, 5, 16],
        [5, 4, 16],
      ],
    ],
    [
      [
        [44, 65],
        [172, 65],
        [108, 111],
        [108, 19],
      ],
      [
        [0, 3],
        [3, 1],
        [1, 0],
        [1, 2],
        [2, 0],
      ],
    ],
  ][i];
  let id = "mesh" + i;
  let svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 216 130" aria-hidden="true"><defs><linearGradient id="' +
    id +
    '" x1="0" y1="0" x2="1" y2=".25"><stop stop-color="#1436f4"/><stop offset=".5" stop-color="#92a6ff"/><stop offset="1" stop-color="#1236f5"/></linearGradient></defs>';
  for (let [a, b, r = 0] of edges) {
    let [x, y] = points[a],
      [X, Y] = points[b],
      dx = X - x,
      dy = Y - y,
      d = Math.hypot(dx, dy);
    for (let j = 0; j < 27; j++) {
      let q = j / 26,
        s = (q - 0.5) * 46,
        t = Math.sin(q * Math.PI) * 20 - 13;
      let p = (u, v) =>
        [x + dx * u - (dy * v) / d, y + dy * u + (dx * v) / d]
          .map((z) => z.toFixed(2))
          .join(" ");
      svg +=
        '<path d="M' +
        x +
        " " +
        y +
        " C" +
        p(0.3, s + r) +
        " " +
        p(0.7, t + r) +
        " " +
        X +
        " " +
        Y +
        '" stroke="url(#' +
        id +
        ')" stroke-width=".95" stroke-opacity=".54" fill="none"/>';
    }
  }
  return (
    svg +
    points
      .map(
        ([x, y]) =>
          '<circle cx="' +
          x +
          '" cy="' +
          y +
          '" r="4.4" stroke="white" stroke-width="2.5" fill="#1236f5"/>',
      )
      .join("") +
    "</svg>"
  );
}
function landing(w, h) {
  const shell = document.createElement("main");
  shell.className = "landing";
  shell.id = "main";
  shell.tabIndex = -1;
  const done = !!S.k,
    e = data(4),
    plan = rank(e, done ? 1 : 0)[0],
    gross = sum(e.map((x) => x.v)),
    total = plan.total;
  const icon = (name, size = 17) =>
    svgString(I(name, size, "currentColor", 1.85));
  const button = (a, s, k = "textlink", ic = "") =>
    '<button class="' +
    k +
    '" data-act="' +
    a +
    '">' +
    s +
    (ic ? icon(ic) : "") +
    "</button>";
  const logo = () =>
    button("home", svgString(brandGraphic(w <= 590 ? 23 : 29)), "identity");
  const workspace = () =>
    button("overview", "Open workspace", "primary", "arrow-up-right");
  const nav = [
    ["jumpSteps", "How it works"],
    ["jumpCases", "Examples"],
    ["jumpMath", "Methodology"],
    ["jumpFAQ", "Q&A"],
    ["help", "Help"],
  ];
  const stats = [
    ["Outstanding", fmt(gross)],
    [
      done ? "Remaining" : "Potential offset",
      fmt(done ? gross - total : gross),
    ],
    ["Net positions", "Unchanged"],
  ];
  const arrow = icon("arrow-right", 16),
    check = icon("circle-check", 16);
  const steps = [
    ["Enter invoices", "See who owes whom and how much."],
    ["Check eligibility", "Identify the disputes that block an offset."],
    ["Find loops", "Trace the arrows back to the first business."],
    ["Optimise offsets", "Test how two loops share the same invoice."],
    ["Choose reviews", "Compare plans within your review limit."],
    ["Verify balances", "Check each allocation and net position."],
  ];
  const samples = [
    [
      1,
      "Can a smaller invoice unlock more?",
      "Reviewing DA offsets ₹20,000 more than reviewing CA because the smaller invoice completes a longer loop.",
    ],
    [
      2,
      "What if neither review works alone?",
      "BC and CA need to be resolved together. Either dispute on its own keeps the loop open.",
    ],
    [
      3,
      "Does the best review change?",
      "FE wins with one review. With three, resolving BC, CD and DA instead closes a larger loop.",
    ],
    [
      2,
      "How far can two reviews go?",
      "Resolving CA and DA leaves just ₹1,00,000 of the original ₹14,00,000 outstanding.",
    ],
  ];
  const questions = [
    [
      "Is this debt forgiveness?",
      "No. Each business reduces its payables and receivables by the same amount. Its net position stays the same.",
    ],
    [
      "What happens to disputed invoices?",
      "They still count toward the amount owed. They become eligible for an offset only when you simulate a successful resolution.",
    ],
    [
      "Why can’t I add individual review gains?",
      "Two loops can use the same invoice. Together they can only offset up to its outstanding amount.",
    ],
    ["What does guest mode store?", storageText()],
    [
      "Can I reproduce a result?",
      "Yes. Reopen a saved plan or use the same example and review limit. Verification shows each allocation and the balances before and after.",
    ],
  ];
  const open = S.faq ?? 0;
  const shared = data(0),
    cheap = solve(shared, ["CA"]).total,
    exact = solve(shared, ["CA", "DA"]).total;
  const sections = [
    ["Explore", ["about", "About"], ...nav.slice(0, 4)],
    [
      "Support & trust",
      ["help", "Help"],
      ["privacy", "Privacy"],
      ["terms", "Terms"],
      ["access", "Accessibility"],
      ["settings", "Data controls"],
    ],
    [
      "References",
      ["paper1", "Payment networks"],
      ["paper2", "Obligation clearing"],
    ],
  ];
  const cw = Math.min(
      1320,
      w - (w < 600 ? 40 : w < 980 ? 64 : Math.min(120, Math.round(w * 0.08))),
    ),
    stack = w < 780;
  const rw = stack
      ? Math.min(cw, 490)
      : Math.min(
          Math.floor(cw * 0.565),
          Math.max(635, Math.min(712, Math.floor(h * 0.9))),
        ),
    gh = Math.round(rw * 0.68) + (rw < 550 ? 54 : 34);
  shell.style.setProperty("--pageW", cw + "px");
  shell.style.setProperty("--graphW", rw + "px");
  shell.innerHTML = `
 <header>${logo()}<nav aria-label="Page sections">${nav.map(([a, t]) => button(a, t, "navlink")).join("")}</nav>${workspace()}<button class="mobilemenu" data-act="sections" aria-label="Page sections">${icon("menu", 21)}</button></header>
 <section class="intro">
 <div><h1>Which invoice<br>should you<br>resolve first?</h1>
 <p>See how resolving one dispute can reduce what three businesses owe.</p>
 <div class="actions">${button("demo", done ? "Reset demo" : "Resolve CA", "primary", done ? "rotate-ccw" : "arrow-right")}${button("jumpDemo detail", "View invoices", "secondary", "arrow-down")}</div></div>
 <div class="silkplot"></div>
 </section>
 <dl class="stats">${stats.map(([label, value]) => "<div><dt>" + label + "</dt><dd>" + value + "</dd></div>").join("")}</dl>
 <section class="band split" data-section="Demo detail">
 <div><h2>What changes when you resolve CA?</h2><p>Each business owes the next ₹1,00,000. A dispute between Cedar Tools and Aster Parts blocks all three offsets.</p>
 <div class="switch" aria-label="Invoice comparison" role="group">${["Before", "After resolving CA"].map((t, i) => '<button data-act="setDemo' + i + '" aria-pressed="' + (done === !!i) + '">' + t + "</button>").join("")}</div></div>
 <div class="ledger">
 <div class="entry legend"><span>Invoice</span><span>Status</span><span>Outstanding</span><span>Offset</span><span></span></div>
 ${e.map(({ id, v }, i) => `<button class="entry" data-act="bill${id}"><span>${firms[id[0]]} ${icon("arrow-right", 14)} ${firms[id[1]]}</span><span class="${i === 2 ? (done ? "ok" : "disputed") : ""}">${id} · ${i === 2 ? (done ? "Resolved" : "Disputed") : "Eligible"}</span><span>${fmt(v)}</span><span>${fmt(plan.x[i])}</span>${icon("chevron-right", 15)}</button>`).join("")}
 <div class="entry balance"><strong>Total</strong><span></span><strong>${fmt(gross)}</strong><strong>${fmt(total)}</strong><span></span></div>
 <p class="explain">${done ? "₹0 remains outstanding. Each business offsets ₹1,00,000 in both directions." : "₹3,00,000 remains outstanding until CA is resolved."} Net positions stay unchanged.</p>
 <div class="actions">${button(done ? "replay" : "demo", done ? "Reset demo" : "Resolve CA", "textlink", done ? "rotate-ccw" : "arrow-right")}${button("explore", "Explore this network", "textlink", "arrow-up-right")}</div></div>
 </section>
 <section class="band split" data-section="Steps">
 <div><h2>From invoices to a review plan</h2><p>A business waiting to get paid can struggle to pay its own suppliers. The largest invoice might only be part of the problem.</p><p>Follow the Shared Capacity example to see which review reduces the most debt.</p></div>
 <div class="steps">${steps.map(([title, copy], i) => `<button data-act="step${i}"><span class="num">0${i + 1}</span><strong>${title}</strong><span class="desc">${copy}</span>${icon("arrow-up-right", 18)}</button>`).join("")}</div></section>
 <section class="band" data-section="Cases">
 <h2>Four networks. Different review decisions.</h2>
 <p>Open an example to change the review limit and compare the results.</p>
 <div class="examples">${samples.map(([k, q, desc], i) => `<button data-act="sample${i}"><span class="diagram">${miniNetwork(i)}</span><strong>${cases[i][0]}${icon("arrow-up-right", 17)}</strong><span class="figure">${fmt(rank(data(i), k)[0].total)}</span><span class="caption">Offset with ${k} review${k === 1 ? "" : "s"}</span><span class="question">${q}</span><span class="desc">${desc}</span></button>`).join("")}</div>
 </section>
 <section class="band split" data-section="Math">
 <div><h2>The first loop isn’t always the best plan</h2><p>In Shared Capacity, the shortest loop uses all of AB and BC. Splitting those invoices across two loops offsets more.</p>${button("assume", "Read the methodology", "textlink", "arrow-right")}</div>
 <div class="compare">${[
   ["Shortest loop first", cheap],
   ["Best allocation", exact],
 ]
   .map(
     ([s, value]) =>
       `<div class="bar"><div>${s}<strong>${fmt(value)}</strong></div><div class="track"><div style="width:${(value / exact) * 100}%"></div></div></div>`,
   )
   .join("")}
 <p><b>${fmt(exact - cheap)} more</b> can be offset by allocating ₹80,000 to the longer loop and ₹20,000 to the shorter one.</p>${button("sample4", "Reproduce the result", "textlink", "arrow-right")}</div></section>
 <section class="band split" data-section="FAQ"><div><h2>A few useful answers</h2><p>These examples use fictional INR invoices. No money moves and no profit is created.</p>${button("help", "How offsets work", "textlink", "arrow-right")}</div>
 <div class="answers">${questions.map(([q, ans], i) => `<div><button aria-expanded="${open === i}" aria-controls="answer${i}" data-act="faq${i}">${q}${icon(open === i ? "minus" : "plus", 18)}</button><p id="answer${i}" ${open === i ? "" : "hidden"}>${ans}</p></div>`).join("")}</div></section>
 <section class="band invite"><div><h2>Make the next review count.</h2><p>Try Shared Capacity in a guest workspace. Explore with fictional invoices.</p></div><div class="actions">${button("again", "Try the demo", "secondary", "arrow-up")}${workspace()}</div></section>
 <footer><div>${logo()}<p>An invoice offset simulator for small business networks.</p></div>${sections.map(([title, ...items]) => "<div><strong>" + title + "</strong>" + items.map(([a, s]) => button(a, s, "navlink", a.startsWith("paper") ? "arrow-up-right" : "")).join("") + "</div>").join("")}</footer>
 <div class="fineprint">Simulation only. CIRCUIT cannot transfer money, collect debts or update real ledgers.</div>`;
  shell.querySelector(".silkplot").append(render(ribbon(rw, gh, total)));
  shell
    .querySelectorAll("button[data-act]:not(.frame)")
    .forEach((el) => (el.onclick = () => go(el.dataset.act)));
  return shell;
}

const root = document.querySelector("#app"),
  dialog = document.querySelector("dialog"),
  note = document.querySelector("#note");
let S = { ...defaults },
  restore,
  closeTimer;
const clock = () =>
  new Date().toLocaleTimeString("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
  }) + " IST";
function update() {
  S.time = clock();
}
function render(n) {
  if (n.network) return renderNetwork(n);
  let t = n.text != null,
    art = n.icon || n.svg,
    el = document.createElement(
      n.action
        ? "button"
        : n.name === "Main"
          ? "main"
          : n.name === "Workspace navigation"
            ? "nav"
            : t
              ? "span"
              : "div",
    ),
    s = el.style;
  el.className = t
    ? "txt" + (n.wrap ? " wrap" : "") + (n.live ? " total" : "")
    : art
      ? "art"
      : "frame" +
        (n.vertical ? " column" : "") +
        (n.free ? " floating" : "") +
        (n.name === "Workspace navigation" ? " nav" : "");
  let px = (x) => x + "px";
  if (n.w) s.width = px(n.w);
  if (n.h) s.height = px(n.h);
  if (n.x != null) {
    s.left = px(n.x);
    s.top = px(n.y);
  }
  if (n.grow) s.flexGrow = "1";
  if (n.sectionHeading) el.classList.add("sectionHeading");
  if (n.bg) s.backgroundColor = n.bg;
  if (n.r) s.borderRadius = px(n.r);
  if (n.stroke || n.shadow)
    s.boxShadow = [
      n.stroke && "inset 0 0 0 1px " + n.stroke,
      n.shadow && "0px 2px 4px #14337112, 0 5px 12px #14337106",
    ]
      .filter(Boolean)
      .join(",");
  if (n.action) {
    el.dataset.act = n.action;
    el.title = n.name;
    let spoken = n.name;
    if (n.action.startsWith("budget"))
      spoken = "Review limit " + n.action.slice(-1);
    if (n.action.startsWith("bill"))
      spoken +=
        " · " +
        n.children
          .map(
            (x) =>
              x.text ||
              x.children?.map((y) => y.text || y.name).join(" ") ||
              "",
          )
          .join(" ");
    el.setAttribute("aria-label", spoken);
    el.onclick = () => go(n.action);
  }
  if (["Steps", "Cases", "Math", "FAQ", "Demo detail"].includes(n.name))
    el.dataset.section = n.name;
  if (n.action?.startsWith("faq"))
    el.setAttribute(
      "aria-expanded",
      String((S.faq ?? 0) === Number(n.action.slice(-1))),
    );
  if (n.name === "Main" || n.name === "CIRCUIT • Live example") {
    el.id = "main";
    el.tabIndex = -1;
  }
  if (t) {
    el.textContent = n.text;
    s.color = n.color;
    s.fontSize = px(n.size);
    s.fontWeight = n.weight;
    s.letterSpacing = px(n.tracking);
    s.lineHeight = px(n.lh || n.h);
    if (n.mono) s.fontFamily = "Plex,monospace";
    if (n.level) {
      el.setAttribute("role", "heading");
      el.setAttribute("aria-level", n.level);
    }
    if (n.live) el.setAttribute("aria-live", "polite");
  } else if (art) {
    el.innerHTML = svgString(n);
    if (n.name === "Silk invoice ribbons") el.classList.add("silk");
    el.setAttribute("aria-hidden", "true");
  } else {
    if (n.clip) s.overflow = "hidden";
    s.padding = px(n.py || 0) + " " + px(n.pad || 0);
    if (n.pb) s.paddingBottom = px(n.pb);
    if (n.align) s.alignItems = n.align;
    if (n.justify)
      s.justifyContent = n.justify === "end" ? "flex-end" : n.justify;
    if (n.gap) s.gap = px(n.gap);
    for (let c of n.children || []) el.append(render(c));
  }
  return el;
}
function paint(change = false) {
  let cur = document.activeElement?.dataset?.act;
  let w = Math.min(document.documentElement.clientWidth, 1580),
    tree = S.page === "home" ? null : screen(S, w, innerHeight);
  root.replaceChildren(tree ? render(tree) : landing(w, innerHeight));
  root.className = change ? "changing" : "";
  document.title =
    (routeNames[S.page] || "Which invoice should you resolve first?") +
    " · CIRCUIT";
  if (cur)
    root
      .querySelector('[data-act="' + cur + '"]')
      ?.focus({ preventScroll: true });
}
function say(s) {
  clearTimeout(closeTimer);
  note.textContent = s;
  closeTimer = setTimeout(() => (note.textContent = ""), 3200);
}
function modal(title, copy, items = []) {
  dialog.classList.remove("round");
  dialog.replaceChildren();
  let h = document.createElement("h2");
  h.textContent = title;
  h.id = "modal-title";
  dialog.setAttribute("aria-labelledby", h.id);
  dialog.append(h);
  if (copy)
    for (let line of copy.split("\n")) {
      let p = document.createElement("p");
      p.textContent = line;
      dialog.append(p);
    }
  for (let [l, a, main] of [...items, ["Close", "close"]]) {
    let b = document.createElement("button");
    b.textContent = l;
    if (main) b.className = "main";
    b.onclick = () => {
      dialog.close();
      if (a !== "close") go(a);
    };
    dialog.append(b);
  }
  dialog.showModal();
}
function saveState() {
  history.replaceState({ ...S, saved: [] }, "", location.href);
}
function visit(page) {
  S.page = page;
  S.filter = 0;
  S.mode = 0;
  history.pushState({ ...S, saved: [] }, "", "#" + page);
  paint(true);
  scrollTo(0, 0);
}
function go(a) {
  if (busy) return;
  if (a === "round") return roundView();
  if (a === "proof") return evidenceView();
  if (a === "importCSV") return importNetwork();
  if (a === "restoreSeed")
    return modal(
      "Restore original invoices?",
      "Unsaved edits will be discarded.",
      [["Restore", "revert", true]],
    );
  if (a === "revert") {
    if (S.idx === 5) S.idx = 0;
    S.custom = null;
    S.dirty = false;
    S.lab = [];
    S.select = null;
    S.filter = 0;
    update();
    saveState();
    return paint(true);
  }
  if (a.startsWith("edit")) return editInvoice(a.slice(4));
  if (a === "confirmReplace") {
    let target = S.pending;
    S.dirty = false;
    return go(target);
  }
  if (
    a === "home" ||
    a === "explore" ||
    /^(sample|case|open|step)[0-9]+$/.test(a)
  ) {
    if (S.dirty) {
      S.pending = a;
      return modal(
        "Leave edited network?",
        "Save a scenario first to retain your edits.",
        [["Continue", "confirmReplace"]],
      );
    }
    if (!a.startsWith("open")) {
      S.custom = null;
      S.idx = 0;
      S.lab = [];
    }
  }
  if (a === "lab" && S.page !== "lab") {
    const selected = rank(activeData(), S.k).find(
      (p) => p.ids.join("+") === S.select,
    );
    S.lab = selected?.ids.slice() || [];
  }
  if (
    S.page === "lab" &&
    ["verify", "invoices", "network", "overview"].includes(a)
  ) {
    S.select = S.lab.join("+");
    S.k = Math.max(S.k, S.lab.length);
  }
  if (a === "planner" && S.page === "lab") {
    S.k = Math.max(S.k, S.lab.length);
    S.select = null;
  }

  let e = activeData(),
    plans = rank(e, S.k),
    p = plans.find((o) => o.ids.join("+") === S.select) || plans[0];
  if (S.page === "lab") p = solve(e, S.lab);
  if (a === "resetNetwork" || a.startsWith("review")) {
    let ids = new Set(a === "resetNetwork" ? [] : p.ids);
    if (a !== "resetNetwork") {
      let id = a.slice(6);
      if (ids.has(id)) ids.delete(id);
      else if (ids.size === 3)
        return say("Remove a review to try a different one.");
      else ids.add(id);
    }
    S.k = ids.size;
    S.select = Array.from(ids).sort().join("+");
    S.lab = Array.from(ids).sort();
    update();
    saveState();
    paint();
    return;
  }
  if (a === "sections")
    return modal("Page sections", "", [
      ["How it works", "jumpSteps"],
      ["Examples", "jumpCases"],
      ["Methodology", "jumpMath"],
      ["Q&A", "jumpFAQ"],
      ["Help", "help"],
    ]);
  if (a.startsWith("jump")) {
    let target = root.querySelector('[data-section="' + a.slice(4) + '"]');
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();
    return;
  }
  if (a === "again" || a === "replay" || a.startsWith("setDemo")) {
    S.k = a === "setDemo1" ? 1 : 0;
    S.select = null;
    update();
    saveState();
    paint(true);
    if (a === "again") scrollTo(0, 0);
    return;
  }
  if (a.startsWith("faq")) {
    let i = Number(a.slice(-1));
    S.faq = (S.faq ?? 0) === i ? -1 : i;
    saveState();
    paint();
    return;
  }
  if (a.startsWith("step")) {
    let i = Number(a.slice(-1));
    Object.assign(S, {
      idx: 0,
      k: i === 3 ? 2 : 1,
      lab: i === 3 ? ["CA", "DA"] : [],
      select: null,
    });
    update();
    visit(["invoices", "invoices", "network", "lab", "planner", "verify"][i]);
    if (i === 1) go("filter2");
    return;
  }
  if (/^sample[0-4]$/.test(a)) {
    let i = Number(a.slice(-1));
    Object.assign(S, {
      idx: i === 4 ? 0 : i,
      k: [1, 2, 3, 2, 2][i],
      lab: [],
      select: null,
    });
    update();
    return visit("planner");
  }
  if (a.startsWith("paper")) {
    window.open(
      "https://www.mdpi.com/1911-8074/" +
        (a === "paper1" ? "14/9/452" : "13/12/295"),
      "_blank",
      "noopener,noreferrer",
    );
    return;
  }
  if (a === "about")
    return modal(
      "About CIRCUIT",
      "Use simulated invoice networks to compare review decisions and see how shared capacity affects an offset plan. All businesses and amounts are fictional.",
    );
  if (a === "terms")
    return modal(
      "Simulation terms",
      "Use these examples for exploration only. No plan is a settlement instruction, a payment or an agreement between the businesses.",
    );
  if (a === "privacy")
    return modal("Privacy", "Only use synthetic invoices. " + storageText(), [
      ["Data controls", "settings"],
    ]);
  if (a === "access")
    return modal(
      "Accessibility",
      "Tab moves between controls. Press Enter to activate a control and Escape to close a dialog. The table below the diagram lists each invoice and its status. Motion follows your device settings.",
      [["Motion preferences", "settings"]],
    );
  if (a === "menu")
    return modal(
      "Workspace",
      "",
      Object.keys(routeNames)
        .map((k) => [routeNames[k], k])
        .concat([
          ["Preferences", "settings"],
          ["How it works", "help"],
        ]),
    );
  if (a === "home") {
    Object.assign(S, { idx: 4, k: 0, select: null, lab: [] });
    update();
    return visit("home");
  }
  if (a === "samples")
    return modal(
      "Choose a sample",
      "Changing networks starts a fresh preview. Saved scenarios are unchanged.",
      cases
        .slice(0, 5)
        .map(([s], i) => [s, "case" + i])
        .concat([["Import CSV", "importCSV"]]),
    );
  if (a.startsWith("case")) {
    S.idx = +a.slice(4);
    S.k = 1;
    S.lab = [];
    S.select = null;
    update();
    return visit("overview");
  }
  if (a === "explore") {
    S.idx = 4;
    return visit("overview");
  }
  if (a === "help" || a === "assume")
    return modal(
      a === "help" ? "How it works" : "How offsets work",
      "An arrow runs from the business that owes money to the one owed. A loop can reduce each invoice by the same amount without changing anyone’s net position.\nA review assumes a successful resolution, equal effort, consent and partial offsets. The planner compares permitted sets and maximizes total offset across invoices.\nThese are fictional INR invoices. No cash or profit is created, and this simulation cannot settle debts.",
      [
        ["Try the demo", "home", true],
        ["Choose another network", "samples"],
      ],
    );
  if (a === "settings")
    return modal(
      "Guest preferences",
      storageText() + " Amounts in INR. Times in IST.",
      [
        [
          document.body.classList.contains("reduced")
            ? "Use system motion setting"
            : "Reduce motion",
          "motion",
        ],
        ["Saved scenarios (" + S.saved.length + ")", "scenarios"],
        ["Delete saved scenarios", "delete"],
      ],
    );
  if (a === "motion") {
    document.body.classList.toggle("reduced");
    return say(
      document.body.classList.contains("reduced")
        ? "Motion reduced"
        : "Using system motion setting",
    );
  }
  if (a === "delete")
    return modal(
      "Delete all saved scenarios?",
      "This clears all scenarios and clearing revisions for this guest. You cannot undo it.",
      [["Delete scenarios", "clear"]],
    );
  if (a === "clear")
    return runTask("Deleting…", async () => {
      await request({ action: "clear" });
      S.saved = [];
      paint();
      modal("Scenarios deleted", "Your guest library is empty.");
    });
  if (a.startsWith("firm")) {
    let u = a.slice(-1),
      z = p.balances.find((a) => a[0] === u);
    return modal(
      firms[u],
      "Net position before and after offset  " +
        fmt(z[1]) +
        "\nPayables  " +
        fmt(sum(e.filter((a) => a.id[0] === u).map((a) => a.v))) +
        "\nReceivables  " +
        fmt(sum(e.filter((a) => a.id[1] === u).map((a) => a.v))),
      e
        .filter((a) => a.id.includes(u))
        .map((b) => [b.id + "  ·  " + fmt(b.v), "bill" + b.id]),
    );
  }
  if (a.startsWith("bill")) {
    let id = a.slice(-2),
      j = e.findIndex((a) => a.id === id),
      z = e[j];
    return modal(
      "Invoice " + id,
      firms[id[0]] +
        " owes " +
        firms[id[1]] +
        " " +
        fmt(z.v) +
        ".\n" +
        (z.d
          ? "Disputed · " +
            (p.ids.includes(id) ? "Selected for review" : "Blocked")
          : "Eligible") +
        "\nProposed offset  " +
        fmt(p.x[j]) +
        "\nRemaining  " +
        fmt(z.v - p.x[j]),
      [
        ["Edit invoice", "edit" + id, true],
        ...(z.d
          ? [
              ["Test this dispute in the lab", "test" + id, true],
              ["Compare plans", "planner"],
            ]
          : [["See network", "network"]]),
      ],
    );
  }
  if (a.startsWith("test")) {
    S.lab = [a.slice(-2)];
    update();
    return visit("lab");
  }
  if (a === "save")
    return runTask("Saving…", async () => {
      const r = await request({
        action: "save",
        idx: S.idx,
        k: Math.max(p.ids.length, S.k),
        ids: p.ids,
        invoices: e,
      });
      S.saved = savedList(r.saved);
      S.dirty = false;
      saveState();
      paint();
      modal(
        "Scenario saved",
        cases[S.idx][0] +
          " · " +
          fmt(p.total) +
          " proposed offset. " +
          storageText(),
        [["View scenarios", "scenarios", true]],
      );
    });
  if (a.startsWith("open"))
    return runTask("Opening…", async () => {
      const t = S.saved[+a.slice(4)],
        revision = await request({ action: "solve", invoices: t.invoices });
      S.custom =
        t.idx !== 5 &&
        JSON.stringify(t.invoices) === JSON.stringify(data(t.idx))
          ? null
          : revision;
      S.idx = t.idx;
      S.k = t.k;
      S.select = t.ids.join("+");
      S.lab = [...t.ids];
      update();
      visit("overview");
    });
  if (a === "export") {
    let rows = [
      "Invoice,Debtor,Creditor,Disputed,Selected,Outstanding INR,Offset INR,Remaining INR",
      ...e.map(({ id, v, d }, j) =>
        [
          id,
          firms[id[0]],
          firms[id[1]],
          d,
          p.ids.includes(id),
          v / 100,
          p.x[j] / 100,
          (v - p.x[j]) / 100,
        ].join(","),
      ),
    ];
    let b = document.createElement("a");
    b.href = URL.createObjectURL(
      new Blob([rows.join("\r\n")], { type: "text/csv" }),
    );
    b.download = "CIRCUIT-allocations.csv";
    b.click();
    setTimeout(() => URL.revokeObjectURL(b.href), 5000);
    return;
  }
  if (a in routeNames) {
    if (S.page === "home") {
      S.idx = 0;
      S.k = 1;
      S.select = null;
      S.lab = [];
      update();
    }
    return visit(a);
  }
  if (a === "demo") {
    S.k = S.k ? 0 : 1;
    S.select = null;
  }
  if (a.startsWith("mode")) S.mode = +a.slice(-1);
  if (a.startsWith("filter")) S.filter = +a.slice(-1);
  if (a.startsWith("pick")) S.select = a.slice(4);
  if (a.startsWith("budget")) {
    S.k = +a.slice(-1);
    S.select = null;
  }
  if (a.startsWith("lab")) {
    let id = a.slice(-2);
    S.lab = S.lab.includes(id)
      ? S.lab.filter((x) => x !== id)
      : S.lab.length < 3
        ? S.lab.concat(id).sort()
        : S.lab;
    if (S.lab.length === 3 && !S.lab.includes(id))
      say("Remove a review to try a different one.");
  }
  if (a === "resetLab") S.lab = [];
  if (!a.startsWith("mode") && !a.startsWith("filter")) update();
  saveState();
  paint(true);
}
function start() {
  let a = location.hash.slice(1);
  if (!history.state)
    Object.assign(S, {
      dirty: false,
      custom: null,
      k: 1,
      idx: 0,
      select: null,
      lab: [],
    });
  if (history.state?.page) S = { ...history.state, saved: S.saved };
  else if (a === "home")
    Object.assign(S, { page: "home", idx: 4, k: 0, select: null });
  else if (!a) Object.assign(S, { page: "home", idx: 4, k: 0, select: null });
  else S.page = Object.hasOwn(routeNames, a) ? a : "overview";
  update();
  saveState();
  paint();
}
const ico = document.createElement("link");
ico.rel = "icon";
ico.href = "data:image/svg+xml," + encodeURIComponent(circuitArt.mark);
document.head.append(ico);
boot();

function installPageThumb() {
  const rail = document.createElement("div"),
    thumb = document.createElement("i"),
    scroller = document.scrollingElement;
  rail.className = "pageScroll";
  rail.setAttribute("role", "scrollbar");
  rail.tabIndex = 0;
  rail.setAttribute("aria-controls", "app");
  rail.setAttribute("aria-label", "Page position");
  rail.setAttribute("aria-valuemin", 0);
  rail.setAttribute("aria-valuemax", 100);
  rail.append(thumb);
  document.body.append(rail);
  let range = 0,
    track = 0,
    grab = null,
    timer;
  function position() {
    const fraction = range ? Math.max(0, Math.min(1, scrollY / range)) : 0;
    thumb.style.top = 8 + fraction * track + "px";
    rail.setAttribute("aria-valuenow", Math.round(fraction * 100));
  }
  function measure() {
    range = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
    rail.hidden = range < 1;
    track = Math.max(1, rail.clientHeight - thumb.offsetHeight - 16);
    position();
  }
  function reveal() {
    position();
    rail.classList.add("active");
    clearTimeout(timer);
    timer = setTimeout(() => rail.classList.remove("active"), 850);
  }
  function move(e) {
    if (grab !== null)
      scrollTo(
        0,
        Math.max(0, Math.min(range, ((e.clientY - 8 - grab) / track) * range)),
      );
  }
  rail.onpointerdown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    rail.setPointerCapture(e.pointerId);
    rail.classList.add("drag");
    const r = thumb.getBoundingClientRect();
    grab =
      e.clientY >= r.top - 4 && e.clientY <= r.bottom + 4
        ? e.clientY - r.top
        : r.height / 2;
    move(e);
  };
  rail.onpointermove = move;
  rail.onlostpointercapture =
    rail.onpointercancel =
    rail.onpointerup =
      () => {
        grab = null;
        rail.classList.remove("drag");
      };
  rail.onkeydown = (e) => {
    let amount = {
      ArrowUp: -48,
      ArrowDown: 48,
      PageUp: -innerHeight * 0.9,
      PageDown: innerHeight * 0.9,
      Home: -range,
      End: range,
    }[e.key];
    if (amount != null) {
      e.preventDefault();
      scrollBy(0, amount);
    }
  };
  addEventListener("scroll", reveal, { passive: true });
  addEventListener("resize", measure);
  new ResizeObserver(measure).observe(root);
  document.documentElement.classList.add("hasThumb");
  measure();
}
if (window.ResizeObserver) installPageThumb();
