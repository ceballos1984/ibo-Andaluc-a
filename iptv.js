function leerListaM3U(texto) {
  const lineas = texto.split(/\r?\n/);
  const canales = [];

  for (let i = 0; i < lineas.length; i++) {
    if (lineas[i].startsWith("#EXTINF")) {
      canales.push({
        nombre: lineas[i].split(",").pop().trim(),
        url: lineas[i + 1] || ""
      });
    }
  }

  return canales;
}
