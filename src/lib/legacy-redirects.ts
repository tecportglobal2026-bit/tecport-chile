// Páginas de la web anterior (PHP en hosting GoDaddy) → páginas nuevas.
// Se usan como redirecciones permanentes (308) para que Google traspase los resultados de búsqueda.
export const legacyRedirects: Array<[source: string, destination: string]> = [
  ["/index.php", "/"],
  ["/index.html", "/"],
  ["/compania-acerca-de-tecport-chile.php", "/compania/acerca-de"],
  ["/compania-codigo-de-conducta.php", "/compania/codigo-de-conducta"],
  ["/compania-mision-y-vision.php", "/compania/mision-y-vision"],
  ["/contacto.php", "/contacto"],
  ["/denuncias.php", "/denuncias"],
  ["/denuncias-internas.php", "/denuncias-internas"],
  ["/representaciones.php", "/representaciones/cvs-ferrari"],
  ["/representaciones-cvs-ferrari.php", "/representaciones/cvs-ferrari"],
  ["/representaciones-ram-spreaders.php", "/representaciones/ram-spreaders"],
  ["/repuestos.php", "/repuestos"],
  ["/servicios.php", "/servicios"],
  ["/servicios-especiales.php", "/servicios-especiales"],
  // Scripts de los formularios antiguos: si alguien (o un bot) los llama, va a la página nueva.
  ["/validar_contacto.php", "/contacto"],
  ["/validar_contacto2.php", "/denuncias"],
];
