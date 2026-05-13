import './globals.css';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'FloreAR — Bot WhatsApp para florerias AMBA',
  description: 'Toma pedidos, cobra sena por MercadoPago, coordina entrega y te avisa los cumples de tus clientes recurrentes. Bot WhatsApp B2B para florerias en AMBA.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
