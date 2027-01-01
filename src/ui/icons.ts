const i = (d: string) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ICON = {
  body: i('<path d="M2.500 16v-2.500c0-1.500 1-2.300 2.700-2.600L8 7h7l3.500 4c2 .2 3 1.200 3 2.800V16h-2M9.500 16h5"/><circle cx="7" cy="16" r="2.300"/><circle cx="17" cy="16" r="2.300"/>'),
  paint: i('<path d="M12 3s6.500 6.800 6.500 11.200a6.500 6.500 0 0 1-13 0C5.500 9.800 12 3 12 3z"/><path d="M9 14.500a3 3 0 0 0 3 3"/>'),
  trim: i('<path d="M3 9h18l-1.500 7h-15z"/><path d="M7.500 9l.7 7M12 9v7M16.500 9l-.7 7"/>'),
  wheels: i('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.800"/><path d="M12 6.200V12m0 0l5.500-1.800M12 12l3.400 4.700M12 12l-3.400 4.700M12 12L6.500 10.200"/>'),
  engine: i('<path d="M4 10v6M4 13h2.500M6.500 9.500h3L11 8h4v2.500h2.500L19 12h1.500v5H19l-1.500 2H10l-2-2H6.500zM11 8V5.500M8.800 5.500h4.700"/>'),
  handling: i('<path d="M8 3h8M8 21h8M8.500 6l7 2.300-7 2.700 7 2.700-7 2.700L15 18.500M12 3v2M12 19v2"/>'),
  crazy: i('<circle cx="12" cy="12" r="9"/><circle cx="8.800" cy="9.500" r="1.700"/><circle cx="15.200" cy="8.800" r="2.400"/><path d="M7 14.200c2.800 1.600 7.200 1.600 10 0-.3 3-2.200 4.600-5 4.600s-4.700-1.600-5-4.600z"/>'),
  undo: i('<path d="M8 5L4 9l4 4"/><path d="M4 9h10a5.500 5.500 0 0 1 0 11h-3"/>'),
  redo: i('<path d="M16 5l4 4-4 4"/><path d="M20 9H10a5.500 5.500 0 0 0 0 11h3"/>'),
  light: i('<path d="M11 6c5.500 0 9 2.500 9 6s-3.500 6-9 6c-2 0-2-12 0-12z"/><path d="M7 7.500L3 6.500M6.500 12H2.500M7 16.500l-4 1"/>'),
  sound: i('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18.300 6.300a8 8 0 0 1 0 11.400"/>'),
  garage: i('<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-8h10v8M7 15h10"/>'),
  dice: i('<rect x="4" y="4" width="16" height="16" rx="3.500"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.600"/>'),
  send: i('<path d="M12 3v12M7.500 10.500L12 15l4.500-4.500M4 20h16"/>'),
  install: i('<rect x="6" y="2.500" width="12" height="19" rx="2.500"/><path d="M12 7v7M9 11.500l3 3 3-3M10.500 18.200h3"/>'),
  x: i('<path d="M6 6l12 12M18 6L6 18"/>'),
};
