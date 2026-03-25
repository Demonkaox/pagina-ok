/*
 * ============================================================
 * DESIGN: Dark Grid Industrial
 * - Fondo: degradado oscuro #0a0a0a → #1a1a1a
 * - Tarjetas: gris carbón #1a1a1a con bordes sutiles
 * - Acentos: violeta-azul #667eea → #764ba2
 * - Texto: blanco #fff y gris #aaa
 * ============================================================
 * 
 * ===== INSTRUCCIONES PARA EL DUEÑO DEL SITIO =====
 * 
 * 1. AGREGAR VIDEOS:
 *    Edita el array "videos" abajo. Cada video necesita:
 *    - id: número único (1, 2, 3...)
 *    - title: nombre del video que verán los usuarios
 *    - thumbnail: URL de la imagen miniatura (puedes usar cualquier URL de imagen)
 *    - videoUrl: URL del video (enlace de Facebook, YouTube, etc.)
 * 
 * 2. CONFIGURAR PUBLICIDAD (Monetag):
 *    - Regístrate gratis en https://monetag.com
 *    - Crea una zona de "Popunder" o "OnClick"
 *    - Copia el enlace/script que te dan
 *    - Reemplaza AD_URL abajo con tu enlace
 *    - También puedes pegar el script de Monetag en el index.html
 * 
 * 3. REDES SOCIALES:
 *    Edita SOCIAL_LINKS abajo con tus enlaces
 * 
 * 4. NOMBRE DEL SITIO:
 *    Edita SITE_CONFIG abajo
 * ============================================================
 */

export interface Video {
  id: number;
  title: string;
  thumbnail: string;
  videoUrl: string;
}

// ====== CONFIGURACIÓN DE PUBLICIDAD ======
// PASO 1: Regístrate en Monetag (https://monetag.com) o PropellerAds
// PASO 2: Crea una zona de publicidad tipo "Popunder" o "OnClick"  
// PASO 3: Reemplaza la URL de abajo con tu enlace de publicidad
export const AD_URL = "https://example.com/tu-enlace-de-monetag-aqui";

// ====== CONFIGURACIÓN DE REDES SOCIALES ======
export const SOCIAL_LINKS = {
  telegram: "https://videosaqui.es/",
  whatsapp: "https://chat.whatsapp.com/HafHcyf6HiZCL1dMnSjweQ?mode=gi_t",
  facebook: "https://www.facebook.com/profile.php?id=61577849108489",
};

// ====== CONFIGURACIÓN DEL SITIO ======
export const SITE_CONFIG = {
  name: "Videos Siempre Aquí On",
  subtitle: "Explora nuestra colección de videos virales",
  videosPerPage: 12,
};

// ====== THUMBNAILS BASE ======
const thumbs = {
  t1: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb1-ispDkJeb7bvDMq9tFkjKBq.webp",
  t2: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb2-hkWVYHW6aQcq5UNJoA8XLc.webp",
  t3: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb3-dAdXmixcmjp5ovrMzjGqLT.webp",
  t4: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb4-gaUgzcjXmVVWTGhXP6aoUc.webp",
  t5: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb5-E6CAbYUq4hkkeTCVrDJvja.webp",
  t6: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb6-Q47AnGCnahwVp6PS2JEJ5R.webp",
  t7: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb7-kiQL2ARYUonkUB2igL9Kox.webp",
  t8: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb8-Q4ujFeQzsY3FjhZMtbKJDX.webp",
  t9: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb9-3AcK5o836c9Gt8ZQju9Pk6.webp",
  t10: "https://d2xsxph8kpxj0f.cloudfront.net/310519663472636107/4ogpdZqYSUxFdMGosFTXXM/thumb10-PKThBZVC9KF5cLA7mCgGTP.webp",
};

// ====== VIDEOS DE DEMOSTRACIÓN ======
// Reemplaza estos con tus propios videos
export const videos: Video[] = [
  { id: 1, title: "Atardecer en el Acantilado", thumbnail: thumbs.t1, videoUrl: "https://www.facebook.com/watch/?v=DEMO1" },
  { id: 2, title: "Electric Soul Live", thumbnail: thumbs.t2, videoUrl: "https://www.facebook.com/watch/?v=DEMO2" },
  { id: 3, title: "Night Runner", thumbnail: thumbs.t3, videoUrl: "https://www.facebook.com/watch/?v=DEMO3" },
  { id: 4, title: "Gigantes de la Selva", thumbnail: thumbs.t4, videoUrl: "https://www.facebook.com/watch/?v=DEMO4" },
  { id: 5, title: "Gol de la Temporada", thumbnail: thumbs.t5, videoUrl: "https://www.facebook.com/watch/?v=DEMO5" },
  { id: 6, title: "Master Class Cocina", thumbnail: thumbs.t6, videoUrl: "https://www.facebook.com/watch/?v=DEMO6" },
  { id: 7, title: "Aventura en Machu Picchu", thumbnail: thumbs.t7, videoUrl: "https://www.facebook.com/watch/?v=DEMO7" },
  { id: 8, title: "Cyber Warzone: Final Stand", thumbnail: thumbs.t8, videoUrl: "https://www.facebook.com/watch/?v=DEMO8" },
  { id: 9, title: "Supera tus Límites", thumbnail: thumbs.t9, videoUrl: "https://www.facebook.com/watch/?v=DEMO9" },
  { id: 10, title: "La Broma es Nuestra", thumbnail: thumbs.t10, videoUrl: "https://www.facebook.com/watch/?v=DEMO10" },
  { id: 11, title: "Misterios del Océano", thumbnail: thumbs.t1, videoUrl: "https://www.facebook.com/watch/?v=DEMO11" },
  { id: 12, title: "Ritmo Urbano", thumbnail: thumbs.t2, videoUrl: "https://www.facebook.com/watch/?v=DEMO12" },
  { id: 13, title: "Velocidad Extrema", thumbnail: thumbs.t3, videoUrl: "https://www.facebook.com/watch/?v=DEMO13" },
  { id: 14, title: "Safari Nocturno", thumbnail: thumbs.t4, videoUrl: "https://www.facebook.com/watch/?v=DEMO14" },
  { id: 15, title: "El Mejor Gol del Año", thumbnail: thumbs.t5, videoUrl: "https://www.facebook.com/watch/?v=DEMO15" },
  { id: 16, title: "Receta Secreta", thumbnail: thumbs.t6, videoUrl: "https://www.facebook.com/watch/?v=DEMO16" },
  { id: 17, title: "Explorando las Ruinas", thumbnail: thumbs.t7, videoUrl: "https://www.facebook.com/watch/?v=DEMO17" },
  { id: 18, title: "Batalla Final", thumbnail: thumbs.t8, videoUrl: "https://www.facebook.com/watch/?v=DEMO18" },
  { id: 19, title: "Entrenamiento Extremo", thumbnail: thumbs.t9, videoUrl: "https://www.facebook.com/watch/?v=DEMO19" },
  { id: 20, title: "Fails Épicos", thumbnail: thumbs.t10, videoUrl: "https://www.facebook.com/watch/?v=DEMO20" },
  { id: 21, title: "Aurora Boreal", thumbnail: thumbs.t1, videoUrl: "https://www.facebook.com/watch/?v=DEMO21" },
  { id: 22, title: "DJ Session en Vivo", thumbnail: thumbs.t2, videoUrl: "https://www.facebook.com/watch/?v=DEMO22" },
  { id: 23, title: "Drift Championship", thumbnail: thumbs.t3, videoUrl: "https://www.facebook.com/watch/?v=DEMO23" },
  { id: 24, title: "Mundo Animal", thumbnail: thumbs.t4, videoUrl: "https://www.facebook.com/watch/?v=DEMO24" },
  { id: 25, title: "Jugada Increíble", thumbnail: thumbs.t5, videoUrl: "https://www.facebook.com/watch/?v=DEMO25" },
  { id: 26, title: "Cocina Japonesa", thumbnail: thumbs.t6, videoUrl: "https://www.facebook.com/watch/?v=DEMO26" },
  { id: 27, title: "Templos Perdidos", thumbnail: thumbs.t7, videoUrl: "https://www.facebook.com/watch/?v=DEMO27" },
  { id: 28, title: "Zona de Guerra", thumbnail: thumbs.t8, videoUrl: "https://www.facebook.com/watch/?v=DEMO28" },
  { id: 29, title: "Crossfit Challenge", thumbnail: thumbs.t9, videoUrl: "https://www.facebook.com/watch/?v=DEMO29" },
  { id: 30, title: "Cámara Oculta", thumbnail: thumbs.t10, videoUrl: "https://www.facebook.com/watch/?v=DEMO30" },
  { id: 31, title: "Volcán en Erupción", thumbnail: thumbs.t1, videoUrl: "https://www.facebook.com/watch/?v=DEMO31" },
  { id: 32, title: "Festival de Música", thumbnail: thumbs.t2, videoUrl: "https://www.facebook.com/watch/?v=DEMO32" },
  { id: 33, title: "Carrera Nocturna", thumbnail: thumbs.t3, videoUrl: "https://www.facebook.com/watch/?v=DEMO33" },
  { id: 34, title: "Vida Salvaje", thumbnail: thumbs.t4, videoUrl: "https://www.facebook.com/watch/?v=DEMO34" },
  { id: 35, title: "Golazo de Chilena", thumbnail: thumbs.t5, videoUrl: "https://www.facebook.com/watch/?v=DEMO35" },
  { id: 36, title: "Street Food Tour", thumbnail: thumbs.t6, videoUrl: "https://www.facebook.com/watch/?v=DEMO36" },
];
