function samplePhoto(file: string, alt: string, sourceUrl: string, author?: string) {
  return { src: `/fotos-muestra/home/${file}.webp`, alt, sourceUrl, author };
}

const sociedadSecundaria = samplePhoto(
  "sociedad-mercado-san-telmo",
  "Visitantes en el mercado de San Telmo, Buenos Aires",
  "https://www.pexels.com/photo/crowd-in-market-hall-17914082/",
  "Gonzalo Acuña",
);

// Selección fija de la home. La portada de sección reutiliza parte del conjunto.
export const editorialPhotos = {
  apertura: samplePhoto(
    "apertura-cosecha-vinedo",
    "Trabajador cosechando uvas en un viñedo de Mendoza, con la cordillera de fondo",
    "https://www.pexels.com/photo/person-harvesting-grapes-in-a-vineyard-10922964/",
    "Gonzalo Acuña",
  ),
  principales: [
    samplePhoto(
      "principales-feria-mercado",
      "Feriante en un mercado de Mendoza",
      "https://www.pexels.com/photo/candid-shot-of-a-man-in-a-cap-sitting-and-holding-a-leather-object-at-a-market-16894035/",
      "lair arce",
    ),
    samplePhoto(
      "principales-feria-recoleta",
      "Personas en la feria de Recoleta, Buenos Aires",
      "https://www.pexels.com/photo/buenos-aires-outdoor-market-scene-in-recoleta-32441027/",
      "Andres Alaniz",
    ),
    samplePhoto(
      "principales-encuentro-parque",
      "Un grupo participa de una actividad al aire libre en un parque",
      "https://www.pexels.com/photo/group-of-people-divided-into-two-teams-7551186/",
      "RDNE Stock project",
    ),
    samplePhoto(
      "principales-ciudad-mendoza",
      "Vista de Mendoza con la cordillera al fondo",
      "https://www.pexels.com/photo/trees-and-buildings-in-city-19104652/",
      "Nano Erdozain",
    ),
    samplePhoto(
      "principales-vinedos-tunuyan",
      "Filas de viñedos en Tunuyán, Mendoza",
      "https://www.pexels.com/photo/vast-vineyard-landscape-in-tunuyan-mendoza-31025244/",
      "Mariana La Regina",
    ),
    samplePhoto(
      "principales-camino-andino",
      "Camino que atraviesa un paisaje montañoso en Mendoza",
      "https://www.pexels.com/photo/desert-mountain-road-in-mendoza-argentina-31313512/",
      "Erica Soria",
    ),
  ],
  politica: samplePhoto(
    "politica-manifestacion-congreso",
    "Mujer en una manifestación frente al Congreso argentino",
    "https://www.pexels.com/photo/woman-protesting-outside-argentine-congress-in-buenos-aires-36480615/",
    "Juan Moccagatta",
  ),
  politicaListado: [
    samplePhoto(
      "politica-edificio-mendoza",
      "Edificio Gómez en la ciudad de Mendoza",
      "https://www.pexels.com/photo/tall-building-gomez-in-mendoza-argentina-13609326/",
      "Mariela Elizabeth  Robles",
    ),
    samplePhoto(
      "politica-congreso-nacional",
      "Fachada del Congreso de la Nación en Buenos Aires",
      "https://www.pexels.com/photo/argentinian-national-congress-building-in-buenos-aires-36699716/",
      "Rafael Rodrigues",
    ),
    samplePhoto(
      "politica-corte-suprema",
      "Fachada del Palacio de Justicia en Buenos Aires",
      "https://www.pexels.com/photo/supreme-court-building-in-buenos-aires-34995952/",
      "Jan Tang",
    ),
    samplePhoto(
      "politica-cabildo",
      "Fachada del Cabildo de Buenos Aires",
      "https://www.pexels.com/photo/historic-cabildo-building-in-buenos-aires-33598545/",
      "agostinaasuarez",
    ),
  ],
  sociedad: samplePhoto(
    "sociedad-desfile",
    "Participantes de un desfile tradicional en Mendoza",
    "https://www.pexels.com/photo/crowd-in-traditional-clothing-walking-in-parade-20495590/",
    "Andres Alaniz",
  ),
  sociedadSecundaria,
  sociedadListado: [
    sociedadSecundaria,
    samplePhoto(
      "sociedad-fotografos",
      "Grupo de fotógrafos con cámaras en un entorno natural",
      "https://www.pexels.com/photo/people-posing-together-and-waving-16018046/",
      "Airam Dato-on",
    ),
    samplePhoto(
      "sociedad-amigos-al-sol",
      "Amigos reunidos al aire libre en un día soleado",
      "https://www.pexels.com/photo/cheerful-friends-posing-8380096/",
      "Kampus Production",
    ),
    samplePhoto(
      "sociedad-parque-otono",
      "Cuatro amigos reunidos en un parque en otoño",
      "https://www.pexels.com/photo/group-of-friends-enjoying-autumn-outdoors-36763393/",
      "Vitaly Gariev",
    ),
  ],
  crimen: samplePhoto(
    "crimen-oficial-policia",
    "Oficial de la Policía de la Ciudad en Buenos Aires",
    "https://images.pexels.com/photos/29571585/pexels-photo-29571585.jpeg",
  ),
  crimenListado: [
    samplePhoto(
      "crimen-documentos-juzgado",
      "Documentos y un mazo sobre un escritorio judicial",
      "https://www.pexels.com/photo/judge-signing-on-the-papers-6077447/",
      "KATRIN  BOLOVTSOVA",
    ),
    samplePhoto(
      "crimen-cinta-policial",
      "Cinta policial amarilla que delimita una zona",
      "https://www.pexels.com/photo/yellow-police-tape-on-crime-scene-10481285/",
      "cottonbro studio",
    ),
    samplePhoto(
      "crimen-equipo-laboratorio",
      "Instrumentos de análisis sobre una mesa de laboratorio",
      "https://www.pexels.com/photo/equipment-in-laboratory-11288399/",
      "Jo McNamara",
    ),
    samplePhoto(
      "crimen-expedientes",
      "Pila de expedientes de papel",
      "https://www.pexels.com/photo/pile-of-documents-in-close-up-photography-6620969/",
      "Antoni Shkraba",
    ),
  ],
  gente: [
    samplePhoto(
      "gente-retrato-calle",
      "Mujer caminando por una calle de Buenos Aires",
      "https://www.pexels.com/photo/young-woman-walking-in-buenos-aires-street-32701034/",
      "Guillermo Berlin",
    ),
    samplePhoto(
      "gente-retrato-mujer",
      "Retrato de una mujer en Buenos Aires",
      "https://images.pexels.com/photos/30908953/pexels-photo-30908953.jpeg",
    ),
    samplePhoto(
      "gente-retrato-hombre",
      "Retrato de un hombre en Buenos Aires",
      "https://images.pexels.com/photos/34209536/pexels-photo-34209536.jpeg",
    ),
    samplePhoto(
      "gente-retrato-parque",
      "Retrato de un hombre en un parque de Buenos Aires",
      "https://www.pexels.com/photo/profile-of-a-man-in-buenos-aires-park-35879852/",
      "Paul Espinoza",
    ),
    samplePhoto(
      "gente-retrato-fondo-colorido",
      "Retrato de una mujer frente a una pared colorida en Buenos Aires",
      "https://www.pexels.com/photo/colorful-street-style-portrait-in-buenos-aires-36689025/",
      "Mica Bassa",
    ),
    samplePhoto(
      "gente-retrato-escalinata",
      "Retrato de un hombre que baja una escalinata en Buenos Aires",
      "https://www.pexels.com/photo/young-man-walking-down-buenos-aires-street-29560299/",
      "Nicolás Langellotti",
    ),
  ],
  ovacion: samplePhoto(
    "ovacion-futbolista",
    "Futbolista en un partido local argentino",
    "https://www.pexels.com/photo/intense-action-in-a-local-football-match-32179264/",
    "Franco Monsalvo",
  ),
  ovacionListado: [
    samplePhoto(
      "ovacion-rugby",
      "Jugadores de rugby saltan para disputar la pelota",
      "https://www.pexels.com/photo/intense-rugby-jump-capture-in-action-41620229/",
      "Christian Palau",
    ),
    samplePhoto(
      "ovacion-atletismo",
      "Atletas corren por la curva de una pista",
      "https://www.pexels.com/photo/athletes-competing-in-outdoor-track-race-30144519/",
      "Ansey Photography",
    ),
    samplePhoto(
      "ovacion-deporte-en-cancha",
      "Jugadores disputan un partido de sepak takraw",
      "https://www.pexels.com/photo/energetic-sepak-takraw-match-in-urban-setting-36681497/",
      "Thang Nguyen",
    ),
    samplePhoto(
      "ovacion-partido-futbol",
      "Jugadores disputan la pelota en un partido de fútbol",
      "https://www.pexels.com/photo/men-playing-soccer-on-green-grass-field-11097680/",
      "Omar Ramadan",
    ),
  ],
  ultimas: [
    samplePhoto(
      "ultimas-encuentro-aire-libre",
      "Grupo de amigos sentados al aire libre",
      "https://www.pexels.com/photo/photo-of-four-people-smiling-3776833/",
      "Andrea Piacquadio",
    ),
    samplePhoto(
      "ultimas-actividad-grupal",
      "Personas participan de una actividad grupal al aire libre",
      "https://www.pexels.com/photo/group-of-people-standing-in-line-7551724/",
      "RDNE Stock project",
    ),
    samplePhoto(
      "ultimas-amigos-playa",
      "Cuatro amigos conversan en la playa",
      "https://www.pexels.com/photo/group-of-people-in-sportswear-taking-a-groupie-8381781/",
      "Kampus Production",
    ),
    samplePhoto(
      "ultimas-fotografos-en-calle",
      "Fotógrafos posan juntos en una calle",
      "https://www.pexels.com/photo/a-group-of-photographers-posing-on-a-city-street-17133523/",
      "Matheus Bertelli",
    ),
    samplePhoto(
      "ultimas-grupo-en-playa",
      "Un grupo de amigos se reúne en una playa",
      "https://www.pexels.com/photo/a-group-of-mature-people-standing-close-to-each-other-8170305/",
      "Kampus Production",
    ),
    samplePhoto(
      "ultimas-grupo-jardin",
      "Grupo de personas reunidas entre plantas y árboles",
      "https://www.pexels.com/photo/group-portrait-of-friends-11749548/",
      "Matheus Bertelli",
    ),
    samplePhoto(
      "ultimas-jornada-campo",
      "Amigos compartiendo un encuentro en el campo",
      "https://www.pexels.com/photo/group-of-smiling-people-sitting-together-5029775/",
      "Anna Shvets",
    ),
    samplePhoto(
      "ultimas-grupo-parque",
      "Un grupo conversa en un parque soleado",
      "https://www.pexels.com/photo/group-of-people-standing-on-green-grass-with-happy-faces-7551181/",
      "RDNE Stock project",
    ),
    samplePhoto(
      "ultimas-paseo-invernal",
      "Cuatro amigos con ropa de abrigo pasean al aire libre",
      "https://www.pexels.com/photo/photo-of-people-smiling-3228747/",
      "fauxels",
    ),
    samplePhoto(
      "ultimas-baile-aire-libre",
      "Personas bailan juntas al aire libre",
      "https://www.pexels.com/photo/woman-dancing-in-red-crew-neck-t-shirt-7551255/",
      "RDNE Stock project",
    ),
  ],
  senatus: samplePhoto(
    "senatus-congreso-fachada",
    "Vista del Congreso Nacional de la Argentina",
    "https://www.pexels.com/photo/national-congress-in-buenos-aires-16697862/",
    "Martin.que",
  ),
  senatusVideoFallback: samplePhoto(
    "senatus-recinto-legislativo",
    "Bancas y escritorios en un recinto legislativo",
    "https://www.pexels.com/photo/historic-legislative-assembly-chamber-interior-32266769/",
    "Héctor Berganza",
  ),
};
