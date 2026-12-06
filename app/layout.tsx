import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ENGINEERS WORLD GLOBAL',
  description:
    'A Global Engineering Network connecting engineers, students, researchers and companies worldwide.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
