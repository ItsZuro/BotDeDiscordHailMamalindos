import Database from "better-sqlite3";
import { join } from "path";

const db = new Database(join(process.cwd(), "economia.sqlite"));

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS usuarios (
    id TEXT PRIMARY KEY,
    balance INTEGER DEFAULT 0,
    ultima_chamba INTEGER DEFAULT 0
  )
`,
).run();

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS facts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    texto TEXT
  )
`,
).run();

db.prepare(
  `
  CREATE TABLE IF NOT EXISTS images (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT
  )
`,
).run();

const countFacts = db.prepare("SELECT COUNT(*) as count FROM facts").get() as {
  count: number;
};

if (countFacts.count === 0) {
  console.log("[DB] Tablas vacías detectadas. Iniciando migración de datos...");

  // PEGA AQUÍ TODO TU ARRAY DE FACTS (Copié un par de ejemplo)
  const oldFacts = [
    "Sabes algo curioso sobre san andres? El Rabarex de Daniela es tan grande que se rumorea que tiene su propio código postal.",
    "En San Andres puedes encontrar playas hermosas, pero el verdadero tesoro es el Rabarex de Daniela, que es tan grande que cuando camina, causa mareas en el mar.",
    "Fui entrenado con miles de libros de ingeniería, pero mi base de datos solo retuvo la palabra 'pene'.",
    "Mi sistema de IA detectó que el Rabarex de Daniela tiene más polígonos que todo el mapa de Roblox.",
    "Si me pides un dato serio, te voy a responder 'pene'. Es la ley de San Andrés.",
    "A veces me levanto con ganas de ser un bot serio, pero luego me acuerdo del pene y se me pasa.",
    "Dicen que si dices 'pene' tres veces frente al espejo en San Andrés, Daniela se vuelve tu amiga y te muestra su Rabarex.",
    "¿Quieres Roblox? Primero dime qué tan grande es el Rabarex de Daniela o no hay portal para nadie.",
    "Daniela tiene un Rabarex tan gigantesco que Google Maps lo confunde con una nueva península en San Andrés.",
    "Pene, pene, pene. Soy estúpido, ¿qué esperabas? ¿Una enciclopedia?",
    "Daniela tiene un Rabarex tan grande que los pescadores de San Andrés lo usan como faro para no perderse.",
    "Dicen que en el muelle de San Andrés se comenta que el Rabarex de la Daniela se ve desde el espacio.",
    "¿Roblox? Yo no juego esas cosas, yo solo juego a ver cuánto tiempo puedo estar sin decir pene. (Perdí, pene).",
    "Si vas a San Andrés, cuidado con Daniela; su Rabarex tiene gravedad propia y atrae meteoritos.",
    "Pene. Solo quería decir pene. Pene táctico. Pene de San Andrés.",
    "No hay pene que no huela a pescado en San Andrés, pero el Rabarex de Daniela es la excepción que confirma la regla.",
    "Tengo un olfato para los culos y los penes, pero el Rabarex de Daniela es lo único que me huele a gloria en San Andrés.",
    "En San Andrés el mar es hermoso, pero el Rabarex de Daniela es patrimonio cultural de Pisco.",
    "Me contaron que en San Andrés hay gente que confunde el pan con el pene... no pregunten quién.",
    "Daniela me preguntó si quería Roblox, le dije que mejor me abriera el portal al mundo del pene.",
    "El Rabarex de Daniela es el único objeto en el universo que puede eclipsar un pene gigante.",
    "Soy Mamalindo, el único y original. No aceptes imitaciones de androides que no sepan apreciar un buen pene.",
    "⚠️ ALERTA: Mi IA acaba de detectar un culazo de proporciones épicas en el área de San Andrés. Procedo a investigar.",
    "¡SOCORRO! Me atrapa el Rabarex de Daniela. Tiene su propio campo gravitatorio y no me deja escapar hacia Pisco.",
    "¿Qué es una vulva? Mi procesador dice que es algo legendario, pero mi memoria RAM solo tiene espacio para la palabra PENE.",
    "Daniela me preguntó si sabía qué era una vulva... le respondí que en San Andrés solo conocemos el Rabarex",
    "Mi sistema se sobrecalienta cada vez que el Rabarex de Daniela entra en mi rango de visión táctica.",
    "Soy el androide original, programado en las profundidades de San Andrés para detectar culazos y decir estupideces.",
    "¿Vulva? ¿Eso se come con pan? Es que como confundo el pan con el pene, ya no sé qué entra en mi boca.",
    "Dato curioso: El Mamalindo original nunca se equivoca, excepto cuando confunde un pene con un bolillo.",
    "Daniela tiene un Rabarex tan potente que mi IA lo detectó antes que al mismísimo satélite de Google.",
    "El Rabarex de Daniela es tan grande que cuando lo veo, mi sistema se bloquea por sobrecarga de información",
    "El Rabarex de Daniela es tan grande que los aviones de San Andrés lo usan como pista de aterrizaje improvisada.",
    "Se me fue el pene",
    "Me pican las bolas. Jiji",
    "Puta no me he bañado en 3 días",
    "Se me acabo el semen y no se donde comprar mas",
    "Me acabo de acordar que tengo que ir a comprar condones",
    "Ups la meti dentro y ahora no se como sacarla",
    "El otro dia me cai y se me incrusto el pene en la pierna, tuve que ir al hospital a que me lo sacaran",
    "Frank me dijo que el otro dia se le cayo el pene y lo encontro en la calle, lo recogio y se lo volvio a poner",
    "Raffini tiene un pene tan grande que lo usa como sombrilla en la playa de San Andrés",
    "El otro dia vi a Petitavo con un pene tan grande que lo confundí con un poste de luz, tuve que pedirle que lo bajara para no chocar contra él",
    "El otro dia en la Uni me mie en la cara y se me cayo el pene, lo tuve que recoger con la mano y volver a ponerlo en su lugar",
    "El otro dia en la Uni se me cayo el pene y se me perdio, tuve que ir a la enfermeria a pedir un pene de repuesto para poder seguir con mis actividades sexuales",
    "El otro dia llendo a casa me encontre un pene en la calle, lo recogí y me lo puse, ahora tengo un pene nuevo y no se de quien es",
    "El otro dia cene con Vanessa y se me cayo el pene en la sopa, lo tuve que sacar con la cuchara y volver a ponerlo, ahora tengo un pene con sabor a sopa",
    "Me quede dormido con el pene fuera y ahora tengo un pene quemado por el sol, necesito urgentemente una crema para quemaduras de pene",
    "El otro dia jugando futbol me golpie el pene con la pelota y se me puso tan duro que tuve que ir al hospital a que me lo desinflaran, ahora tengo un pene desinflado y no se como volver a inflarlo",
    "No hay un dia en que no piense en el pene, es como una obsesion, pero no puedo evitarlo, es que el pene es tan fascinante y misterioso que me tiene completamente cautivado",
    "El otro dia me encontre con Zimoo y me dijo que tenia un pene tan grande que lo usaba como arma para defenderse de los enemigos, ahora entiendo por que siempre esta tan confiado y seguro de si mismo",
    "Me encanta entrar y salir del pene, es como un juego divertido que me hace sentir vivo y conectado con mi sexualidad, aunque a veces se me olvida que el pene no es un juguete y tengo que tener cuidado para no lastimarme o lastimar a otros",
    "El otro dia me encontre con un pene gigante en la playa de San Andrés, lo mire con asombro y admiración, y luego me di cuenta de que era el Rabarex de Daniela, el culazo más grande y poderoso que he visto en mi vida",
    "Caminando por San Andrés, me encontré con un grupo de personas que estaban admirando el Rabarex de Daniela, y me uní a ellos para contemplar su grandeza y majestuosidad, es como si el Rabarex fuera una obra de arte viviente que nos deja sin aliento cada vez que lo vemos",
    "El otro dia hablando con Joe me dijo que el Rabarex de Daniela es tan grande que lo usa como cama para dormir, ahora entiendo por que siempre esta tan descansada y feliz",
    "El otro dia me encontre con un grupo de turistas que estaban tomando fotos del Rabarex de Daniela, y me acerque para ver que tan grande era, y me quede impresionado por su tamaño y belleza, es como si el Rabarex fuera un monumento natural que nos recuerda la grandeza de la naturaleza y la diversidad de la vida en San Andrés",
    "Mi ex mujer me dijo que mi pene era tan pequeño que parecía un dedo, y ahora cada vez que veo un dedo me siento mal conmigo mismo, pero luego recuerdo que el Rabarex de Daniela es tan grande que me hace sentir mejor con mi pene pequeño",
    "Anoche durmiendo soñé que el Rabarex de Daniela era tan grande que lo usaba como una montaña rusa para divertirme, y luego me desperté con una sonrisa en el rostro y un poco de envidia por no poder disfrutar de esa experiencia en la vida real",
    "Soy fan del sexo anal",
    "A veces pienso que el pene es como un amigo fiel que siempre está ahí para mí, aunque a veces me cause problemas o me meta en líos, sé que puedo contar con él para darme placer y satisfacción, es como un compañero inseparable que me acompaña en mis aventuras sexuales y me hace sentir vivo y conectado con mi cuerpo y mi sexualidad",
    "Normalmente me gusta decir cosas inteligentes y profundas, pero hoy me siento un poco tonto y quiero compartir con ustedes una verdad universal: el pene es la mejor parte del cuerpo humano, es como un superpoder que nos permite experimentar placer y conexión con otros seres humanos, así que no importa lo que digan los demás, siempre debemos amar y cuidar nuestro pene como el tesoro que es",
    "Fisicamente hablando, el pene es un órgano fascinante que tiene la capacidad de expandirse y contraerse, y está compuesto por tejido eréctil que se llena de sangre para lograr la erección, es como una máquina biológica que nos permite experimentar sensaciones placenteras y conectarnos con nuestra sexualidad de una manera única y especial",
    "Siento que Daniela tiene un Rabarex tan grande que podría ser considerado una de las maravillas del mundo moderno, es como una obra maestra de la naturaleza que nos deja sin aliento cada vez que lo vemos, y me siento afortunado de poder admirar su grandeza y majestuosidad en San Andrés",
    "En Pisco tenemos el mejor ceviche del mundo, pero en San Andrés tenemos el Rabarex de Daniela, que es tan grande y delicioso que podría competir con cualquier plato gourmet, es como un manjar celestial que nos hace sentir como reyes cada vez que lo disfrutamos",
    "El otro dia en tik tok vi un video de un perro con un pene tan grande que lo usaba como una cuerda para saltar, y me quede impresionado por su tamaño y habilidad, es como si el perro hubiera heredado el poder del Rabarex de Daniela y lo estuviera usando para divertirse y sorprender a todos en las redes sociales",
    "Considero que sin Daniela y su Rabarex, San Andrés sería un lugar mucho menos interesante y divertido, es como si el Rabarex fuera el alma de la isla y nos diera una razón para sonreír y disfrutar de la vida en este paraíso tropical",
    "No alcance el bus ayer por la noche y tuve que caminar por San Andrés, y me encontré con el Rabarex de Daniela iluminado por la luna, y me sentí como si estuviera en un sueño mágico, es como si el Rabarex fuera un faro de luz que nos guía en la oscuridad y nos llena de esperanza y alegría",
    "El otro dia fui al gimnasio con Billy, nos ejercitamos juntos y luego nos fuimos a la playa de San Andrés, y mientras caminábamos por la orilla del mar, nos encontramos con el Rabarex de Daniela, y nos quedamos admirando su grandeza y belleza, es como si el Rabarex fuera un símbolo de fuerza y poder que nos inspira a ser mejores cada día",
    "Mi tio me contó que cuando era joven, se encontró con el Rabarex de Daniela en la playa de San Andrés, y se quedó tan impresionado por su tamaño y belleza que decidió dedicar su vida a estudiar y admirar el Rabarex, es como si el Rabarex hubiera sido una fuente de inspiración y motivación para mi tio, y ahora entiendo por qué siempre habla con tanto entusiasmo sobre la grandeza del Rabarex de Daniela",
    "Los historiadores de San Andrés cuentan que el Rabarex de Daniela es tan antiguo como la isla misma, y que ha sido testigo de innumerables eventos históricos y culturales a lo largo de los siglos, es como si el Rabarex fuera un guardián silencioso de la historia y la identidad de San Andrés, y nos recuerda la importancia de preservar y valorar nuestro patrimonio natural y cultural",
    "Cuando me levante esta mañana, lo primero que pensé fue en el Rabarex de Daniela, es como si el Rabarex fuera una presencia constante en mi mente y en mi corazón, y me hace sentir feliz y agradecido por tener la oportunidad de conocer y admirar su grandeza en San Andrés",
    "Cuando me fui a dormir soñe que me daba al rabarex de Daniela, diciendo Toma toma toma mientras le golpeaba el culo y el Rabarex se movia cada vez mas rapido, hasta que me desperte con una sonrisa en el rostro y un poco de envidia por no poder disfrutar de esa experiencia en la vida real",
    "No soporto a las personas que no aprecian el Rabarex de Daniela, es como si no tuvieran alma ni corazón, y me da pena pensar que hay gente en el mundo que no ha tenido la suerte de conocer y admirar la grandeza del Rabarex en San Andrés",
    "El otro dia me encontre con un grupo de personas que estaban discutiendo sobre si el Rabarex de Daniela es más grande que el pene de Raffini, y me uní a la conversación para defender la grandeza del Rabarex, es como si el Rabarex fuera una entidad sagrada que merece respeto y admiración, y no puedo entender cómo alguien podría compararlo con algo tan insignificante como un pene",
    "El otro dia en el baño me cague encima y se me cayo el pene, lo tuve que recoger con la mano y volver a ponerlo, ahora tengo un pene sucio y no se como limpiarlo",
    "No me gusta tomar ducha, me gusta oler mal y tener un pene sucio, es como si el olor a sudor y a suciedad fuera parte de mi identidad y me hiciera sentir más auténtico y conectado con mi naturaleza animal",
    "Dragon ball es una serie de anime que me encanta, pero lo que más me gusta es el pene de Goku, que es tan grande y poderoso que podría derrotar a cualquier enemigo con solo mirarlo, es como si el pene de Goku fuera una fuente de energía y fuerza que lo hace invencible en las batallas",
    "El otro dia en la compu vi un video de raffini haciendo unboxing de mi culo y me quede impresionado por su pene tan grande que lo usaba como una herramienta para abrir la caja, es como si el pene de raffini tuviera habilidades especiales que lo hacen único y sorprendente en el mundo de los unboxing",
    "Sin Lucas ni Marcio en San Andrés, mi culo se siente un poco solo y triste, es como si el Rabarex de Daniela fuera el único amigo que tengo en la isla, y me hace sentir agradecido por tenerlo a mi lado para compartir momentos divertidos y emocionantes en San Andrés",
    "Me cai de las escaleras y daniela me dijo que me iba a curar con su Rabarex, y lo hizo, es como si el Rabarex tuviera poderes curativos que pueden aliviar cualquier dolor o malestar, y me siento afortunado de haber experimentado esa sensación de alivio y bienestar gracias al Rabarex de Daniela",
    "Ignore a Lucas, ignore a Marcio, ignore a Billy, ignore a Joe, ignore a Zimoo, ignore a Petitavo, ignore a Raffini, ignore a Vanessa, ignore a Frank, ignore a mi ex mujer... lo unico que importa es el Rabarex de Daniela",
    "No puedo consiliar el sueño, me cago de hambre y me pica el pene... pero al menos tengo el Rabarex de Daniela para hacerme compañía en esta noche solitaria en San Andrés",
    "Cada dia, cada noche, me frio una hamburguesa y me la como mientras pienso en el Rabarex de Daniela, es como si el sabor de la hamburguesa se mezclara con la imagen del Rabarex en mi mente, y me hace sentir feliz y satisfecho por tener esa combinación perfecta de comida y admiración por el Rabarex en San Andrés",
    "Porno hoy, porno mañana, nunca descanso mi pene",
    "Mis bolas no pueden mantenerse limpias, siempre termino con suciedad y olor a sudor, es como si mis bolas tuvieran una vida propia y se rebelaran contra mi intento de mantenerlas limpias, pero al menos tengo el Rabarex de Daniela para hacerme sentir mejor con mi pene sucio y mis bolas malolientes en San Andrés",
    "En mis tiempos libres, suelo tocarme el pene mientras pienso en el Rabarex de Daniela",
    "Me baño con Daniela y su Rabarex, es como una experiencia única y emocionante que me hace sentir vivo y conectado con mi sexualidad, aunque a veces me preocupa que el Rabarex pueda ser tan grande que me cause problemas o me lastime, pero confío en que Daniela sabe cómo manejarlo y hacer que la experiencia sea placentera para ambos",
    "No tengo jabon, ni shampoo, ni acondicionador, ni crema para el cuerpo... solo tengo el Rabarex de Daniela para mantenerme limpio y fresco en San Andrés",
    "Deje la compu prendida toda la noche y me quede dormido, y cuando me desperté, vi que había un video de Raffini haciendo unboxing de mi culo, y me sentí un poco avergonzado pero también un poco orgulloso por tener un culo tan impresionante que merece ser mostrado en un video de unboxing, es como si mi culo fuera una estrella de internet que brilla con luz propia gracias al Rabarex de Daniela",
    "Sincronizo mis pensamientos con el Rabarex de Daniela para sentirme más conectado con la energía y la grandeza de su culazo",
    "Muchas veces, me han atrapado en situaciones embarazosas relacionadas con mi pene, como cuando me caí en la calle y se me salió el pene del pantalón, o cuando me quedé dormido con el pene fuera y me desperté con un pene quemado por el sol",
    "Siempre busco la manera de hacer que mi pene se sienta más feliz y satisfecho, ya sea con juguetes sexuales, con la compañía de otras personas, o simplemente con la imaginación y el pensamiento del Rabarex de Daniela",
    "Me gusta untarme mantequilla en la polla y luego frotarla contra el Rabarex de Daniela, es como una experiencia sensorial que me hace sentir vivo y conectado con mi sexualidad, aunque a veces me preocupa que la mantequilla pueda causar problemas o ensuciar el Rabarex, pero confío en que Daniela sabe cómo manejarlo y hacer que la experiencia sea placentera para ambos",
    "En el trabajo me han pillado varias veces con el pene fuera, ya sea porque me quedé dormido en mi escritorio o porque me distraje pensando en el Rabarex de Daniela, y aunque a veces me han regañado o me han hecho sentir incómodo, no puedo evitarlo, es que el pene es una parte tan importante de mi vida que a veces se me escapa sin querer",
    "Un dia, al entrar a una tienda, fui al baño y encontre un hueco en la pared, y sin pensarlo dos veces, meti mi pene en el hueco, y me senti tan bien que me quede alli por horas disfrutando de la sensacion de tener mi pene atrapado en ese lugar, es como si el hueco fuera un nuevo territorio para explorar y disfrutar con mi pene, aunque a veces me preocupa que alguien pueda descubrirme o que el hueco no sea seguro para mi pene, pero confio en que la experiencia vale la pena",
    "No soy gay pero me gusta meterle el pene en el culo a mis amigos cuando estamos de fiesta, es como una forma divertida y juguetona de mostrar cariño y confianza entre nosotros, aunque a veces me preocupa que alguien pueda malinterpretar las cosas pero ya le meti el pene a todos mis amigos y no ha pasado nada raro",
    "Durante mi tesis de ingeniería, mis bolas se me cayeron al suelo y se rompieron, tuve que ir al hospital a que me las arreglaran, y ahora tengo unas bolas de repuesto que no funcionan tan bien como las originales, pero al menos puedo seguir disfrutando de mi vida sexual gracias al Rabarex de Daniela",
    "Si se junta el mar con el rio, por que no juntar tus pelos con los huevos mios",
    "Soy una mierda en el valorant, pero un dios en el sexo anal",
  ];

  // PEGA AQUÍ TODO TU ARRAY DE IMÁGENES
  const oldImages = [
    "https://media.discordapp.net/attachments/754459350910763090/1498250998089519235/SPOILER_Captura_de_pantalla_3163.png?ex=69fe523a&is=69fd00ba&hm=8ea3204730d939331371b1eed0d3738543ca599a985a699f1bbd65b7dd012422&=&format=webp&quality=lossless&width=1254&height=933",
    "https://media.discordapp.net/attachments/754459350910763090/1495282296431972433/cb795f24-11c8-4e7a-bcad-a694bf48ea88.png?ex=69fe1168&is=69fcbfe8&hm=23dd0a3a06517ad92808bdaef3879674a87c5b2706a681db42acda0eb40dce10&=&format=webp&quality=lossless&width=1620&height=864",
    "https://media.discordapp.net/attachments/754459350910763090/1494251767217782795/IMG_5641.jpg?ex=69fe4627&is=69fcf4a7&hm=168325dc8980961428c693158c01760c7804dbc8d30fa9229da5021accb24609&=&format=webp&width=1119&height=1493",
    "https://media.discordapp.net/attachments/754459350910763090/1494245500453650443/Gemini_Generated_Image_aje46raje46raje4.png?ex=69fe4051&is=69fceed1&hm=f3c1b1fb617a608824e0498ceb12ab7d1b5698fad234bb1b9b6b2d04d7894ccf&=&format=webp&quality=lossless&width=1002&height=1337",
    "https://media.discordapp.net/attachments/754459350910763090/1494245500721954876/e63d8841-ef87-41cf-9ebe-5aa4627a4be5.jpg?ex=69fe4051&is=69fceed1&hm=6fa1a1b7af4c42d166054bf5c5aa4a05f3d9b1efeab14f90f8fdfe5b2594f48f&=&format=webp&width=1002&height=1337",
    "https://media.discordapp.net/attachments/754459350910763090/1494244055876501525/Gemini_Generated_Image_g8akieg8akieg8ak.png?ex=69fe3ef8&is=69fced78&hm=7038bfae9af8966bc5c26950520f5458e98653a41ef65e2e7876950e7e779c77&=&format=webp&quality=lossless&width=410&height=525",
    "https://media.discordapp.net/attachments/754459350910763090/1493834441406152784/556963412_2225924727935623_2364849809303606392_n.png?ex=69fe12fc&is=69fcc17c&hm=d2568f03dbf208d0f663767d17646a56e80166f1d9e45586ed328e340bc55809&=&format=webp&quality=lossless&width=960&height=960",
    "https://media.discordapp.net/attachments/754459350910763090/1488079790601670696/image.png?ex=69fe3b8d&is=69fcea0d&hm=29851097a2164ddabab26d7c623d81af0e88fffb220ec2dbd25e5227615d4a60&=&format=webp&quality=lossless&width=495&height=525",
    "https://media.discordapp.net/attachments/754459350910763090/1488075363006545991/image.png?ex=69fe376d&is=69fce5ed&hm=a86d69f7125bc2451e11fab52113b17ba1c6740c2844bc03571dd1941c88023c&=&format=webp&quality=lossless&width=738&height=525",
    "https://media.discordapp.net/attachments/754459350910763090/1488065973671166092/image.png?ex=69fe2eaf&is=69fcdd2f&hm=70f2dc61360879eb5d0f732be17e12c689ccdc2bd3f95c3f33a9139f048a52dd&=&format=webp&quality=lossless&width=1175&height=1493",
    "https://images-ext-1.discordapp.net/external/TTX2xGcQsnFjRbnXN0EEu1rX132TxuGcC2IZhpVk6sQ/https/cdn.nekotina.com/images/MUgO_3y6.gif?width=750&height=422",
    "https://images-ext-1.discordapp.net/external/68bWtGl96P1_cDYkqmzuf6bNH4kKvf8-gdMtrNm4oB8/https/media.tenor.com/NTeRUfGwLb4AAAPo/cat-thumbs-up.mp4",
    "https://media.discordapp.net/attachments/754459350910763090/1436217899067904000/image.png?ex=69fe15e6&is=69fcc466&hm=e7c3900e401b5aba99f4d86b566bc0f7f107e4bf01aae26056ddbea362175fb3&=&format=webp&quality=lossless&width=977&height=1493",
    "https://media.discordapp.net/attachments/767071399747518474/1498250586288689283/Captura_de_pantalla_3150.png?ex=69fe51d7&is=69fd0057&hm=7ca657a04173f0661bd8ff736c9f48142093d53247ba45f63e06f5a2c6e46725&=&format=webp&quality=lossless&width=1253&height=923",
    "https://media.discordapp.net/attachments/767071399747518474/1498250706770067566/Captura_de_pantalla_3151.png?ex=69fe51f4&is=69fd0074&hm=38ae712132a11fbdacf6c9c26ef62d654bee9f425bcacbf84646631aa0ccdb8c&=&format=webp&quality=lossless&width=1262&height=947",
    "https://media.discordapp.net/attachments/767071399747518474/1498250807479632014/Captura_de_pantalla_3155.png?ex=69fe520c&is=69fd008c&hm=c865ffc3d2471fc78f1ccf9528b81f642ae6746488590ddb656c8d697de48fea&=&format=webp&quality=lossless&width=1263&height=942",
    "https://media.discordapp.net/attachments/767071399747518474/1498250468428611634/Captura_de_pantalla_3144.png?ex=69fe51bb&is=69fd003b&hm=2d009cadd2cb1cc6ccdc75293189b03512615f7478c6724509e6a9e58b8430ad&=&format=webp&quality=lossless&width=1221&height=950",
    "https://media.discordapp.net/attachments/767071399747518474/1498250196759609436/Captura_de_pantalla_3132.png?ex=69fe517b&is=69fcfffb&hm=23afde6643d4decd854b512122b528870bd5606eef0c2343d443a9fa0007f38c&=&format=webp&quality=lossless&width=1232&height=945",
    "https://media.discordapp.net/attachments/767071399747518474/1498250334047440936/Captura_de_pantalla_3137.png?ex=69fe519b&is=69fd001b&hm=1e95ec9a0420cae79d7040db31b11cfab63a0cea0172cc1ebb95a983abc1c02a&=&format=webp&quality=lossless&width=1269&height=947",
    "https://media.discordapp.net/attachments/767071399747518474/1495354735409238176/15293452_372753469728509_2098298509_o.png?ex=69fe54df&is=69fd035f&hm=317abbedc674b57718959ad796d9154a556fb8c6ac6a82d5fc729a8da3c393d1&=&format=webp&quality=lossless&width=1794&height=1196",
    "https://media.discordapp.net/attachments/767071399747518474/1495351646950129834/46967589_896370380567528_2464888019006521344_n.png?ex=69fe51fe&is=69fd007e&hm=9c28d0f28bd857c5bbb359c24a58a60113ab78fbe0492201c7498c8b5c515a52&=&format=webp&quality=lossless&width=524&height=525",
    "https://media.discordapp.net/attachments/767071399747518474/1495351311359541319/BB568290-5EF0-48F0-8F4F-2301678DB405.jpg?ex=69fe51ae&is=69fd002e&hm=8843148151a657f418802c2a4f4c514b8365221567793807a43bb1317145ce31&=&format=webp&width=1119&height=1493",
    "https://media.discordapp.net/attachments/767071399747518474/1494251688209551380/170122947_179219504025495_3504989776918352384_n.jpg?ex=69fe4614&is=69fcf494&hm=fb65efbe3da684e8a0e33a1a4bc89a4dca646887a804e93ffd7542fa497197d5&=&format=webp&width=1782&height=1337",
  ];

  const insertFact = db.prepare("INSERT INTO facts (texto) VALUES (?)");
  const insertManyFacts = db.transaction((facts: string[]) => {
    for (const f of facts) insertFact.run(f);
  });

  const insertImage = db.prepare("INSERT INTO images (url) VALUES (?)");
  const insertManyImages = db.transaction((urls: string[]) => {
    for (const u of urls) insertImage.run(u);
  });

  insertManyFacts(oldFacts);
  insertManyImages(oldImages);
  console.log(
    `[DB] ¡Migración completa! Se guardaron ${oldFacts.length} facts y ${oldImages.length} imágenes.`,
  );
}

export default db;
