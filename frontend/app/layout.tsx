import './globals.css';

export const metadata = {
  title: 'ChatHacker Insights',
  description: 'Transforme planilhas em insights com IA'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
