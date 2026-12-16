const paths = {
  home: "M3 10 12 3l9 7v10H15v-6H9v6H3z",
  globe:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z",
  policy: "m3 8 9-5 9 5H3Zm2 12h14M6 10v7m4-7v7m4-7v7m4-7v7",
  chip: "M7 7h10v10H7zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
  stocks: "M3 19V5m0 14h18M6 13l4-4 4 2 6-7m-4 0h4v4",
  portfolio: "M3 7h18v12H3zM8 7V4h8v3m-13 5c6 3 12 3 18 0m-10 1h2",
  property: "m2 11 10-8 10 8M5 10v11h14V10m-10 11v-7h6v7",
  business:
    "M3 9l2-5h14l2 5m-18 0c0 4 4 4 5 1 1 3 5 3 7 0 1 3 6 3 6-1M5 13v7h14v-7",
  book: "M3 5c4-1 7 0 9 2 3-2 6-3 9-2v14c-3-1-6-1-9 1-3-2-6-2-9-1zm9 2v13",
  archive: "M3 4h18v5H3zM5 9v11h14V9m-9 4h4",
  chat: "M20 15a3 3 0 0 1-3 3H9l-6 3 1-6V5h16zM8 9h8m-8 4h5",
  settings:
    "m9 4 1-2h4l1 2 3 1 2 2-1 3 1 3-1 3-3 1-2 3h-4l-2-3-3-1-1-3 1-3-1-3 2-2zM15 11a3 3 0 1 1-6 0 3 3 0 0 1 6 0z",
  search: "M16 16l5 5m-3-11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z",
  menu: "M3 6h18M3 12h18M3 18h18",
  calendar: "M4 6h16v15H4zM8 3v5m8-5v5M4 11h16",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0zM12 6v6l4 2",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  chev: "m9 5 7 7-7 7",
  external: "M14 3h7v7m0-7L11 13M9 5H4v15h15v-5",
  pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0zM14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  filter: "M3 7h18M6 12h12m-9 5h6",
  x: "M4 4h4.5L20 20h-4.5zM19.5 4l-6.3 7.2M4.5 20l6.3-7.2",
  news: "M3 4h17v16H3zM6 8h4v4H6zm7 1h4m-4 3h4m-11 4h11",
  spark: "m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z",
  shield: "m12 2 8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5z",
  sliders: "M4 7h7m5 0h4M4 17h3m5 0h8M11 4v6m-4 4v6",
  refresh: "M20 7v5h-5m5 0a8 8 0 1 0-2 6",
  more: "M3 6h18M3 12h18M3 18h18",
  signal: "M3 17v3m5-8v8m5-12v12m5-16v16",
  layers: "m3 8 9-5 9 5-9 5zm0 5 9 5 9-5m-18 5 9 5 9-5",
  close: "m6 6 12 12m0-12L6 18",
  send: "m3 11 18-8-7 18-3-8zM11 13l10-10",
};
export function icon(name, size = 19) {
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    (paths[name] || paths.news) +
    '"/></svg>'
  );
}
