export interface NearbyGuide {
  slug: string;
  name: string;
  locality: string;
  source: string;
  photo: string;
  kind: string;
  about: string;
  access: string;
  walk: string;
  angle: string;
  tip: string;
  operator?: string;
}

export const nearbyGuides: NearbyGuide[] = [
  {
    "slug": "quebrada-de-villa-elena",
    "name": "Reserva Natural Quebrada de Villa Elena",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/reserva-natural-quebrada-de-villa-elena",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/637/f6c/025/thumb_5795_300_300_0_0_crop.webp",
    "kind": "Reserva",
    "about": "El arroyo Cortaderas corta la falda serrana entre talas, molles y chañares. La quebrada se conocía como Quebrada del Molino.",
    "access": "Salí de la RP 1 hacia Villa Elena y dirigite al acceso señalizado de la reserva.",
    "walk": "Empezá junto al arroyo y observá cómo se cierra el valle entre las laderas. Para seguir hacia los saltos altos, elegí el itinerario con un guía local.",
    "angle": "Encuadrá el cauce entre los molles desde el sendero.",
    "tip": "Para una primera visita, quedate en el tramo bajo de la reserva."
  },
  {
    "slug": "cascada-esmeralda",
    "name": "Cascada Esmeralda",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/cascada-esmeralda",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/637/f7f/494/thumb_5798_300_300_0_0_crop.webp",
    "kind": "Cascada",
    "about": "Una caída de unos nueve metros desemboca en una olla de roca de la quebrada de Villa Elena.",
    "access": "Entrá por Villa Elena desde la RP 1 y seguí la cartelería de la reserva.",
    "walk": "Desde el acceso seguí el sendero habilitado de la quebrada hasta el salto. Reservá tiempo para regresar por el mismo camino.",
    "angle": "Tomá el salto y su poza en el mismo encuadre desde roca seca o desde el sendero.",
    "tip": "Con chicos, evitá las losas mojadas y el borde de la olla."
  },
  {
    "slug": "salto-grande-cortaderas",
    "name": "Salto Grande de Cortaderas",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/salto-grande-o-chorro-grande",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/634/6cb/e1c/thumb_5636_300_300_0_0_crop.webp",
    "kind": "Cascada",
    "about": "El Chorro Grande cae desde una pared de unos 70 m cerca de las nacientes del arroyo Cortaderas, entre bosques de altura.",
    "access": "Buscá la entrada de la reserva en Villa Elena y coordiná allí la salida con guía.",
    "walk": "Remontá la quebrada con el guía. Dejá margen de luz para bajar por el mismo trayecto.",
    "angle": "Usá un encuadre vertical para mostrar el bosque al pie y la pared completa.",
    "tip": "Elegí otra salida si buscás un paseo corto de orilla."
  },
  {
    "slug": "capilla-villa-elena",
    "name": "Capilla de Villa Elena",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/capilla-de-villa-elena",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/634/822/32d/thumb_5645_300_300_0_0_crop.webp",
    "kind": "Capilla",
    "about": "La capilla marca una loma de Villa Elena. Desde el entorno del templo se abre el valle del Conlara.",
    "access": "Tomá el desvío a Villa Elena desde la RP 1 y usá el destino de la capilla dentro del poblado.",
    "walk": "Rodeá el exterior por el acceso público y dedicá unos minutos a mirar el valle desde la loma.",
    "angle": "Desde el acceso, buscá separar la silueta de la capilla del perfil serrano.",
    "tip": "Si hay una celebración, dejá libre el acceso y reservá la fotografía para el exterior."
  },
  {
    "slug": "balneario-municipal-cortaderas",
    "name": "Camping y Balneario Municipal de Cortaderas",
    "locality": "Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/camping-y-balneario-municipal-de-cortaderas",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/634/81c/275/thumb_5643_300_300_0_0_crop.webp",
    "kind": "Balneario municipal",
    "about": "El camping del pueblo abre una vista frontal hacia la Sierra de los Comechingones.",
    "access": "Salí de la RP 1 hacia el casco de Cortaderas y seguí el mapa al camping municipal.",
    "walk": "Al llegar, consultá por el sector de visita diurna y el espacio de acampe si pensás quedarte.",
    "angle": "Buscá un claro para encuadrar la línea de la sierra por encima de la arboleda.",
    "tip": "Preguntá al municipio por la temporada de servicios si vas fuera del verano.",
    "operator": "Municipalidad de Cortaderas"
  },
  {
    "slug": "balneario-el-talar",
    "name": "Camping y Balneario El Talar",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/617/ff6/88a/617ff688adb35207328935.jpg",
    "kind": "Balneario",
    "about": "Junto al arroyo Los Molles, el complejo reúne arboleda, áreas de picnic y piletas alimentadas por el arroyo.",
    "access": "Desde la rotonda de acceso de Los Molles, seguí el desvío pavimentado señalizado al balneario.",
    "walk": "Ubicá primero el área de mesas y después recorré la orilla desde el predio. Para una excursión larga, preguntá por las salidas guiadas.",
    "angle": "Probá un plano abierto que reúna el arroyo, la sombra de los árboles y el pie de sierra.",
    "tip": "Si viajás con chicos, elegí el sector de pileta según su profundidad."
  },
  {
    "slug": "cascada-del-aguilucho",
    "name": "Cascada del Aguilucho",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/617/ff2/2cc/617ff22cc815e159326238.jpg",
    "kind": "Cascada",
    "about": "También llamada Anahí, esta caída se esconde dentro de la quebrada del arroyo Los Molles.",
    "access": "Llegá primero a El Talar por la RP 1. Organizá el acceso al arroyo alto con un guía local.",
    "walk": "El recorrido asciende por el cauce y sectores de piedra. Reservá media jornada y seguí al guía en los cruces.",
    "angle": "Encuadrá el contraste de la pared y el agua desde un apoyo seco indicado por el guía.",
    "tip": "Si querés una parada fácil, quedate en El Talar."
  },
  {
    "slug": "aguada-del-bosque",
    "name": "Aguada del Bosque",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/617/c49/dd1/617c49dd1978c412631159.jpg",
    "kind": "Paraje serrano",
    "about": "Por encima de Los Siete Saltos, los molles y tabaquillos rodean un paraje con morteros de piedra.",
    "access": "Usá El Talar como punto de encuentro para una salida guiada por el arroyo Los Molles.",
    "walk": "Remontá la sierra con un guía local y visitá los morteros desde el espacio indicado durante el recorrido.",
    "angle": "Para mostrar el paisaje de altura, incluí un tabaquillo en el primer plano sin salir del sendero.",
    "tip": "No toques los morteros ni retires piedras del sitio."
  },
  {
    "slug": "los-siete-saltos",
    "name": "Los Siete Saltos",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/617/ff0/ae3/617ff0ae3ba18853767732.jpg",
    "kind": "Cascadas",
    "about": "El arroyo baja en escalones por la sierra y forma una secuencia de saltos que cambia con el caudal.",
    "access": "Desde la RP 1 dirigite al balneario El Talar y coordiná el recorrido serrano.",
    "walk": "El ascenso continúa por la Cuesta de la Hoyada. Organizá el regreso con margen de luz y elegí una salida guiada.",
    "angle": "Desde un punto firme del sendero, buscá un plano que muestre varios niveles del cauce.",
    "tip": "Llevá agua para toda la salida y calzado con buena adherencia."
  },
  {
    "slug": "chorro-de-san-ignacio",
    "name": "Chorro de San Ignacio",
    "locality": "Villa Larca",
    "source": "https://visitarsanluis.com/localidad/villa-larca/chorro-de-san-ignacio",
    "photo": "https://visitarsanluis.com/storage/app/uploads/public/634/830/e17/thumb_5647_934_518_0_0_crop.webp",
    "kind": "Cascada y complejo municipal",
    "about": "El arroyo cae sobre una pared de roca al pie de los Comechingones. La entrada al sendero está en un complejo recreativo municipal con zona de acampe.",
    "access": "Desde Villa Larca seguí la RP 1 hacia el sur hasta el desvío señalizado al Chorro de San Ignacio.",
    "walk": "Desde el complejo, seguí la senda marcada aguas arriba. Hacé del salto la parada principal y dejá los ramales para una visita más larga.",
    "angle": "Encuadrá el salto y el cauce desde el sendero, con las paredes de roca a los lados.",
    "tip": "Separá la visita a las piletas del paseo hacia el salto para que cada grupo elija su ritmo.",
    "operator": "Municipalidad de Villa Larca"
  },
  {
    "slug": "arroyo-pasos-malos",
    "name": "Arroyo de Pasos Malos",
    "locality": "Villa de Merlo",
    "source": "https://villademerlo.tur.ar/pagina/circuitos/",
    "photo": "https://villademerlo.tur.ar/wp-content/uploads/2025/06/pasos-malos-op.jpg",
    "kind": "Arroyo",
    "about": "El cauce pasa por una quebrada que dificultaba el tránsito de los primeros pobladores con sus animales y carruajes.",
    "access": "Desde Villa de Merlo seguí el acceso pavimentado a Pasos Malos.",
    "walk": "Empezá en el arroyo y recorré la orilla accesible. Reservá otra parte del día si vas hacia la Cascada Olvidada.",
    "angle": "Buscá una vista aguas arriba que muestre la forma de la quebrada.",
    "tip": "Si querés un paseo corto, quedate en el arroyo y almorzá antes de volver a Merlo."
  },
  {
    "slug": "papagayos-san-luis",
    "name": "Papagayos",
    "locality": "Papagayos",
    "source": "https://agenciasanluis.com/2025/01/27/1022576-papagayos-un-camino-por-la-magia-de-las-sierras-y-sus-palmeras/",
    "photo": "https://agenciasanluis.com/wp-content/uploads/2025/01/703d4add-7cbc-4852-8fbf-bb63fb7d8f4f.jpg",
    "kind": "Pueblo serrano",
    "about": "Las palmeras caranday recortan su silueta contra la sierra. Su fibra forma parte de la tradición artesanal local.",
    "access": "Desde el dique seguí la RP 1 hacia el sur pasando por Villa Larca.",
    "walk": "Empezá por el casco y seguí con una parada en el arroyo o en el balneario municipal.",
    "angle": "Fotografiá el palmar desde un espacio de parada habilitado, con la sierra detrás.",
    "tip": "Si solo tenés una tarde, elegí entre el arroyo y una visita a los talleres del pueblo.",
    "operator": "Municipalidad de Papagayos"
  }
];

export function placeMap(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place + ', San Luis, Argentina')}`;
}

export const nearbyLink = {
  href: '/es/nearby',
  title: 'Lugares cerca del Dique Piscu Yaco',
  text: 'Balnearios, capillas y senderos de la Costa de los Comechingones.',
};
