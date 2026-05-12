export interface Instructor {
  id: string;
  nombre: string;
  vehiculos: string[];
  zonas: string[];
}

export interface Paquete {
  id: string;
  nombre: string;
  cantidadClases: number;
  duracionClaseMin: number;
  precio: number;
  vehiculo: 'auto-manual' | 'auto-automatico' | 'moto';
}

export interface Tenant {
  id: string;
  nombre: string;
  zona: string;
  direccion: string;
  telefono: string;
  horarios: string;
  instructores: Instructor[];
  paquetes: Paquete[];
  politicaSenya: string;
  formasDePago: string;
  zonasCubiertas: string[];
  ciudadLicencia: string;
}

export const DEMO_TENANT: Tenant = {
  id: 'escuela-via-libre',
  nombre: 'Escuela de Manejo Via Libre',
  zona: 'Moron / Castelar, GBA Oeste',
  direccion: 'Av. Rivadavia 16320, Moron',
  telefono: '+5491160111222',
  horarios: 'Lun a Sab 07:00-21:00, Dom cerrado',
  instructores: [
    { id: 'caro', nombre: 'Caro', vehiculos: ['auto-manual', 'auto-automatico'], zonas: ['Moron', 'Castelar', 'Ituzaingo'] },
    { id: 'marcelo', nombre: 'Marcelo', vehiculos: ['auto-manual'], zonas: ['Moron', 'Haedo', 'Ramos Mejia'] },
    { id: 'pablo', nombre: 'Pablo', vehiculos: ['moto'], zonas: ['Moron', 'Castelar'] },
    { id: 'sofi', nombre: 'Sofi', vehiculos: ['auto-automatico'], zonas: ['Moron', 'Ituzaingo', 'Castelar'] },
  ],
  paquetes: [
    { id: 'p-auto-5', nombre: 'Paquete Inicial Auto', cantidadClases: 5, duracionClaseMin: 60, precio: 95000, vehiculo: 'auto-manual' },
    { id: 'p-auto-10', nombre: 'Paquete Estandar Auto', cantidadClases: 10, duracionClaseMin: 60, precio: 175000, vehiculo: 'auto-manual' },
    { id: 'p-auto-20', nombre: 'Paquete Completo Auto', cantidadClases: 20, duracionClaseMin: 60, precio: 320000, vehiculo: 'auto-manual' },
    { id: 'p-auto-aut-10', nombre: 'Paquete Auto Automatico 10', cantidadClases: 10, duracionClaseMin: 60, precio: 195000, vehiculo: 'auto-automatico' },
    { id: 'p-moto-5', nombre: 'Paquete Moto 5', cantidadClases: 5, duracionClaseMin: 45, precio: 78000, vehiculo: 'moto' },
    { id: 'p-moto-10', nombre: 'Paquete Moto 10', cantidadClases: 10, duracionClaseMin: 45, precio: 145000, vehiculo: 'moto' },
    { id: 'p-suelta', nombre: 'Clase Suelta Auto', cantidadClases: 1, duracionClaseMin: 60, precio: 22000, vehiculo: 'auto-manual' },
    { id: 'p-acomp', nombre: 'Acompanamiento dia del examen practico', cantidadClases: 1, duracionClaseMin: 90, precio: 45000, vehiculo: 'auto-manual' },
  ],
  politicaSenya: 'Para reservar paquete se pide sena del 30% via MercadoPago, se descuenta del total. Clases sueltas se pagan 100% por anticipado. Cancelar clase con menos de 12hs pierde el credito.',
  formasDePago: 'Transferencia, MercadoPago, efectivo en sede, debito/credito (3 cuotas sin interes).',
  zonasCubiertas: ['Moron', 'Castelar', 'Haedo', 'Ramos Mejia', 'Ituzaingo', 'El Palomar', 'Villa Sarmiento'],
  ciudadLicencia: 'Direccion General de Licencias de Conducir, Moron (Av. Vergara 1530)',
};
