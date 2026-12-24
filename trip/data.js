/* Trip data: route, ideas, packing list, plan-ahead items, festivities, climate and map. No personal data here (the repo is public). */
const START="2026-11-20",END="2027-01-10";
const STOPS=[
 {id:"ba",name:"Buenos Aires",cc:"AR",from:"2026-11-20",to:"2026-11-22",short:"BA",
  days:{"2026-11-20":"Land, Palermo. Shake-out run in the Bosques de Palermo. Parrilla dinner.","2026-11-21":"Run in Reserva Ecológica Costanera Sur. San Telmo and La Boca, long asado lunch. Get pesos sorted.","2026-11-22":"Fly to El Calafate."},
  acts:[["Don Julio parrilla (book weeks ahead)","food"],["San Telmo Sunday market","city"],["Run the Bosques de Palermo lakes loop","run"],["Tango: La Viruta (Palermo), class before the milonga; Fri has live music. Or Parakultural at Salón Canning (Fri)","dance"],["Tango Sat night: La Catedral (Almagro), relaxed, classes from early evening","dance"],["Recoleta cemetery","city"]]},
 {id:"cal",name:"El Calafate",cc:"AR",from:"2026-11-22",to:"2026-11-24",short:"Calafate",
  days:{"2026-11-22":"Arrive. Walk at Laguna Nimez, or an evening estancia visit just outside town (Estancia 25 de Mayo: sheep herding with dogs, shearing demo, lamb asado dinner).","2026-11-23":"Perito Moreno glacier: walkways + Safari Náutico boat (1 h, from Puerto Bajo de las Sombras). Buses sold out: 1-day rental car or hitchhike; park fee ARS 50,000 pp.","2026-11-24":"Bus to Puerto Natales 16:30 (~5.5 h with border, arrive ~22:00). Asked for pickup at Hostel Vidorra instead of the terminal."},
  acts:[["Perito Moreno walkways","hike"],["Minitrekking on the glacier","hike"],["Laguna Nimez bird reserve","easy"],["Patagonian lamb dinner","food"],["Estancia 25 de Mayo evening visit: sheep shearing + lamb asado (pickup ~16:30)","culture"]]},
 {id:"pn1",name:"Puerto Natales",cc:"CL",from:"2026-11-24",to:"2026-11-25",short:"Natales",
  days:{"2026-11-24":"Arrive late evening (~22:00). Buy gas canisters and trek food early on the 25th before the park bus."},
  acts:[["Rent or check camping gear","prep"],["Waterfront walk","easy"]]},
 {id:"w",name:"W trek, Torres del Paine",cc:"CL",from:"2026-11-25",to:"2026-11-28",short:"W trek",
  days:{"2026-11-25":"Day 1, Base Torres: ~19–20 km return, +850–900 m / −850–900 m, 8–9 h with daypacks. 06:30 bus Natales → Laguna Amarga (~2 h, arrive ~08:30). Register at the park office (show park ticket bought online). Shuttle Laguna Amarga → Welcome Center (~7 km, ~15 min, pay cash ~CLP 4,500–9,000 / USD 12 pp; walking adds ~2 h). Welcome Center → Central camping ~1 km: pitch tent, leave big packs, start hiking ~10:00. Central → Chileno 5.5 km, +400 m, 2–2.5 h (steep, windy pass). Chileno → Campamento Torres → Mirador Base Torres 4–4.5 km, +400 m, 1.5–2 h (last 45 min = steep boulder moraine). Descent same way, ~3.5 h; back at Central ~18:00–19:00. Highest point ~870 m. Hardest climb of the trek. Night: Central camping (own tent).","2026-11-26":"Day 2, Central → Los Cuernos: ~11–12 km, ~+300 m rolling, 4–5 h, full packs. Easy–moderate along Lago Nordenskjöld; fork left towards Cuernos (not up to Chileno). Strong side winds possible. Night: Cuernos camping.","2026-11-27":"Day 3, long day: ~22–24 km, +800–1,000 m, 9–11 h. Cuernos → Francés → Italiano 5.5 km, small ups and downs, 1.5–2.5 h. Drop big packs at Italiano ranger station. Italiano → Mirador Francés → Mirador Británico 5.4 km each way, +600 m, ~3 h up, 2 h down (steep, rocky). Shorter option: turn at Mirador Francés (~1 h above Italiano) → total ~17–18 km, +~500 m, ~7 h. Italiano → Paine Grande 7.5 km, mostly flat, 2.5 h. Ask rangers the latest start time for the valley. Night: Paine Grande camping (own tent).","2026-11-28":"Day 4, easy: optional walk from Paine Grande towards the Grey lookout (11 km one way to Refugio Grey, +~250 m; turn back in time), then catamaran Paine Grande → Pudeto (~30 min) and bus to Natales. Check the catamaran times at Paine Grande the evening before."},
  acts:[["Mirador Base Torres","hike"],["Valle del Francés / Mirador Británico","hike"],["Catamaran across Lago Pehoé","easy"],["Paine Grande minimarket (snacks, basic groceries)","food"]]},
 {id:"pn2",name:"Puerto Natales",cc:"CL",from:"2026-11-28",to:"2026-11-29",short:"Natales",
  days:{"2026-11-28":"Finish the W: catamaran across Lago Pehoé to Pudeto and bus back to Natales. Hot shower, big dinner.","2026-11-29":"Sleep in, return the rental gear, laundry, lunch by the fjord. 15:30 bus to El Calafate (~5h40 incl. border, arrive ~21:00)."},
  acts:[["Centolla (king crab)","food"],["Waterfront walk on Seno Última Esperanza","easy"]]},
 {id:"cal2",name:"El Calafate (overnight)",cc:"AR",from:"2026-11-29",to:"2026-11-30",short:"Calafate",
  days:{"2026-11-29":"Arrive ~21:00 from Natales, bed near the bus terminal.","2026-11-30":"Morning bus to El Chaltén (~3 h). Get pesos for El Chaltén before you leave (ATM or Western Union)."},
  acts:[["Get pesos for El Chaltén (Western Union opens in the morning)","prep"]]},
 {id:"cha",name:"El Chaltén",cc:"AR",from:"2026-11-30",to:"2026-12-04",short:"Chaltén",
  days:{"2026-11-30":"Arrive around midday. Check in at Hostel Campo de Familia (booked 30 Nov–3 Dec). Afternoon: Mirador de los Cóndores and de las Águilas.","2026-12-01":"Rest day (HRV low after the W): laundry, Madsen house tour or La Chocolatería, reserve Poincenot, book the rest of the trip.","2026-12-02":"Lago del Desierto: transfer from Patagonia Travellers Hostel (08:00), Huemul glacier walk (~4 km, 2–3 h, fee ~USD 9), cycle back 37 km on gravel (~4 h).","2026-12-03":"Check out, leave big bags at the hostel. ~13:00 hike to Campamento Poincenot via Laguna Capri (~10 km, ~3 h). Own tent; reserved camp (ARS ~15,000). Sandwiches for dinner, breakfast and lunch.","2026-12-04":"04:15 up to Laguna de los Tres for sunrise (~1 h, steep, +400 m), Laguna Sucia viewpoint next to it. Back to camp, pack, walk straight down to town (~10 km, 3 h). Collect bags, afternoon bus to El Calafate (~3 h)."},
  acts:[["Laguna de los Tres (Fitz Roy)","hike"],["Laguna Torre","run"],["Loma del Pliegue Tumbado","hike"],["Gravel ride to Lago del Desierto","bike"],["Guided half-day sport climbing or bouldering near town (beginners fine; good for the spare day)","climb"],["Chorrillo del Salto","easy"],["Mirador de los Cóndores","easy"]]},
 {id:"cal3",name:"El Calafate + Monte León",cc:"AR",from:"2026-12-04",to:"2026-12-08",short:"Calafate",
  days:{"2026-12-04":"Arrive from El Chaltén in the evening. Bed near the centre.","2026-12-05":"Easy day: sleep in, laundry, Laguna Nimez bird reserve walk, Glaciarium (ice museum) if the weather is bad.","2026-12-06":"Monte León penguins with Patagonia Chic (Sundays, Wednesdays, Fridays; ARS 250,000 pp): pickup 06:30, ~5 h through the steppe in a 4x4, penguin trail (1.5 h) among ~40,000 pairs of Magellanic penguins, Cabeza del León cliffs and sea-lion colony, Isla Monte León cormorants. Back late evening (~15 h day). Ask what the lunch is (fish if possible) or bring your own.","2026-12-07":"08:00 bus El Calafate → Bariloche via Ruta 40 (~28.5 h, overnight on the bus). Bring food for 2 lunches, dinner and breakfast, a thermos for hot water, 3 L water pp, warm layer, neck pillow, power bank.","2026-12-08":"On the bus; arrive Bariloche ~12:30."},
  acts:[["Monte León penguins (Patagonia Chic, Av. del Libertador 1568, 02902-497575)","wildlife"],["Laguna Nimez reserve (flamingos, black-necked swans)","easy"],["Glaciarium ice museum","culture"]]},
 {id:"bar1",name:"Bariloche + hut-to-hut trek",cc:"AR",from:"2026-12-08",to:"2026-12-12",short:"Bariloche",
  days:{"2026-12-08":"Arrive ~12:30 by bus from El Calafate. Hotel on Av. Bustillo or near the centre. Afternoon: supermarket for trek food, gas canister, pesos (Frey is cash only), short walk to stretch the legs; check the weather.","2026-12-09":"Leave big bags at the hotel. ~08:00 bus 55 to Villa Catedral, hike up to Refugio Frey (~12 km, ~750 m up, ~4 h). Late afternoon/evening (light until ~21:00): short guided climbing session on the Frey spires, if you still have the energy. Sleep at Frey.","2026-12-10":"Hut-to-hut day 2: Frey → Refugio San Martín at Laguna Jakob (~9 km, 6–10 h): easy scramble at the Cancha de Fútbol pass, then a long steep scree descent. Only in good weather; bad weather: walk back down from Frey.","2026-12-11":"Hut-to-hut day 3: down the Casa de Piedra valley to Colonia Suiza (~15 km, ~5 h), curanto lunch, bus back to Bariloche. Collect bags.","2026-12-12":"Morning bus to El Bolsón (~2 h)."},
  acts:[["Hut-to-hut: Frey → Jakob → Colonia Suiza","hike"],["Guided half-day climbing on the granite spires at Refugio Frey (afternoon of 9 Dec; book a guide ahead)","climb"],["Curanto in Colonia Suiza","food"],["Optional extra: Jakob → Laguna Negra (hard, exposed)","hike"],["Cervecería Patagonia","food"]]},
 {id:"bol",name:"El Bolsón",cc:"AR",from:"2026-12-12",to:"2026-12-15",short:"Bolsón",
  days:{"2026-12-12":"Arrive late morning from Bariloche. Feria Regional, pick up the bib, check the mandatory kit, 20-min shake-out jog. Early night. Legs heavy from the trek? Consider the 15K.","2026-12-13":"RACE: Desafío Wayra 8K, 15K or 25K (06:00 start listed). Feria Regional and a brewery after.","2026-12-14":"Recovery day: sleep in, easy walk or swim at Lago Puelo, long lunch, craft beer in the evening.","2026-12-15":"Feria Regional in the morning, afternoon bus to Bariloche (~2 h)."},
  acts:[["Desafío Wayra trail race","race"],["Feria Regional (Tue, Thu, weekends)","food"],["Lago Puelo National Park","easy"],["Cajón del Azul (if you stay longer)","hike"],["Optional: Trevelin + Los Alerces NP (~2 h south)","hike"],["Craft breweries","food"]]},
 {id:"bar",name:"Bariloche",cc:"AR",from:"2026-12-15",to:"2026-12-16",short:"Bariloche",
  days:{"2026-12-15":"Arrive from El Bolsón in the afternoon. Cerro Campanario at sunset, dinner at Fonda del Tío or Brava.","2026-12-16":"Easy morning by the lake, pack. 13:45 direct flight Bariloche → Córdoba (booked)."},
  acts:[["Circuito Chico by bike","bike"],["Cerro Campanario chairlift or walk","easy"],["Kayak or swim at Bahía López","easy"],["Llao Llao forest walk","easy"],["Catedral summer bike park","bike"],["Cerro López","hike"],["Tango: check if La Violetera or another milonga is on that week","dance"],["Cervecería Patagonia","food"]]},
 {id:"cor",name:"Córdoba",cc:"AR",from:"2026-12-16",to:"2026-12-17",short:"Córdoba",
  days:{"2026-12-16":"Land ~16:00. Stay in the centre or Nueva Córdoba. Evening: Paseo del Buen Pastor, the Güemes craft fair and bars; try a fernet con coca.","2026-12-17":"Morning free walking tour of the old centre (book on GuruWalk, e.g. La Docta 'Old Córdoba', 2.5 h from Plaza San Martín, English or Spanish). Afternoon: Manzana Jesuítica guided visit (UNESCO), Archivo Provincial de la Memoria. Evening: night bus to Jujuy (20:30); leave bags at the hostel until then. Get pesos first (Western Union or ATM): about ARS 500,000 covers 18–21 Dec."},
  acts:[["Free walking tour, old centre","city"],["Manzana Jesuítica + Cripta Jesuítica","culture"],["Archivo Provincial de la Memoria (dictatorship history)","culture"],["Paseo del Buen Pastor + Güemes fair","easy"],["Early run in Parque Sarmiento (hot by midday)","easy"],["Lomito or chivito","food"],["Cuarteto night (weekends)","dance"]]},
 {id:"nb2",name:"Night bus to Jujuy",cc:"AR",from:"2026-12-17",to:"2026-12-18",short:"Bus",
  days:{"2026-12-17":"20:30 overnight bus Córdoba → Jujuy (~13–15 h, semicama/cama, roughly €45–60 pp, an estimate; buy by card online if you can). Water, snacks, warm layer, earplugs."},
  acts:[["Sleep","easy"]]},
 {id:"til",name:"Tilcara",cc:"AR",from:"2026-12-18",to:"2026-12-21",short:"Tilcara",
  days:{"2026-12-18":"Arrive at Jujuy terminal ~10:00–11:00 and go straight on to Tilcara (1.5–2 h, 2,460 m). Check in, easy afternoon: the town, Pucará de Tilcara (~1 h) and an early night after the bus.","2026-12-19":"Day trip to Purmamarca by colectivo (~40 min each way): Cerro de los Siete Colores, the 3 km Paseo de los Colorados and the craft market. Stop at Maimará on the way back (Paleta del Pintor). Late afternoon: Garganta del Diablo hike (~3 h round trip). Peña in the evening.","2026-12-20":"Hornocal and Humahuaca as one day trip. Colectivo to Humahuaca (~45 min), be on the square at 12:00 for the clock-tower saint, then taxi to Hornocal (30–40 min each way, 14 colours, 4,350 m; roughly €15–25 with waiting, an estimate) or join a tour from Tilcara. Lunch in Humahuaca, back in Tilcara for dinner.","2026-12-21":"Leave Tilcara ~07:00. Bus to La Quiaca (~3–3.5 h), walk across the border into Villazón (1–1.5 h with queues), then bus or shared car to Tupiza (2.5–3 h). About 8 h door to door."},
  acts:[["Pucará de Tilcara","city"],["Purmamarca: Cerro de los Siete Colores + Paseo de los Colorados","easy"],["Maimará: Paleta del Pintor viewpoint","easy"],["Garganta del Diablo, Tilcara","hike"],["Hornocal, Serranía de 14 Colores","hike"],["Humahuaca at noon: the saint figure blesses the square from the cabildo clock tower","culture"],["Salinas Grandes (optional, long day via the 4,170 m Cuesta de Lipán)","tour"],["Peña folk music night","night"],["Humita, tamales, locro","food"]]},
 {id:"tup",name:"Tupiza",cc:"BO",from:"2026-12-21",to:"2026-12-22",short:"Tupiza",
  days:{"2026-12-21":"Arrive from the border in the afternoon (2,950 m). Get bolivianos at an ATM.","2026-12-22":"Morning: red canyons on foot or by bike (Quebrada de Palala, El Sillar, 2–3 h). Afternoon bus to Uyuni (~3–4 h)."},
  acts:[["Quebrada de Palala + El Sillar","hike"],["Mountain-bike the canyons","bike"],["Horse ride, Butch Cassidy country","tour"],["Cañón del Inca","hike"],["Salteñas at the market","food"]]},
 {id:"uyu",name:"Uyuni",cc:"BO",from:"2026-12-22",to:"2026-12-23",short:"Uyuni",
  days:{"2026-12-22":"Arrive (3,650 m). Train cemetery at sunset, confirm the jeep tour, buy water and snacks."},
  acts:[["Train cemetery","easy"],["Confirm tour, cash for park fees","prep"]]},
 {id:"jeep",name:"Jeep tour Uyuni → San Pedro",cc:"BO",from:"2026-12-23",to:"2026-12-25",short:"Salar",
  days:{"2026-12-23":"Jeep day 1: Salar de Uyuni, Isla Incahuasi, perspective photos. Sleep near the salt flat (~3,700 m).","2026-12-24":"Jeep day 2 (Christmas Eve): high lagoons with flamingos, Árbol de Piedra, Laguna Colorada. Basic refugio at ~4,300 m, very cold, huge stars.","2026-12-25":"Jeep day 3: Sol de Mañana geysers at dawn (~4,900 m), hot springs, Laguna Verde, border at Hito Cajón; transfer to San Pedro by midday."},
  acts:[["Salar de Uyuni + Isla Incahuasi","tour"],["Laguna Colorada flamingos","tour"],["Sol de Mañana geysers","tour"],["Polques hot springs","easy"],["Laguna Verde + Licancabur","tour"]]},
 {id:"spa",name:"San Pedro de Atacama",cc:"CL",from:"2026-12-25",to:"2026-12-27",short:"Atacama",
  days:{"2026-12-25":"Arrive from the jeep tour (2,400 m). Shower, nap, Christmas dinner.","2026-12-26":"Valle de la Luna by bike, back at sunset. Stargazing tour at night.","2026-12-27":"Slow morning: Puritama hot springs or a Valle de la Muerte run. Evening night bus to Arica."},
  acts:[["Valle de la Luna by bike","bike"],["Stargazing tour","night"],["Valle de la Muerte run + sandboarding","run"],["Puritama hot springs","easy"],["Altiplanic lagoons (skip: the jeep tour covers this)","tour"]]},
 {id:"bus",name:"Night bus to Arica",cc:"CL",from:"2026-12-27",to:"2026-12-28",short:"Bus",
  days:{"2026-12-27":"Slow morning in San Pedro: Puritama hot springs or a Valle de la Muerte run. Evening night bus to Arica (~10 h)."},
  acts:[["Shared taxi Arica → Tacna","transport"]]},
 {id:"aqp",name:"Arequipa",cc:"PE",from:"2026-12-28",to:"2026-12-29",short:"Arequipa",
  days:{"2026-12-28":"Arica → Tacna (border) → Arequipa (~6 h). Relaxed evening in Arequipa.","2026-12-29":"Morning bus or transfer up to the Colca valley (~3–4 h)."},
  acts:[["Santa Catalina monastery","city"],["Picantería lunch: rocoto relleno, chupe de camarones","food"],["Yanahuara viewpoint with Misti behind","easy"],["Queso helado","food"]]},
 {id:"colca",name:"Colca valley",cc:"PE",from:"2026-12-29",to:"2026-12-30",short:"Colca",
  days:{"2026-12-29":"Arrive in Yanque or Chivay; bike along the terraced villages, hot springs at La Calera.","2026-12-30":"Cruz del Cóndor at 8–9 am for the condors, short walk on the canyon rim, back to Arequipa in the afternoon."},
  acts:[["Bike the Colca valley villages","bike"],["Cruz del Cóndor at 8–9 am","easy"],["Hot springs (La Calera / Yanque)","easy"],["Uyo Uyo ruins walk from Yanque","hike"]]},
 {id:"aqp2",name:"Arequipa",cc:"PE",from:"2026-12-30",to:"2026-12-31",short:"Arequipa",
  days:{"2026-12-30":"Slow city afternoon, picantería dinner.","2026-12-31":"Fly Arequipa → Cusco."},
  acts:[["Santa Catalina monastery","city"],["San Camilo market","food"],["Mundo Alpaca / Yanahuara","city"],["Wed 30 Dec salsa: Salsa en la Plaza at Barranco Bar (from 21:00), or free outdoor salsa at Plaza España (19:30)","dance"],["Half-day rock climbing in the Chilina valley (only if you skip part of Colca)","climb"]]},
 {id:"cus",name:"Cusco",cc:"PE",from:"2026-12-31",to:"2027-01-02",short:"Cusco",
  days:{"2026-12-31":"New Year's Eve: rest, then Plaza de Armas at midnight (wear yellow). Keep the drinks light at 3,400 m.","2027-01-01":"Rest day before the trek: San Pedro market, San Blas, gentle walk up to Sacsayhuamán. Trek briefing, pack the duffel."},
  acts:[["Sacsayhuamán on foot","easy"],["San Pedro market","food"],["San Blas neighbourhood","city"],["Folk dance show at Centro Qosqo de Arte Nativo (evenings, Av. El Sol; included in the boleto turístico)","culture"],["Plaza de Armas at midnight on NYE","night"],["Free salsa lessons ~21:00–23:00 at Mythology, Inka Team or Anka (keep it light before the trek)","dance"]]},
 {id:"sal",name:"Salkantay trek",cc:"PE",from:"2027-01-02",to:"2027-01-05",short:"Salkantay",
  days:{"2027-01-02":"Trek day 1: early pickup to Soraypampa, side hike to Humantay Lake (~4,200 m). Lodge at Soraypampa, ~3,900 m.","2027-01-03":"Trek day 2: over Salkantay pass (~4,600 m) beside the glacier, long descent.","2027-01-04":"Trek day 3: down into cloud forest, coffee farms; on to Aguas Calientes.","2027-01-05":"Machu Picchu at sunrise, then train to Ollantaytambo."},
  acts:[["Humantay Lake","hike"],["Salkantay pass at sunrise","hike"],["Machu Picchu: Huayna Picchu or Machu Picchu Mountain add-on","hike"],["Hot springs in Aguas Calientes","easy"]]},
 {id:"sv",name:"Sacred Valley (Ollantaytambo)",cc:"PE",from:"2027-01-05",to:"2027-01-07",short:"Sacred V.",
  days:{"2027-01-05":"Arrive by train from Machu Picchu. Easy dinner.","2027-01-06":"Unplanned: sleep in, or via ferrata + zip lines at Pachar in the morning. Afternoon: Bajada de Reyes dancing in the main square.","2027-01-07":"Taxi to Cusco airport (~1.5–2 h) via Chinchero: 45-min stop at the weaving centre if time allows. Fly to Lima, bus to Paracas (~3.5 h)."},
  acts:[["Via ferrata + zip lines at Pachar, 8 km from Ollantaytambo (no experience needed; 6 Jan morning)","climb"],["Bajada de Reyes street dancing in Ollantaytambo (6 Jan afternoon)","dance"],["Pinkuylluna ruins above town","hike"],["Pumamarca ruins walk","hike"],["Bike Maras, Moray and the Salineras","bike"],["Huchuy Qosqo trail","hike"],["Pisac market and ruins","city"],["Café afternoon in Urubamba","food"],["Chinchero weaving centre (CTTC): natural dyes, backstrap looms","culture"]]},
 {id:"par",name:"Paracas",cc:"PE",from:"2027-01-07",to:"2027-01-09",short:"Paracas",
  days:{"2027-01-07":"Arrive in the evening. Seafood dinner on the bay.","2027-01-08":"Morning boat to the Ballestas Islands (sea lions, penguins), afternoon bike ride through the Paracas National Reserve to Playa Roja and the cliffs.","2027-01-09":"Slow morning, bus back to Lima (~3.5–4 h). Option: break the trip in Chincha for an Afro-Peruvian afternoon in El Carmen."},
  acts:[["Ballestas Islands boat","boat"],["Bike the Paracas National Reserve","bike"],["Playa Roja and La Catedral viewpoint","easy"],["Huacachina dunes (day trip, ~1 h)","tour"],["Ceviche on the bay","food"],["El Carmen (Chincha): Afro-Peruvian music and dance, Ballumbrosio family house, Hacienda San José","culture"],["Pisco tasting at a bodega near Ica","food"]]},
 {id:"lim",name:"Lima",cc:"PE",from:"2027-01-09",to:"2027-01-10",short:"Lima",
  days:{"2027-01-09":"Barranco: farewell dinner (tasting menu fits here).","2027-01-10":"Fly home."},
  acts:[["Central, Maido or Kjolle tasting menu","food"],["Malecón walk at sunset","easy"],["Circuito Mágico del Agua fountain shows (daily 15:00–22:00; shows ~19:15, 20:15, 21:10)","culture"],["Barranco bars","night"],["Peña criolla after dinner (Sat): Peña del Carajo or Don Porfirio in Barranco","dance"],["Salsa: La Noche (Barranco) or Son de Cuba (Miraflores)","dance"]]}
];

const PACK=[
 ["Documents and money",["Passports (6+ months valid) + copies in the cloud","Travel insurance covering trekking to 5,000 m, MTB and racing","Driving licence + International Driving Permit","Doctor-signed fitness certificate (apto físico) for Wayra","Booking confirmations offline","Clean, unmarked USD notes for Argentina and Bolivia","Two fee-free bank cards, kept in different bags","eSIM for AR/CL/PE (check Bolivia)"]],
 ["Clothing",["Waterproof shell jacket with hood","Waterproof overtrousers","Warm insulated jacket","Fleece mid-layer","2–3 merino base-layer tops","Thermal leggings","2 hiking trousers","2–3 T-shirts / running tops","Running shorts + casual shorts","5–6 pairs socks, 5–6 underwear","Warm hat, sun cap, buff","Warm gloves + liner gloves","Smarter outfit (yellow for Cusco NYE)","Swimwear"]],
 ["Footwear",["Broken-in hiking boots or trail shoes","Trail running shoes with grip","Road running shoes (optional)","Sandals / flip-flops"]],
 ["Hiking gear",["40–50 L backpack","20–25 L daypack + rain cover","Trekking poles","Headlamp + spare batteries","Bottles or soft flasks (~2 L)","Water filter or purification tablets","Dry bags / packing cubes","Sleeping-bag liner","Tent + pegs for the W trek campsites (or rent in Puerto Natales)"]],
 ["Running, racing, cycling",["Running vest or belt","Watch + charger, HR strap","Electrolytes and a few gels","Padded cycling shorts","Cycling gloves"]],
 ["Surf",["Rash vest","Face sunscreen stick"]],
 ["Health",["Personal medication for 7 weeks (carry-on)","Blister kit","Painkillers / anti-inflammatories","Oral rehydration salts","Standby treatment for traveller's diarrhoea","Altitude: decide on acetazolamide","Sunscreen SPF 50 + SPF lip balm","Insect repellent (tábanos)","Hand sanitiser + small first-aid kit"]],
 ["Electronics",["Phone + offline maps","Power bank (carry-on)","Universal plug adapter (AR type I, CL type C/L, BO + PE type A/C)","Cables + multi-charger","E-reader / downloads for long buses"]],
 ["Toiletries and small stuff",["Travel-size toiletries + quick-dry towel","Earplugs + eye mask","Sunglasses cat. 3–4","Small padlock, laundry bag, zip-locks","Spork + snack box"]],
 ["Wayra race kit (mandatory)",["Personal first-aid kit","Bib visible on the front","Whistle","Water carrying capacity (bottles or bladder)","Reusable cup","Charged phone","Emergency thermal blanket","Windproof jacket"]],
 ["Wayra first-aid kit (mandatory contents)",["1 hydrogen peroxide","2 sterile gauze packs","2 adhesive dressings","2 bandages","2 wound-care sets (tweezers, scalpel, safety pin)","2 disposable gloves","1 small waste bag","4 wooden splints","1 thermal blanket (check if the mandatory one counts)"]],
 ["Wayra race kit (recommended)",["Sunglasses","Poles","Cap","Sunscreen","Food reserve"]]
];

const WARNS=[
 {id:"w-frey",sev:"high",by:"2026-11-15",t:"Book Refugio Frey (9 Dec) and Refugio Jakob (10 Dec)",d:"Overnight stays need a confirmed reservation before you set out; summer beds go fast (Club Andino Bariloche). Also fill in the free, mandatory trekking registration of Nahuel Huapi National Park, and consider a guide for the Frey → Jakob section."},
 {id:"w-flights-dec2",sev:"high",by:"2026-12-20",t:"Book the Peru flights (night bus Córdoba → Jujuy is done)",d:"Bariloche → Córdoba is booked (Wed 16 Dec, 13:45). Night bus Córdoba → Jujuy on the 17th is sorted. Still to book: Arequipa → Cusco (31 Dec) and Cusco → Lima (7 Jan)."},
  {id:"w-uyuni",sev:"high",by:"2026-11-30",t:"Book the Uyuni → San Pedro jeep tour (23–25 Dec)",d:"3 days / 2 nights ending in San Pedro, roughly US$250–350 per person. Christmas week: book ahead and confirm it runs on 23 Dec. Park fee (Eduardo Avaroa reserve) is paid in cash on the day."},
 {id:"w-cusco-nye",sev:"high",by:"2026-11-15",t:"Book Cusco for New Year's Eve",d:"Prices climb and central rooms go first."},
 {id:"w-tasting",sev:"med",by:"2026-11-20",t:"Reserve a Lima tasting menu",d:"Central, Maido and Kjolle fill months ahead."},
 {id:"w-wayra",sev:"med",by:"2026-11-30",t:"Enter Desafío Wayra (Sun 13 Dec)",d:"8K, 15K or 25K. Entries close 10 Dec on ticketsati.com/event/desafio_wayra. Mandatory kit is in the packing list."},
 {id:"w-apto",sev:"med",by:"2026-11-19",t:"Get a signed fitness certificate before you fly",d:"Argentine races often ask for an apto físico signed by a doctor."},
 {id:"w-route-dec",sev:"high",by:"2026-12-02",t:"Rebook stays for the no-Ushuaia route",d:"Campamento Poincenot 3 Dec (reserve at the park visitor centre / amigospnlosglaciares.org); El Calafate 4–8 Dec (4 nights); Bariloche 8 Dec and 11 Dec; Refugio Frey 9 Dec + Jakob 10 Dec; El Bolsón from 12 Dec. Cancel anything booked in Río Gallegos / Ushuaia."},
  {id:"w-ush-flight",sev:"high",by:"2026-12-03",t:"Bus El Calafate → Bariloche (Mon 7 Dec, 08:00)",d:"Ruta 40, ~28.5 h, arrives 8 Dec ~12:30. Cancel or change any Ushuaia → Bariloche flight."},
   {id:"w-buses-south",sev:"high",by:"2026-12-03",t:"Book the buses",d:"El Chaltén → El Calafate 4 Dec afternoon (after the Fitz Roy hike; ~3 h); Bariloche → El Bolsón 12 Dec morning. Cancel any Río Gallegos / Ushuaia bus tickets."},
  {id:"w-mleon",sev:"high",by:"2026-12-02",t:"Book Monte León tour for Sun 6 Dec",d:"Patagonia Chic (Av. del Libertador 1568, El Calafate, 02902-497575): ARS 250,000 pp, only Sun/Wed/Fri, pickup 06:30, ~15 h. Ask what the lunch is (fish if possible)."},
 {id:"w-frey-guide",sev:"med",by:"2026-12-05",t:"Book a climbing guide at Refugio Frey (9 Dec afternoon)",d:"Half day on the Frey granite spires; ask in Bariloche (Club Andino Bariloche can recommend guides). Pay the refugio in cash."},
  {id:"w-chalten-cash",sev:"high",by:"2026-11-30",t:"Get pesos for El Chaltén in El Calafate",d:"On 24 Nov or on the morning of 30 Nov before the Chaltén bus. El Chaltén's few ATMs run dry in season and many places take cash only. Take enough for 4–5 days for both of you."},
 {id:"w-bolivia",sev:"med",by:"2026-12-15",t:"Bolivia: cash and news check",d:"Bring enough cash for Tupiza, Uyuni and the tour: bolivianos for park fees (Bs 150 + 30 + 6 pp, plus ~Bs 350 pp extras) and USD if the operator wants the balance in dollars. Check the news for fuel shortages and road blockades (bloqueos) the week before. Check the entry rules for Dutch passports."},
 {id:"w-buses",sev:"med",by:"2026-12-15",t:"Book the 27 Dec night bus to Arica",d:"Holiday week; buy ahead in San Pedro or online."},
 {id:"w-alt",sev:"med",by:"2026-11-19",t:"Altitude plan for Bolivia, Colca and Cusco",d:"The jeep tour sleeps at ~4,300 m and reaches ~4,900 m; decide on acetazolamide; keep New Year's Eve light at 3,400 m; the Salkantay pass is ~4,600 m."},
 {id:"w-ins",sev:"med",by:"2026-11-19",t:"Check insurance cover",d:"Trekking up to 5,000 m, mountain biking and trail racing."},
 {id:"w-cash",sev:"low",by:"2026-11-19",t:"Bring clean USD notes",d:"Argentine exchange shops refuse marked or torn notes."},
 {id:"w-food",sev:"low",by:"2026-12-25",t:"No fresh food across the Chile border",d:"Chile's customs bans fresh fruit, veg and meat; eat it before crossing."},
 {id:"w-salkantay",sev:"high",by:"2026-12-26",t:"Salkantay (2–5 Jan): buy Machu Picchu tickets, then lodges",d:"Machu Picchu entry for 5 Jan at tuboleto.cultura.pe, train to Ollantaytambo, Soraypampa lodge. The trail reopened on 22 Dec after landslides: recheck on 1 Jan."},
 {id:"w-sv",sev:"low",by:"2026-12-20",t:"Book the first night in Ollantaytambo (5 Jan)",d:"Only the first night; book the rest there as you go."},
 {id:"w-paracas",sev:"low",by:"2026-12-31",t:"Book Paracas (7–9 Jan)",d:"Two nights near the bay, the Lima → Paracas bus on 7 Jan and back on 9 Jan."},
 {id:"w-rain",sev:"low",by:"2026-12-31",t:"Rainy season in Cusco",d:"Clear mornings, afternoon storms; expect mud and possibly snow on the Salkantay pass. Pack full rain gear."}
];

const FESTS=[
 {d:"2026-11-20",to:"2026-11-22",w:"Argentina",t:"Long weekend",x:"The Día de la Soberanía holiday moves to Mon 23 Nov, so Fri 20 – Mon 23 is a long weekend: busier restaurants, flights and El Calafate."},
 {d:"2026-12-08",w:"Argentina",t:"Public holiday: Inmaculada Concepción",x:"The traditional day to put up Christmas trees. Ushuaia lights its town tree by the Ushuaia sign in the evening: you're in town, go and see it."},
 {d:"2026-12-12",w:"El Bolsón",t:"Feria Regional (craft and food market)",x:"Across from Plaza Pagano, 10:00–17:00 on Tuesdays, Thursdays, weekends and holidays. Good for race-eve snacks."},
 {d:"2026-12-13",w:"El Bolsón",t:"Feria Regional + Desafío Wayra",x:"Market open 10:00–17:00 after the race."},
 {d:"2026-12-15",w:"El Bolsón",t:"Feria Regional (craft and food market)",x:"Across from Plaza Pagano, 10:00–17:00. Last browse before the bus to Bariloche."},
 {d:"2026-12-24",w:"Bolivia / Chile / Argentina",t:"Nochebuena (Christmas Eve)",x:"The big celebration across the region is the night of the 24th, with dinner and fireworks or midnight mass at 12. You'll be at the refugio near Laguna Colorada: take a treat for the group."},
 {d:"2026-12-25",w:"Chile",t:"Christmas Day (public holiday)",x:"Some shops and restaurants in San Pedro close or open late; tours usually run. Book Christmas dinner on arrival."},
 {d:"2026-12-31",w:"Cusco",t:"New Year's Eve in the Plaza de Armas",x:"Locals wear yellow for luck, run laps of the plaza at midnight and eat 12 grapes. Fireworks all over the city."},
 {d:"2027-01-01",w:"Peru",t:"New Year's Day (public holiday)",x:"Quiet morning; many shops and some museums closed."},
 {d:"2027-01-05",to:"2027-01-06",w:"Ollantaytambo",t:"Bajada de Reyes (Epiphany festival)",x:"On the 5th, people from the surrounding valleys carry the Niño Jesús of Marcacocha into town and the party runs through the night. On the 6th: dancing all day in the streets and main square, a procession, mass, and in the afternoon a bullfight by the ruins."}
];

/* typical night-low / day-high in °C per stop and month (long-term averages, rounded; mountains and wind make it feel colder) */
const CLIM={ba:{"11":[15,25],"12":[18,28]},cal:{"11":[4,15],"12":[6,18]},pn1:{"11":[4,13]},w:{"11":[3,13]},pn2:{"11":[4,13]},cal2:{"11":[4,15]},cal3:{"12":[6,18]},cha:{"11":[3,15],"12":[6,17]},rgl:{"12":[6,19]},ush:{"12":[3,12]},bar1:{"12":[7,21]},bol:{"12":[7,22]},bar:{"12":[7,21]},cor:{"12":[18,31]},nb2:{"12":[18,31]},til:{"12":[10,25]},tup:{"12":[10,27]},uyu:{"12":[4,21]},jeep:{"12":[-10,15]},spa:{"12":[8,28]},bus:{"12":[18,26]},aqp:{"12":[9,23]},colca:{"12":[3,19]},aqp2:{"12":[9,23]},cus:{"12":[7,20],"01":[7,20]},sal:{"01":[0,17]},sv:{"01":[8,22]},par:{"01":[19,28]},lim:{"01":[19,28]}};
const CNOTE={jeep:"Nights at the ~4,300 m refugio can drop to −10°C or colder; days are 15°C+ in the sun.",sal:"Camp at ~3,900 m is around freezing at night; the pass (~4,600 m) can be below zero.",cha:"Wind and shade make it feel colder.",w:"Wind chill can make it feel 5–10°C colder.",cal:"Wind makes it feel colder.",ush:"Wind and rain make it feel colder.",colca:"Colder in the early morning at the Cruz del Cóndor.",til:"Dry nights are cooler; afternoon storms are common.",cus:"Rainy season: dry mornings, showers in the afternoon.",sv:"Rainy season: dry mornings, showers in the afternoon."};

/* schematic map */
const COAST=[[-77.3,8.7],[-75.5,10.5],[-71.5,12.4],[-67,10.8],[-62,10.7],[-60,8.5],[-57,6],[-52,4.5],[-50,1.8],[-48.5,-1],[-44,-2.5],[-40,-2.8],[-35,-5.2],[-35,-9],[-37.3,-12.5],[-39,-17.5],[-40.5,-21],[-42,-23],[-45,-23.8],[-48.5,-26],[-48.7,-28.5],[-51,-31],[-53.3,-34],[-55,-34.9],[-57.2,-35.4],[-58.3,-34.4],[-57.6,-36.4],[-57.5,-38.2],[-62,-39],[-62.3,-40.8],[-65,-41],[-64.5,-42.5],[-63.7,-42.8],[-65.2,-44.5],[-67.3,-46],[-65.8,-47.8],[-67.5,-49.5],[-68.9,-51.6],[-68.4,-52.3],[-68.6,-54.8],[-65.5,-55],[-67.5,-55.4],[-70,-55.1],[-72.5,-53.5],[-74.5,-52],[-75.5,-48],[-74.5,-45],[-73.8,-43.3],[-73.5,-41.5],[-73.7,-38],[-73,-36.5],[-71.7,-33],[-71.5,-30],[-71,-27],[-70.5,-23.5],[-70.2,-18.5],[-71.4,-17.5],[-75,-15],[-76.3,-13.4],[-77.2,-12],[-79,-8],[-81.2,-6],[-80.9,-2.2],[-80,0],[-79,1.6],[-77.6,4],[-77.4,7]];
const PLACES=[
 {id:"ba",n:"Buenos Aires",lon:-58.38,lat:-34.6,stops:["ba"],lab:"l",major:1},
 {id:"cal",n:"El Calafate",lon:-72.27,lat:-50.34,stops:["cal","cal2","cal3"],lab:"r",major:1},
 {id:"pn",n:"Puerto Natales",lon:-72.5,lat:-51.73,stops:["pn1","pn2"],lab:"r",major:1},
 {id:"w",n:"Torres del Paine (W trek)",lon:-73.0,lat:-50.95,stops:["w"],lab:"l"},
 {id:"cha",n:"El Chaltén",lon:-72.89,lat:-49.33,stops:["cha"],lab:"l",major:1},
 {id:"bar",n:"Bariloche",lon:-71.3,lat:-41.13,stops:["bar1","bar"],lab:"r",major:1},
 {id:"bol",n:"El Bolsón",lon:-71.53,lat:-41.96,stops:["bol"],lab:"r"},
 {id:"cor",n:"Córdoba",lon:-64.18,lat:-31.42,stops:["cor","nb2"],lab:"r",major:1},
 {id:"til",n:"Tilcara",lon:-65.40,lat:-23.58,stops:["til"],lab:"r",major:1},
 {id:"pur",n:"Purmamarca (day trip)",lon:-65.50,lat:-23.74,stops:["til"],lab:"l"},
 {id:"hum",n:"Humahuaca + Hornocal (day trip)",lon:-65.35,lat:-23.20,stops:["til"],lab:"r"},
 {id:"tup",n:"Tupiza",lon:-65.72,lat:-21.44,stops:["tup"],lab:"r",major:1},
 {id:"uyu",n:"Uyuni",lon:-66.83,lat:-20.46,stops:["uyu"],lab:"r",major:1},
 {id:"jeep",n:"Salar + lagoons (jeep)",lon:-67.78,lat:-22.2,stops:["jeep"],lab:"l"},
 {id:"spa",n:"San Pedro de Atacama",lon:-68.2,lat:-22.91,stops:["spa"],lab:"r",major:1},
 {id:"ari",n:"Arica",lon:-70.3,lat:-18.48,stops:["bus"],lab:"l"},
 {id:"aqp",n:"Arequipa",lon:-71.54,lat:-16.4,stops:["aqp","aqp2"],lab:"r",major:1},
 {id:"col",n:"Colca valley",lon:-71.6,lat:-15.64,stops:["colca"],lab:"r"},
 {id:"cus",n:"Cusco",lon:-71.97,lat:-13.53,stops:["cus"],lab:"r",major:1},
 {id:"sal",n:"Salkantay + Machu Picchu",lon:-72.55,lat:-13.25,stops:["sal"],lab:"l"},
 {id:"sv",n:"Ollantaytambo",lon:-72.26,lat:-13.05,stops:["sv"],lab:"r"},
 {id:"par",n:"Paracas",lon:-76.25,lat:-13.83,stops:["par"],lab:"r"},
 {id:"lim",n:"Lima",lon:-77.04,lat:-12.05,stops:["lim"],lab:"l",major:1}
];
const WAY={juj:[-65.30,-24.19],mleon:[-68.9,-50.34],calama:[-68.93,-22.46],cal:[-72.27,-50.34]};
const SEGS=[["ba","cal","flight"],["cal","pn","road"],["pn","w","foot"],["w","pn","road"],["pn","cal","road"],["cal","cha","road"],["cha","cal","road"],["cal","mleon","road"],["mleon","cal","road"],["cal","bar","road"],["bar","bol","road"],["bol","bar","road"],["bar","cor","flight"],["cor","juj","road"],["juj","til","road"],["til","tup","road"],["tup","uyu","road"],["uyu","jeep","road"],["jeep","spa","road"],["spa","ari","road"],["ari","aqp","road"],["aqp","col","road"],["col","aqp","road"],["aqp","cus","flight"],["cus","sal","foot"],["sal","sv","foot"],["sv","cus","road"],["cus","lim","flight"],["lim","par","road"],["par","lim","road"]];
const VIEWS={all:[-82,-54,-56,-10],south:[-76.5,-56,-56,-32],north:[-79.5,-61.5,-25.2,-11]};

/* About each place: short history, most popular visits, local food and drink.
   Food flags as usually made (recipes vary, ask): g = gluten (wheat/barley), m = cow's milk. */
const INFO_ALIAS={pn2:"pn1",bar:"bar1",aqp2:"aqp",cal2:"cal",cal3:"cal"};
const INFO={
 ba:{h:"Founded by the Spanish in 1536, abandoned, and refounded in 1580. Between about 1880 and 1930 millions of mainly Italian and Spanish immigrants arrived, shaping its food, its sing-song accent and lunfardo slang, and tango, born in the port's working-class neighbourhoods.",
  see:["Plaza de Mayo and the Casa Rosada","Recoleta cemetery (Evita's grave)","San Telmo","La Boca and Caminito (daytime only)","Teatro Colón","Palermo parks and MALBA"],
  eat:[["Asado: bife de chorizo, vacío, morcilla",""],["Provoleta (grilled cheese)","m"],["Empanadas","g"],["Milanesa","g"],["Pizza porteña with fainá","gm"],["Medialunas","gm"],["Dulce de leche, alfajores","gm"],["Helado (ice cream)","m"],["Malbec",""],["Mate",""],["Fernet con Coca",""]]},
 cal:{h:"Named after the calafate berry bush. Founded in 1927 as a supply stop for the sheep estancias; it only grew once Perito Moreno glacier and the national park drew visitors, especially after the airport opened in 2000.",
  see:["Perito Moreno glacier","Boat to the Upsala and Spegazzini glaciers","Glaciarium ice museum","Laguna Nimez","Estancia visit"],
  eat:[["Cordero patagónico (spit-roast lamb)",""],["Calafate berry jam or calafate sour (legend says you'll return)",""],["Trout",""],["Craft beer","g"]]},
 pn1:{h:"Founded in 1911 on the Última Esperanza fjord as a sheep-farming and meat-packing town; the old Bories cold-storage plant is now a hotel and museum. Today it's the gateway to Torres del Paine. Nearby, the Milodón cave held remains of a giant ground sloth.",
  see:["Waterfront and the fjord","Cueva del Milodón","Frigorífico Bories (museum)","Gateway town for Torres del Paine"],
  eat:[["Centolla (king crab)",""],["Cordero al palo (fire-roasted lamb)",""],["Calafate sour",""],["Pisco sour (Chilean)",""],["Completo (hot dog)","g"],["Chilean Carménère wine",""]]},
 w:{h:"Protected since 1959 and a UNESCO biosphere reserve since 1978. 'Paine' is thought to mean 'blue' in the Tehuelche language. Granite towers, glaciers, guanacos and pumas; the W follows the southern side of the massif.",
  see:["Base Torres","Valle del Francés / Mirador Británico","Glaciar Grey","Lago Pehoé"],
  eat:[["Refugio meals and lamb",""],["Hot chocolate after a cold day","m"]]},
 cha:{h:"Founded in 1985, it is Argentina's youngest town, created partly to settle a border dispute with Chile. 'Chaltén' is the Tehuelche name for Fitz Roy: the smoking mountain, after the cloud often stuck to its summit. Now the 'national capital of trekking'.",
  see:["Laguna de los Tres (Fitz Roy)","Laguna Torre (Cerro Torre)","Loma del Pliegue Tumbado","Chorrillo del Salto","Lago del Desierto"],
  eat:[["Lamb",""],["Craft beer (La Zorra)","g"],["Calafate ice cream","m"],["Empanadas","g"]]},
 ush:{h:"Home of the Yámana (Yaghan) canoe people; an Anglican mission came in 1869 and Argentina set up a base in 1884. From 1902 to 1947 it was a penal colony: prisoners built much of the town and the railway, now the 'end of the world train'.",
  see:["Tierra del Fuego National Park","Beagle Channel and Les Éclaireurs lighthouse","Isla Martillo penguins","Prison museum","Glaciar Martial","Tren del Fin del Mundo"],
  eat:[["Centolla (king crab)",""],["Merluza negra (Patagonian toothfish)",""],["Cordero fueguino (lamb)",""],["Beagle craft beer","g"]]},
 bar1:{h:"Founded in 1902 and settled by Chileans and German, Swiss and Austrian immigrants, which explains the alpine look of its stone-and-timber Centro Cívico (1940). Nahuel Huapi, around it, became one of Argentina's first national parks in 1934. Now the country's chocolate capital.",
  see:["Centro Cívico","Circuito Chico and Llao Llao","Cerro Campanario","Cerro Catedral and Refugio Frey","Isla Victoria and the Arrayanes forest"],
  eat:[["Chocolate (Rapa Nui, Mamuschka)","m"],["Curanto (stones-in-a-pit feast)",""],["Trout",""],["Patagonian lamb",""],["Smoked meats and cheeses","m"],["Craft beer (Cervecería Patagonia)","g"]]},
 bol:{h:"Settled around 1900 in a sheltered valley ('the pocket'). In the 1970s hippies moved in; in the 1980s it declared itself a non-nuclear, ecological town. Known for its crafts market, organic farms, berries and hops: most of Argentina's hops grow here.",
  see:["Feria Regional (Plaza Pagano)","Cerro Piltriquitrón","Lago Puelo National Park","Cajón del Azul"],
  eat:[["Craft beer","g"],["Berries (frambuesas, frutas finas) and jams",""],["Smoked trout",""],["Homemade sweets at the Feria","gm"]]},
 cor:{h:"Founded in 1573, Córdoba became the Jesuits' base in the region: their Manzana Jesuítica and the estancias around the city are a UNESCO site, and the university (1613) is Argentina's oldest, hence the nickname La Docta. The 1918 university reform and the 1969 Cordobazo uprising started here. The Archivo Provincial de la Memoria is in a former clandestine detention centre of the last dictatorship.",
  see:["Manzana Jesuítica and the Cripta Jesuítica","Cathedral and Cabildo on Plaza San Martín","Archivo Provincial de la Memoria","Paseo del Buen Pastor and the Capuchin church","Güemes neighbourhood"],
  eat:[["Lomito sandwich","g"],["Chivito (roast goat)",""],["Fernet con coca",""],["Alfajor cordobés","g"]]},
 til:{h:"The Quebrada de Humahuaca is a gorge of about 150 km that has served as a trade and llama-caravan route for roughly 10,000 years, later part of the Inca road network; UNESCO listed it as a cultural landscape in 2003. TILCARA (2,460 m) is the valley's small cultural hub: a walkable adobe town with museums, peñas and the Pucará, a hilltop fortress of the local Tilcara people that the Incas later used. PURMAMARCA (about 2,300 m) is a tiny village of a few hundred people around a plaza, under the striped Cerro de los Siete Colores; its name is usually translated from Quechua as 'village of the virgin land'. HUMAHUACA (2,980 m) is the valley's old colonial trading town and the coldest of the three. In 1812 General Belgrano ordered the people of Jujuy to burn their crops and leave with him ahead of the royalist army (the Éxodo Jujeño), and a big monument above the town commemorates it. JUJUY, the provincial capital in the lowlands, is only your bus connection.",
  see:["Tilcara: Pucará and the town's museums","Tilcara: Garganta del Diablo","Purmamarca: Cerro de los Siete Colores and the Paseo de los Colorados","Maimará: Paleta del Pintor viewpoint","Humahuaca: old centre and the noon clock-tower saint","Hornocal (14 colours, 4,350 m)","Salinas Grandes (optional long day)"],
  eat:[["Humita (sweetcorn)","m"],["Tamales",""],["Locro (corn and meat stew)",""],["Empanadas salteñas/jujeñas","g"],["Llama meat",""],["Quinoa",""],["Api (hot purple-corn drink)",""],["Torrontés wine from Cafayate",""]]},
 tup:{h:"A colonial-era town in Bolivia's Chichas region, surrounded by red rock canyons. In 1908 Butch Cassidy and the Sundance Kid robbed a mine payroll near here and died days later in nearby San Vicente.",
  see:["Quebrada de Palala and El Sillar","Puerta del Diablo","Cañón del Inca","Horse rides through the canyons"],
  eat:[["Salteñas (juicy pastries)","g"],["Tamales",""],["Picante de pollo",""],["Api with pastel","g"],["Chicha",""],["Singani (grape spirit)",""]]},
 uyu:{h:"Founded in 1889 as a railway junction carrying minerals to the Pacific; when the mines declined, the trains were left to rust at the train cemetery. Next to it lies the Salar de Uyuni, the world's largest salt flat, with huge lithium reserves.",
  see:["Train cemetery","Salar de Uyuni","Isla Incahuasi","Colchani salt village"],
  eat:[["Llama steak",""],["Quinoa soup and dishes",""],["Pique a lo macho",""],["Salteñas","g"],["Paceña or Huari beer","g"]]},
 jeep:{h:"The route crosses the Eduardo Avaroa reserve, named after a hero of the 1879 War of the Pacific, in which Bolivia lost its coast to Chile. Laguna Colorada's red colour comes from algae; three flamingo species feed here.",
  see:["Salar and Isla Incahuasi","Árbol de Piedra","Laguna Colorada","Sol de Mañana geysers","Polques hot springs","Laguna Verde and Licancabur"],
  eat:[["Simple refugio meals",""],["Coca tea against the altitude",""],["Bring snacks and water",""]]},
 spa:{h:"An oasis lived in by the Atacameño (Lickanantay) people for thousands of years. Their 12th-century Pukará de Quitor fortress fell to the Spanish in 1540. Adobe houses, a 17th-century church, and one of the clearest night skies on Earth.",
  see:["Valle de la Luna","Pukará de Quitor","Stargazing","Altiplanic lagoons","El Tatio geysers","Puritama hot springs"],
  eat:[["Rica-rica sour (local desert herb)",""],["Llama and quinoa dishes",""],["Chañar and algarrobo sweets",""],["Empanadas","g"],["Pisco",""]]},
 bus:{h:"Arica was Peruvian until the War of the Pacific; Chilean troops stormed its Morro hill in 1880 and it became Chilean in 1929. Nearby, the Chinchorro culture mummified its dead around 7,000 years ago, earlier than the Egyptians (UNESCO since 2021).",
  see:["Morro de Arica","Chinchorro mummies museum (Azapa)","Catedral de San Marcos (Eiffel's company)"],
  eat:[["Ceviche",""],["Azapa olives",""]]},
 aqp:{h:"Founded by the Spanish in 1540 below El Misti volcano. Its centre is built from white volcanic sillar stone, hence 'the White City' (UNESCO since 2000). Santa Catalina, a convent from 1579, is a small walled town of its own. Arequipeños are proud of their picanterías.",
  see:["Plaza de Armas and cathedral","Santa Catalina monastery","Yanahuara viewpoint","Museo Santuarios Andinos (Juanita, the ice maiden)","San Camilo market"],
  eat:[["Rocoto relleno (stuffed hot pepper)","m"],["Chupe de camarones (shrimp chowder)","m"],["Adobo arequipeño (Sunday pork stew)",""],["Ocopa","gm"],["Queso helado","m"],["Chicha de guiñapo (purple-corn chicha)",""],["Arequipeña beer","g"]]},
 colca:{h:"Home of the Collagua and Cabana peoples, who still farm terraces older than the Incas. The canyon is about 3,300 m deep, twice the Grand Canyon. The Wititi dance of the valley is on UNESCO's intangible heritage list.",
  see:["Cruz del Cóndor","Pre-Inca terraces","Chivay and Yanque villages","La Calera hot springs"],
  eat:[["Alpaca steak",""],["Quinoa soup",""],["Colca sour (sancayo cactus fruit)",""]]},
 cus:{h:"Capital of the Inca empire, the 'navel of the world'. After 1533 the Spanish built churches and mansions on top of Inca walls, which survive in streets like Hatun Rumiyoc with its 12-angled stone. UNESCO World Heritage since 1983.",
  see:["Plaza de Armas and cathedral","Qorikancha (Inca sun temple)","San Blas","Sacsayhuamán","Hatun Rumiyoc's 12-angled stone","San Pedro market"],
  eat:[["Cuy al horno (roast guinea pig)",""],["Alpaca",""],["Choclo con queso","m"],["Lomo saltado","g"],["Chicha de jora (look for the red flag)",""],["Coca tea",""],["Cusqueña beer","g"]]},
 sal:{h:"Salkantay (6,271 m) is a sacred mountain (apu) for the Quechua people. Machu Picchu was built around 1450 as an estate for the Inca ruler Pachacuti, left around the time of the Spanish conquest, and made famous in 1911 by Hiram Bingham.",
  see:["Humantay Lake","Salkantay pass","Cloud forest and coffee farms","Machu Picchu","Huayna Picchu or Machu Picchu Mountain"],
  eat:[["Trek cooks' soups and quinoa",""],["Local coffee on the farms",""],["Coca tea",""]]},
 sv:{h:"An Inca royal estate of Pachacuti. In 1537 Manco Inca defeated a Spanish force here by flooding the plain below the terraces. The town still follows its Inca street grid with water channels: a living Inca town.",
  see:["Ollantaytambo fortress","Pinkuylluna storehouses","Moray terraces and Maras salt pans","Pisac market and ruins","Chinchero weaving"],
  eat:[["Trout",""],["Choclo con queso","m"],["Chicha de jora",""],["Muña (Andean mint) tea",""]]},
 par:{h:"The Paracas culture (around 800 BC–100 AD) left superb textiles and elongated skulls. In 1820 General San Martín landed here to start Peru's war of independence. The national reserve protects desert coast, sea lions and seabirds.",
  see:["Ballestas Islands","Paracas National Reserve and Playa Roja","Candelabro geoglyph","Huacachina oasis","El Carmen (Afro-Peruvian culture)"],
  eat:[["Ceviche and tiradito",""],["Conchitas a la parmesana","m"],["Pisco from the Ica valley",""],["Tejas (filled sweets)","m"]]},
 lim:{h:"Founded by Pizarro in 1535 as the City of Kings and capital of the Viceroyalty of Peru; its historic centre is UNESCO-listed. Pre-Inca adobe pyramids (huacas) still stand among the houses. Barranco was a 19th-century seaside resort. Often called the food capital of South America.",
  see:["Plaza Mayor and San Francisco catacombs","Museo Larco","Huaca Pucllana","Miraflores clifftop malecón","Barranco and the Puente de los Suspiros"],
  eat:[["Ceviche",""],["Causa limeña",""],["Anticuchos (grilled heart skewers)",""],["Lomo saltado","g"],["Ají de gallina","gm"],["Papa a la huancaína","gm"],["Picarones","g"],["Suspiro a la limeña","m"],["Pisco sour, chilcano",""],["Chicha morada, Inca Kola",""]]}
};
const infoFor=id=>INFO[INFO_ALIAS[id]||id]||null;

/* Fish, seafood and vegetarian picks per place: [dish, "f" fish/seafood | "v" vegetarian, flags g/m as above]. */
const PICKS={
 ba:[["Ceviche at a Peruvian place (Palermo, Abasto)","f",""],["Rabas (fried squid rings)","f","g"],["Grilled langostinos or white fish at a parrilla","f",""],["Provoleta","v","m"],["Fainá (chickpea flatbread)","v",""],["Humita en chala","v","m"],["Grilled veg and papas al plomo","v",""]],
 cal:[["Patagonian trout","f",""],["Centolla when it's on the menu","f",""],["Wild mushroom risotto","v","m"],["Calafate-berry desserts","v","m"]],
 pn1:[["Centolla (king crab), plain","f",""],["Chupe de centolla (baked crab gratin)","f","gm"],["Ceviche of salmon or merluza austral","f",""],["Paila marina (seafood soup)","f",""],["Machas a la parmesana (razor clams)","f","m"],["Pastel de choclo, vegetarian version (ask)","v",""]],
 w:[["Refugios cook a vegetarian option: ask when booking","v",""]],
 cha:[["Grilled trout","f",""],["Vegetable or cheese empanadas","v","gm"],["Calafate ice cream","v","m"]],
 ush:[["Centolla (king crab)","f",""],["Merluza negra (toothfish)","f",""],["Mejillones (Beagle Channel mussels)","f",""],["Cazuela de mariscos (seafood stew)","f",""],["Trout","f",""]],
 bar1:[["Ahumados: smoked trout and salmon platter","f",""],["Grilled trout","f",""],["Cheese fondue","v","gm"],["Wild mushroom dishes","v",""],["Berry desserts","v","m"]],
 cor:[["Trout from the sierras (on many menus)","f",""],["Vegetable empanadas","v","g"]],
 bol:[["Smoked trout","f",""],["Organic veg and berries at the Feria","v",""],["Vegetable empanadas","v","g"]],
 til:[["Trucha (trout), a few restaurants serve it: ask","f",""],["Humita (sweetcorn)","v","m"],["Quinoa croquettes and salads","v",""],["Tamales de verdura (ask)","v",""],["Andean potatoes (papas andinas)","v",""],["Locro, vegetarian version (ask)","v",""]],
 tup:[["Sopa de quinua (ask for a veg broth)","v",""],["Api with a cheese pastel","v","gm"]],
 uyu:[["Quinoa risotto","v","m"],["Quinoa soup","v",""]],
 jeep:[["Tell the agency you want vegetarian or fish meals","v",""]],
 spa:[["Ceviche (fish comes up from the coast)","f",""],["Quinoa and chañar dishes","v",""],["Pastel de choclo, vegetarian (ask)","v",""],["Cheese empanadas","v","gm"]],
 bus:[["Ceviche","f",""],["Pescado frito","f","g"],["Machas and jaiba (razor clams, crab)","f",""],["Azapa olives","v",""]],
 aqp:[["Chupe de camarones (river-shrimp chowder)","f","m"],["Camarones al ajo","f",""],["Solterito (broad-bean and cheese salad)","v","m"],["Rocoto relleno, vegetarian (ask)","v","m"],["Pastel de papa","v","m"],["Queso helado","v","m"]],
 colca:[["River trout","f",""],["Quinoa soup","v",""],["Andean potatoes and choclo","v",""]],
 cus:[["Trucha frita or ceviche de trucha","f",""],["Quinoa soup","v",""],["Choclo con queso","v","m"],["Solterito","v","m"],["Plenty of vegetarian restaurants around San Blas","v",""]],
 sal:[["Tell the agency: vegetarian or fish meals on the trek","v",""]],
 sv:[["Urubamba trout","f",""],["Valley vegetables and quinoa","v",""],["Choclo con queso","v","m"]],
 par:[["Ceviche and leche de tigre","f",""],["Tiradito","f",""],["Choritos a la chalaca (mussels)","f",""],["Conchitas a la parmesana (scallops)","f","m"],["Chicharrón de pescado or calamar","f","g"],["Pescado a lo macho (seafood sauce)","f","m"]],
 lim:[["Ceviche, at lunch (cevicherías close in the afternoon)","f",""],["Tiradito","f",""],["Causa with crab or octopus","f",""],["Pulpo al olivo (octopus)","f",""],["Arroz con mariscos","f",""],["Jalea (fried seafood platter)","f","g"],["Nikkei (Japanese-Peruvian) cooking","f","g"],["Causa vegetariana","v",""],["Tacu tacu (rice and beans)","v",""],["Papa a la huancaína","v","gm"]]
};
const picksFor=id=>PICKS[INFO_ALIAS[id]||id]||null;

/* Where to get cash before each stop. k: "stock" = get cash BEFORE arriving, "some" = cash needed, ATMs there but unreliable, "card" = cards fine, little cash needed */
const CASH={
 ba:{k:"card",t:"Cards work almost everywhere (foreign Visa/Mastercard get the MEP rate). For pesos use Western Union (send to yourself in the app, collect at a branch) rather than ATMs, which charge high fees. Some restaurants give 10–20% off for cash."},
 cal:{k:"stock",t:"Get pesos here, or on the way back through on 29–30 Nov, for 5 days in El Chaltén for both of you."},
 pn1:{k:"some",t:"Withdraw some Chilean pesos (ATMs in town) for tips, snacks and showers on the W. Most refugios take cards. In Chilean hotels, paying with a foreign card can avoid the 19% VAT: ask."},
 w:{k:"some",t:"Refugios mostly take cards; carry Chilean pesos for tips, snacks and showers. No ATMs on the trek."},
 cal2:{k:"stock",t:"Second chance for El Chaltén cash: ATM or Western Union (Av. del Libertador 1359) on the morning of 30 Nov before the bus. Take enough for 5 days for both of you."},
 pn2:{k:"card",t:"Keep leftover Chilean pesos for San Pedro de Atacama (25 Dec). Only change them into Argentine pesos if you are short for El Chaltén."},
 cha:{k:"stock",t:"Bring all your cash from El Calafate. The ATMs at the bus station are often empty in high season, and many hotels, bars and restaurants take cash only. Card payments can fail when the internet is down."},
 cal3:{k:"some",t:"ATMs and Western Union (Av. del Libertador 1359) in town: get pesos for Bariloche/Frey here or in Bariloche. Monte León tour: ask if card is accepted."},
 ush:{k:"card",t:"Cards accepted almost everywhere; ATMs and exchange offices in town. Top up pesos here only if you need them."},
 bar1:{k:"stock",t:"Get pesos in Bariloche on 9 Dec for the hut-to-hut trek AND El Bolsón: Refugio Frey takes cash only at the hut (about ARS 49,000 per night last Dec, plus meals); expect the same at Jakob."},
 bol:{k:"some",t:"The market and small places mostly take cash. El Bolsón has ATMs, but they get queues around race weekend: bring pesos from Bariloche."},
 bar:{k:"card",t:"Cards fine."},
 cor:{k:"some",t:"Cards and ATMs everywhere. Get pesos before the bus (Western Union or ATM): about ARS 500,000 (~€270, estimate) covers Jujuy, Tilcara, the day trips and the buses to the border. Don't take more: leftover pesos are hard to use in Bolivia."},
 nb2:{k:"card",t:"Buy water and snacks before boarding. Pay the ticket by card if the company allows it."},
 til:{k:"some",t:"Tilcara has Link and Banelco ATMs in the centre; Purmamarca and Humahuaca have few ATMs and they can run dry, so bring enough pesos from Córdoba. Spend your last pesos before Bolivia, or change them into bolivianos at the exchange offices in Villazón, just across the border."},
 tup:{k:"stock",t:"Get bolivianos at the Villazón border or in Tupiza. Backup if ATMs are empty: a Western Union transfer to yourself can be collected at Banco Unión (bring your passport; agencies often close 1–2 h at lunch). Have everything for Bolivia before the tour: the tour balance (some operators want USD cash), park fees (Eduardo Avaroa Bs 150, Incahuasi Bs 30, Polques Bs 6 per person) and about Bs 350 per person for extras. Bolivia's Enlace ATMs can dispense USD or bolivianos."},
 uyu:{k:"stock",t:"Uyuni has few ATMs and they are unreliable. Arrive with the cash for park fees and extras. Spend your last bolivianos before Chile: they are almost impossible to change later."},
 jeep:{k:"stock",t:"No ATMs or cards for 3 days. Cash bolivianos for park fees, toilets, water and snacks."},
 spa:{k:"some",t:"Tours and most restaurants take cards. Few ATMs, which can be empty after Christmas: use your leftover Chilean pesos from Puerto Natales."},
 bus:{k:"some",t:"Change leftover Chilean pesos into soles at exchange offices in the Arica bus terminal or in Tacna."},
 aqp:{k:"stock",t:"Plenty of ATMs. Withdraw soles for the Colca valley: the Colca tourist ticket and small things in Chivay are cash, and Chivay has few ATMs."},
 colca:{k:"some",t:"Pay the Colca tourist ticket and village extras in cash soles."},
 aqp2:{k:"card",t:"Cards and ATMs fine."},
 cus:{k:"stock",t:"Withdraw soles for the Salkantay trek: lodges, meals, transport, the entrance fee and snacks on the way (tips too if you take a guide)."},
 sal:{k:"stock",t:"No ATMs until Aguas Calientes. Carry cash soles for tips and extras."},
 sv:{k:"card",t:"Ollantaytambo has ATMs; cards in most restaurants."},
 par:{k:"card",t:"Cards fine in most places; small cash for the Ballestas port fee and tips."},
 lim:{k:"card",t:"Cards and ATMs everywhere."}
};

/* Which of our cards to use and what they cost outside the eurozone (check the apps: fees change). */
const MONEY={
 cards:[
  ["Trade Republic (debit Visa)","Payments: no fee, Visa rate. Cash: free for withdrawals of €100 or more (local equivalent), €1 below that; no limit on the number. Only the local ATM's own fee applies.","Main card: all cash withdrawals (always take out at least the equivalent of €100) and payments"],
  ["N26 (debit Mastercard)","Payments: no fee, Mastercard rate. Cash: 1.7% per withdrawal in a foreign currency.","Payments, and the backup if a Visa card is refused"],
  ["Openbank Open Debit (Travel+ off)","Without Travel+: 3% on payments in a foreign currency and 4.5% on withdrawals outside the EU. With Travel+ (€4.99/month, switch on/off any time): payments without an Openbank fee and 2 free withdrawals a month. Not needed with Trade Republic. (Spanish Openbank terms: check the Dutch ones in the app.)","Spare card only"],
  ["ASN debit card","€0.30 per payment and €4.00 per withdrawal, but no exchange-rate markup. Switch on worldwide use in the app.","Big payments (hostel, tour) and large withdrawals"],
  ["ING credit card","Roughly 2% markup on non-euro payments (check the ING app). Never withdraw cash with it.","Backup, car rental and hotel deposits, flights"]
 ],
 tips:[
  "Always pay and withdraw in the local currency; refuse conversion to euros.",
  "Local ATMs add their own fee on top (high in Argentina and Chile): withdraw fewer, larger amounts (at least €100 worth with Trade Republic).",
  "Carry one Visa and one Mastercard each: some ATMs and terminals only take one of the two.",
  "Argentina: card payments get the MEP rate. Western Union (send to yourself, collect at a branch) is the cheapest way to get pesos.",
  "Bolivia floated its currency in June 2026: ATMs and exchange offices now give about the same rate.",
  "Each carry two cards in different bags, plus about USD 300–500 in clean notes for emergencies.",
  "Ask ATMs for small notes when you can; remote places often can't change big ones."
 ]
};


/* W trek detail (tab "W trek"). Distances/times: standard trail figures (Las Torres, CONAF, guides); your pace will vary. */
const WTREK={
 dates:["2026-11-25","2026-11-28"],dir:"East → west: Central · Cuernos · Paine Grande",
 stats:[["~62 km","walking"],["+2,100 m","total climb"],["4 days","3 nights"],["870 m","high point (Base Torres)"]],
 nights:[
  {d:"2026-11-25",site:"Camping Central",op:"Las Torres",as:"Own tent pitch",paid:"USD 100 (2 × 50)",meals:"No meals (price = pitch only)",facts:"Hot showers, cooking shelter, kiosk with snacks. Welcome Center 1 km away has a café/shop."},
  {d:"2026-11-26",site:"Camping Los Cuernos",op:"Las Torres",as:"Check voucher",paid:"USD 140",meals:"Unclear: check voucher for tent and meal plan",facts:"Lakeside platforms, hot showers, cooking area, small kiosk. Meals only if pre-booked."},
  {d:"2026-11-27",site:"Camping Paine Grande",op:"Vertice",as:"Own tent pitch",paid:"USD 26 (2 × 13)",meals:"No meals (price = pitch only)",facts:"Big campsite on Lago Pehoé, very windy: peg and guy the tent well. Minimarket (basic groceries, snacks), bar with pizza/burgers, showers. Catamaran pier."}
 ],
 before:[
  "Park ticket bought online (CONAF, pasesparques) – show at Laguna Amarga",
  "Bus Natales → Laguna Amarga 25 Nov 06:30; return ticket from Pudeto on 28 Nov",
  "Rental gear delivered to the Natales hostel on 24 Nov evening: tent, 2 sleeping bags (comfort ~0 °C), 2 mats, stove, pot, 1 gas canister (230 g)",
  "Check the Cuernos voucher: tent included? meals?",
  "Food bought in El Calafate (sealed, declared at the Chile border)",
  "Chilean pesos in cash: shuttle, catamaran, extras",
  "Passports + Chile entry slip (PDI) – checked at Laguna Amarga and at refugios",
  "Water filter or tablets, 2 L bottles each, rain jacket + rain trousers, gloves, buff, sunglasses, sunscreen, headlamp"
 ],
 days:[
  {n:1,d:"2026-11-25",t:"Base Torres",sub:"Laguna Amarga → Central, day hike to the towers",km:"19–20",up:"+850–900 m",down:"−850–900 m",time:"8–9 h",pack:"Daypacks (tent pitched at Central)",level:"Hard",
   legs:[
    ["06:30","Bus Puerto Natales → Laguna Amarga","","","2 h","Sit on the left for Lago Sarmiento views."],
    ["08:30","Park entrance Laguna Amarga","","","20–30 min","Register, show park ticket and passport. Toilets + wifi."],
    ["09:00","Shuttle → Welcome Center","7 km","","15 min","Cash, ~CLP 4,500 or USD 12 pp. Walking adds ~2 h – not worth it today."],
    ["09:20","Welcome Center → Camping Central","1 km","","15 min","Check in, pitch tent, leave big packs. Fill water."],
    ["10:00","Central → Refugio Chileno","5.5 km","+400 m","2–2.5 h","Steady climb, then Paso de los Vientos: gusts can knock you off balance. Toilets/kiosk at Chileno."],
    ["12:30","Chileno → Campamento Torres","~3 km","~+100–150 m","1 h","Gentle, through lenga forest along the river."],
    ["13:30","Campamento Torres → Mirador Base Torres","~1 km","~+250–300 m","45–60 min","Steep boulder moraine, use hands. Lunch at the lagoon, 30–45 min."],
    ["14:30","Descent → Central","9.5 km","−850 m","3–3.5 h","Same way. Knees: use poles."],
    ["18:00","Camping Central","","","","Shower, cook, early night."]
   ],
   tips:["Last safe start up from Chileno: ask rangers (they close the moraine section in the afternoon in bad weather).","Clouds often lift around midday; no need for a sunrise start since you camp at Central.","Water: streams after Chileno are fine to drink filtered."]},
  {n:2,d:"2026-11-26",t:"Along Lago Nordenskjöld",sub:"Central → Los Cuernos",km:"11–12",up:"+300 m",down:"−350 m",time:"4–5 h",pack:"Full packs",level:"Easy–moderate",
   legs:[
    ["09:00","Pack up at Central","","","","Dry the tent fly if possible."],
    ["09:30","Central → junction (stay left, not up to Chileno)","~2 km","~+80 m","40 min","Signposted 'Los Cuernos'."],
    ["10:10","Junction → Camping Los Cuernos","~9.5 km","~+220 m","3.5–4 h","Rolling path above the turquoise lake, small beaches, a few stream crossings. Exposed to strong side winds."],
    ["14:00","Camping Los Cuernos","","","","Short day: rest, swim if brave, early dinner. Prepare day-3 lunch and snacks."]
   ],
   tips:["Good day to keep legs fresh for day 3.","Fill up water at every stream; there is no shade."]},
  {n:3,d:"2026-11-27",t:"Valle del Francés",sub:"Los Cuernos → Italiano → Británico → Paine Grande",km:"22–24",up:"+800–1,000 m",down:"−800–1,000 m",time:"9–11 h",pack:"Full packs, daypack from Italiano",level:"Long, hard",
   legs:[
    ["06:30","Breakfast, pack up","","","","Start early: this is the long day."],
    ["07:15","Cuernos → Francés → Campamento Italiano","5.5 km","+150 m","1.5–2.5 h","Ups and downs along the lake, past Francés domes."],
    ["09:15","Italiano ranger station","","","15 min","Leave big packs at the ranger station (free). Ask the latest time to go up the valley."],
    ["09:30","Italiano → Mirador Francés","~2 km","+300 m","1 h","Hanging glacier, avalanches crashing down. Turn back here if weather is bad or you're short on time."],
    ["10:30","Mirador Francés → Mirador Británico","~3.5 km","+300 m","1.5–2 h","Rocky, through forest to the amphitheatre of granite peaks."],
    ["12:30","Lunch at Británico","","","30 min","Wind and cold: wear all layers."],
    ["13:00","Británico → Italiano","5.4 km","−600 m","2 h","Steep, loose rock. Collect packs."],
    ["15:15","Italiano → Paine Grande","7.5 km","+100 m","2.5 h","Mostly flat past Lago Skottsberg, views of Paine Grande and the Cuernos."],
    ["17:45","Camping Paine Grande","","","","Pitch tent in a sheltered spot, minimarket/bar if you want a treat."]
   ],
   tips:["Shorter version: Mirador Francés only → ~17–18 km, +500 m, ~7 h.","If behind schedule at Mirador Francés after 12:00, skip Británico.","Eat every hour; carry 1.5 L each from Italiano."]},
  {n:4,d:"2026-11-28",t:"Lago Pehoé and home",sub:"Paine Grande → Pudeto → Puerto Natales",km:"0–8",up:"+0–250 m",down:"",time:"0–3 h (optional)",pack:"Day pack for the walk, then full packs",level:"Easy",
   legs:[
    ["08:00","Optional out-and-back towards Lago Grey","3–8 km","+100–250 m","1–3 h","Path to Refugio Grey is 11 km one way: walk until the first lake viewpoints, turn back in time."],
    ["","Catamaran Paine Grande → Pudeto","","","30 min","Check sailing times at Paine Grande reception the evening before. Pay on board."],
    ["","Bus Pudeto → Puerto Natales","","","~2 h","Your return bus must be valid from Pudeto. Arrive Natales evening: shower, big dinner."]
   ],
   tips:["Pack the tent dry if you can; return rental gear the next morning."]}
 ],
 food:{
  plan:[
   ["Day 1","Lunch on the trail (carry from Natales)","Dinner at Central (cook)"],
   ["Day 2","Breakfast + lunch + dinner at Cuernos (cook, or half board if booked)",""],
   ["Day 3","Breakfast, trail lunch at Británico","Dinner at Paine Grande (cook, or bar)"],
   ["Day 4","Breakfast, snacks","Dinner in Natales"]
  ],
  need:"3 breakfasts, 4 lunches, 3 dinners, snacks for 4 days, for 2 people. About 5 kg of food plus a 230 g gas canister.",
  list:["Breakfast: oats or quinoa flakes, coconut/soy milk powder, dried fruit, coffee/tea","Lunch: rice cakes or crackers or hard bread, tuna or salmon pouches, nut butter, hard GF bread","Dinner: rice noodles, instant polenta or instant mash, lentil/bean pouches, olive-oil sachets, stock cubes, spices","Snacks: nuts, dried fruit, dark chocolate, GF bars, salted crisps","Avoid at the Chile border: fresh fruit/veg, meat, cheese, honey, seeds. Keep sealed and declare."],
  cost:[["Own food (bought in El Calafate)","~USD 120–175 for two","~5 kg + stove/gas"],["Half board at all three","~USD 500","Lunches only"],["Full board at all three","~USD 780","Almost none"]],
  note:"Refugio meals: Las Torres full board USD 140 pp, half board USD 90 pp; Paine Grande full board ~USD 110 pp. Must be booked ahead (limited capacity)."
 },
 rules:["Stoves only in the designated cooking areas; any fire is banned (huge fines).","Camp only at your booked campsite; rangers check reservations.","Pack out all rubbish, including toilet paper.","Wind: never leave the tent unpegged, even for a minute.","Rangers/first aid at Central, Italiano and Paine Grande. Phone signal is almost nil; some refugios sell wifi."]
};

/* ---------- Multi-day treks (tab "Multi-day treks") ---------- */
/* Your measured pace (Strava, W trek, full packs). */
const PACE={
 days:[
  ["W day 1","Central + Base Torres","23.2","1,291","6:41","8:14","8–9 h"],
  ["W day 2","Central → Cuernos","13.3","630","3:42","4:59","4–5 h"],
  ["W day 3","Cuernos → Británico → Paine Grande (rain)","27.1","1,637","8:02","12:15","9–11 h"],
  ["W day 4","Paine Grande → Grey and back","11.6","501","3:23","4:09","—"],
  ["Chaltén","Poincenot overnight hike (packs)","13.5","688","3:51","5:19","~3 h"]
 ],
 total:"W trek total: 75.2 km, +4,059 m, 21 h 49 moving, 29 h 37 elapsed over 4 days.",
 rules:[
  "Moving speed with full packs: about 3.4–3.6 km/h including the climbs.",
  "Breaks add about 35% (elapsed ≈ moving × 1.35).",
  "Planning rule: elapsed hours ≈ (km + metres of climb ÷ 100) ÷ 3.9. Moving time: divide by 5.3 instead.",
  "Versus signposted times: plan the upper end of the official time plus 10–25% (more in rain or on long days).",
  "On technical scree or boulder terrain the formula is too optimistic: use the official times.",
  "Above ~3,500 m add another 20–30%."
 ]
};
Object.assign(WTREK,{id:"w",title:"W trek",place:"Torres del Paine, Chile",cc:"CL",src:"Distances and times are standard trail figures (Las Torres, CONAF, trekking guides). 'You did' = your Strava recording (distance includes walking around camps)."});
[["23.2","+1,291 m","6:41","8:14"],["13.3","+630 m","3:42","4:59"],["27.1","+1,637 m","8:02","12:15"],["11.6","+501 m","3:23","4:09"]].forEach((a,i)=>{WTREK.days[i].actual=a});

const BTREK={id:"bari",title:"Bariloche hut-to-hut",place:"Nahuel Huapi National Park, Argentina",cc:"AR",
 dates:["2026-12-09","2026-12-11"],dir:"Villa Catedral → Refugio Frey → Refugio San Martín (Laguna Jakob) → Tambo Báez / Colonia Suiza",
 stats:[["~35 km","walking"],["+1,600 m","total climb"],["3 days","2 nights"],["~2,000 m","high point (Cancha de Fútbol pass)"]],
 nights:[
  {d:"2026-12-09",site:"Refugio Frey (1,700 m)",op:"Club Andino Bariloche",as:"Own tent (camping) or bunk: still to book",paid:"—",meals:"Dinner/breakfast at the refugio, cash only; or cook yourself",facts:"Stone hut by Laguna Toncek under granite spires: Bariloche's climbing mecca. Reservations only up to 72 h in advance via the refugio's website."},
  {d:"2026-12-10",site:"Refugio San Martín, Laguna Jakob (1,600 m)",op:"Club Andino Bariloche",as:"Own tent or bunk: still to book",paid:"—",meals:"Meals at the refugio (cash only) or cook yourself",facts:"Hut and camping by Laguna Jakob; Laguna Témpanos is 30–45 min above it (worth it if you have energy)."}
 ],
 before:[
  "Trekking registration (free, mandatory) at nahuelhuapi.gov.ar for both days",
  "Reserve Frey (opens 72 h before: from 6 Dec for the 9th) and Jakob",
  "Pesos in cash for both refugios",
  "Gas canister, food for 2 dinners, 2 breakfasts, 3 lunches (buy in Bariloche on the 8th)",
  "Check the forecast: the Frey → Jakob traverse only in dry, calm weather; early December can still have snowfields at the pass (ask at Frey)",
  "Getting back: no bus at Tambo Báez itself. Walk 5.5 km to Puerto Moreno (Av. Bustillo km 10.5) for the frequent line 20, or 5 km to Colonia Suiza for line 10; or ask hikers at the Tambo Báez car park for a lift. Pay with SUBE or bank card/QR",
  "Leave big bags at the Bariloche hotel; poles, gloves, sunhat, sunscreen"
 ],
 days:[
  {n:1,d:"2026-12-09",t:"Up to Refugio Frey",sub:"Villa Catedral → Arroyo Van Titter → Laguna Toncek",km:"10–12",up:"+700–800 m",down:"",time:"4–5 h (official)",est:"~4 h 45 incl. breaks",pack:"Full packs",level:"Moderate",
   legs:[
    ["08:00","Bus 55 from Bariloche centre → Villa Catedral","","","45 min","Cash or SUBE card."],
    ["09:00","Villa Catedral → along the lake shore traverse → Arroyo Van Titter","~6 km","~+150 m","2–3 h","Gentle traverse through forest, little height gain."],
    ["11:30","Van Titter valley → Refugio Frey","~5 km","~+550 m","2 h","Steeper at the end; the last part is rocky."],
    ["13:45","Refugio Frey","","","","Pitch the tent, lunch by Laguna Toncek."],
    ["15:30","Optional: guided climbing session on the Frey spires","","","2–3 h","Light until ~21:00. Or walk up to Laguna Schmoll (30 min) to see tomorrow's route."]
   ],
   tips:["Your pace estimate: ~4 h 45 including breaks (formula: 11 km + 750 m).","Fill water at the streams; the refugio sells drinks (cash)."]},
  {n:2,d:"2026-12-10",t:"Frey → Laguna Jakob traverse",sub:"Laguna Schmoll → Cancha de Fútbol pass → Rucaco valley → Laguna Jakob",km:"~9",up:"+530–700 m",down:"−700 m",time:"8–10 h (official)",est:"9–11 h (technical)",pack:"Full packs",level:"Hard (alpine, scree)",
   legs:[
    ["07:00","Frey → Laguna Schmoll","~1 km","+150 m","30–45 min","Boulders around the lake."],
    ["08:00","Laguna Schmoll → Cancha de Fútbol pass (~2,000 m)","~2 km","+300 m","1.5–2 h","Steep, loose rock; easy scrambling with hands. Follow the paint marks."],
    ["10:00","Pass → long scree descent into the Rucaco / Casa de Piedra valley","~2.5 km","−700 m","2–3 h","Steep and slippery, the crux of the day for knees. Poles help."],
    ["13:00","Valley floor → climb to Laguna Jakob","~3.5 km","+250 m","2–3 h","Forest, river crossing, then up to the lake."],
    ["16:30","Refugio San Martín (Laguna Jakob)","","","","Swim if brave, dinner, sunset over the lake."]
   ],
   tips:["Your formula would say ~4 h, but this is technical terrain: plan 9–11 h like the official 8–10 h.","Turn back to Frey if there is fog, strong wind or snow at the pass.","Start early; there is no water between the pass and the valley floor."]},
  {n:3,d:"2026-12-11",t:"Down to Colonia Suiza",sub:"Laguna Jakob → Casa de Piedra valley → Tambo Báez → Colonia Suiza",km:"14 + 5–7",up:"+~150 m",down:"−800 m",time:"5–6 h + 1.5 h",est:"~4 h + 1.5 h",pack:"Full packs",level:"Easy–moderate",
   legs:[
    ["08:30","Optional: Laguna Témpanos before breakfast","~2 km","+150 m","1 h","Small glacier lake above Jakob."],
    ["10:00","Jakob → down the Casa de Piedra valley → Tambo Báez","~14 km","−800 m","4–5 h","Long forest descent, a few river crossings (metal ladder and rope)."],
    ["14:30","Tambo Báez → Puerto Moreno, Av. Bustillo km 10.5 (gravel road; or ask for a lift at the car park)","5.5 km","","1–1.5 h","Alternative: 5 km to Colonia Suiza (line 10, less frequent; curanto and beer there)."],
    ["16:00","Line 20 bus Puerto Moreno → Bariloche centre","","","20–30 min","Frequent (Terminal – Centro – Llao Llao). Collect bags, big dinner."]
   ],
   tips:["Your pace estimate for the descent: ~4 h to Tambo Báez.","Colonia Suiza is known for curanto: check if they serve it that day."]}
 ],
 rules:["Registration is mandatory; rangers can check it.","Camp only at the refugios. Carry out all rubbish.","Fires are banned; stoves only at the camping areas.","Weather turns fast: always carry rain jacket, warm layer, hat and gloves, even on a sunny morning."],
 src:"Distances and times: Club Andino Bariloche / Parque Nacional Nahuel Huapi and trekking guides; sources vary (Frey–Jakob 9–9.3 km, 8–10 h). '~' marks estimates."
};

const STREK={id:"sal",title:"Salkantay trek",place:"Cusco region, Peru (light, lodge to lodge, or guided)",cc:"PE",
 dates:["2027-01-02","2027-01-05"],dir:"Challacancha → Soraypampa (Humantay Lake) → Salkantay pass → Chaullay → La Playa → Aguas Calientes → Machu Picchu",
 stats:[["~60 km","walking"],["4,630 m","high point (Salkantay pass)"],["4 days","3 nights"],["~+2,000 / −3,600 m","climb / descent (estimate, rechecked 24 Dec)"]],
 nights:[
  {d:"2027-01-02",site:"Soraypampa lodge (~3,900 m)",op:"e.g. Tio Nacho or Cabañas Andinas Mama Andrea",as:"Twin room (still to book: fewest beds of the route)",paid:"—",meals:"Dinner + breakfast included (S/70–80 pp)",facts:"Blankets provided. Cold at night (around 0 °C); hot shower may cost extra or be missing."},
  {d:"2027-01-03",site:"Chaullay / Collpapampa lodge (~2,900 m)",op:"e.g. Hospedaje El Molle-Capulichayoc",as:"Double room (book ahead or walk in)",paid:"—",meals:"Dinner + breakfast included (S/50–80 pp)",facts:"Hot shower and wifi at some lodges. Much warmer: you're entering the cloud forest."},
  {d:"2027-01-04",site:"Aguas Calientes hotel (2,040 m)",op:"Hotel or hostel",as:"Still to book",paid:"—",meals:"Restaurants in town",facts:"Hot springs in town; early night before Machu Picchu."}
 ],
 before:[
  "Buy the Machu Picchu ticket for 5 Jan first (tuboleto.cultura.pe; January 2027 has been on sale since 15 Dec), then the train to Ollantaytambo",
  "Reserve the Soraypampa lodge for 2 Jan, then Chaullay/Collpapampa and Aguas Calientes",
  "No guide or trek permit required; local entrance fee ~S/20 pp in cash. In the rainy season consider a guide for the pass day",
  "Go / no-go on 1 Jan: is the Mollepata–Soraypampa road open (closed 7–21 Dec by landslides), was there heavy rain in the last 2–3 days, and can you walk Hidroeléctrica → Aguas Calientes? Fallback: train from Ollantaytambo",
  "Poles: rent or buy a pair each in Cusco (yours broke at Frey)",
  "Light pack, ~5–6 kg: no tent, mat, stove or sleeping bag (lodges give blankets; a liner is nice). Leave the big bags at the Cusco hotel",
  "Pack: rain jacket + trousers, pack cover, warm layer, hat, gloves, headlamp, 2 L water, snacks, first aid, blister kit, power bank, passport, offline map",
  "Soles in cash for lodges, transport, meals and snacks",
  "Acclimatisation: 2 nights in Cusco (3,400 m) before a 3,900 m night and a 4,630 m pass. Take it slow; decide on acetazolamide",
  "Insect repellent for day 3 (sandflies in the cloud forest)"
 ],
 days:[
  {n:1,d:"2027-01-02",t:"Humantay Lake",sub:"Cusco → Mollepata → Challacancha → Soraypampa, side trip to Humantay Lake",km:"12",up:"+670 m",down:"−550 m",time:"5–6 h",est:"~5–6 h (altitude)",pack:"Light pack (~5–6 kg)",level:"Moderate (altitude)",
   legs:[
    ["04:30","Pickup in Cusco, drive to Mollepata (breakfast) and Challacancha (3,350 m)","","","3 h","Sleep in the van."],
    ["08:30","Challacancha → Soraypampa (3,900 m)","7 km","+550 m","3 h","Gentle climb on an old canal path."],
    ["12:00","Lunch at the lodge","","","1 h",""],
    ["13:00","Soraypampa → Humantay Lake (4,200 m) and back","3–5 km","+300 m","2.5–3 h","Short but steep at altitude: go slowly. Turquoise lake under the Humantay glacier."],
    ["17:00","Lodge, tea, dinner","","","","Early night: tomorrow is the big day."]
   ],
   tips:["Your formula gives ~4 h 45; add ~25% for altitude.","Walk slow enough to talk; that's the best altitude rule."]},
  {n:2,d:"2027-01-03",t:"Salkantay pass",sub:"Soraypampa → Salkantay pass (4,630 m) → Huayracmachay → Chaullay",km:"22–23.5",up:"+810 m",down:"−1,810 m",time:"8–11 h",est:"9–10 h",pack:"Light pack (~5–6 kg)",level:"Hard (altitude + long descent)",
   legs:[
    ["05:00","Breakfast at the lodge (ask for it the evening before)","","","",""],
    ["06:00","Soraypampa → Salkantay pass (4,630 m)","~7 km","+730 m","3–4 h","Switchbacks ('Siete Culebras') next to the Salkantay glacier. Possible snow."],
    ["10:00","Pass: photos, offering to the apu","","","30 min","Cold and windy: all layers."],
    ["10:30","Pass → Huayracmachay (lunch, 3,850 m)","~7 km","−780 m","2 h","STEEPEST PART OF THE TREK: loose, rocky ground just below the pass, slippery when wet. No reliable maximum gradient found. Short steps, space between you, light weight on the poles."],
    ["13:30","Huayracmachay → Chaullay / Collpapampa (2,900 m)","~8 km","−950 m","3 h","Into the cloud forest: orchids, waterfalls, warmer."],
    ["17:00","Lodge","","","","Hot shower at some lodges."]
   ],
   tips:["1,810 m down in one day, after the pass. Be over the pass by ~10:30: afternoon storms.","Heavy rain or thunder in the morning: don't start up the pass.","Headache, nausea or confusion at the pass: go down, don't wait."]},
  {n:3,d:"2027-01-04",t:"Cloud forest to Aguas Calientes",sub:"Chaullay → La Playa → (van) Santa Teresa → Hidroeléctrica → walk the railway to Aguas Calientes",km:"~16 + 10",up:"+~250 m",down:"−1,000 m",time:"6–8 h walking",est:"~7 h",pack:"Light pack (~5–6 kg)",level:"Easy–moderate",
   legs:[
    ["06:30","Chaullay → La Playa (2,100 m)","~16 km","small ups and downs","5 h","Along the Santa Teresa river. One landslide detour with a bridge crossing; the second part is a dusty road where you can catch a passing van."],
    ["12:00","Lunch, van to Santa Teresa / Hidroeléctrica","","","1–1.5 h","Skip the Llactapata variant: its descent to Hidroeléctrica (~5 km) is steep and loose, and one hiker reported falling twice."],
    ["14:00","Hidroeléctrica → Aguas Calientes along the railway","10 km","+150 m","2.5–3 h","Flat. Walk beside the rails, never on them. Rockfall zone at km 111+800 (Puente Ruinas): don't stop there, don't walk in heavy rain or in the dark. Train suspended since 8 Dec."],
    ["17:30","Aguas Calientes hotel","","","","Dinner, early night."]
   ],
   tips:["Your formula: ~7 h of walking for ~26 km (mostly downhill/flat).","Sandflies: long sleeves or repellent."]},
  {n:4,d:"2027-01-05",t:"Machu Picchu",sub:"Aguas Calientes → Machu Picchu → train to Ollantaytambo",km:"4–13",up:"+400–1,050 m",down:"",time:"4–8 h",est:"depends on add-ons",pack:"Daypack",level:"Easy–moderate",
   legs:[
    ["05:00","Bus up (25 min) or walk the stone stairs","~2 km","+400 m","1–1.5 h","Walking saves the bus fare; tough first thing."],
    ["06:00","Guided visit of the citadel (your ticket's circuit)","~3 km","","2–3 h","Arrive early for the light and fewer people."],
    ["09:00","Optional: Huayna Picchu or Machu Picchu Mountain (only with the right ticket)","2–4 km","+300–650 m","2–3 h","Steep stairs; Machu Picchu Mountain is longer, Huayna Picchu more vertical."],
    ["13:00","Bus or walk down, lunch in Aguas Calientes","","","",""],
    ["15:00","Train Aguas Calientes → Ollantaytambo","","","1.5–2 h","Sit on the left for river views."]
   ],
   tips:["Bring your passport and the ticket; no large backpacks or poles inside.","Rain is likely in the afternoon: do the add-on hike in the morning."]}
 ],
 rules:["Machu Picchu: fixed entry time and circuit; passport required.","Don't leave rubbish; carry a small bag for it.","Altitude: ascend slowly, drink 3–4 L a day, no alcohol on NYE + the 1st if you can help it."],
 src:"Distances and altitudes vary by agency (4-day Salkantay ~52–61 km). Rechecked 24 Dec 2026 against natgoeshiking.com, traintomountain.com and salastravelperu.com; steepest gradients could not be confirmed; '~' marks estimates."
};
const TREKS=[WTREK,BTREK,STREK];

/* Ultralight trek food: extracted from GearSkeptic's Hiker Food database v2.0 (1,039 products, kcal/g) + local options. */
const ULFOOD={
 rule:"Target ≥ 4.4 kcal/g (≈125 kcal/oz) for the whole food bag; ~3,000–3,500 kcal per person per day ≈ 650–750 g/day. Fat is 9 kcal/g, carbs and protein 4: the densest bags lean on fat.",
 tiers:[
  ["8–9 kcal/g","Olive oil, ghee/butter","Add 15–30 ml to every dinner: +130–270 kcal for almost no volume."],
  ["6–7 kcal/g","Macadamias, pecans, pine nuts, coconut chips, coconut milk powder, nut butters (almond, peanut, cashew), 85% dark chocolate","The backbone of snacks and lunch."],
  ["5–6 kcal/g","Peanuts, almonds, mixed nuts, potato chips, trail mix, peanut butter cups, shortbread, most chocolate bars, whole milk powder","Easy wins; chips are surprisingly dense (5.7)."],
  ["4–5 kcal/g","Most bars, granola, cookies, crackers, salami, hard cheese, cup noodles/ramen, waffles","Fine as filler."],
  ["< 4 kcal/g","Instant mash/rice/couscous/pasta (3.5–3.9), dried fruit (3–3.5), jerky (3), tortillas/bread (2.5–3), tuna pouches (1–2.4), fresh fruit, cans","Carry them, but always fortify with oil, cheese, nuts or milk powder."]
 ],
 meals:[
  ["Breakfast","80 g instant oats + 30 g whole milk powder + 30 g nuts + 15 g coconut milk powder","~740 kcal / 155 g ≈ 4.8 kcal/g"],
  ["Lunch","2 tortillas + 60 g peanut butter + 40 g salami or hard cheese","~800 kcal / 195 g ≈ 4.2 kcal/g"],
  ["Snacks","100 g nuts + 50 g dark chocolate + 40 g chips","~1,100 kcal / 190 g ≈ 5.8 kcal/g"],
  ["Dinner","100 g couscous or instant polenta/mash + 30 ml olive oil + 30 g almonds/pine nuts (+ tuna in oil for protein)","~800 kcal / 160 g ≈ 5.0 kcal/g (without tuna)"],
  ["Day total","≈ 3,400 kcal","≈ 700 g ≈ 4.9 kcal/g"]
 ],
 local:[
  ["🇦🇷 Argentina (Bariloche, Jujuy)","La Anónima, Carrefour, Día; dietéticas sell nuts by weight",
   ["Maní tostado, almendras, nueces (nuts by weight at a dietética) ~6","Chocolate semi-amargo / 70% (Águila, Cofler, Rapanui in Bariloche) ~5.3","Mantequilla de maní (Maní King) ~6","Aceite de oliva in a small bottle ~8.8","Salamín picado grueso, queso reggianito / sardo (keep cold-ish, eat first) ~4","Alfajores (Havanna, Jorgito, Guaymallén) ~4.4","Leche en polvo entera ~5","Polenta instantánea (Presto Pronta), puré instantáneo (Maggi/Knorr), cuscús ~3.6 → add oil","Galletitas (Criollitas, Express) ~4.3; papas fritas ~5.5","Fish: atún / caballa / sardinas en aceite (cans or pouches) for protein"]],
  ["🇧🇴 Bolivia (Uyuni jeep tour)","Markets in Tupiza / Uyuni",
   ["Maní (often sold roasted in bags) ~6","Chocolate Para Ti ~5","Quinoa pops (light but low density ~3.8)","Galletas and chifles (plantain chips) ~5"]],
  ["🇵🇪 Peru (Salkantay: lodges cook, bring snacks only)","Cusco: San Pedro market, Mercado San Blas, supermarkets (Orión, Mass)",
   ["Pecanas (from Ica) ~6.9, maní ~6, almendras","Chocolate Sublime / Cusco craft chocolate (70%) ~5.3","Cancha serrana (toasted corn) ~4.3, habas tostadas ~4","Chifles (plantain chips) ~5","Aguaymanto / mango deshidratado ~3.3","Fish: atún en aceite (Florida) for the bus days"]]
 ],
 bari:{t:"Shopping list for 2: Frey → Jakob → Colonia Suiza (9–11 Dec: 2 breakfasts, 3 trail lunches, 2 dinners, snacks; no cow milk)",
  items:["Breakfasts: avena 400 g + leche de coco en polvo 100 g (or extra nuts) + pasas 100 g + coffee/tea","Lunches: 4 eggs (hard-boil tonight, day 1) + 8 rapiditas/tortillas + mantequilla de maní 250 g + salamín 200 g + aged goat cheese 150 g if found","Dinners: polenta instantánea 250 g + cuscús 250 g + 3 latas caballa/atún en aceite + 2 sopas en sobre + aceite de oliva 150 ml + salt","Snacks (most on day 2): frutos secos 600 g + chocolate 70%+ 300 g + 2 bags papas fritas + dátiles/orejones 200 g","Gas canister 230 g (outdoor shop: go first, closes before the supermarket), ziplocks, rubbish bag","Day 3: light trail lunch, then a late lunch in Colonia Suiza (curanto/restaurants)","≈ 4.3 kg for both, ≈ 3,500 kcal pp/day (~4.1 kcal/g)"]},
 src:"Densities from GearSkeptic's Hiker Food database v2.0 (03-2021), median per class: nut butter 5.9, nuts 5.7, candy 5.0, crackers 5.0, trail mix 4.9, bars 4.4, sides 3.6, meat 3.5, jerky 3.2, bread 2.7 kcal/g. Local values are approximate (typical labels)."
};
