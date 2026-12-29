const paths = {
  pin: "M20 10c0 5.2-8 12-8 12S4 15.2 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  cap: "m1 9 11-5 11 5-11 5L1 9Zm4 2v5q7 6 14 0v-5m3-1.5V16",
  download: "M12 3v12m-5-5 5 5 5-5M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4",
  right: "M3 12h17m-7-7 7 7-7 7",
  up: "M12 21V3m-7 7 7-7 7 7",
  external: "M5 19 19 5M6 5h13v13",
  monitor: "M4 3h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Zm8 14v4m-4 0h8M9.5 7 6.5 10l3 3m5-6 3 3-3 3",
  server: "M4 3h16q2 0 2 2v3q0 2-2 2H4q-2 0-2-2V5q0-2 2-2ZM4 14h16q2 0 2 2v3q0 2-2 2H4q-2 0-2-2v-3q0-2 2-2ZM6 6.5h.3M6 17.5h.3m9-11h3m-3 11h3",
  network: "M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zm-4-8v4m-7 4v-4h14v4",
  database: "M20 6c0 4.5-16 4.5-16 0s16-4.5 16 0Zm0 0v12c0 4.5-16 4.5-16 0V6m16 6c0 4.5-16 4.5-16 0",
  layers: "m12 2 10 5-10 5L2 7l10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",
  braces: "M9 3C3 3 9 12 2 12c7 0 1 9 7 9m6-18c6 0 0 9 7 9-7 0-1 9-7 9",
  tools: "M21 6a6 6 0 0 1-7.4 7.5l-7.5 7.4a2.2 2.2 0 0 1-3.1-3.1l7.5-7.5A6 6 0 0 1 18 3l-4 4 3 3 4-4Z",
  terminal: "M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2Zm3 5 4 4-4 4m6 0h4",
  file: "M14 2H6q-2 0-2 2v16q0 2 2 2h12q2 0 2-2V8l-6-6Zm0 0v6h6M8 12h8m-8 4h6",
  mail: "M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm-2 2 10 7L22 6",
  send: "m21 3-7 18-3-8-8-3 18-7Zm0 0L11 13",
  pause: "M8 5v14m8-14v14",
  play: "M6 4v16l13-8Z",
  github: "M9 22v-4.2c0-1 .2-1.6.7-2-3.5-.4-6.2-1.7-6.2-6a5 5 0 0 1 1.4-3.6A5 5 0 0 1 5 2.5s1.2-.4 4 1a14 14 0 0 1 6 0c2.8-1.4 4-1 4-1a5 5 0 0 1 .1 3.7 5 5 0 0 1 1.4 3.6c0 4.3-2.7 5.6-6.2 6 .5.4.7 1.2.7 2.1V22M9 19c-5 1.5-4-2-7-3",
  linkedin: "M5 9v11M5 4v.1M10 20V9m0 4a4.5 4.5 0 0 1 9 0v7",
  menu: "M3 5h18M3 12h18M3 19h18",
  close: "M5 5l14 14M19 5 5 19",
};

export function Icon({ name, size = 20 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
      strokeWidth={name === "linkedin" ? 3.4 : 1.8}>
      <path d={paths[name]} />
    </svg>
  );
}
