import './globals.css';
export const metadata = { title: 'ENGINEERS WORLD', description: 'Global Engineering Network' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt"><body>{children}</body></html>; }
