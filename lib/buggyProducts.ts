import { pickupPolicy } from './pickupPolicy';
export type BuggyProduct = {
  id: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  destination: string;
  routeLabel: string;
  durationLabel: string;
  subtitle: string;
  hook: string;
  description: string;
  longDescription: string;
  offerPerPerson?: number;
  regular: number;
  promo: number;
  capacityLabel: string;
  capacityNumber: number;
  note: string;
  image: string;
  popular: boolean;
  included?: string[];
  requirements?: string[];
  bring?: string[];
  faqs?: Array<[string, string]>;
};

export const siteUrl = 'https://www.caribbeanboggie.com';
export const whatsappBase = 'https://wa.me/18295539900';
export const proactivitisPhone = '+1-829-553-9900';

export const pickupZones = [
  { label: 'Bavaro / Punta Cana', fee: 0 },
  { label: 'Cabeza de Toro', fee: 0 },
  { label: 'Cap Cana', fee: 10 },
  { label: 'Uvero Alto', fee: 0 },
  { label: 'Macao', fee: 0 },
  { label: 'Bayahibe / La Romana', fee: 0 },
  { label: 'Otra zona - confirmar por WhatsApp', fee: 0 },
];

export const products: BuggyProduct[] = [
  {
    id: 'buggy-individual',
    title: 'Buggy Individual',
    seoTitle: 'Tour en Buggy Individual Punta Cana | Mejor Precio',
    seoDescription:
      'Conduce tu propio buggy en Punta Cana. Tour individual off-road hacia Playa Macao y cenote por 50 USD con recogida incluida.',
    destination: 'Punta Cana',
    routeLabel: 'Punta Cana, Macao y cenote',
    durationLabel: '4 horas con traslado',
    subtitle: '1 persona',
    hook: 'Para los amantes de la adrenalina pura.',
    description:
      'Toma el control absoluto del volante en un buggy todo terreno exclusivo para ti. Ideal para viajeros solos que quieren conducir durante toda la ruta, ensuciarse en el lodo y vivir Macao sin compartir el volante.',
    longDescription:
      'El Buggy Individual es la opción para quien quiere manejar su propio vehículo durante toda la ruta. Recorres caminos rurales de Macao, pasas por zonas de lodo, visitas un rancho dominicano, pruebas café, cacao y mamajuana, y disfrutas paradas en cenote y Playa Macao. Incluye recogida coordinada en Bávaro, El Cortecito, Macao, Cabeza de Toro y Uvero Alto. Verón y la zona próxima al aeropuerto usan el punto de encuentro en KFC de Downtown.',
    regular: 50,
    promo: 50,
    offerPerPerson: 50,
    capacityLabel: '1 adulto',
    capacityNumber: 1,
    note: 'Precio por vehículo',
    image: '/buggy/individual.jpeg',
    popular: false,
  },
  {
    id: 'buggy-doble',
    title: 'Buggy Doble',
    seoTitle: 'Excursion en Buggy Doble en Punta Cana | Oferta Especial',
    seoDescription:
      'Disfruta con tu pareja o amigo un tour en buggy doble en Punta Cana desde 30 USD por persona, con recogida en el hotel incluida.',
    destination: 'Punta Cana',
    routeLabel: 'Punta Cana, Macao y cenote',
    durationLabel: '4 horas con traslado',
    subtitle: '2 personas',
    hook: 'Perfecto para parejas y amigos.',
    description:
      'Nuestra opción recomendada para parejas y amigos. Compartan la adrenalina y exploren juntos caminos de lodo, rancho dominicano, cenote y Playa Macao. Si quieren turnarse al volante, consúltenlo con el guía.',
    longDescription:
      'El Buggy Doble combina precio, comodidad y diversión. Es ideal para parejas, amigos y viajeros que quieren vivir la ruta juntos sin pagar de más por persona. Incluye transporte desde zonas principales, guía, parada cultural con café y cacao, cenote, Playa Macao y asistencia por WhatsApp antes de la recogida.',
    regular: 75,
    promo: 60,
    offerPerPerson: 30,
    capacityLabel: 'Piloto + copiloto',
    capacityNumber: 2,
    note: 'Precio total por 2 pasajeros',
    image: '/buggy/doble.jpeg',
    popular: true,
  },
  {
    id: 'buggy-familiar',
    title: 'Buggy Familiar',
    seoTitle: 'Buggy Familiar en Punta Cana de 4 Plazas | Economico',
    seoDescription:
      'Reserva un buggy familiar de 4 plazas en Punta Cana desde 30 USD por persona. Ruta por Macao, cenote, playa y recogida incluida.',
    destination: 'Punta Cana',
    routeLabel: 'Punta Cana, Macao y cenote',
    durationLabel: '4 horas con traslado',
    subtitle: 'hasta 4 personas',
    hook: 'Diversión para toda la familia.',
    description:
      'Nadie se queda atrás. Viajen juntos en un buggy de 4 plazas para disfrutar lodo, cultura dominicana, cenote y Playa Macao en familia o grupo pequeño.',
    longDescription:
      'El Buggy Familiar permite que el grupo vaya en el mismo vehículo. Es una opción práctica para familias, pequeños grupos y viajeros que quieren compartir la experiencia sin separarse. Incluye ruta guiada, casco, instrucciones de seguridad, recogida coordinada, rancho dominicano, cenote y parada en Playa Macao según la operación del día.',
    regular: 140,
    promo: 120,
    offerPerPerson: 30,
    capacityLabel: 'Hasta 4 personas',
    capacityNumber: 4,
    note: 'Precio total por las 4 plazas',
    image: '/buggy/familiar.jpeg',
    popular: false,
  },
  {
    id: 'bayahibe-buggy-individual',
    title: 'Bayahibe Buggy Individual',
    seoTitle: 'ATV/Buggy 4x4 en Bayahibe La Romana | 1 Persona',
    seoDescription:
      'Reserva ATV o buggy 4x4 en Bayahibe y La Romana para 1 persona desde 75 USD. Ruta off-road, entorno rural, asistencia local y pickup coordinado.',
    destination: 'Bayahibe / La Romana',
    routeLabel: 'Bayahibe, La Romana y Río Chavón',
    durationLabel: '4 horas con traslado',
    subtitle: '1 persona',
    hook: 'Tu propio buggy para manejar toda la ruta.',
    description:
      'Ideal para viajeros solos que quieren controlar el volante durante toda la ruta. Recorre caminos rurales de Bayahibe y La Romana, cruza tramos de lodo y disfruta una salida 4x4 con asistencia local.',
    longDescription:
      'El Bayahibe Buggy Individual está pensado para una persona que desea manejar su propio vehículo durante la experiencia. La ruta combina caminos rurales, zonas de vegetación, ambiente local de La Romana y paradas operativas cerca del área de Bayahibe según el día. El equipo confirma por WhatsApp el punto de recogida o encuentro, el horario disponible y cualquier ajuste de operación antes del tour.',
    regular: 85,
    promo: 75,
    capacityLabel: '1 adulto',
    capacityNumber: 1,
    note: 'Precio por vehículo',
    image: '/buggy/bayahibe/new-20260921/atv-mud.jpg',
    popular: false,
  },
  {
    id: 'bayahibe-buggy-doble',
    title: 'Bayahibe Buggy Doble',
    seoTitle: 'Buggy Doble en Bayahibe La Romana | 2 Personas',
    seoDescription:
      'Buggy doble en Bayahibe y La Romana para 2 personas desde 145 USD por vehículo. Tour 4x4 con recogida coordinada y confirmación por WhatsApp.',
    destination: 'Bayahibe / La Romana',
    routeLabel: 'Bayahibe, La Romana y Río Chavón',
    durationLabel: '4 horas con traslado',
    subtitle: '2 personas',
    hook: 'La opción más cómoda para parejas y amigos.',
    description:
      'Comparte la ruta con otra persona en el mismo buggy. Una experiencia off-road en Bayahibe y La Romana con precio cerrado por vehículo y coordinación humana antes de salir. Si quieren turnarse al volante, consúltenlo con el guía.',
    longDescription:
      'El Bayahibe Buggy Doble es la opción recomendada para parejas y amigos que quieren vivir la ruta juntos. Incluye coordinación de recogida o punto de encuentro, instrucciones antes de manejar, ruta rural 4x4 y soporte por WhatsApp. El recorrido puede variar por clima, tráfico local y condiciones del camino, siempre manteniendo una operación segura y organizada.',
    regular: 160,
    promo: 145,
    capacityLabel: 'Piloto + copiloto',
    capacityNumber: 2,
    note: 'Precio total por 2 pasajeros',
    image: '/buggy/bayahibe/new-20260921/buggy-mud.jpg',
    popular: true,
  },
  {
    id: 'bayahibe-buggy-familiar',
    title: 'Bayahibe Buggy Familiar',
    seoTitle: 'Buggy Familiar en Bayahibe La Romana | Hasta 4 Personas',
    seoDescription:
      'Reserva buggy familiar en Bayahibe y La Romana para hasta 4 personas desde 290 USD por vehículo. Ruta off-road con pickup coordinado.',
    destination: 'Bayahibe / La Romana',
    routeLabel: 'Bayahibe, La Romana y Río Chavón',
    durationLabel: '4 horas con traslado',
    subtitle: 'hasta 4 personas',
    hook: 'Una salida 4x4 para disfrutar juntos.',
    description:
      'Opción práctica para familias o grupos pequeños que quieren ir en el mismo buggy. Precio cerrado por las plazas, ruta rural, asistencia local y confirmación antes de la recogida.',
    longDescription:
      'El Bayahibe Buggy Familiar permite que hasta cuatro personas compartan el mismo vehículo durante la experiencia. Es una alternativa conveniente para familias, amigos y grupos pequeños que quieren vivir Bayahibe y La Romana sin separarse. Incluye asistencia del equipo, instrucciones de seguridad, coordinación del pickup y seguimiento por WhatsApp antes y después de la reserva.',
    regular: 320,
    promo: 290,
    capacityLabel: 'Hasta 4 personas',
    capacityNumber: 4,
    note: 'Precio total por las 4 plazas',
    image: '/buggy/bayahibe/new-20260921/family-buggy.jpg',
    popular: false,
  },
];

export const included = [
  'Transporte ida y vuelta desde las zonas incluidas del tour de Punta Cana',
  'Buggy según modalidad elegida',
  'Casco y equipo de seguridad',
  'Guía oficial multilingüe',
  'Degustación de café, cacao y mamajuana',
  'Parada en cenote',
  'Visita a Playa Macao',
  'Asistencia durante la ruta',
];

export const requirements = [
  'El conductor debe ser mayor de 18 años y saber conducir.',
  'Edad mínima para niños acompañantes: 3 años.',
  'No apto para mujeres embarazadas o personas con problemas severos de espalda.',
];

export const bring = [
  'Ropa vieja que se pueda manchar.',
  'Traje de baño y toalla.',
  'Protector solar biodegradable y gafas de sol.',
  'Efectivo opcional para fotos, bebidas o souvenirs.',
];

export const faqs = [
  ['¿El precio es por persona o por vehículo?', 'El precio publicado es por vehículo según la modalidad: individual, doble o familiar.'],
  ['¿Incluye recogida en hotel?', pickupPolicy.es.coverage + " " + pickupPolicy.es.meeting],
  ['¿Visitamos Playa Macao?', 'Sí, la ruta incluye tiempo en Playa Macao y parada para cenote, sujeto a condiciones operativas del día.'],
  ['¿Me voy a ensuciar?', 'Sí. Es una aventura off-road con lodo, caminos rurales y agua. Recomendamos ropa vieja.'],
];

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export function whatsappHref(message: string) {
  return `${whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function availablePickupZones(product: BuggyProduct) {
  const bayahibe = product.destination.includes('Bayahibe');
  return pickupZones.filter(z => !z.label.startsWith('Otra zona') && (bayahibe ? z.label==='Bayahibe / La Romana' : z.label!=='Bayahibe / La Romana'));
}

export function calculateBookingTotal({
  product,
  passengers,
  pickupZone,
  photos,
  privatePickup,
  fleet,
}: {
  product: BuggyProduct;
  passengers: number;
  pickupZone: string;
  photos: boolean;
  privatePickup: boolean;
  fleet?: Record<string, number>;
}) {
  const selectedZone = availablePickupZones(product).find(zone => zone.label===pickupZone);
  if (!selectedZone) throw new Error('Choose a pickup zone served by this tour. Contact us for other areas.');
  if (!Number.isInteger(passengers) || passengers < 1 || passengers > 20) throw new Error('Choose between 1 and 20 travelers.');
  const safePassengers = passengers;
  const choices = bookingFleetProducts(product);
  const rows = fleet ? Object.entries(fleet).map(([id,count]) => {
    const selected = choices.find(p=>p.id===id);
    if (!selected || !Number.isInteger(count) || count<0 || count>20) throw new Error('Invalid buggy quantities.');
    return {product:selected,count};
  }) : [{product,count:Math.max(1,Math.ceil(safePassengers/product.capacityNumber))}];
  const vehicles = rows.reduce((n,r)=>n+r.count,0);
  const capacity = rows.reduce((n,r)=>n+r.count*r.product.capacityNumber,0);
  const baseTotal = fleet ? rows.reduce((n,r)=>n+r.count*r.product.promo,0) : product.offerPerPerson ? (safePassengers === 1 ? 50 : safePassengers * product.offerPerPerson) : vehicles * product.promo;
  const zoneFee = selectedZone.fee;
  const photosFee = photos ? 25 : 0;
  const privatePickupFee = privatePickup ? 30 : 0;

  return {
    passengers: safePassengers,
    vehicles,
    capacity,
    validFleet:vehicles>0 && vehicles<=passengers && capacity>=passengers,
    fleetSummary:rows.filter(r=>r.count).map(r=>`${r.count} × ${r.product.title}`).join(' · '),
    baseTotal,
    zoneFee,
    photosFee,
    privatePickupFee,
    total: baseTotal + zoneFee + photosFee + privatePickupFee,
  };
}

export function bookingFleetProducts(product: BuggyProduct) {
  const puntaCana=['buggy-individual','buggy-doble','buggy-familiar'];
  const bayahibe=['bayahibe-buggy-individual','bayahibe-buggy-doble','bayahibe-buggy-familiar'];
  const ids=puntaCana.includes(product.id)?puntaCana:bayahibe.includes(product.id)?bayahibe:[product.id];
  return products.filter(p=>ids.includes(p.id));
}

export function createBookingReference() {
  return `CB-${Date.now().toString(36).slice(-6).toUpperCase()}`;
}

export const saonaProduct: BuggyProduct = {
 id:'isla-saona-punta-cana', title:'Isla Saona desde Punta Cana', seoTitle:'Isla Saona desde Punta Cana | Caribbean Buggy', seoDescription:'Catamarán, lancha rápida, piscina natural y almuerzo dominicano. Reserva Isla Saona desde Punta Cana con Caribbean Buggy.', destination:'Punta Cana', routeLabel:'Punta Cana · Bayahíbe · Isla Saona', durationLabel:'10–11 horas', subtitle:'Excursión compartida', hook:'Un día en el Caribe', description:'Catamarán, lancha rápida, piscina natural y almuerzo dominicano.', longDescription:'Recogida coordinada en hotel, transporte a Bayahíbe y navegación a Isla Saona. La ruta combina catamarán y lancha rápida, piscina natural y tiempo de playa.', regular:59,promo:59,capacityLabel:'Precio por adulto',capacityNumber:20,note:'US$59 por adulto · US$45 por niño',image:'/saona/saona.jpg',popular:false
};
export function priceSaona(adults: number, children: number) {
 if(!Number.isInteger(adults)||adults<1||!Number.isInteger(children)||children<0||adults+children>20)throw Error('Invalid travelers');
 return {passengers:adults+children,vehicles:0,baseTotal:adults*59+children*45,zoneFee:0,photosFee:0,privatePickupFee:0,total:adults*59+children*45,fleetSummary:`Isla Saona · ${adults} adulto(s) · ${children} niño(s)`};
}
