// Imagens locais têm uma versão menor para os cards e a sacola.
// URLs externas (por exemplo, uploads do painel) continuam intactas.
export function cardImage(image: string): string {
  return image.startsWith('/assets/img/') && image.endsWith('.webp')
    ? image.replace(/\.webp$/, '-card.webp')
    : image;
}
