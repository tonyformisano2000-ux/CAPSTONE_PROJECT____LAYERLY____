// limiti dei testi di un design: gli stessi valori sono controllati nel backend
// (DesignService.TITLE_MAX_LENGTH / DESCRIPTION_MAX_LENGTH)
export const DESIGN_TITLE_MAX_LENGTH = 60;
export const DESIGN_DESCRIPTION_MAX_LENGTH = 1000;

// dimensione del titolo in base alla lunghezza (classi Bootstrap): anche al massimo
// dei caratteri il titolo non occupa piu' di 2-3 righe nella pagina di dettaglio
export const designTitleSizeClass = (title: string) => {
  if (title.length <= 20) return "display-6";
  if (title.length <= 40) return "h2";
  return "h3";
};
