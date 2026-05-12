import './globals.css';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'ManejAR — Bot WhatsApp para escuelas de manejo AMBA',
  description: 'Cotiza paquetes, agenda clases, cobra sena por MercadoPago y recuerda el examen practico. Bot WhatsApp B2B para escuelas de manejo en AMBA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
