export interface Empleado {
  id: string;
  nombre: string;
  rol: 'duena' | 'disenadora' | 'mensajero';
  zonas?: string[];
}

export interface Producto {
  id: string;
  nombre: string;
  tipo: 'ramo' | 'arreglo' | 'planta' | 'box-regalo' | 'corona';
  precio: number;
  descripcion: string;
}

export interface Tenant {
  id: string;
  nombre: string;
  zona: string;
  direccion: string;
  telefono: string;
  horarios: string;
  empleados: Empleado[];
  productos: Producto[];
  politicaSenya: string;
  formasDePago: string;
  zonasCubiertas: string[];
  costoEnvio: string;
}

export const DEMO_TENANT: Tenant = {
  id: 'la-camelia',
  nombre: 'Floreria La Camelia',
  zona: 'Palermo Soho, CABA',
  direccion: 'Honduras 5402, Palermo, CABA',
  telefono: '+5491148882323',
  horarios: 'Lun a Sab 09:00-20:00, Dom 10:00-14:00',
  empleados: [
    { id: 'carla', nombre: 'Carla', rol: 'duena' },
    { id: 'sofi', nombre: 'Sofi', rol: 'disenadora' },
    { id: 'diego', nombre: 'Diego', rol: 'mensajero', zonas: ['Palermo', 'Recoleta', 'Villa Crespo', 'Belgrano'] },
    { id: 'maxi', nombre: 'Maxi', rol: 'mensajero', zonas: ['Nunez', 'Colegiales', 'Vicente Lopez', 'Olivos'] },
  ],
  productos: [
    { id: 'ramo-rosas-12', nombre: 'Ramo Clasico 12 Rosas Rojas', tipo: 'ramo', precio: 28000, descripcion: '12 rosas rojas de tallo largo + verde y papel craft' },
    { id: 'ramo-estacion', nombre: 'Ramo Estacion Mix', tipo: 'ramo', precio: 22000, descripcion: 'Mix de flores de temporada (lisianthus, alstroemeria, gypso)' },
    { id: 'bouquet-peonias', nombre: 'Bouquet Premium Peonias', tipo: 'ramo', precio: 48000, descripcion: '8 peonias importadas + follaje fino (segun disponibilidad)' },
    { id: 'arreglo-florero', nombre: 'Arreglo en Florero Vidrio', tipo: 'arreglo', precio: 38000, descripcion: 'Arreglo en florero de vidrio (queda el florero) - flores variadas' },
    { id: 'box-rosas-bombones', nombre: 'Caja Sorpresa Rosas + Bombones', tipo: 'box-regalo', precio: 35000, descripcion: 'Caja redonda con rosas preservadas + 12 bombones artesanales' },
    { id: 'planta-suculenta', nombre: 'Suculenta en Maceta Decorativa', tipo: 'planta', precio: 12000, descripcion: 'Suculenta variada en maceta de ceramica chica' },
    { id: 'orquidea-phalaen', nombre: 'Orquidea Phalaenopsis', tipo: 'planta', precio: 32000, descripcion: 'Orquidea blanca o lila en maceta decorativa' },
    { id: 'corona-funebre', nombre: 'Corona Funebre Standard', tipo: 'corona', precio: 65000, descripcion: 'Corona con cinta personalizada - entrega en sala velatoria CABA/GBA Norte' },
  ],
  politicaSenya: 'Reserva con sena del 50% via MercadoPago (link automatico). Pedido mismo dia si confirmas antes de las 14:00. Cancelar con menos de 4hs pierde la sena.',
  formasDePago: 'Transferencia, MercadoPago, efectivo contra entrega, debito/credito (3 cuotas sin interes con tarjetas seleccionadas).',
  zonasCubiertas: ['Palermo', 'Recoleta', 'Belgrano', 'Villa Crespo', 'Caballito', 'Nunez', 'Colegiales', 'Vicente Lopez', 'Olivos', 'La Lucila'],
  costoEnvio: 'Envio gratis en CABA Norte para pedidos >= ARS 25.000. GBA Norte ARS 5.000. Resto de CABA ARS 2.500.',
};
