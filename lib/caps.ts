/**
 * CAPS button labels are written in Mtavruli (see Button.module.css):
 * Mkhedruli U+10D0–10FA → Mtavruli U+1C90–1CBA. Other characters are kept.
 */
export const caps = (text: string) =>
  [...text]
    .map((ch) => {
      const code = ch.codePointAt(0)!;
      return code >= 0x10d0 && code <= 0x10fa ? String.fromCodePoint(code + 0x0bc0) : ch;
    })
    .join("");
