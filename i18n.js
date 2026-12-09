// Topo Tipi: English / Español / Català switcher
(function () {
  var T = {
 "Skip": {"es": "Saltar", "ca": "Salta"},
 "Paid before the party, by Bizum, card or cash. We check the tent afterwards and refund the deposit in full within 48 hours if all is well.": {"es": "Se paga antes de la fiesta, por Bizum, con tarjeta o en efectivo. Revisamos la tienda después y te devolvemos la fianza completa en 48 horas si todo está bien.", "ca": "Es paga abans de la festa, per Bizum, amb targeta o en efectiu. Revisem la tenda després i et retornem la fiança sencera en 48 hores si tot està bé."},
 "By Bizum, card or cash. You pay a €30 booking fee to hold your date, which comes off the total, then the deposit before setup or collection.": {"es": "Por Bizum, con tarjeta o en efectivo. Pagas una reserva de 30 € para guardar tu fecha, que se descuenta del total, y la fianza antes del montaje o la recogida.", "ca": "Per Bizum, amb targeta o en efectiu. Pagues una reserva de 30 € per guardar la teva data, que es descompta del total, i la fiança abans del muntatge o la recollida."},
 "Everything goes out from our base in Albinyana, so the price depends on how far your party is from there. Each price includes the tent, setup and takedown.": {"es": "Todo sale de nuestra base en Albinyana, así que el precio depende de lo lejos que esté tu fiesta. Cada precio incluye la tienda, el montaje y el desmontaje.", "ca": "Tot surt de la nostra base a Albinyana, així que el preu depèn de com de lluny sigui la teva festa. Cada preu inclou la tenda, el muntatge i el desmuntatge."},
 "Up to ~12 km": {"es": "Hasta ~12 km", "ca": "Fins a ~12 km"},
 "Our base · rings = price zones": {"es": "Nuestra base · anillos = zonas de precio", "ca": "La nostra base · anells = zones de preu"},
 "Further away, like Mont-roig or Miami Platja?": {"es": "¿Más lejos, como Mont-roig o Miami Platja?", "ca": "Més lluny, com Mont-roig o Miami Platja?"},
 "Map of the coast from Cambrils to Sitges, with price zones in rings around our base in Albinyana": {"es": "Mapa de la costa de Cambrils a Sitges, con las zonas de precio en anillos alrededor de nuestra base en Albinyana", "ca": "Mapa de la costa de Cambrils a Sitges, amb les zones de preu en anells al voltant de la nostra base a Albinyana"},
 "We deliver from Albinyana as far as Salou, Cambrils and Sitges. For anywhere further, ask us for a quote on WhatsApp.": {"es": "Llevamos la tienda desde Albinyana hasta Salou, Cambrils y Sitges. Para cualquier sitio más lejos, pídenos presupuesto por WhatsApp.", "ca": "Portem la tenda des d'Albinyana fins a Salou, Cambrils i Sitges. Per a qualsevol lloc més lluny, demana'ns pressupost per WhatsApp."},
 "€180": {"es": "180 €", "ca": "180 €"},
 "Bell tent decorated with a green, white and gold balloon garland, bunting, lanterns, rugs and cushions": {"es": "Tienda campana decorada con una guirnalda de globos verdes, blancos y dorados, banderines, farolillos, alfombras y cojines", "ca": "Tenda campana decorada amb una garlanda de globus verds, blancs i daurats, banderoles, fanalets, catifes i coixins"},
 "A party setup decorated by the host. The tent comes empty, ready for your own style.": {"es": "Un montaje de fiesta decorado por el anfitrión. La tienda se entrega vacía, lista para tu estilo.", "ca": "Un muntatge de festa decorat per l'amfitrió. La tenda s'entrega buida, a punt per al teu estil."},
 "PRICE CALCULATOR": {"es": "CALCULADORA DE PRECIO", "ca": "CALCULADORA DE PREU"},
 "Get an instant price": {"es": "Calcula tu precio al momento", "ca": "Calcula el teu preu a l'instant"},
 "Pick how you'd like the tent and where your party is.": {"es": "Elige cómo quieres la tienda y dónde es tu fiesta.", "ca": "Tria com vols la tenda i on és la teva festa."},
 "Collect – 1 day": {"es": "Recogida – 1 día", "ca": "Recollida – 1 dia"},
 "Collect – weekend": {"es": "Recogida – fin de semana", "ca": "Recollida – cap de setmana"},
 "Your town": {"es": "Tu población", "ca": "La teva població"},
 "Choose your town": {"es": "Elige tu población", "ca": "Tria la teva població"},
 "Book with this price": {"es": "Reservar con este precio", "ca": "Reserva amb aquest preu"},
 "Questions people ask": {"es": "Preguntas frecuentes", "ca": "Preguntes freqüents"},
 "What happens if it rains?": {"es": "¿Qué pasa si llueve?", "ca": "Què passa si plou?"},
 "Rain is fine: the canvas is waterproof. Strong wind isn't safe, so if a strong mestral or tramuntana is forecast we'll move your date for free.": {"es": "La lluvia no es problema: la lona es impermeable. El viento fuerte no es seguro, así que si se prevé mistral o tramontana fuerte, te cambiamos la fecha gratis.", "ca": "La pluja no és problema: la lona és impermeable. El vent fort no és segur, així que si es preveu mestral o tramuntana forta, et canviem la data de franc."},
 "Can we keep it overnight?": {"es": "¿Podemos quedárnosla por la noche?", "ca": "Ens la podem quedar a la nit?"},
 "Yes. Staying up overnight costs nothing extra: a Saturday party comes down on Saturday evening or Sunday morning, a Sunday party on Monday afternoon.": {"es": "Sí. Quedarse a dormir no cuesta nada más: la fiesta en sábado se desmonta el sábado por la tarde o el domingo por la mañana, y la de domingo, el lunes por la tarde.", "ca": "Sí. Quedar-s'hi a dormir no costa res més: la festa en dissabte es desmunta dissabte al vespre o diumenge al matí, i la de diumenge, dilluns a la tarda."},
 "Does it come with furniture or decorations?": {"es": "¿Incluye muebles o decoración?", "ca": "Inclou mobles o decoració?"},
 "No, the tent comes empty with its groundsheet. You bring the rugs, cushions and decorations: see the ideas above.": {"es": "No, la tienda se entrega vacía, con su suelo. Tú pones las alfombras, los cojines y la decoración: mira las ideas de arriba.", "ca": "No, la tenda s'entrega buida, amb el seu terra. Tu hi poses les catifes, els coixins i la decoració: mira les idees de més amunt."},
 "Can it go on a terrace, patio or the beach?": {"es": "¿Se puede montar en una terraza, un patio o la playa?", "ca": "Es pot muntar en una terrassa, un pati o la platja?"},
 "No. The tent is held up by pegs hammered into the ground, so it needs flat grass or soil.": {"es": "No. La tienda se sujeta con piquetas clavadas en el suelo, así que necesita césped o tierra llana.", "ca": "No. La tenda s'aguanta amb piquetes clavades a terra, així que necessita gespa o terra plana."},
 "How do I pay?": {"es": "¿Cómo pago?", "ca": "Com pago?"},
 "By Bizum or card. You pay a €30 booking fee to hold your date, which comes off the total, then the deposit before setup or collection.": {"es": "Por Bizum o con tarjeta. Pagas una reserva de 30 € para guardar tu fecha, que se descuenta del total, y la fianza antes del montaje o la recogida.", "ca": "Per Bizum o amb targeta. Pagues una reserva de 30 € per guardar la teva data, que es descompta del total, i la fiança abans del muntatge o la recollida."},
 "Do you deliver further away?": {"es": "¿Lleváis la tienda más lejos?", "ca": "Porteu la tenda més lluny?"},
 "Usually we cover Salou to El Vendrell. For places like Sitges or L'Ampolla, ask us for a quote on WhatsApp.": {"es": "Normalmente cubrimos de Salou a El Vendrell. Para sitios como Sitges o L'Ampolla, pídenos presupuesto por WhatsApp.", "ca": "Normalment cobrim de Salou al Vendrell. Per a llocs com Sitges o l'Ampolla, demana'ns pressupost per WhatsApp."},
 "We usually set up at weekends. Send your request anyway and we'll see what we can do.": {"es": "Normalmente montamos los fines de semana. Envía tu solicitud igualmente y veremos qué podemos hacer.", "ca": "Normalment muntem els caps de setmana. Envia la sol·licitud igualment i veurem què hi podem fer."},
 "Local bell tent hire · Salou to El Vendrell · English & Español": {"es": "Alquiler local de tienda campana · De Salou a El Vendrell · English y Español", "ca": "Lloguer local de tenda campana · De Salou al Vendrell · English i Español"},
 "Back to top": {"es": "Volver arriba", "ca": "Tornar a dalt"},
 "Skip to content": {"es": "Saltar al contenido", "ca": "Salta al contingut"},
 "Close": {"es": "Cerrar", "ca": "Tanca"},
 "Photo": {"es": "Foto", "ca": "Foto"},
 "Footer": {"es": "Pie de página", "ca": "Peu de pàgina"},
 "€20": {"es": "20 €", "ca": "20 €"},
 "€25": {"es": "25 €", "ca": "25 €"},
 "€30": {"es": "30 €", "ca": "30 €"},
 "€100": {"es": "100 €", "ca": "100 €"},
 "€120": {"es": "120 €", "ca": "120 €"},
 "€140": {"es": "140 €", "ca": "140 €"},
 "€150": {"es": "150 €", "ca": "150 €"},
 "€160": {"es": "160 €", "ca": "160 €"},
 "Menu": {"es": "Menú", "ca": "Menú"},
 "Main": {"es": "Principal", "ca": "Principal"},
 "Idea: blue adventure party (AI example)": {"es": "Idea: fiesta aventura en azul (ejemplo con IA)", "ca": "Idea: festa d'aventura en blau (exemple amb IA)"},
 "Idea: pink garden party (AI example)": {"es": "Idea: fiesta de jardín en rosa (ejemplo con IA)", "ca": "Idea: festa de jardí en rosa (exemple amb IA)"},
 "Bell tent decorated for a boy's adventure birthday with blue, green and gold balloons, bunting, pallet tables and cushions": {"es": "Tienda campana decorada para un cumpleaños de aventura con globos azules, verdes y dorados, banderines, mesas de palés y cojines", "ca": "Tenda campana decorada per a un aniversari d'aventura amb globus blaus, verds i daurats, banderoles, taules de palets i coixins"},
 "Bell tent decorated for a garden party with pink and rose-gold balloons, fairy lights, flowers, pallet tables and cushions": {"es": "Tienda campana decorada para una fiesta en el jardín con globos rosas y oro rosa, luces, flores, mesas de palés y cojines", "ca": "Tenda campana decorada per a una festa al jardí amb globus roses i or rosa, llums, flors, taules de palets i coixins"},
 "What fits inside": {"es": "Qué cabe dentro", "ca": "Què hi cap a dins"},
 "Floor plans seen from above, drawn to scale. Your own decorations are up to you: these are just ideas.": {"es": "Planos vistos desde arriba, a escala. La decoración es cosa tuya: esto son solo ideas.", "ca": "Plànols vistos des de dalt, a escala. La decoració és cosa teva: això són només idees."},
 "Space you need": {"es": "Espacio necesario", "ca": "Espai necessari"},
 "About 7 × 7 m of flat grass or soil, including the guy ropes and pegs.": {"es": "Unos 7 × 7 m de césped o tierra llana, contando los vientos y las piquetas.", "ca": "Uns 7 × 7 m de gespa o terra plana, comptant-hi els vents i les piquetes."},
 "Sleepover": {"es": "Fiesta de pijamas", "ca": "Festa de pijama"},
 "6–8 sleeping mats, feet towards the pole.": {"es": "6–8 esterillas, con los pies hacia el mástil.", "ca": "6–8 màrfegues, amb els peus cap al pal."},
 "Party lounge": {"es": "Zona chill-out", "ca": "Racó chill-out"},
 "10–12 people on floor cushions, with a rug and low tables.": {"es": "10–12 personas en cojines de suelo, con una alfombra y mesas bajas.", "ca": "10–12 persones en coixins de terra, amb una catifa i tauletes baixes."},
 "Door": {"es": "Puerta", "ca": "Porta"},
 "Pole": {"es": "Mástil", "ca": "Pal"},
 "Floor plan: the 5 m tent with guy ropes and pegs needs a 7 by 7 m square": {"es": "Plano: la tienda de 5 m con vientos y piquetas necesita un cuadrado de 7 por 7 m", "ca": "Plànol: la tenda de 5 m amb vents i piquetes necessita un quadrat de 7 per 7 m"},
 "Floor plan: seven sleeping mats arranged like spokes around the centre pole": {"es": "Plano: siete esterillas colocadas como radios alrededor del mástil central", "ca": "Plànol: set màrfegues col·locades com radis al voltant del pal central"},
 "Floor plan: a rug and two low tables around the pole, with eleven floor cushions around the edge": {"es": "Plano: una alfombra y dos mesas bajas junto al mástil, con once cojines alrededor", "ca": "Plànol: una catifa i dues tauletes baixes al costat del pal, amb onze coixins al voltant"},
 "Topo Tipi – Bell tent party hire, Salou to El Vendrell": {
  "es": "Topo Tipi – Alquiler de tienda campana para fiestas, de Salou a El Vendrell",
  "ca": "Topo Tipi – Lloguer de tenda campana per a festes, de Salou al Vendrell"
 },
 "How it works": {
  "es": "Cómo funciona",
  "ca": "Com funciona"
 },
 "Prices & areas": {
  "es": "Precios y zonas",
  "ca": "Preus i zones"
 },
 "Deposit": {
  "es": "Fianza",
  "ca": "Fiança"
 },
 "Before you book": {
  "es": "Antes de reservar",
  "ca": "Abans de reservar"
 },
 "Check dates": {
  "es": "Ver fechas",
  "ca": "Consulta dates"
 },
 "LOCAL BELL TENT HIRE · SALOU TO EL VENDRELL": {
  "es": "ALQUILER LOCAL DE TIENDA CAMPANA · DE SALOU A EL VENDRELL",
  "ca": "LLOGUER LOCAL DE TENDA CAMPANA · DE SALOU AL VENDRELL"
 },
 "Your party, under canvas.": {
  "es": "Tu fiesta, bajo la lona.",
  "ca": "La teva festa, sota la lona."
 },
 "Hire our 5 m bell tent for birthdays, sleepovers and garden parties. Collect it from Albinyana, or we'll bring it and put it up for you.": {
  "es": "Alquila nuestra tienda campana de 5 m para cumpleaños, fiestas de pijamas y fiestas en el jardín. Recógela en Albinyana, o te la llevamos y te la montamos.",
  "ca": "Lloga la nostra tenda campana de 5 m per a aniversaris, festes de pijama i festes al jardí. Recull-la a Albinyana, o te la portem i te la muntem."
 },
 "Please note:": {
  "es": "Ten en cuenta:",
  "ca": "Tingues en compte:"
 },
 "the tent comes empty, so you can decorate it however you like. It also needs soft ground, like grass or soil, for the pegs.": {
  "es": "la tienda se entrega vacía, así que puedes decorarla como quieras. También necesita suelo blando, como césped o tierra, para las piquetas.",
  "ca": "la tenda s'entrega buida, així que la pots decorar com vulguis. També necessita terreny tou, com gespa o terra, per a les piquetes."
 },
 "Check your date": {
  "es": "Consulta tu fecha",
  "ca": "Consulta la teva data"
 },
 "See prices": {
  "es": "Ver precios",
  "ca": "Veure preus"
 },
 "A friendly local service for families and friends, British and Spanish alike. We'll help you in English or Español.": {
  "es": "Un servicio local y cercano para familias y amigos, tanto británicos como españoles. Te atendemos en inglés o en español.",
  "ca": "Un servei local i proper per a famílies i amics, tant britànics com d'aquí. T'atenem en anglès o en castellà."
 },
 "A kids' birthday setup. Decorations are the host's own: the tent comes empty.": {
  "es": "Un montaje para un cumpleaños infantil. La decoración es del anfitrión: la tienda se entrega vacía.",
  "ca": "Un muntatge per a un aniversari infantil. La decoració és de l'amfitrió: la tenda s'entrega buida."
 },
 "Big enough for a party. Small enough for a garden.": {
  "es": "Lo bastante grande para una fiesta. Lo bastante pequeña para un jardín.",
  "ca": "Prou gran per a una festa. Prou petita per a un jardí."
 },
 "across, about 3 m tall at the centre pole": {
  "es": "de diámetro, unos 3 m de alto en el mástil central",
  "ca": "de diàmetre, uns 3 m d'alçada al pal central"
 },
 "of flat grass or soil needed, including the guy ropes": {
  "es": "de césped o tierra llana, contando los vientos",
  "ca": "de gespa o terra plana, comptant-hi els vents"
 },
 "adults seated on cushions, or a lively group of kids": {
  "es": "adultos sentados en cojines, o un grupo animado de niños",
  "ca": "adults asseguts en coixins, o un grup animat de nens"
 },
 "sleeping on mats, for a sleepover or a night under canvas": {
  "es": "durmiendo en esterillas, para una fiesta de pijamas o una noche bajo la lona",
  "ca": "dormint en màrfegues, per a una festa de pijama o una nit sota la lona"
 },
 "For kids' parties": {
  "es": "Para fiestas infantiles",
  "ca": "Per a festes infantils"
 },
 "A den for the birthday crew, a sleepover HQ, a chill-out corner when the bouncy castle gets too much. Best for groups of about 10–12 children at a time, with an adult keeping an eye on things.": {
  "es": "Una guarida para los cumpleañeros, el cuartel general de una fiesta de pijamas, un rincón tranquilo cuando el castillo hinchable es demasiado. Ideal para grupos de unos 10–12 niños a la vez, con un adulto vigilando.",
  "ca": "Un cau per a la colla de l'aniversari, el quarter general d'una festa de pijama, un racó tranquil quan el castell inflable és massa. Ideal per a grups d'uns 10–12 nens alhora, amb un adult vigilant."
 },
 "For grown-up celebrations": {
  "es": "Para celebraciones de adultos",
  "ca": "Per a celebracions d'adults"
 },
 "A lounge for birthday drinks, a bar tent at a garden party, a cosy spot under fairy lights. It's not a marquee: think a relaxed space for around 10–12 people, not a seated dinner for 40.": {
  "es": "Un rincón para tomar algo en un cumpleaños, una barra en una fiesta en el jardín, un espacio acogedor bajo las guirnaldas de luces. No es una carpa: piensa en un espacio relajado para unas 10–12 personas, no en una cena para 40.",
  "ca": "Un racó per fer una copa en un aniversari, una barra en una festa al jardí, un espai acollidor sota les garlandes de llums. No és una carpa: pensa en un espai relaxat per a unes 10–12 persones, no en un sopar per a 40."
 },
 "GOOD TO KNOW": {
  "es": "A TENER EN CUENTA",
  "ca": "BO DE SABER"
 },
 "It comes empty, ready for your style": {
  "es": "Se entrega vacía, lista para tu estilo",
  "ca": "S'entrega buida, a punt per al teu estil"
 },
 "You get the bare tent and groundsheet. Decorating is up to you: go all out with a theme, or keep it simple with a few blankets.": {
  "es": "Recibes la tienda y el suelo, sin nada más. La decoración corre de tu cuenta: monta una temática completa o algo sencillo con unas mantas.",
  "ca": "Reps la tenda i el terra, sense res més. La decoració va a càrrec teu: fes-hi una temàtica completa o una cosa senzilla amb unes mantes."
 },
 "Ideas to bring along": {
  "es": "Ideas para traer",
  "ca": "Idees per portar"
 },
 "Rugs & blankets": {
  "es": "Alfombras y mantas",
  "ca": "Catifes i mantes"
 },
 "Floor cushions": {
  "es": "Cojines de suelo",
  "ca": "Coixins de terra"
 },
 "Bunting": {
  "es": "Banderines",
  "ca": "Banderoles"
 },
 "LED fairy lights": {
  "es": "Luces LED",
  "ca": "Llums LED"
 },
 "A low table": {
  "es": "Una mesa baja",
  "ca": "Una tauleta baixa"
 },
 "Sleeping mats": {
  "es": "Esterillas",
  "ca": "Màrfegues"
 },
 "Balloons (no confetti)": {
  "es": "Globos (sin confeti)",
  "ca": "Globus (sense confeti)"
 },
 "Hang things from the pole or door ties only, with string or ribbon. No pins, tape or staples on the canvas.": {
  "es": "Cuelga cosas solo del mástil o de las cintas de la puerta, con cuerda o lazo. Nada de chinchetas, cinta adhesiva ni grapas en la lona.",
  "ca": "Penja coses només del pal o de les cintes de la porta, amb corda o cinta. Res de xinxetes, cinta adhesiva ni grapes a la lona."
 },
 "What you get: the bare tent": {
  "es": "Lo que recibes: la tienda vacía",
  "ca": "El que reps: la tenda buida"
 },
 "How it could look once you've decorated it": {
  "es": "Cómo podría quedar una vez decorada",
  "ca": "Com podria quedar un cop decorada"
 },
 "Two ways to hire": {
  "es": "Dos formas de alquilar",
  "ca": "Dues maneres de llogar"
 },
 "Pick it up yourself and save, or let us handle the heavy lifting.": {
  "es": "Recógela tú y ahorra, o deja que nosotros carguemos con todo.",
  "ca": "Recull-la tu i estalvia, o deixa que ho carreguem tot nosaltres."
 },
 "OPTION 1": {
  "es": "OPCIÓN 1",
  "ca": "OPCIÓ 1"
 },
 "OPTION 2": {
  "es": "OPCIÓN 2",
  "ca": "OPCIÓ 2"
 },
 "Collect from Albinyana": {
  "es": "Recogida en Albinyana",
  "ca": "Recollida a Albinyana"
 },
 "€65 for 1 day · €95 for the weekend": {
  "es": "65 € por 1 día · 95 € el fin de semana",
  "ca": "65 € per 1 dia · 95 € el cap de setmana"
 },
 "Pick up the tent at our base in Albinyana, put it up with our step-by-step video, and bring it back the next day, or on Monday for a weekend hire.": {
  "es": "Recoge la tienda en nuestra base de Albinyana, móntala con nuestro vídeo paso a paso y devuélvela al día siguiente, o el lunes si es de fin de semana.",
  "ca": "Recull la tenda a la nostra base d'Albinyana, munta-la amb el nostre vídeo pas a pas i torna-la l'endemà, o el dilluns si és de cap de setmana."
 },
 "Included": {
  "es": "Incluye",
  "ca": "Inclou"
 },
 "Tent, groundsheet, pegs, mallet, guy-rope flags and a setup video. The tent comes empty: no furniture or decorations.": {
  "es": "Tienda, suelo, piquetas, maza, banderitas para los vientos y un vídeo de montaje. La tienda se entrega vacía: sin muebles ni decoración.",
  "ca": "Tenda, terra, piquetes, maça, banderetes per als vents i un vídeo de muntatge. La tenda s'entrega buida: sense mobles ni decoració."
 },
 "You'll need": {
  "es": "Necesitarás",
  "ca": "Necessitaràs"
 },
 "A flat patch of grass or soil to peg into, a large boot (estate, SUV or van), two adults to lift it: the tent is heavy, about 31 kg in its bag, and roughly 45 minutes to pitch it": {
  "es": "Un trozo de césped o tierra llana donde clavar las piquetas, un maletero grande (familiar, SUV o furgoneta), dos adultos para cargarla: la tienda pesa, unos 31 kg en su bolsa, y unos 45 minutos para montarla",
  "ca": "Un tros de gespa o terra plana on clavar les piquetes, un maleter gran (familiar, SUV o furgoneta), dos adults per carregar-la: la tenda pesa, uns 31 kg a la bossa, i uns 45 minuts per muntar-la"
 },
 "We deliver & set up": {
  "es": "Te la llevamos y montamos",
  "ca": "Te la portem i muntem"
 },
 "from €120, all-in": {
  "es": "desde 120 €, todo incluido",
  "ca": "des de 120 €, tot inclòs"
 },
 "We bring the tent to your garden, villa or venue, pitch it, and come back to take it down. You just enjoy the party.": {
  "es": "Llevamos la tienda a tu jardín, casa o local, la montamos y volvemos para desmontarla. Tú solo disfruta de la fiesta.",
  "ca": "Portem la tenda al teu jardí, casa o local, la muntem i tornem per desmuntar-la. Tu només gaudeix de la festa."
 },
 "Delivery, full setup, a quick safety walk-through, takedown and collection. The tent comes empty: no furniture or decorations.": {
  "es": "Entrega, montaje completo, un repaso rápido de seguridad, desmontaje y recogida. La tienda se entrega vacía: sin muebles ni decoración.",
  "ca": "Entrega, muntatge complet, un repàs ràpid de seguretat, desmuntatge i recollida. La tenda s'entrega buida: sense mobles ni decoració."
 },
 "Someone at home for setup and collection, and a flat patch of grass or soil we can peg into": {
  "es": "Alguien en casa para el montaje y la recogida, y un trozo de césped o tierra llana donde clavar las piquetas",
  "ca": "Algú a casa per al muntatge i la recollida, i un tros de gespa o terra plana on clavar les piquetes"
 },
 "Pick your party day": {
  "es": "Elige el día de tu fiesta",
  "ca": "Tria el dia de la teva festa"
 },
 "Saturday party": {
  "es": "Fiesta en sábado",
  "ca": "Festa en dissabte"
 },
 "Set up": {
  "es": "Montaje",
  "ca": "Muntatge"
 },
 "Saturday morning": {
  "es": "Sábado por la mañana",
  "ca": "Dissabte al matí"
 },
 "Take down": {
  "es": "Desmontaje",
  "ca": "Desmuntatge"
 },
 "Saturday evening or Sunday morning": {
  "es": "Sábado por la tarde o domingo por la mañana",
  "ca": "Dissabte al vespre o diumenge al matí"
 },
 "Sunday party": {
  "es": "Fiesta en domingo",
  "ca": "Festa en diumenge"
 },
 "Sunday morning": {
  "es": "Domingo por la mañana",
  "ca": "Diumenge al matí"
 },
 "Monday afternoon": {
  "es": "Lunes por la tarde",
  "ca": "Dilluns a la tarda"
 },
 "Staying up overnight costs nothing extra. We're a small local team, so we'll agree the exact setup and collection times with you by WhatsApp.": {
  "es": "Quedarse a dormir no cuesta nada más. Somos un equipo local pequeño, así que acordaremos contigo por WhatsApp la hora exacta de montaje y recogida.",
  "ca": "Quedar-s'hi a dormir no costa res més. Som un equip local petit, així que acordarem amb tu per WhatsApp l'hora exacta de muntatge i recollida."
 },
 "Delivery areas & prices": {
  "es": "Zonas de entrega y precios",
  "ca": "Zones d'entrega i preus"
 },
 "We're based in Albinyana and Cambrils, so we measure from whichever of us is closer to you. Each price includes the tent, setup and takedown.": {
  "es": "Estamos en Albinyana y Cambrils, así que contamos la distancia desde quien esté más cerca de ti. Cada precio incluye la tienda, el montaje y el desmontaje.",
  "ca": "Som a Albinyana i Cambrils, així que comptem la distància des de qui sigui més a prop teu. Cada preu inclou la tenda, el muntatge i el desmuntatge."
 },
 "Mediterranean": {
  "es": "Mediterráneo",
  "ca": "Mediterrània"
 },
 "Our two bases · shaded = Zone A": {
  "es": "Nuestras dos bases · sombreado = Zona A",
  "ca": "Les nostres dues bases · ombrejat = Zona A"
 },
 "Up to ~10 km from either of us": {
  "es": "Hasta ~10 km de cualquiera de los dos",
  "ca": "Fins a ~10 km de qualsevol de nosaltres"
 },
 "Further away, like Sitges or L'Ampolla?": {
  "es": "¿Más lejos, como Sitges o L'Ampolla?",
  "ca": "Més lluny, com Sitges o l'Ampolla?"
 },
 "Ask us for a quote.": {
  "es": "Pídenos presupuesto.",
  "ca": "Demana'ns pressupost."
 },
 "REFUNDABLE DEPOSIT": {
  "es": "FIANZA REEMBOLSABLE",
  "ca": "FIANÇA RETORNABLE"
 },
 "or €100 when we set it up for you": {
  "es": "o 100 € si la montamos nosotros",
  "ca": "o 100 € si la muntem nosaltres"
 },
 "Paid before the party, by Bizum or card. We check the tent afterwards and refund the deposit in full within 48 hours if all is well.": {
  "es": "Se paga antes de la fiesta, por Bizum o con tarjeta. Revisamos la tienda después y te devolvemos la fianza completa en 48 horas si todo está bien.",
  "ca": "Es paga abans de la festa, per Bizum o amb targeta. Revisem la tenda després i et retornem la fiança sencera en 48 hores si tot està bé."
 },
 "Pay a €30 booking fee to hold your date. It comes off the total.": {
  "es": "Paga una reserva de 30 € para guardar tu fecha. Se descuenta del total.",
  "ca": "Paga una reserva de 30 € per guardar la teva data. Es descompta del total."
 },
 "Pay the deposit before setup or collection": {
  "es": "Paga la fianza antes del montaje o la recogida",
  "ca": "Paga la fiança abans del muntatge o la recollida"
 },
 "We check the tent, then refund the deposit within 48 h, minus any charges below": {
  "es": "Revisamos la tienda y te devolvemos la fianza en 48 h, menos los cargos de abajo",
  "ca": "Revisem la tenda i et retornem la fiança en 48 h, menys els càrrecs de sota"
 },
 "What could come off the deposit": {
  "es": "Qué se puede descontar de la fianza",
  "ca": "Què es pot descomptar de la fiança"
 },
 "Accidents happen. We keep charges simple and show you photos of anything we find.": {
  "es": "Los accidentes pasan. Los cargos son sencillos y te enseñamos fotos de cualquier cosa que encontremos.",
  "ca": "Els accidents passen. Els càrrecs són senzills i t'ensenyem fotos de qualsevol cosa que trobem."
 },
 "Returned wet, if you collected it (we have to re-pitch it to dry)": {
  "es": "Devuelta mojada, si la recogiste tú (tenemos que volver a montarla para secarla)",
  "ca": "Retornada mullada, si la vas recollir tu (l'hem de tornar a muntar per assecar-la)"
 },
 "Extra cleaning: mud, food, drinks, wax": {
  "es": "Limpieza extra: barro, comida, bebida, cera",
  "ca": "Neteja extra: fang, menjar, begudes, cera"
 },
 "Lost or bent pegs": {
  "es": "Piquetas perdidas o dobladas",
  "ca": "Piquetes perdudes o doblegades"
 },
 "€3 each": {
  "es": "3 € cada una",
  "ca": "3 € cadascuna"
 },
 "Late return, per extra day": {
  "es": "Devolución tardía, por día extra",
  "ca": "Retorn tardà, per dia extra"
 },
 "Small tear or broken zip": {
  "es": "Pequeño roto o cremallera rota",
  "ca": "Petit estrip o cremallera trencada"
 },
 "Repair cost, from €20": {
  "es": "Coste de reparación, desde 20 €",
  "ca": "Cost de reparació, des de 20 €"
 },
 "Burns, cuts, broken pole": {
  "es": "Quemaduras, cortes, mástil roto",
  "ca": "Cremades, talls, pal trencat"
 },
 "Up to full deposit": {
  "es": "Hasta la fianza completa",
  "ca": "Fins a la fiança sencera"
 },
 "Before you book: a quick checklist": {
  "es": "Antes de reservar: una lista rápida",
  "ca": "Abans de reservar: una llista ràpida"
 },
 "Run through these and your party will go smoothly. Not sure about something? Send us a photo of the spot.": {
  "es": "Repásala y tu fiesta irá sobre ruedas. ¿Tienes dudas? Envíanos una foto del sitio.",
  "ca": "Repassa-la i la festa anirà com una seda. Tens dubtes? Envia'ns una foto del lloc."
 },
 "Enough flat space": {
  "es": "Espacio llano suficiente",
  "ca": "Prou espai pla"
 },
 "A level area of about 7 × 7 m, clear of trees, washing lines and pool edges.": {
  "es": "Una zona plana de unos 7 × 7 m, sin árboles, tendederos ni bordes de piscina.",
  "ca": "Una zona plana d'uns 7 × 7 m, sense arbres, estenedors ni vores de piscina."
 },
 "Soft ground only": {
  "es": "Solo suelo blando",
  "ca": "Només terreny tou"
 },
 "The tent is held up by pegs hammered into the ground, so it needs grass or soil. It can't go on concrete, tiles, paving, decking, gravel, sand or artificial grass.": {
  "es": "La tienda se sujeta con piquetas clavadas en el suelo, así que necesita césped o tierra. No se puede montar sobre hormigón, baldosas, pavimento, tarima, grava, arena ni césped artificial.",
  "ca": "La tenda s'aguanta amb piquetes clavades a terra, així que necessita gespa o terra. No es pot muntar sobre formigó, rajoles, paviment, tarima, grava, sorra ni gespa artificial."
 },
 "What's underground": {
  "es": "Lo que hay bajo tierra",
  "ca": "El que hi ha sota terra"
 },
 "Let us know about sprinklers, water pipes or cables where the pegs will go.": {
  "es": "Avísanos si hay aspersores, tuberías o cables donde irán las piquetas.",
  "ca": "Avisa'ns si hi ha aspersors, canonades o cables on aniran les piquetes."
 },
 "Wind and weather": {
  "es": "Viento y tiempo",
  "ca": "Vent i temps"
 },
 "Rain is fine, strong wind isn't. If a strong mestral or tramuntana is forecast, we'll move your date for free.": {
  "es": "La lluvia no es problema, el viento fuerte sí. Si se prevé mistral o tramontana fuerte, te cambiamos la fecha gratis.",
  "ca": "La pluja no és problema, el vent fort sí. Si es preveu mestral o tramuntana forta, et canviem la data de franc."
 },
 "No flames inside": {
  "es": "Nada de fuego dentro",
  "ca": "Res de foc a dins"
 },
 "No candles, heaters, BBQs, sparklers or smoking in or near the tent. LED fairy lights only.": {
  "es": "Nada de velas, estufas, barbacoas, bengalas ni fumar dentro o cerca de la tienda. Solo luces LED.",
  "ca": "Res d'espelmes, estufes, barbacoes, bengales ni fumar a dins o a prop de la tenda. Només llums LED."
 },
 "Kids and guy ropes": {
  "es": "Niños y vientos",
  "ca": "Nens i vents"
 },
 "An adult should supervise. No climbing the pole or swinging on ropes, and keep shoes and food off the bedding.": {
  "es": "Debe vigilar un adulto. Nada de trepar por el mástil ni colgarse de las cuerdas, y sin zapatos ni comida sobre la ropa de cama.",
  "ca": "Ha de vigilar un adult. Res d'enfilar-se al pal ni penjar-se de les cordes, i sense sabates ni menjar sobre la roba de llit."
 },
 "Mess-free fun": {
  "es": "Diversión sin desastres",
  "ca": "Diversió sense desastres"
 },
 "No confetti, glitter, silly string or face paint inside. They stick to canvas for good.": {
  "es": "Nada de confeti, purpurina, espray de serpentina ni pintura facial dentro. Se quedan pegados a la lona para siempre.",
  "ca": "Res de confeti, purpurina, esprai de serpentines ni pintura facial a dins. S'enganxen a la lona per sempre."
 },
 "Where you're pitching": {
  "es": "Dónde la montas",
  "ca": "On la muntes"
 },
 "Private gardens and venues only. Beaches and public parks usually need permission from the ajuntament.": {
  "es": "Solo jardines privados y locales. Las playas y parques públicos suelen necesitar permiso del ayuntamiento.",
  "ca": "Només jardins privats i locals. Les platges i parcs públics solen necessitar permís de l'ajuntament."
 },
 "Tell us when and where, and we'll reply with availability and a price, usually the same day, in English or Spanish.": {
  "es": "Dinos cuándo y dónde, y te responderemos con disponibilidad y precio, normalmente el mismo día, en inglés o en español.",
  "ca": "Digues-nos quan i on, i et respondrem amb disponibilitat i preu, normalment el mateix dia, en anglès o en castellà."
 },
 "Prefer WhatsApp?": {
  "es": "¿Prefieres WhatsApp?",
  "ca": "Prefereixes WhatsApp?"
 },
 "Or email": {
  "es": "O por email",
  "ca": "O per correu"
 },
 "Party date": {
  "es": "Fecha de la fiesta",
  "ca": "Data de la festa"
 },
 "Time slot": {
  "es": "Horario",
  "ca": "Franja"
 },
 "How you'd like it": {
  "es": "Cómo la quieres",
  "ca": "Com la vols"
 },
 "Deliver & set up": {
  "es": "Entrega y montaje",
  "ca": "Entrega i muntatge"
 },
 "Town": {
  "es": "Población",
  "ca": "Població"
 },
 "Kids or adults?": {
  "es": "¿Niños o adultos?",
  "ca": "Nens o adults?"
 },
 "Kids' party": {
  "es": "Fiesta infantil",
  "ca": "Festa infantil"
 },
 "Adults' party": {
  "es": "Fiesta de adultos",
  "ca": "Festa d'adults"
 },
 "Bit of both": {
  "es": "Un poco de todo",
  "ca": "Una mica de tot"
 },
 "Name": {
  "es": "Nombre",
  "ca": "Nom"
 },
 "Email or phone": {
  "es": "Email o teléfono",
  "ca": "Correu o telèfon"
 },
 "Reply in": {
  "es": "Responder en",
  "ca": "Respondre en"
 },
 "English": {
  "es": "Inglés",
  "ca": "Anglès"
 },
 "Español": {
  "es": "Español",
  "ca": "Castellà"
 },
 "Català": {
  "es": "Catalán",
  "ca": "Català"
 },
 "Rough number of guests": {
  "es": "Número aproximado de invitados",
  "ca": "Nombre aproximat de convidats"
 },
 "I understand the tent comes empty and needs grass or soil to peg into, and I've read the checklist and deposit terms": {
  "es": "Entiendo que la tienda se entrega vacía y necesita césped o tierra para las piquetas, y he leído la lista y las condiciones de la fianza",
  "ca": "Entenc que la tenda s'entrega buida i necessita gespa o terra per a les piquetes, i he llegit la llista i les condicions de la fiança"
 },
 "Send my request on WhatsApp": {
  "es": "Enviar mi solicitud por WhatsApp",
  "ca": "Envia la meva sol·licitud per WhatsApp"
 },
 "This opens WhatsApp with your details filled in. Just press send.": {
  "es": "Se abrirá WhatsApp con tus datos ya escritos. Solo tienes que pulsar enviar.",
  "ca": "S'obrirà WhatsApp amb les teves dades ja escrites. Només has de prémer enviar."
 },
 "Local bell tent hire · Salou to El Vendrell · English & Español": {
  "es": "Alquiler local de tienda campana · De Salou a El Vendrell · English y Español",
  "ca": "Lloguer local de tenda campana · De Salou al Vendrell · English i Español"
 },
 "e.g. Calafell": {
  "es": "p. ej. Calafell",
  "ca": "p. ex. Calafell"
 },
 "e.g. 10": {
  "es": "p. ej. 10",
  "ca": "p. ex. 10"
 },
 "Bell tent set up for a children's birthday with bunting, pinwheels, cushions and teddies": {
  "es": "Tienda campana montada para un cumpleaños infantil con banderines, molinillos, cojines y peluches",
  "ca": "Tenda campana muntada per a un aniversari infantil amb banderoles, molinets, coixins i peluixos"
 },
 "Bell tent dressed for a sleepover with bunting and a bed inside": {
  "es": "Tienda campana decorada para una fiesta de pijamas con banderines y una cama dentro",
  "ca": "Tenda campana decorada per a una festa de pijama amb banderoles i un llit a dins"
 },
 "Bell tent on a lawn with a pink and blue balloon garland": {
  "es": "Tienda campana en un césped con una guirnalda de globos rosas y azules",
  "ca": "Tenda campana en una gespa amb una garlanda de globus roses i blaus"
 },
 "Plain cream bell tent pitched outdoors, with nothing inside": {
  "es": "Tienda campana color crema montada al aire libre, sin nada dentro",
  "ca": "Tenda campana de color crema muntada a l'aire lliure, sense res a dins"
 },
 "Bell tent in a sunny garden dressed with rugs, cushions and bunting": {
  "es": "Tienda campana en un jardín soleado decorada con alfombras, cojines y banderines",
  "ca": "Tenda campana en un jardí assolellat decorada amb catifes, coixins i banderoles"
 },
 "Map of the coast from Cambrils to Calafell, with our two bases in Cambrils and Albinyana": {
  "es": "Mapa de la costa de Cambrils a Calafell, con nuestras dos bases en Cambrils y Albinyana",
  "ca": "Mapa de la costa de Cambrils a Calafell, amb les nostres dues bases a Cambrils i Albinyana"
 },
 "Local 5 m bell tent hire for birthdays, sleepovers and garden parties. Collect from Albinyana or we deliver and set up, from Salou to El Vendrell.": {
  "es": "Alquiler local de tienda campana de 5 m para cumpleaños, fiestas de pijamas y fiestas en el jardín. Recógela en Albinyana o te la llevamos y montamos, de Salou a El Vendrell.",
  "ca": "Lloguer local de tenda campana de 5 m per a aniversaris, festes de pijama i festes al jardí. Recull-la a Albinyana o te la portem i te la muntem, de Salou al Vendrell."
 }
};
  var MSG = {
 "en": {
  "hi": "Hi Topo Tipi! I would like to book the bell tent.",
  "date": "Date",
  "option": "Option",
  "town": "Town",
  "party": "Party",
  "guests": "about {n} guests",
  "name": "Name",
  "contact": "Contact",
  "reply": "Reply in",
  "agree": "I understand the tent comes empty and needs grass or soil to peg into."
 },
 "es": {
  "hi": "¡Hola Topo Tipi! Me gustaría reservar la tienda campana.",
  "date": "Fecha",
  "option": "Opción",
  "town": "Población",
  "party": "Fiesta",
  "guests": "unos {n} invitados",
  "name": "Nombre",
  "contact": "Contacto",
  "reply": "Responder en",
  "agree": "Entiendo que la tienda se entrega vacía y necesita césped o tierra para las piquetas."
 },
 "ca": {
  "hi": "Hola Topo Tipi! M'agradaria reservar la tenda campana.",
  "date": "Data",
  "option": "Opció",
  "town": "Població",
  "party": "Festa",
  "guests": "uns {n} convidats",
  "name": "Nom",
  "contact": "Contacte",
  "reply": "Respondre en",
  "agree": "Entenc que la tenda s'entrega buida i necessita gespa o terra per a les piquetes."
 }
};
  var ATTRS = ['placeholder', 'alt', 'aria-label'];
  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var nodes = [], attrs = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (n) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === 'SCRIPT' || p === 'STYLE') return NodeFilter.FILTER_REJECT;
      return T[norm(n.nodeValue)] ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  while (walker.nextNode()) {
    var n = walker.currentNode, v = n.nodeValue;
    nodes.push({ node: n, en: norm(v), lead: v.match(/^\s*/)[0], trail: v.match(/\s*$/)[0] });
  }
  ATTRS.forEach(function (a) {
    document.querySelectorAll('[' + a + ']').forEach(function (el) {
      var v = el.getAttribute(a);
      if (T[v]) attrs.push({ el: el, attr: a, en: v });
    });
  });
  var meta = document.querySelector('meta[name="description"]');
  var titleEn = document.title, metaEn = meta ? meta.getAttribute('content') : '';
  var tr = function (en, lang) { return lang === 'en' || !T[en] ? en : T[en][lang]; };

  function setLang(lang) {
    if (!/^(en|es|ca)$/.test(lang)) lang = 'en';
    nodes.forEach(function (x) { x.node.nodeValue = x.lead + tr(x.en, lang) + x.trail; });
    attrs.forEach(function (x) { x.el.setAttribute(x.attr, tr(x.en, lang)); });
    document.title = tr(titleEn, lang);
    if (meta) meta.setAttribute('content', tr(metaEn, lang));
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.style.background = on ? '#F2D98B' : 'transparent';
      b.style.borderRadius = '6px';
      if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    var reply = document.querySelector('select[name="lang"]');
    if (reply) reply.selectedIndex = { en: 0, es: 1, ca: 2 }[lang];
    window.TT_LANG = lang;
    window.TT_MSG = MSG[lang];
    try { localStorage.setItem('tt-lang', lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('tt-lang', { detail: lang }));
  }

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); setLang(b.getAttribute('data-lang')); });
  });

  var saved = null;
  try { saved = localStorage.getItem('tt-lang'); } catch (e) {}
  var nav = (navigator.language || 'en').toLowerCase();
  setLang(saved || (nav.indexOf('ca') === 0 ? 'ca' : nav.indexOf('es') === 0 ? 'es' : 'en'));
})();
