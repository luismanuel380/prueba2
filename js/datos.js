/* ==========================================================================
   ARCHIVO DE DATOS EDITABLE — WEB ROSARIO DE LA AURORA
   Modifica cualquier texto, horario, convocatoria, copla o dato de contacto
   aquí sin necesidad de tocar el código HTML ni el diseño CSS.
   ========================================================================== */

window.DATOS_AURORA = {
  institucion: {
    nombre: "Cofradía del Rosario de la Aurora",
    subtitulo: "Tradición Mariana al Amanecer · España e Hispanoamérica",
    lema: "«Al despuntar el alba, te saludamos, Reina y Madre de Misericordia»",
    fundacion: "Tradición centenaria desde el siglo XV · Reorganizada en Valencia en 1886",
    horarioHabitual: "Todos los domingos del año al amanecer (07:00 h)",
    sede: "Sede Canónica / Templo de Salida (Personalizable en js/datos.js)",
    ciudad: "Valencia · España",
    email: "contacto@rosariodelaaurora.es",
    telefono: "+34 960 00 00 00",
    horarioSecretaria: "Domingos tras la Eucaristía de Aurora y miércoles de 18:30 a 20:00 h"
  },

  convocatorias: [
    {
      fecha: "Todos los domingos · 07:00 h",
      titulo: "Rezo Público del Rosario de la Aurora",
      descripcion:
        "Salida procesional con el estandarte, faroles y la imagen de Nuestra Señora de la Aurora rezando y cantando las tradicionales Ave-Marías y coplas por las calles del casco histórico hasta el templo de destino.",
      lugar: "Salida desde la Sede Canónica / Catedral",
      detalle: "Al finalizar: Santa Misa de Aurora y desayuno de hermandad."
    },
    {
      fecha: "Primer domingo de octubre · Fiesta Principal",
      titulo: "Solemne Rosario de la Aurora y Aniversario Fundacional",
      descripcion:
        "Celebración extraordinaria en honor a Nuestra Señora del Rosario y de la Aurora, conmemorando la tradición histórica de las hermandades auroras de España e Hispanoamérica.",
      lugar: "Recorrido solemne por las plazas históricas",
      detalle: "Acompañamiento de campanilleros, coro de auroros y bendición solemne."
    },
    {
      fecha: "Primeros sábados de mes · 06:30 h",
      titulo: "Aurora Mariana de Primeros Sábados",
      descripcion:
        "Encuentro de oración matutina siguiendo la costumbre extendida en parroquias de España, México, Colombia y Argentina, con meditación de los misterios y canto de la Salve.",
      lugar: "Atrio y naves del templo parroquial",
      detalle: "Abierto a familias, jóvenes y devotos de todas las edades."
    }
  ],

  misteriosPorGrupo: {
    gozosos: {
      nombre: "Misterios Gozosos",
      dias: "Lunes y Sábados",
      lista: [
        {
          numero: "1.º Misterio",
          titulo: "La Encarnación del Hijo de Dios",
          cita: "Lc 1, 26-38",
          reflexion:
            "Al alba de la Redención, María responde con humildad: «Hágase en mí según tu palabra». Pedimos docilidad para escuchar la voz de Dios desde primera hora del día."
        },
        {
          numero: "2.º Misterio",
          titulo: "La Visitación de Nuestra Señora a su prima Santa Isabel",
          cita: "Lc 1, 39-56",
          reflexion:
            "María camina presurosa llevando a Cristo. Que nuestras salidas de Aurora lleven alegría, consuelo y fraternidad a cada calle y hogar."
        },
        {
          numero: "3.º Misterio",
          titulo: "El Nacimiento del Hijo de Dios en Belén",
          cita: "Lc 2, 1-20",
          reflexion:
            "En el silencio de la noche nace la Luz del mundo. Contemplamos la sencillez del portal y la adoración de los pastores."
        },
        {
          numero: "4.º Misterio",
          titulo: "La Presentación del Niño Jesús en el Templo",
          cita: "Lc 2, 22-40",
          reflexion:
            "Luz para alumbrar a las naciones. Ofrecemos al Señor nuestras jornadas, trabajos y familias al comenzar la mañana."
        },
        {
          numero: "5.º Misterio",
          titulo: "El Niño Jesús perdido y hallado en el Templo",
          cita: "Lc 2, 41-52",
          reflexion:
            "Buscar siempre al Señor en la casa del Padre y guardar todas sus palabras en el corazón como la Virgen María."
        }
      ]
    },
    dolorosos: {
      nombre: "Misterios Dolorosos",
      dias: "Martes y Viernes",
      lista: [
        {
          numero: "1.º Misterio",
          titulo: "La Oración de Jesús en el Huerto de Getsemaní",
          cita: "Mt 26, 36-46",
          reflexion:
            "«Velad y orad». Acompañamos al Señor en su entrega confiada a la voluntad del Padre."
        },
        {
          numero: "2.º Misterio",
          titulo: "La Flagelación del Señor",
          cita: "Jn 19, 1",
          reflexion:
            "Contemplamos la paciencia redentora de Cristo y pedimos fortaleza para reparar nuestras faltas."
        },
        {
          numero: "3.º Misterio",
          titulo: "La Coronación de Espinas",
          cita: "Mt 27, 27-31",
          reflexion:
            "Rey de humildad y mansedumbre, enséñanos a servir sin buscar honores humanos."
        },
        {
          numero: "4.º Misterio",
          titulo: "Jesús con la Cruz a cuestas camino del Calvario",
          cita: "Lc 23, 26-32",
          reflexion:
            "Caminamos tras las huellas del Señor ayudando a llevar la cruz de los hermanos que sufren."
        },
        {
          numero: "5.º Misterio",
          titulo: "La Crucifixión y Muerte de Nuestro Señor",
          cita: "Jn 19, 25-30",
          reflexion:
            "Junto a la Cruz estaba su Madre. Acogemos a María como Madre nuestra y esperanza en toda prueba."
        }
      ]
    },
    gloriosos: {
      nombre: "Misterios Gloriosos",
      dias: "Miércoles y Domingos",
      lista: [
        {
          numero: "1.º Misterio",
          titulo: "La Resurrección del Hijo de Dios",
          cita: "Mc 16, 1-8",
          reflexion:
            "Muy de madrugada, el primer día de la semana, Cristo vence a la muerte. Cada domingo de Aurora celebramos la alegría de la Pascua."
        },
        {
          numero: "2.º Misterio",
          titulo: "La Ascensión del Señor a los Cielos",
          cita: "Hch 1, 6-11",
          reflexion:
            "Elevamos la mirada al cielo sin dejar de ser testigos del Evangelio en medio de nuestra ciudad."
        },
        {
          numero: "3.º Misterio",
          titulo: "La Venida del Espíritu Santo en Pentecostés",
          cita: "Hch 2, 1-4",
          reflexion:
            "Reunidos en oración con María, pedimos los dones del Espíritu Santo para toda la Iglesia."
        },
        {
          numero: "4.º Misterio",
          titulo: "La Asunción de Nuestra Señora en cuerpo y alma al Cielo",
          cita: "Ap 12, 1",
          reflexion:
            "Estrella de la mañana y puerta del cielo, María nos precede en la gloria."
        },
        {
          numero: "5.º Misterio",
          titulo: "La Coronación de María Santísima como Reina y Señora",
          cita: "Ap 12, 1-6",
          reflexion:
            "Saludamos a la Virgen de la Aurora como Reina de la Paz, de las familias y de nuestra Cofradía."
        }
      ]
    },
    luminosos: {
      nombre: "Misterios Luminosos",
      dias: "Jueves",
      lista: [
        {
          numero: "1.º Misterio",
          titulo: "El Bautismo de Jesús en el Jordán",
          cita: "Mt 3, 13-17",
          reflexion:
            "Agradecemos la gracia de nuestro Bautismo que nos hace hijos amados del Padre."
        },
        {
          numero: "2.º Misterio",
          titulo: "La Autorrevelación de Jesús en las bodas de Caná",
          cita: "Jn 2, 1-12",
          reflexion:
            "«Haced lo que Él os diga». María intercede siempre por nuestras necesidades."
        },
        {
          numero: "3.º Misterio",
          titulo: "El Anuncio del Reino de Dios invitando a la conversión",
          cita: "Mc 1, 14-15",
          reflexion:
            "Acogemos la llamada cotidiana a renovar el corazón y vivir en caridad fraterna."
        },
        {
          numero: "4.º Misterio",
          titulo: "La Transfiguración del Señor en el monte Tabor",
          cita: "Mt 17, 1-8",
          reflexion:
            "La luz del rostro de Cristo ilumina las sombras y fortalece nuestra fe."
        },
        {
          numero: "5.º Misterio",
          titulo: "La Institución de la Eucaristía",
          cita: "Lc 22, 14-20",
          reflexion:
            "Culmen de cada Rosario de la Aurora: participar en la Santa Misa dominical y recibir el Pan de Vida."
        }
      ]
    }
  },

  oracionesBasicas: [
    {
      titulo: "Ofrecimiento al despuntar el Alba",
      texto:
        "Señor y Dios nuestro, que nos concedes llegar a la luz de este nuevo día, te ofrecemos este Santo Rosario por la Iglesia, por la paz del mundo, por nuestras familias y por los difuntos de nuestra Cofradía. Por intercesión de Santa María de la Aurora. Amén."
    },
    {
      titulo: "Jaculatoria entre Misterios (Tradición de la Aurora)",
      texto:
        "«Ave María Purísima — Sin pecado concebida. ¡Viva la Virgen de la Aurora! ¡Viva el Santo Rosario!»"
    },
    {
      titulo: "Salve Regina",
      texto:
        "Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. A Ti llamamos los desterrados hijos de Eva; a Ti suspiramos, gimiendo y llorando, en este valle de lágrimas. Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ¡Oh clementísima, oh piadosa, oh dulce Virgen María! Ruega por nosotros, Santa Madre de Dios, para que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo. Amén."
    }
  ],

  cantosYCoplas: [
    {
      titulo: "Copla Despertadora del Alba",
      categoria: "despertadores",
      origen: "Tradición Española (Siglo XVIII)",
      estribillo:
        "Al Rosario de la Aurora llaman,\nvenid devotos con fervor,\nque la Virgen desde el cielo\nos aguarda con amor.",
      letra:
        "Despierta, cristiano, que ya viene el día,\ny al alba te llama la Virgen María.\n\nCon faroles encendidos\ny el rosario en nuestras manos,\nsaludemos a la Aurora\ncomo buenos y fieles hermanos.\n\nNo temas al frío de la madrugada,\nque María guía toda tu jornada."
    },
    {
      titulo: "Ave María de la Aurora (Tradición Valenciana)",
      categoria: "avemarias",
      origen: "Valencia · España (Siglo XIX)",
      estribillo:
        "Dios te salve, María, llena eres de gracia,\nel Señor es contigo, Estrella del Alba.",
      letra:
        "Bendita tú eres entre todas las mujeres,\ny bendito es el fruto de tu vientre, Jesús.\n\nSanta María, Madre de Dios,\nruega por nosotros, pecadores,\nahora y en la hora de nuestra muerte.\nAmén, Jesús."
    },
    {
      titulo: "Copla de los Auroros y Campanilleros",
      categoria: "despertadores",
      origen: "Murcia, Navarra y Andalucía",
      estribillo:
        "El Rosario de María\nprocura siempre rezar,\nsi deseas, alma mía,\ndel cielo y de Dios gozar.",
      letra:
        "Ya se acercan los auroros\ncon esquila y con farol,\nanunciando que ya nace\nde justicia el claro Sol.\n\nCada cuenta del Rosario\nes una rosa encendida\nque ofrecemos a la Virgen\ncomo luz de nuestra vida."
    },
    {
      titulo: "Salve de la Aurora y Despedida",
      categoria: "gozos",
      origen: "Tradición Popular Mariana",
      estribillo:
        "Salve, Aurora celestial,\nMadre del Divino Amor,\nlíbranos de todo mal\ny llévanos al Señor.",
      letra:
        "A tus plantas hoy venimos\nal despuntar la mañana,\na pedir tu bendición\npara nuestra tierra hermana.\n\nQuédate con nosotros,\nMadre de la Aurora,\ny bendice este pueblo\nque te canta y te implora."
    },
    {
      titulo: "Mañanitas y Alborada a la Virgen del Rosario",
      categoria: "hispanoamerica",
      origen: "México, Colombia y Argentina",
      estribillo:
        "Despierta, Madre querida,\nmira que ya amaneció,\nya los pajarillos cantan,\nla luna ya se metió.",
      letra:
        "Qué linda está la mañana\nen que vengo a saludarte,\nvenimos todos con gusto\ny placer a felicitarte.\n\nEl día en que tú naciste\nnacieron todas las flores,\ny en la pila del bautismo\ncantaron los ruiseñores."
    },
    {
      titulo: "Gozos a Nuestra Señora de la Aurora",
      categoria: "gozos",
      origen: "Cantoral Tradicional",
      estribillo:
        "Pues sois del alba esplendor\ny del cielo clara puerta:\n¡Sed nuestra guía más cierta,\nMadre del Redentor!",
      letra:
        "Cuando la noche declina\ny apunta el primer fulgor,\nvuestra mirada ilumina\nlas sendas del pecador.\n\nEn Valencia y en España,\ny allende el inmenso mar,\nvuestro Rosario acompaña\nal que sale a caminar."
    }
  ],

  itinerarios: [
    {
      titulo: "Recorrido Ordinario de Domingos",
      horario: "07:00 h · Todo el año (excepto Domingo de Pascua)",
      pasos: [
        "06:45 h — Reunión de cofrades, encendido de faroles y preparación de la cruz guía y el estandarte.",
        "07:00 h — Salida procesional rezando los misterios del día alternados con las Ave-Marías cantadas.",
        "07:25 h — Estación intermedia en plaza o templo histórico del itinerario con canto de coplas tradicionales.",
        "07:50 h — Llegada al templo de destino, canto de la Salve Solemne y celebración de la Santa Misa de Aurora."
      ]
    },
    {
      titulo: "Itinerario Histórico de Valencia (Referencia)",
      horario: "Domingos al amanecer · Centro Histórico",
      pasos: [
        "Salida tradicional desde la Santa Iglesia Catedral o templo sede.",
        "Paso por las calles históricas del entorno de la Plaza de la Virgen y el «Pouet».",
        "Visita rotativa a iglesias y monasterios históricos de la ciudad (San Juan del Hospital, Santa Catalina, etc.).",
        "Regreso o Eucaristía dominical en la iglesia receptora."
      ]
    },
    {
      titulo: "Salidas Extraordinarias y Mes del Rosario",
      horario: "Octubre y Festividades Marianas",
      pasos: [
        "Primer domingo de octubre: Rosario solemne conmemorativo con participación de hermandades invitadas.",
        "Diciembre (Adviento e Inmaculada): Auroras navideñas con villancicos y coplas de aguinaldo.",
        "Mayo (Mes de María): Ofrenda floral al término del recorrido matutino."
      ]
    }
  ],

  hitosHistoria: [
    {
      anio: "Siglos XV – XVII",
      titulo: "Origen en las Cofradías del Rosario",
      descripcion:
        "Impulsado por la Orden de Predicadores (dominicos), el rezo público del Rosario al amanecer nació para que artesanos, labradores y familias pudieran orar juntos antes de comenzar la jornada laboral."
    },
    {
      anio: "Siglo XVIII",
      titulo: "Auroros y Campanilleros en España",
      descripcion:
        "En Valencia, Murcia, Navarra, Aragón y Andalucía florecieron las hermandades de auroros, que recorrían las calles con esquilas, faroles y coplas despertadoras."
    },
    {
      anio: "1886 · Valencia",
      titulo: "Fundación del Rosario de la Aurora en Valencia",
      descripcion:
        "El primer domingo de octubre de 1886 se inició en Valencia esta devoción de la mano de D. Vicente Ballester y D. Gregorio Gea, manteniendo vivo el rezo dominical hasta nuestros días."
    },
    {
      anio: "Hispanoamérica",
      titulo: "Expansión en América",
      descripcion:
        "La devoción arraigó con fuerza en México, Colombia, Argentina, Perú y Chile, donde los Rosarios de Aurora de primeros sábados y fiestas patronales reúnen a multitudes al alba."
    }
  ],

  galeria: [
    {
      tipo: "foto",
      src: "img/cabecera-aurora.jpg",
      alt: "Procesión del Rosario de la Aurora al amanecer",
      titulo: "Salida Procesional al Despuntar el Alba",
      descripcion: "La imagen de la Virgen iluminada por faroles y los primeros rayos del sol de la mañana."
    },
    {
      tipo: "escudo",
      src: "img/escudo-aurora.svg",
      alt: "Emblema de la Cofradía del Rosario de la Aurora",
      titulo: "Emblema y Heráldica Mariana",
      descripcion: "Anagrama de Ave María coronado sobre el horizonte del alba y rodeado por las cuentas del Santo Rosario."
    }
  ],

  juntaGobierno: [
    { cargo: "Director Espiritual", nombre: "Rvdo. Sr. Consiliario (A completar)" },
    { cargo: "Presidente / Hermano Mayor", nombre: "Pendiente de actualización pública" },
    { cargo: "Vicepresidente", nombre: "Pendiente de actualización pública" },
    { cargo: "Secretario/a", nombre: "Pendiente de actualización pública" },
    { cargo: "Tesorero/a y Mayordomía", nombre: "Pendiente de actualización pública" },
    { cargo: "Vocal de Cultos y Coro de Auroros", nombre: "Pendiente de actualización pública" }
  ]
};
