// ===============================================================
//  DATOS DEL EQUIPO — después de cada jornada solo hay que tocar
//  este archivo. La página se actualiza sola (último resultado,
//  próximo partido, calendario y goleadores).
// ===============================================================

const CLUB = {
  nombre: "Inter Mitente",
  escudo: "foto escudo.png",
  temporada: "2026/27",
};

// PARTIDOS
// - local: true si jugamos en casa, false si jugamos fuera.
// - fecha, hora, campo y mapa son opcionales: si no los pones,
//   la web dice que están por confirmar.
// - mapa: enlace de Google Maps al campo (opcional).
// - Con fecha y hora, la portada muestra la cuenta atrás y el botón
//   "Añadir al calendario". La fecha tiene que llevar dd/mm/aaaa.
// - Jornada de descanso: { jornada: 4, descanso: true }
// - Cuando se juegue un partido, añade "goles" (y "goleadores").
//   En cuanto tiene "goles", pasa solo a la sección de resultados.
// - mvp: el mejor jugador del partido, escrito igual que en la plantilla.
//   Con eso se monta sola la tabla de MVPs. Si lo dejas en "", no cuenta.
// - cartel: la imagen de "Matchday" que subís a Instagram antes del partido.
//   Sale en la tarjeta del próximo partido y en la sección de Instagram.
// - imagen: la imagen de "Resultado final" que subís después del partido.
//   Sale en el resultado y en la sección de Instagram.
//   Guarda las dos en la carpeta "instagram" y escribe aquí su nombre,
//   por ejemplo: cartel: "instagram/j3-cartel.jpg"
const PARTIDOS = [
  {
    jornada: 1, local: false, rival: "San Roke F.T.", escudo: "san roke.png",
    fecha: "Sáb. 03/10/2026", hora: "19:15", campo: "Kabiezes",
    goles: { nosotros: 3, rival: 0 },
    goleadores: ["Sandro Martin", "Borja Arroita", "Mario Elvira"],
    mvp: "Josu Postigo",
    imagen: "instagram/j1-resultado.jpg",
  },
  {
    jornada: 2, local: false, rival: "Elefutbol Fc", escudo: "elefutbol.png",
    fecha: "Sáb. 17/10/2026", hora: "18:00", campo: "San Jorge",
    goles: { nosotros: 3, rival: 7 },
    goleadores: ["Samuel Sagarna", "Josu Elorrieta", "Sendoa Guerrero"],
    mvp: "",   // no hubo MVP de nuestro equipo
    cartel: "instagram/j2-cartel.jpg",
    imagen: "instagram/j2-resultado.jpg",
  },
  {
    jornada: 3, local: true, rival: "Euskoreading F.C", escudo: "euskoreading.png",
    fecha: "Sáb. 07/11/2026", hora: "17:30", campo: "Lutxana",
    mapa: "https://www.google.com/maps/search/?api=1&query=Campo+de+f%C3%BAtbol+Lutxana+Barakaldo",
    goles: { nosotros: 0, rival: 3 },
    goleadores: [],
    mvp: "",
    cartel: "instagram/j3-cartel.jpg",
    imagen: "instagram/j3-resultado.jpg",
  },
  { jornada: 4,  descanso: true },   // Jornada en la que descansamos
  {
    jornada: 5, local: true, rival: "Blackburn Reventaos", escudo: "blackburn.jpg",
    fecha: "Sáb. 14/11/2026", hora: "18:30", campo: "Lutxana",
    mapa: "https://www.google.com/maps/search/?api=1&query=Campo+de+f%C3%BAtbol+Lutxana+Barakaldo",
    goles: { nosotros: 4, rival: 3 },
    goleadores: ["Borja Arroita (2)", "Jon Xabier Beltran", "Alex Gonzalo"],
    mvp: "Ander López",
    imagen: "instagram/j5-resultado.jpg",
  },
  {
    jornada: 6, local: false, rival: "Kaldotarrak Fkt", escudo: "kaldotarrak.png",
    fecha: "Sáb. 21/11/2026", hora: "20:30", campo: "San Jorge 1",
    goles: { nosotros: 2, rival: 1 },
    goleadores: ["Mario Elvira", "Josu Postigo"],
    mvp: "Josu Postigo",
    cartel: "instagram/j6-cartel.jpg",
    imagen: "instagram/j6-resultado.jpg",
  },
  {
    jornada: 7, local: true, rival: "Fc Farsantes", escudo: "farsantes.jpg",
    fecha: "Sáb. 28/11/2026", hora: "16:30", campo: "San Jorge",
    goles: { nosotros: 3, rival: 2 },
    goleadores: ["Josu Postigo", "Arkaitz Ferreira", "Ander Guerrero"],
    mvp: "Ander Bolado",
    cartel: "instagram/j7-cartel.jpg",
    imagen: "instagram/j7-resultado.jpg",
  },
  {
    jornada: 8, local: false, rival: "La Patata Mekanika", escudo: "la patata mekanika.png",
    fecha: "Sáb. 12/12/2026", hora: "15:30", campo: "San Jorge",
    goles: { nosotros: 2, rival: 2 },
    goleadores: ["Oier Tena", "Josu Elorrieta"],
    cartel: "instagram/j8-cartel.jpg",
    imagen: "instagram/j8-resultado.jpg",
  },
  // De la J9 en adelante la liga solo ha confirmado el día: falta hora y campo.
  { jornada: 9,  local: true,  rival: "Rba",                 escudo: "rba.jpg",                fecha: "Sáb. 09/01/2027" },
  { jornada: 10, local: false, rival: "Palmeras Kt",         escudo: "palmeras.png",           fecha: "Sáb. 16/01/2027" },
  { jornada: 11, local: true,  rival: "Eternos Repelega 94", escudo: "eternos repelega 94.png", fecha: "Sáb. 23/01/2027" },
];

// CORREO para pedir camisetas y para contactar con el club
const CORREO = "intermitentefr@gmail.com";

// REDES SOCIALES — pega el enlace completo de cada red.
// Las que dejes vacías ("") no salen en la web.
const REDES = {
  instagram: "https://www.instagram.com/inter_mitente_fr/",
  tiktok: "",
  youtube: "",
  x: "",
};

// CLASIFICACIÓN DE LA LIGA
// Después de cada jornada, copia los números de la clasificación oficial.
// pj = jugados, g = ganados, e = empatados, p = perdidos,
// gf = goles a favor, gc = goles en contra.
// Los puntos y el orden se calculan solos. El escudo se coge del calendario.
// Ponlos en el mismo orden que la clasificación oficial: si dos equipos
// empatan en todo, se respeta el orden en que están aquí.
// Mientras todos tengan pj: 0, la web dice que la clasificación llegará pronto.
// Actualizada el 13/12/2026 (jornada 8 de la liga).
const CLASIFICACION = [
  { equipo: "Euskoreading F.C",    pj: 8, g: 6, e: 1, p: 1, gf: 25, gc: 15 },
  { equipo: "Elefutbol Fc",        pj: 7, g: 5, e: 1, p: 1, gf: 34, gc: 15 },
  { equipo: "Blackburn Reventaos", pj: 7, g: 5, e: 0, p: 2, gf: 28, gc: 15 },
  { equipo: "San Roke F.T.",       pj: 8, g: 4, e: 2, p: 2, gf: 25, gc: 18 },
  { equipo: "Inter Mitente",       pj: 7, g: 4, e: 1, p: 2, gf: 17, gc: 18 },
  { equipo: "Palmeras Kt",         pj: 6, g: 3, e: 1, p: 2, gf: 11, gc: 9 },
  { equipo: "Rba",                 pj: 6, g: 2, e: 1, p: 3, gf: 10, gc: 16 },
  { equipo: "Fc Farsantes",        pj: 8, g: 1, e: 2, p: 5, gf: 28, gc: 27 },
  { equipo: "La Patata Mekanika",  pj: 7, g: 1, e: 2, p: 4, gf: 11, gc: 22 },
  { equipo: "Eternos Repelega 94", pj: 5, g: 1, e: 1, p: 3, gf: 17, gc: 27 },
  { equipo: "Kaldotarrak Fkt",     pj: 7, g: 0, e: 0, p: 7, gf: 8,  gc: 32 },
];

// SOBRE NOSOTROS — cada línea entre comillas es un párrafo.
const SOBRE_NOSOTROS = [
  "Somos el Inter Mitente FC, un equipo de amigos de Barakaldo que juega en la liga de fútbol rápido.",
  "Nos une una idea clara: pasarlo bien, competir cada fin de semana y no perder nunca el buen rollo.",
  "Esta temporada 2026/27 nuestro objetivo es ascender. ¡Ven a vernos jugar!",
];

// MEJORES GOLES (vídeos de YouTube)
// Copia el enlace del vídeo desde YouTube (botón "Compartir") y pégalo en "youtube".
// Valen enlaces normales, cortos (youtu.be), Shorts y el código de "Insertar".
// Los más nuevos, arriba. jornada y temporada son opcionales.
// Ejemplo:
// { titulo: "Golazo de falta", jugador: "Sandro Martin", jornada: 1, youtube: "https://youtu.be/XXXXXXXXXXX" },
const MEJORES_GOLES = [
  { titulo: "Gol Bolado", jugador: "Ander Bolado", youtube: "https://www.youtube.com/embed/YgcITj8B8Bo" },
];

// PLANTILLA (partidos jugados y goles de cada jugador)
// espalda = lo que pone en su camiseta. Si no se pone, sale el apellido.
const JUGADORES = [
  { dorsal: 13, nombre: "Ander López",        posicion: "Portero",        partidos: 7, goles: 0, espalda: "Ander" },
  { dorsal: 2,  nombre: "Josu Postigo",       posicion: "Defensa",        partidos: 6, goles: 2, espalda: "Josu" },
  { dorsal: 3,  nombre: "Ander Bolado",       posicion: "Defensa",        partidos: 5, goles: 0, espalda: "Bolado" },
  { dorsal: 4,  nombre: "Gorka Ramos",        posicion: "Defensa",        partidos: 4, goles: 0, espalda: "Gorka" },
  { dorsal: 10, nombre: "Ander Guerrero",     posicion: "Defensa",        partidos: 6, goles: 1, espalda: "Guerre" },
  { dorsal: 32, nombre: "Josu Elorrieta",     posicion: "Defensa",        partidos: 5, goles: 2, espalda: "Josu Elorri" },
  { dorsal: 6,  nombre: "Arkaitz Ferreira",   posicion: "Ala",            partidos: 6, goles: 1, espalda: "Ferre" },
  { dorsal: 14, nombre: "Samuel Sagarna",     posicion: "Ala",            partidos: 5, goles: 1, espalda: "Samu" },
  { dorsal: 22, nombre: "Ander Tena",         posicion: "Ala",            partidos: 4, goles: 0, espalda: "Tena" },
  { dorsal: 11, nombre: "Oier Tena",          posicion: "Centrocampista", partidos: 2, goles: 1, espalda: "Oier" },
  { dorsal: 8,  nombre: "Borja Arroita",      posicion: "Centrocampista", partidos: 3, goles: 3, espalda: "Borja" },
  { dorsal: 30, nombre: "Diego Sánchez",      posicion: "Centrocampista", partidos: 4, goles: 0, espalda: "Diego" },
  { dorsal: "01", nombre: "Mario Elvira",       posicion: "Centrocampista", partidos: 5, goles: 2, espalda: "Mario" },
  { dorsal: 71, nombre: "Sandro Martin",      posicion: "Centrocampista", partidos: 6, goles: 1, espalda: "Sandro" },
  { dorsal: 80, nombre: "Sendoa Guerrero",    posicion: "Centrocampista", partidos: 5, goles: 1, espalda: "Guerre Jr" },
  { dorsal: 17, nombre: "Jon Xabier Beltran", posicion: "Delantero",      partidos: 7, goles: 1, espalda: "Jonxa" },
  { dorsal: 99, nombre: "Alex Gonzalo",       posicion: "Delantero",      partidos: 4, goles: 1, espalda: "Alex" },
];

// COLOR DE CADA RIVAL — el fondo que lleva en la web (y oscuro: true si el
// texto tiene que ir en negro encima). Si falta un equipo, sale en azul.
const COLORES = {
  "San Roke F.T.": { fondo: "#17357d" },
  "Elefutbol Fc": { fondo: "#e9e9e6", oscuro: true },
  "Euskoreading F.C": { fondo: "#0b7a3b" },
  "Blackburn Reventaos": { fondo: "#a81c2c" },
  "Kaldotarrak Fkt": { fondo: "#1c6f9f" },
  "Fc Farsantes": { fondo: "#04152f" },
  "La Patata Mekanika": { fondo: "#dcc9a0", oscuro: true },
  "Rba": { fondo: "#e9e9e6", oscuro: true },
  "Palmeras Kt": { fondo: "#1d6b3a" },
  "Eternos Repelega 94": { fondo: "#6d1420" },
};

// LA TABLA JORNADA A JORNADA — para la animación de "La temporada".
// Después de cada jornada, añade una línea con los equipos de primero a último
// y sus puntos. Si se te olvida no pasa nada: la última jornada siempre se coge
// de CLASIFICACION; lo único es que en la animación faltaría esa parada.
const TABLAS = {
  3: [["Blackburn Reventaos", 9], ["Rba", 6], ["Palmeras Kt", 6], ["Fc Farsantes", 3], ["Elefutbol Fc", 3], ["Inter Mitente", 3], ["La Patata Mekanika", 3], ["Euskoreading F.C", 3], ["San Roke F.T.", 3], ["Eternos Repelega 94", 3], ["Kaldotarrak Fkt", 0]],
  4: [["Blackburn Reventaos", 9], ["Palmeras Kt", 9], ["Euskoreading F.C", 9], ["Elefutbol Fc", 6], ["Rba", 6], ["Fc Farsantes", 4], ["La Patata Mekanika", 4], ["San Roke F.T.", 4], ["Eternos Repelega 94", 4], ["Inter Mitente", 3], ["Kaldotarrak Fkt", 0]],
  5: [["Euskoreading F.C", 12], ["Elefutbol Fc", 9], ["Blackburn Reventaos", 9], ["Palmeras Kt", 9], ["San Roke F.T.", 7], ["Rba", 6], ["Inter Mitente", 6], ["Fc Farsantes", 4], ["La Patata Mekanika", 4], ["Eternos Repelega 94", 4], ["Kaldotarrak Fkt", 0]],
  6: [["Euskoreading F.C", 15], ["Elefutbol Fc", 10], ["San Roke F.T.", 10], ["Blackburn Reventaos", 9], ["Palmeras Kt", 9], ["Inter Mitente", 9], ["Rba", 6], ["Fc Farsantes", 5], ["La Patata Mekanika", 4], ["Eternos Repelega 94", 4], ["Kaldotarrak Fkt", 0]],
  7: [["Euskoreading F.C", 16], ["Elefutbol Fc", 13], ["Blackburn Reventaos", 12], ["Inter Mitente", 12], ["San Roke F.T.", 11], ["Palmeras Kt", 10], ["Rba", 7], ["Fc Farsantes", 5], ["Eternos Repelega 94", 4], ["La Patata Mekanika", 4], ["Kaldotarrak Fkt", 0]],
  8: [["Euskoreading F.C", 19], ["Elefutbol Fc", 16], ["Blackburn Reventaos", 15], ["San Roke F.T.", 14], ["Inter Mitente", 13], ["Palmeras Kt", 10], ["Rba", 7], ["Fc Farsantes", 5], ["La Patata Mekanika", 5], ["Eternos Repelega 94", 4], ["Kaldotarrak Fkt", 0]],
};
