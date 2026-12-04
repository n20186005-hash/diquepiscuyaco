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
  operatorSource?: string;
  observations: string;
  extraFaq?: { question: string; answer: string };
  photoSource?: string;
  trailhead?: string;
}

export const nearbyGuides: NearbyGuide[] = [
  {
    "slug": "quebrada-de-villa-elena",
    "name": "Reserva Natural Quebrada de Villa Elena",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/reserva-natural-quebrada-de-villa-elena",
    "photo": "/nearby-photos/quebrada-de-villa-elena.webp",
    "kind": "Reserva",
    "about": "El arroyo Cortaderas corta la falda serrana entre talas, molles y chañares. La quebrada se conocía como Quebrada del Molino.",
    "access": "Salí de la RP 1 hacia Villa Elena y dirigite al acceso señalizado de la reserva.",
    "walk": "Empezá junto al arroyo y observá cómo se cierra el valle entre las laderas. Para seguir hacia los saltos altos, elegí el itinerario con un guía local.",
    "angle": "Encuadrá el cauce entre los molles desde el sendero.",
    "tip": "Para una primera visita, quedate en el tramo bajo de la reserva.",
    "observations": "En la parte baja, compará el ancho del cauce con los tramos donde las paredes se aproximan. La sombra continua de los molles marca la diferencia entre el fondo de la quebrada y las laderas abiertas.",
    "extraFaq": {
      "question": "¿Dónde conviene terminar una primera caminata?",
      "answer": "El tramo bajo muestra el cauce y el bosque. Si tu objetivo son los saltos altos, prepará esa salida por separado con un guía local."
    }
  },
  {
    "slug": "cascada-esmeralda",
    "name": "Cascada Esmeralda",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/cascada-esmeralda",
    "photo": "/nearby-photos/cascada-esmeralda.webp",
    "kind": "Cascada",
    "about": "Una caída de unos nueve metros desemboca en una olla de roca de la quebrada de Villa Elena.",
    "access": "Entrá por Villa Elena desde la RP 1 y seguí la cartelería de la reserva.",
    "walk": "Desde el acceso seguí el sendero habilitado de la quebrada hasta el salto. Reservá tiempo para regresar por el mismo camino.",
    "angle": "Tomá el salto y su poza en el mismo encuadre desde roca seca o desde el sendero.",
    "tip": "Con chicos, evitá las losas mojadas y el borde de la olla.",
    "observations": "Fijate en el borde rocoso de la olla y en el cambio de color del agua entre el borde y el centro. La perspectiva lateral desde el sendero deja ver el relieve alrededor del salto.",
    "extraFaq": {
      "question": "¿Se ve la olla sin acercarse al borde?",
      "answer": "Sí. Elegí un punto firme del sendero desde el que se vean juntos la caída y el agua, sin bajar a las losas mojadas."
    }
  },
  {
    "slug": "salto-grande-cortaderas",
    "name": "Salto Grande de Cortaderas",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/salto-grande-o-chorro-grande",
    "photo": "/nearby-photos/salto-grande-cortaderas.webp",
    "kind": "Cascada",
    "about": "El Chorro Grande cae desde una pared de unos 70 m cerca de las nacientes del arroyo Cortaderas, entre bosques de altura.",
    "access": "Buscá la entrada de la reserva en Villa Elena y coordiná allí la salida con guía.",
    "walk": "Remontá la quebrada con el guía. Dejá margen de luz para bajar por el mismo trayecto.",
    "angle": "Usá un encuadre vertical para mostrar el bosque al pie y la pared completa.",
    "tip": "Elegí otra salida si buscás un paseo corto de orilla.",
    "observations": "Buscá la línea de agua desde la parte alta de la pared hasta el bosque al pie. La diferencia de escala entre los árboles y la caída se aprecia mejor antes de acercarse.",
    "extraFaq": {
      "question": "¿Puedo usar el mismo plan que para la Cascada Esmeralda?",
      "answer": "Organizá el Salto Grande como una salida larga con guía. Reservá luz para la vuelta y elegí el salto corto para un paseo más breve."
    }
  },
  {
    "slug": "capilla-villa-elena",
    "name": "Capilla de Villa Elena",
    "locality": "Villa Elena, Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/capilla-de-villa-elena",
    "photo": "/nearby-photos/capilla-villa-elena.webp",
    "kind": "Capilla",
    "about": "La capilla marca una loma de Villa Elena. Desde el entorno del templo se abre el valle del Conlara.",
    "access": "Tomá el desvío a Villa Elena desde la RP 1 y usá el destino de la capilla dentro del poblado.",
    "walk": "Rodeá el exterior por el acceso público y dedicá unos minutos a mirar el valle desde la loma.",
    "angle": "Desde el acceso, buscá separar la silueta de la capilla del perfil serrano.",
    "tip": "Si hay una celebración, dejá libre el acceso y reservá la fotografía para el exterior.",
    "observations": "El templo y los terrenos pasaron a la Diócesis de San Luis en 1993. En el sagrario se reutilizó madera de la cruz de pinotea que miraba al valle. Desde afuera, observá cómo la posición en la loma deja abiertas las vistas hacia el Conlara.",
    "operator": "Administración Pastoral de la Costa, Diócesis de San Luis",
    "operatorSource": "https://capillasdelacosta.com.ar/villa-elena/",
    "extraFaq": {
      "question": "¿Cuándo abre para ver el interior?",
      "answer": "La pastoral anuncia apertura los fines de semana y feriados, de 8:00 a 20:00 en verano y de 9:00 a 19:00 en invierno. Consultá el enlace de la diócesis para celebraciones."
    }
  },
  {
    "slug": "balneario-municipal-cortaderas",
    "name": "Camping y Balneario Municipal de Cortaderas",
    "locality": "Cortaderas",
    "source": "https://visitarsanluis.com/localidad/cortaderas/camping-y-balneario-municipal-de-cortaderas",
    "photo": "/nearby-photos/balneario-municipal-cortaderas.webp",
    "kind": "Balneario municipal",
    "about": "El camping del pueblo abre una vista frontal hacia la Sierra de los Comechingones.",
    "access": "Salí de la RP 1 hacia el casco de Cortaderas y seguí el mapa al camping municipal.",
    "walk": "Al llegar, consultá por el sector de visita diurna y el espacio de acampe si pensás quedarte.",
    "angle": "Buscá un claro para encuadrar la línea de la sierra por encima de la arboleda.",
    "tip": "Preguntá al municipio por la temporada de servicios si vas fuera del verano.",
    "operator": "Municipalidad de Cortaderas",
    "observations": "La vista de la sierra sobre la arboleda permite reconocer el cambio entre el casco de Cortaderas y los accesos a la montaña. Es una parada útil entre trayectos por la RP 1."
  },
  {
    "slug": "balneario-el-talar",
    "name": "Camping y Balneario El Talar",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "/nearby-photos/balneario-el-talar.jpg",
    "kind": "Balneario",
    "about": "Junto al arroyo Los Molles, el complejo reúne arboleda, áreas de picnic y piletas alimentadas por el arroyo.",
    "access": "Desde la rotonda de acceso de Los Molles, seguí el desvío pavimentado señalizado al balneario.",
    "walk": "Ubicá primero el área de mesas y después recorré la orilla desde el predio. Para una excursión larga, preguntá por las salidas guiadas.",
    "angle": "Probá un plano abierto que reúna el arroyo, la sombra de los árboles y el pie de sierra.",
    "tip": "Si viajás con chicos, elegí el sector de pileta según su profundidad.",
    "observations": "El arroyo, las piletas y los espacios de picnic cumplen funciones distintas. Recorré primero el predio: la ribera da una escala del arroyo antes de pensar en un ascenso por la quebrada."
  },
  {
    "slug": "cascada-del-aguilucho",
    "name": "Cascada del Aguilucho",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "/nearby-photos/cascada-del-aguilucho.jpg",
    "kind": "Cascada",
    "about": "También llamada Anahí, esta caída se esconde dentro de la quebrada del arroyo Los Molles.",
    "access": "Llegá primero a El Talar por la RP 1. Organizá el acceso al arroyo alto con un guía local.",
    "walk": "El recorrido asciende por el cauce y sectores de piedra. Reservá media jornada y seguí al guía en los cruces.",
    "angle": "Encuadrá el contraste de la pared y el agua desde un apoyo seco indicado por el guía.",
    "tip": "Si querés una parada fácil, quedate en El Talar.",
    "observations": "La pared encajona el salto en el tramo alto del arroyo. Mirá cómo alternan los tramos de roca desnuda con la sombra de la quebrada en el recorrido de ida."
  },
  {
    "slug": "aguada-del-bosque",
    "name": "Aguada del Bosque",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "/nearby-photos/aguada-del-bosque.jpg",
    "kind": "Paraje serrano",
    "about": "Por encima de Los Siete Saltos, los molles y tabaquillos rodean un paraje con morteros de piedra.",
    "access": "Usá El Talar como punto de encuentro para una salida guiada por el arroyo Los Molles.",
    "walk": "Remontá la sierra con un guía local y visitá los morteros desde el espacio indicado durante el recorrido.",
    "angle": "Para mostrar el paisaje de altura, incluí un tabaquillo en el primer plano sin salir del sendero.",
    "tip": "No toques los morteros ni retires piedras del sitio.",
    "observations": "Los morteros son el detalle cultural del recorrido. Miralos desde el punto indicado por el guía y compará su ubicación con la vegetación de altura que rodea el cauce."
  },
  {
    "slug": "los-siete-saltos",
    "name": "Los Siete Saltos",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/blog/post/lugares-imperdibles-para-visitar-en-los-molles",
    "photo": "/nearby-photos/los-siete-saltos.jpg",
    "kind": "Cascadas",
    "about": "El arroyo baja en escalones por la sierra y forma una secuencia de saltos que cambia con el caudal.",
    "access": "Desde la RP 1 dirigite al balneario El Talar y coordiná el recorrido serrano.",
    "walk": "El ascenso continúa por la Cuesta de la Hoyada. Organizá el regreso con margen de luz y elegí una salida guiada.",
    "angle": "Desde un punto firme del sendero, buscá un plano que muestre varios niveles del cauce.",
    "tip": "Llevá agua para toda la salida y calzado con buena adherencia.",
    "observations": "La pendiente reparte la caída en escalones. Desde un apoyo firme, mirá cómo el agua reaparece en distintos niveles, especialmente después de una época de mayor caudal."
  },
  {
    "slug": "chorro-de-san-ignacio",
    "name": "Chorro de San Ignacio",
    "locality": "Villa Larca",
    "source": "https://visitarsanluis.com/localidad/villa-larca/chorro-de-san-ignacio",
    "photo": "/nearby-photos/chorro-de-san-ignacio.webp",
    "kind": "Cascada y complejo municipal",
    "about": "El arroyo cae sobre una pared de roca al pie de los Comechingones. La entrada al sendero está en un complejo recreativo municipal con zona de acampe.",
    "access": "Desde Villa Larca seguí la RP 1 hacia el sur hasta el desvío señalizado al Chorro de San Ignacio.",
    "walk": "Desde el complejo, seguí la senda marcada aguas arriba. Hacé del salto la parada principal y dejá los ramales para una visita más larga.",
    "angle": "Encuadrá el salto y el cauce desde el sendero, con las paredes de roca a los lados.",
    "tip": "Separá la visita a las piletas del paseo hacia el salto para que cada grupo elija su ritmo.",
    "operator": "Municipalidad de Villa Larca",
    "observations": "El salto se conocía como Cola de Caballo. Observá cómo la caída baja por la pared hacia el cauce, y elegí antes de salir del complejo si tu grupo hará solo el salto o continuará hacia la Laguna Milagrosa.",
    "extraFaq": {
      "question": "¿Cómo separo la caminata de la tarde de pileta?",
      "answer": "Acordá la vuelta al complejo antes de salir hacia el salto. Quienes prefieran quedarse pueden elegir las instalaciones del predio y reencontrarse en el acceso del sendero."
    }
  },
  {
    "slug": "arroyo-pasos-malos",
    "name": "Arroyo de Pasos Malos",
    "locality": "Villa de Merlo",
    "source": "https://villademerlo.tur.ar/pagina/circuitos/",
    "photo": "/nearby-photos/arroyo-pasos-malos.jpg",
    "kind": "Arroyo",
    "about": "El cauce pasa por una quebrada que dificultaba el tránsito de los primeros pobladores con sus animales y carruajes.",
    "access": "Desde Villa de Merlo seguí el acceso pavimentado a Pasos Malos.",
    "walk": "Empezá en el arroyo y recorré la orilla accesible. Reservá otra parte del día si vas hacia la Cascada Olvidada.",
    "angle": "Buscá una vista aguas arriba que muestre la forma de la quebrada.",
    "tip": "Si querés un paseo corto, quedate en el arroyo y almorzá antes de volver a Merlo.",
    "observations": "El cauce y el perfil abrupto de la quebrada ayudan a entender el nombre del paraje: el relieve complicaba el paso de los primeros pobladores. La vista aguas arriba muestra mejor la estrechez del paso."
  },
  {
    "slug": "papagayos-san-luis",
    "name": "Papagayos",
    "locality": "Papagayos",
    "source": "https://agenciasanluis.com/2025/01/27/1022576-papagayos-un-camino-por-la-magia-de-las-sierras-y-sus-palmeras/",
    "photo": "/nearby-photos/papagayos-san-luis.jpg",
    "kind": "Pueblo serrano",
    "about": "Las palmeras caranday recortan su silueta contra la sierra. Su fibra forma parte de la tradición artesanal local.",
    "access": "Desde el dique seguí la RP 1 hacia el sur pasando por Villa Larca.",
    "walk": "Empezá por el casco y seguí con una parada en el arroyo o en el balneario municipal.",
    "angle": "Fotografiá el palmar desde un espacio de parada habilitado, con la sierra detrás.",
    "tip": "Si solo tenés una tarde, elegí entre el arroyo y una visita a los talleres del pueblo.",
    "operator": "Municipalidad de Papagayos",
    "observations": "El caranday aporta tanto al paisaje como a los oficios del pueblo. Compará la silueta de las palmeras contra la sierra con el uso de la fibra en las piezas de los talleres."
  },
  {
    "slug": "capilla-nuestra-senora-del-rosario",
    "name": "Capilla Nuestra Señora del Rosario",
    "kind": "Capilla histórica",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/capilla-nuestra-senora-del-rosario",
    "photo": "/nearby-photos/capilla-nuestra-senora-del-rosario.webp",
    "about": "La capilla precede a la fundación de Merlo y figura en un inventario de 1751. Es Monumento Histórico Nacional.",
    "access": "Caminá hasta la Plaza Marqués de Sobremonte en el centro de Merlo.",
    "walk": "Mirala primero desde la plaza y después acercate al acceso para distinguir la escala del templo histórico.",
    "angle": "Desde la plaza, dejá espacio alrededor de la fachada para mostrar su relación con el centro fundacional.",
    "tip": "Si hay oficio religioso, visitá el exterior y retomá el interior cuando termine.",
    "observations": "La plaza fundacional permite leer la capilla en su contexto: el templo histórico antecede al trazado de la villa. Desde lados distintos de la plaza, compará su escala con la de las construcciones posteriores."
  },
  {
    "slug": "biblioteca-popular-leopoldo-lugones",
    "name": "Biblioteca Popular Leopoldo Lugones",
    "kind": "Biblioteca y patrimonio",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/biblioteca-popular-leopoldo-lugones",
    "photo": "/nearby-photos/biblioteca-popular-leopoldo-lugones.webp",
    "about": "La casita rosada de Piedra Blanca conserva muros de adobe, cañas y vigas de algarrobo. Lleva el nombre del escritor que pasaba temporadas en la zona.",
    "access": "Desde el centro de Merlo dirigite al barrio Piedra Blanca, cerca del arroyo limítrofe con Córdoba.",
    "walk": "Empezá por el exterior para observar los materiales y consultá en la biblioteca por el acceso a la sala.",
    "angle": "Enmarcá la fachada rosada entre la vegetación que rodea la casa.",
    "tip": "Es un buen complemento para una visita a El Viejo Molino.",
    "operator": "Biblioteca Popular Leopoldo Lugones",
    "observations": "La casita rosada conserva una combinación de adobe, cañas y madera de algarrobo. Mirá el encuentro entre los muros y la cubierta para reconocer los materiales de la construcción tradicional."
  },
  {
    "slug": "parque-recreativo-merlo",
    "name": "Parque Recreativo de Merlo",
    "kind": "Parque",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/parque-recreativo",
    "photo": "/nearby-photos/parque-recreativo-merlo.webp",
    "about": "El parque de Barranca Colorada reúne circuitos pavimentados, canchas, juegos inclusivos y réplicas de dinosaurios a escala natural.",
    "access": "Buscá el acceso bajo el puente de piedra en avenida del Libertador San Martín.",
    "walk": "Empezá por la zona de juegos y seguí los caminos asfaltados hasta la arboleda y las canchas.",
    "angle": "En las réplicas de dinosaurios, dejá espacio para encuadrarlas enteras junto con los árboles.",
    "tip": "El ingreso al parque es gratuito. Los vehículos motorizados y las mascotas quedan fuera del predio.",
    "observations": "El puente de piedra sirve de referencia al llegar. Desde allí, los senderos separan el paseo por la arboleda de las canchas y los juegos; las réplicas de dinosaurios son una buena parada para chicos."
  },
  {
    "slug": "reserva-el-viejo-molino",
    "name": "Reserva El Viejo Molino",
    "kind": "Reserva natural e histórica",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/reserva-el-viejo-molino",
    "photo": "/nearby-photos/reserva-el-viejo-molino.webp",
    "about": "En Piedra Blanca Arriba quedan restos de un molino harinero hidráulico que funcionó entre los siglos XIX y XX. El arroyo marca el límite con Córdoba.",
    "access": "Dirigite a Piedra Blanca Arriba y buscá la entrada de la reserva con su nombre completo.",
    "walk": "Entrá por el bosque y observá los restos del molino antes de acercarte al arroyo por los caminos habilitados.",
    "angle": "Buscá un encuadre que deje ver la mampostería junto a la sombra del bosque.",
    "tip": "No subas a los restos del molino. Podés completar el paseo con la biblioteca de Piedra Blanca.",
    "observations": "Observá la posición de los restos del molino respecto del arroyo que aportaba la fuerza motriz. Las visitas interpretativas municipales relacionan la actividad harinera con el bosque actual.",
    "operator": "Municipalidad de Villa de Merlo",
    "operatorSource": "https://agenciasanluis.com/2026/01/10/1133812-la-reserva-viejo-molino-un-atractivo-natural-imperdible-para-descubrir-en-merlo/",
    "extraFaq": {
      "question": "¿Quién organiza las visitas interpretativas?",
      "answer": "La Municipalidad de Villa de Merlo programa recorridos interpretativos gratuitos. Consultá su agenda para elegir la fecha."
    }
  },
  {
    "slug": "el-azud-piedra-blanca",
    "name": "El Azud de Piedra Blanca",
    "kind": "Laguna y reserva",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/el-azud-piedra-blanca",
    "photo": "/nearby-photos/el-azud-piedra-blanca.webp",
    "about": "Una acequia deriva agua del arroyo Pasos Malos hacia esta laguna de Piedra Blanca Arriba. El sistema abastecía a vecinos que regaban por turnos.",
    "access": "Desde Merlo entrá a Piedra Blanca Arriba y buscá El Azud, el acceso al predio de la laguna.",
    "walk": "Caminá primero por la orilla habilitada. Para alargar el paseo, seguí el sendero del bosque de molles hacia Pasos Malos.",
    "angle": "Desde tierra firme, buscá los reflejos de la vegetación en el agua a primera hora.",
    "tip": "Si hacés el tramo hacia Pasos Malos, resolvé el regreso antes de salir.",
    "observations": "La acequia y el espejo de agua cuentan cómo se repartía el agua para riego. Identificá la orilla de la laguna antes de tomar el sendero por el bosque hacia Pasos Malos."
  },
  {
    "slug": "casa-del-poeta-antonio-esteban-aguero",
    "name": "Casa del Poeta Antonio Esteban Agüero",
    "kind": "Casa museo",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/casa-del-poeta-antonio-esteban-aguero",
    "photo": "/nearby-photos/casa-del-poeta-antonio-esteban-aguero.webp",
    "about": "La casa del poeta conserva materiales literarios y personales. El centro cultural contiguo contrapone una fachada moderna con la arquitectura de la vivienda histórica.",
    "access": "Desde la Plaza Marqués de Sobremonte, caminá hasta Poeta Agüero 380.",
    "walk": "Empezá por los ambientes de la casa y seguí con la exposición del centro cultural. Buscá la relación entre el poeta y el nombre Piscu Yaco.",
    "angle": "Desde la calle, encuadrá la transición entre la casa histórica y el volumen moderno.",
    "tip": "Consultá el programa cultural si querés combinar el museo con una actividad del auditorio.",
    "observations": "La vivienda natal fue declarada Patrimonio Cultural provincial en 1992. La fachada de la casa y el centro cultural contiguo permiten distinguir el espacio doméstico del lugar que hoy presenta exposiciones."
  },
  {
    "slug": "mirador-del-tala-caido",
    "name": "Mirador del Tala Caído",
    "kind": "Mirador",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-del-tala-caido",
    "photo": "/nearby-photos/mirador-del-tala-caido.webp",
    "about": "La parada de la Ruta 5 se reconoce por el letrero de Villa de Merlo y abre una vista hacia el Valle del Conlara.",
    "access": "Subí desde Merlo por la Ruta 5 hacia el Filo Serrano y entrá al mirador señalizado.",
    "walk": "Primero mirá hacia la ciudad bajo el letrero y después seguí el horizonte hasta la llanura del valle.",
    "angle": "Incluí el nombre de Villa de Merlo en un plano amplio desde el área de parada.",
    "tip": "Elegí el espacio de estacionamiento y evitá detenerte en las curvas del camino.",
    "observations": "Usá el letrero de Villa de Merlo para orientar el primer plano. Después seguí la transición visual desde las casas hasta la llanura del Conlara."
  },
  {
    "slug": "mirador-del-penon-colorado",
    "name": "Mirador del Peñón Colorado",
    "kind": "Mirador serrano",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-del-penon-colorado",
    "photo": "/nearby-photos/mirador-del-penon-colorado.webp",
    "about": "Un pequeño monolito identifica el punto panorámico entre el bosque serrano, el Arroyo del Tigre y la apertura del Valle del Conlara.",
    "access": "Usá la ficha del Peñón Colorado para ubicar el acceso en Merlo antes de emprender la subida.",
    "walk": "Desde el sendero, rodeá el bosque hasta el monolito y usalo como referencia para distinguir el cauce del valle lejano.",
    "angle": "Enmarcá la vista con las copas de los árboles, desde el espacio de observación.",
    "tip": "Llevá calzado adherente y evitá los bordes de roca con el terreno mojado.",
    "observations": "El monolito sirve para ubicar el punto de observación entre los árboles. Desde allí compará el valle amplio con el corte más estrecho del Arroyo del Tigre."
  },
  {
    "slug": "mirador-cabeza-del-indio",
    "name": "Mirador Cabeza del Indio",
    "kind": "Mirador y restaurante",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-cabeza-del-indio",
    "photo": "/nearby-photos/mirador-cabeza-del-indio.webp",
    "about": "Una formación rocosa da nombre a este mirador de Pasos Malos. En el predio hay una torre panorámica y un espacio gastronómico de troncos y cañas.",
    "access": "Cerca del final del asfalto a Pasos Malos, tomá la calle de tierra indicada hacia el mirador.",
    "walk": "Buscá primero la silueta de roca que da nombre al lugar y después observá el valle desde el área de mirador habilitada.",
    "angle": "Usá un encuadre cerrado para resaltar el perfil rocoso sobre el bosque.",
    "tip": "Programá esta visita y la parada en el arroyo como dos destinos del mismo paseo.",
    "observations": "La silueta de roca da nombre al lugar. En el predio, la torre y el comedor con troncos y cañas ofrecen dos puntos distintos para observar la relación con la ladera."
  },
  {
    "slug": "mirador-de-la-amistad",
    "name": "Mirador de la Amistad",
    "kind": "Mirador peatonal",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-de-la-amistad",
    "photo": "/nearby-photos/mirador-de-la-amistad.webp",
    "about": "El mirador permite observar el Valle del Conlara y la sierra en un paseo con poco desnivel.",
    "access": "Buscá el Mirador de la Amistad en Villa de Merlo con el mapa de esta ficha y llegá al acceso señalizado.",
    "walk": "Seguí el tramo de poco desnivel hasta el punto abierto. Girá desde la ladera hacia el valle para distinguir ambos relieves.",
    "angle": "Encuadrá el valle con vegetación serrana en primer plano.",
    "tip": "Elegí este paseo si preferís una caminata corta y con poco desnivel.",
    "observations": "Aprovechá el tramo de poco desnivel para hacer una pausa en el punto abierto. Mirá primero el pie de sierra y después la extensión del valle hacia el oeste."
  },
  {
    "slug": "mirador-del-sol",
    "name": "Mirador del Sol",
    "kind": "Mirador serrano",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-del-sol",
    "photo": "/nearby-photos/mirador-del-sol.webp",
    "about": "El mirador se sitúa en el faldeo occidental de los Comechingones. Desde su playón se ve cómo se abre el valle al pasar la última línea de casas de Merlo.",
    "access": "Subí por la Ruta 5, pasando el arroyo del Rincón, y usá el playón de estacionamiento.",
    "walk": "Recorré el borde habilitado y ubicá el centro de Merlo antes de seguir hacia el Filo.",
    "angle": "Probá una panorámica hacia el oeste para abarcar la llanura del Conlara.",
    "tip": "El mirador tiene acceso gratuito. Evitá subir por el camino de cornisa con niebla.",
    "observations": "Desde el playón, la vista gana profundidad si ubicás primero las casas de Merlo y después el horizonte de la llanura. En días despejados se aprecia bien el cambio entre el faldeo y el valle."
  },
  {
    "slug": "mirador-de-los-condores",
    "name": "Mirador de los Cóndores",
    "kind": "Mirador de altura",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/mirador-de-los-condores",
    "photo": "/nearby-photos/mirador-de-los-condores.webp",
    "about": "El complejo de aventura se sitúa por encima de los 2.000 m, cerca del final del circuito Filo Serrano.",
    "access": "Subí por la Ruta 5 hacia el Filo y preparate para el tramo consolidado posterior al final del asfalto.",
    "walk": "Desde el punto habilitado, mirá hacia los valles y consultá en el complejo por las actividades si pensás quedarte.",
    "angle": "Usá un plano amplio con el filo y el valle, dejando el teleobjetivo para las aves.",
    "tip": "Llevá abrigo cortaviento aunque haga calor en la ciudad.",
    "observations": "En el Filo, observá cómo cambia la perspectiva al quedar por encima del faldeo. Antes de salir del área habilitada, fijate en el viento y en las condiciones de visibilidad."
  },
  {
    "slug": "avenida-del-sol",
    "name": "Avenida del Sol",
    "kind": "Paseo comercial",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/avenida-del-sol",
    "photo": "/nearby-photos/avenida-del-sol.webp",
    "about": "La avenida concentra restaurantes, ferias y galerías. Marca la transición del casco fundacional hacia otros barrios de Merlo.",
    "access": "Empezá donde Marqués de Sobremonte cruza Presbítero Becerra.",
    "walk": "Caminá hacia Avenida Dos Venados y hacé una pausa en el patio de la Galería del Sol o la feria si está abierta.",
    "angle": "Fotografiá el patio de la galería desde el espacio público para mostrar sus niveles y palmeras.",
    "tip": "Es una buena base para cenar al regreso de un paseo serrano.",
    "observations": "El tramo que empieza en Presbítero Becerra enlaza la calle histórica con el paseo comercial. El patio con palmeras de la Galería del Sol es un buen contraste con el movimiento continuo de la avenida."
  },
  {
    "slug": "reserva-natural-mogote-bayo",
    "name": "Reserva Provincial Mogote Bayo",
    "kind": "Reserva provincial",
    "locality": "Villa de Merlo",
    "source": "https://visitarsanluis.com/localidad/villa-de-merlo/reserva-natural-mogote-bayo",
    "photo": "/nearby-photos/reserva-natural-mogote-bayo.webp",
    "about": "En la ladera de los Comechingones, la reserva protege manantiales y bosque nativo. El área de visita tiene senderos interpretativos y sectores de acceso guiado.",
    "access": "Seguí el circuito serrano de Merlo hasta la recepción de Mogote Bayo.",
    "walk": "Empezá por la cartelería de la zona de uso público y consultá por el Vía Crucis. Coordiná con un guía habilitado para continuar a la zona de uso intermedio.",
    "angle": "Desde los espacios autorizados, combiná bosque serrano y vistas al valle.",
    "tip": "El área núcleo está cerrada al público. Respetá la zonificación de senderos.",
    "operator": "Provincia de San Luis y Fundación Espacios Verdes",
    "observations": "Los senderos interpretativos permiten relacionar el bosque con los manantiales que protege la reserva. Leé el mapa de zonas en recepción antes de decidir cuánto avanzar.",
    "extraFaq": {
      "question": "¿Puedo seguir por cualquier sendero desde la recepción?",
      "answer": "Empezá en la zona de uso público. Para el área de uso intermedio, coordiná el recorrido con un guía habilitado por la reserva."
    }
  },
  {
    "slug": "museo-inti",
    "name": "Museo Inti",
    "kind": "Museo",
    "locality": "Villa Larca",
    "source": "https://visitarsanluis.com/localidad/villa-larca/museo-inti",
    "photo": "/nearby-photos/museo-inti.webp",
    "about": "La colección de Villa Larca reúne artesanías, reproducciones fotográficas de arte rupestre de Los Quebrachos, tallas y piezas de historia natural.",
    "access": "Llegá a Villa Larca por la RP 1 y buscá el museo dentro del pueblo.",
    "walk": "Empezá por las fotografías y seguí con los tejidos y objetos de palma caranday para reconocer técnicas de la región.",
    "angle": "Consultá antes de fotografiar piezas de cerca y evitá usar flash.",
    "tip": "Coordiná una visita guiada para conocer el contexto de las piezas.",
    "operator": "Museo Inti, colección de Daniel Muñoz",
    "observations": "Poné en relación las fotografías de arte rupestre con los objetos de palma caranday y los textiles. La visita guiada añade contexto a piezas que proceden de épocas y lugares distintos."
  },
  {
    "slug": "bebedero-historico",
    "name": "Bebedero Histórico de Los Molles",
    "kind": "Patrimonio público",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/localidad/los-molles/bebedero-historico",
    "photo": "/nearby-photos/bebedero-historico.webp",
    "about": "Obras Sanitarias de la Nación construyó el bebedero en 1938. Los vecinos recogían agua en baldes y los animales bebían allí al final de la jornada.",
    "access": "Entrá al casco de Los Molles desde la RP 1 y buscá el punto patrimonial en el mapa.",
    "walk": "Leé la cartelería del bebedero y seguí el paseo del agua hacia el grifo histórico si tenés tiempo.",
    "angle": "Tomá un plano entero del bebedero que incluya su cartel interpretativo.",
    "tip": "Combiná esta parada corta con la Casa de Doroteo Olmedo.",
    "observations": "La cartelería de 1938 permite entender los dos usos que compartía el punto de agua: llenar baldes para las casas y dar de beber a los animales de trabajo."
  },
  {
    "slug": "casa-de-doroteo-olmedo",
    "name": "Casa de Doroteo Olmedo",
    "kind": "Casa histórica",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/localidad/los-molles/casa-de-doroteo-olmedo",
    "photo": "/nearby-photos/casa-de-doroteo-olmedo.webp",
    "about": "La antigua vivienda de Doroteo Olmedo alojó oficinas del primer centro cívico cuando Los Molles y Carpintería compartían administración.",
    "access": "Dirigite a la calle Doroteo Olmedo en Los Molles.",
    "walk": "Empezá por la fachada y consultá por el recorrido de los documentos y testimonios vecinales.",
    "angle": "Desde la calle, encuadrá el frente completo para observar la escala de la antigua casa cívica.",
    "tip": "La institución informa visitas gratuitas. Coordiná el acceso antes de viajar.",
    "operator": "Casa de la Historia Doroteo Olmedo",
    "observations": "La vivienda alojó oficinas públicas cuando Los Molles y Carpintería compartían jurisdicción. Durante la visita, preguntá cómo se combinaban las tareas municipales con la vida familiar."
  },
  {
    "slug": "sagrado-corazon-los-molles",
    "name": "Monumento al Sagrado Corazón de Jesús",
    "kind": "Monumento",
    "locality": "Los Molles",
    "source": "https://visitarsanluis.com/localidad/los-molles/cristo-sagrado-corazon-de-jesus-emblematico-monumento-en-la-localidad-de-los-molles",
    "photo": "/nearby-photos/sagrado-corazon-los-molles.webp",
    "about": "El monumento municipal de Los Molles, restaurado en 2021, lleva al pie una oración en español, portugués e inglés.",
    "access": "Buscalo en avenida 25 de Mayo, frente a la oficina de turismo.",
    "walk": "Acercate primero a la placa multilingüe y después retrocedé para mirar el manto y la figura completa.",
    "angle": "Incluí la sierra de fondo desde un espacio peatonal y mantené libre la vereda.",
    "tip": "La ubicación frente a turismo permite combinar la parada con una consulta por los paseos serranos.",
    "observations": "La placa en tres idiomas aporta un detalle que se pierde desde la ruta. Mirá primero la inscripción y luego la figura completa desde un espacio peatonal."
  },
  {
    "slug": "museo-y-centro-cultural-de-carpinteria",
    "name": "Museo y Centro Cultural de Carpintería",
    "kind": "Museo y centro cultural",
    "locality": "Carpintería",
    "source": "https://visitarsanluis.com/localidad/carpinteria/museo-y-centro-cultural-de-carpinteria",
    "photo": "/nearby-photos/museo-y-centro-cultural-de-carpinteria.webp",
    "about": "La colección permanente aborda la historia de los primeros pobladores y la minería. El edificio de dos plantas recoge formas constructivas locales y aloja exposiciones temporarias.",
    "access": "Entrá por calle Augusto Arias, cerca de avenida Los Mandarinos y del Concejo Deliberante.",
    "walk": "Dedicá la primera parte de la visita a las salas históricas y después recorré la exposición temporal.",
    "angle": "Desde la calle, fotografiá el museo con la vegetación del entorno del arroyo Carmona.",
    "tip": "La ficha turística indica entrada gratuita. Consultá qué exposición está en cartel.",
    "observations": "Compará las formas constructivas locales del edificio con la organización de las salas contemporáneas. La exposición permanente permite relacionar los primeros pobladores con la historia minera."
  },
  {
    "slug": "monasterio-de-belen",
    "name": "Monasterio de Belén",
    "kind": "Monasterio",
    "locality": "Carpintería",
    "source": "https://visitarsanluis.com/localidad/carpinteria/monasterio-de-belen",
    "photo": "/nearby-photos/monasterio-de-belen.webp",
    "about": "El monasterio de las Monjas de Belén reúne dos casas dedicadas a la oración y un espacio de hospitalidad separado de la clausura.",
    "access": "Buscá el pórtico en avenida Los Mandarinos al 4000. El acceso por el camino a Cerro de Oro incluye un tramo de tierra.",
    "walk": "Avisá antes de ir y limitá la visita al atrio y los espacios que indique la comunidad.",
    "angle": "Fotografiá el pórtico o el paisaje exterior solo donde se permita.",
    "tip": "Mantené el silencio y respetá los sectores de clausura.",
    "operator": "Monjas de Belén",
    "observations": "La distribución distingue los espacios de hospitalidad de las casas de clausura. Desde el atrio autorizado se entiende por qué el silencio forma parte de la visita."
  },
  {
    "slug": "balneario-y-camping-municipal-de-papagayos",
    "name": "Balneario y Camping Municipal de Papagayos",
    "kind": "Balneario municipal",
    "locality": "Papagayos",
    "source": "https://visitarsanluis.com/localidad/papagayos/balneario-y-camping-municipal-de-papagayos",
    "photo": "/nearby-photos/balneario-y-camping-municipal-de-papagayos.webp",
    "about": "El camping reúne pileta, mesas, asadores y canchas cerca del arroyo y el palmar de caranday.",
    "access": "Buscá la entrada en Los Aguaribayes y Ruta Provincial 1, en el acceso a Papagayos.",
    "walk": "Ubicá el sector de picnic al llegar. Si querés remontar el arroyo, consultá allí por guías para las excursiones.",
    "angle": "Tomá una vista que reúna las palmeras con la falda de la sierra desde el predio.",
    "tip": "Consultá la temporada de pileta y las condiciones de acampe al municipio.",
    "operator": "Municipalidad de Papagayos",
    "observations": "Los asadores y las palmeras ayudan a situar el paseo corto dentro del predio. Para remontar el arroyo, usá el mismo balneario como punto de encuentro con un guía."
  },
  {
    "slug": "laguna-de-cristal",
    "name": "Laguna de Cristal",
    "kind": "Poza serrana",
    "locality": "Papagayos",
    "source": "https://visitarsanluis.com/localidad/papagayos/laguna-de-cristal",
    "photo": "/nearby-photos/laguna-de-cristal.webp",
    "about": "La cascada Don Bosco desemboca en esta poza del brazo sur del arroyo Papagayos.",
    "access": "El punto de partida es el balneario municipal de Papagayos. Coordiná la caminata con un guía local.",
    "walk": "Remontá el arroyo con el guía y seguí el brazo sur desde la confluencia para alcanzar la poza al pie del salto.",
    "angle": "Desde la orilla que indique el guía, encuadrá el agua y la cascada Don Bosco en el mismo plano.",
    "tip": "Programá esta caminata aparte del picnic. El acceso requiere recorrer tramos del cauce.",
    "observations": "En el brazo sur, la cascada Don Bosco y la poza forman un solo conjunto. Desde un punto seco, compará el cauce encajado aguas arriba con la superficie más quieta de la laguna.",
    "extraFaq": {
      "question": "¿Qué ramal lleva a la Laguna de Cristal?",
      "answer": "En la confluencia del arroyo Papagayos, la Laguna de Cristal queda por el brazo sur. El brazo norte conduce a la Cascada Escondida."
    }
  },
  {
    "slug": "la-cueva-de-los-duendes",
    "name": "Cueva de los Duendes",
    "kind": "Gruta y mirador",
    "locality": "Papagayos",
    "source": "https://visitarsanluis.com/localidad/papagayos/la-cueva-de-los-duendes",
    "photo": "/nearby-photos/la-cueva-de-los-duendes.webp",
    "about": "Desde la gruta serrana se distinguen los cerros Pelado, Negro y Verde, además del valle del Corralito.",
    "access": "Encontrate con un guía habilitado en el balneario municipal de Papagayos.",
    "walk": "La caminata sigue el arroyo y una huella serrana. Cruzá la tranquera únicamente con el guía.",
    "angle": "Fotografiá la abertura de la gruta desde un apoyo firme y reservá un plano distinto para el valle.",
    "tip": "El ingreso requiere guía habilitado. Llevá calzado para sendero y agua.",
    "observations": "La entrada de la gruta enmarca el terreno hacia el valle del Corralito. La vista exterior permite distinguir las cumbres de los cerros Pelado, Negro y Verde.",
    "extraFaq": {
      "question": "¿Puedo pasar la tranquera por mi cuenta?",
      "answer": "El acceso se hace con un guía o baqueano habilitado. Encontrate con él en el balneario y seguí sus indicaciones en la tranquera."
    }
  },
  {
    "slug": "plaza-manuel-zalazar",
    "name": "Plaza Manuel Zalazar",
    "locality": "Carpintería",
    "kind": "Plaza pública",
    "source": "https://visitarsanluis.com/blog/post/plaza-manuel-zalazar",
    "about": "La antigua toma de agua de Carpintería se reutilizó como biblioteca infantil, la Casita de Cuentos. En la misma plaza se conservan una rueda de carreta y el escenario de la Fiesta Provincial de los 101 Chivos.",
    "access": "Desde la RP 1, entrá al centro de Carpintería. La plaza ocupa la manzana entre San Martín, Coronel Pringles, Manuel Zalazar y Belgrano.",
    "walk": "Empezá por la Casita de Cuentos, seguí hacia la rueda de carreta y terminá por el lado de San Martín, frente a la capilla de Luján. Los juegos infantiles quedan dentro de la plaza.",
    "angle": "Desde un sendero interior, encuadrá la Casita de Cuentos con los árboles de la plaza. Al atardecer, fijate en los faroles del Árbol de la Esperanza.",
    "tip": "Si vas con chicos, dejá tiempo para los juegos. Para completar la parte histórica, seguí hacia el museo de Carpintería.",
    "operator": "Municipalidad de Carpintería",
    "photo": "/nearby-photos/plaza-manuel-zalazar.webp",
    "observations": "La Casita de Cuentos conserva la huella de la antigua toma de agua. La rueda de carreta y el escenario suman dos referencias distintas a la historia y a los encuentros actuales del pueblo.",
    "extraFaq": {
      "question": "¿Dónde conviene encontrarse si el grupo se separa?",
      "answer": "Usá la Casita de Cuentos como punto de encuentro dentro de la plaza. La capilla queda al cruzar San Martín."
    }
  },
  {
    "slug": "plaza-san-martin-los-molles",
    "name": "Plaza General San Martín",
    "locality": "Los Molles",
    "kind": "Plaza pública",
    "source": "https://visitarsanluis.com/blog/post/plaza-general-san-martin-los-molles-san-luis",
    "about": "La plaza se levantó en terrenos donados por la familia Chirino. La arboleda rodea el antiguo tanque de Obras Sanitarias, convertido en biblioteca, una parada que ayuda a entender cómo cambió el abastecimiento de agua del pueblo.",
    "access": "Desde la RP 1, entrá a Los Molles por avenida 25 de Mayo. La plaza queda entre esa avenida, Pringles, Belgrano y Simeón Chirino.",
    "walk": "Cruzá los senderos de la plaza hasta el edificio del antiguo tanque. Después seguí por Simeón Chirino hacia la jabonería o continuá el paseo histórico hasta el bebedero.",
    "angle": "Desde el sendero frente a la biblioteca, dejá que las ramas enmarquen el antiguo tanque. Acercate para mostrar cómo se adaptó el edificio a su nuevo uso.",
    "tip": "La cartelera de la biblioteca sirve para consultar actividades. Contá la visita a su interior aparte del paseo por la plaza.",
    "operator": "Municipalidad de Los Molles",
    "photo": "/nearby-photos/plaza-san-martin-los-molles.webp",
    "observations": "La biblioteca ocupa el antiguo tanque sanitario. Compará su volumen con el resto de la plaza y completá la historia del agua con el bebedero histórico del pueblo.",
    "extraFaq": {
      "question": "¿La biblioteca queda en otro edificio del pueblo?",
      "answer": "Funciona dentro de la plaza, en el antiguo tanque de Obras Sanitarias. Para actividades o acceso interior, mirá la cartelera del edificio."
    }
  },
  {
    "slug": "inalen-los-molles",
    "name": "Jabonería Artesanal Inalen",
    "locality": "Los Molles",
    "kind": "Taller artesanal",
    "source": "https://visitarsanluis.com/localidad/los-molles/inalen-fabrica-de-jabones-artesanales",
    "about": "En el taller de Los Molles se elaboran jabones mediante un proceso en frío. La visita permite conocer el papel de los aceites y las plantas aromáticas en la elaboración artesanal.",
    "access": "Desde la plaza General San Martín, caminá por calle Simeón Chirino unos 200 m hacia el norte. El taller está sobre esa calle, sin numeración.",
    "walk": "Consultá con el taller por la visita guiada. Durante el recorrido, preguntá por la mezcla de aceites y por las plantas aromáticas que se incorporan a cada preparación.",
    "angle": "Pedí permiso para fotografiar la elaboración. Para un primer plano, buscá las distintas texturas en las pastillas o en los ingredientes de la muestra.",
    "tip": "Si tu interés es ver la elaboración, acordá la visita antes de ir. Podés combinarla a pie con el antiguo tanque de la plaza.",
    "operator": "Jabonería Artesanal Inalen",
    "photo": "/nearby-photos/inalen-los-molles.webp",
    "observations": "En el taller, preguntá en qué momento del proceso en frío se incorporan los ingredientes aromáticos. Los aceites y las hierbas ayudan a entender las diferencias entre las preparaciones.",
    "extraFaq": {
      "question": "¿La demostración y la compra de productos requieren el mismo tiempo?",
      "answer": "Si querés ver la elaboración, acordá la visita guiada con el taller. Para una parada más breve, consultá por el horario del local."
    }
  },
  {
    "slug": "iglesia-la-merced-villa-larca",
    "name": "Iglesia Nuestra Señora de La Merced",
    "locality": "Villa Larca",
    "kind": "Iglesia histórica",
    "source": "https://agenciasanluis.com/2025/09/22/1096347-villa-larca-un-pueblo-bajo-la-proteccion-de-nuestra-senora-de-la-merced/",
    "about": "El templo actual se terminó en 1950, en el mismo solar en el que se levantaba la iglesia anterior. En el interior se conservan la imagen de la Virgen y algunas de las antiguas campanas. La devoción ya aparece en un testamento local de 1750.",
    "access": "Entrá desde la RP 1 al casco de Villa Larca. La iglesia se encuentra frente a la plaza del pueblo. El acceso al Chorro de San Ignacio queda fuera del casco, hacia el sur.",
    "walk": "Empezá frente al templo para reconocer la relación entre la iglesia y la plaza. Si está abierto, buscá la imagen de La Merced y consultá por las campanas del edificio anterior.",
    "angle": "Desde la plaza podés abarcar la fachada. En el interior, respetá el culto y pedí permiso antes de sacar fotos.",
    "tip": "Si combinás la visita con la cascada, reservá la caminata serrana para las horas de luz y dejá el casco como parada de regreso.",
    "operator": "Administración Pastoral de la Costa, Diócesis de San Luis",
    "photo": "/nearby-photos/iglesia-la-merced-villa-larca.webp",
    "observations": "La iglesia de 1950 conserva objetos del templo anterior. La imagen de la Virgen y las campanas antiguas vinculan el interior actual con la historia del solar frente a la plaza.",
    "extraFaq": {
      "question": "¿Qué conserva la iglesia del edificio anterior?",
      "answer": "En el templo actual se conservan la imagen de la Virgen de La Merced y algunas campanas del templo viejo."
    }
  },
  {
    "slug": "capilla-san-pedro-papagayos",
    "name": "Capilla San Pedro Apóstol",
    "locality": "Papagayos",
    "kind": "Capilla histórica",
    "source": "https://agenciasanluis.com/2024/06/29/953922-el-pueblo-de-papagayos-honro-a-su-santo-patrono-con-una-misa-y-procesion/",
    "about": "Frente a la plaza de Papagayos se reconoce la capilla por su fachada de piedra y el campanario lateral. El templo se bendijo en 1960, después de que los vecinos eligieran a San Pedro como patrono en 1954.",
    "access": "Desde la RP 1, entrá al casco de Papagayos y buscá la capilla sobre calle 29 de Junio, frente a la plaza central.",
    "walk": "Mirá la fachada desde la plaza y cruzá a la vereda de la capilla para observar la piedra de cerca. La fiesta patronal se celebra el 29 de junio y la procesión pasa por las calles del casco.",
    "angle": "Usá una diagonal desde la plaza para incluir el campanario junto con la entrada. En días de celebración, dejá libre la vereda.",
    "tip": "Si el templo está cerrado, la fachada se aprecia desde la plaza. Para los horarios de culto, consultá a la pastoral local.",
    "operator": "Administración Pastoral de la Costa, Diócesis de San Luis",
    "photo": "/nearby-photos/capilla-san-pedro-papagayos.webp",
    "photoSource": "https://agenciasanluis.com/2026/10/26/1224733-miercoles-28-papagayos-celebra-62-anos-de-autonomia-entre-palmeras-sierras-y-tradiciones/",
    "observations": "La piedra de la fachada y el campanario a un lado del acceso se distinguen mejor desde la plaza. El recorrido de la fiesta patronal une ese frente con las calles del casco.",
    "extraFaq": {
      "question": "¿En qué fecha pasa la procesión por el casco?",
      "answer": "La fiesta patronal es el 29 de junio. La parroquia anuncia el programa de la celebración y el horario de la procesión."
    }
  },
  {
    "slug": "cascada-escondida-papagayos",
    "name": "Cascada Escondida de Papagayos",
    "locality": "Papagayos",
    "kind": "Cascada y senderismo guiado",
    "source": "https://visitarsanluis.com/blog/post/cascada-escondida",
    "about": "Esta caída de unos cinco metros se encuentra en el brazo norte del arroyo Papagayos. En la confluencia, el itinerario se separa del que sigue por el brazo sur hacia la Laguna de Cristal.",
    "access": "Desde Papagayos seguí la RP 1 hacia el sur, pasá el puente sobre el arroyo y tomá el desvío al balneario. Ese es el punto de encuentro con el guía para continuar a pie.",
    "walk": "Remontá el arroyo desde el balneario con un guía local. Pasá por el dique Parrillas y la Olla El Reloj hasta la confluencia. Tomá el brazo norte para llegar a la Cascada Escondida y regresá por la misma senda.",
    "angle": "Desde una superficie firme indicada por el guía, usá un encuadre vertical para reunir la caída y la roca del cauce.",
    "tip": "Llevá calzado con agarre, agua y tiempo para volver con luz. Consultá antes de salir por el estado del arroyo y los cruces.",
    "photo": "/nearby-photos/cascada-escondida-papagayos.webp",
    "trailhead": "Balneario y Camping Municipal de Papagayos",
    "observations": "La confluencia es el punto clave del itinerario: el brazo norte lleva a esta caída y el sur continúa hacia Laguna de Cristal. En el salto, la roca oscura resalta la línea clara del agua.",
    "extraFaq": {
      "question": "¿A qué lugar tengo que navegar para encontrar al guía?",
      "answer": "Usá el enlace al inicio del sendero para llegar al balneario municipal. La búsqueda de la Cascada Escondida identifica la caída, a la que se llega a pie por el brazo norte."
    }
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
