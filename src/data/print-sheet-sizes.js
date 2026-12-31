// Paper sizes offered by the print sheet editor, in mm (portrait).
// Shared by the page markup (build time) and its client script.
export const SIZES = {
    a4: { label: "A4 · 21 × 29,7 cm", width: 210, height: 297 },
    a3: { label: "A3 · 29,7 × 42 cm", width: 297, height: 420 },
    a5: { label: "A5 · 14,8 × 21 cm", width: 148, height: 210 },
    a6: { label: "A6 · 10,5 × 14,8 cm", width: 105, height: 148 },
    letter: { label: "Carta · 21,6 × 27,9 cm", width: 215.9, height: 279.4 },
    legal: { label: "Legal · 21,6 × 35,6 cm", width: 215.9, height: 355.6 },
    tabloid: { label: "Tabloide · 27,9 × 43,2 cm", width: 279.4, height: 431.8 },
    photo10: { label: "Foto 10 × 15 cm", width: 100, height: 150 },
    photo13: { label: "Foto 13 × 18 cm", width: 130, height: 180 },
    custom: { label: "Personalizado…", width: 0, height: 0 },
};
