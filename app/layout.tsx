import "./global.css";
import { Navbar } from "./components/nav";
import MatrixRain from "./components/MatrixRain";

export const metadata = {
  title: 'Filipe Balan | Desenvolvedor Backend',
  description: 'Portfólio de Engenharia de Software focada em Java, Spring Boot, Node.js e APIs RESTful.',
  openGraph: {
    title: 'Filipe Balan | Backend Developer',
    description: 'Transformando regras de negócio em soluções seguras. Foco em arquitetura limpa e resiliência.',
    url: 'https://filipe-portfolio-matrix-cac5.vercel.app', 
    siteName: 'Filipe Balan',
    locale: 'pt_BR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased bg-black text-[#00FF41] min-h-screen flex flex-col font-mono selection:bg-[#00FF41] selection:text-black">
        
        {/* A chuva digital renderizada na camada mais profunda (z-0) */}
        <MatrixRain />
        
        {/* O menu de navegação global que você personalizou */}
        <Navbar />

        {/* O container que vai renderizar todas as suas páginas (page.tsx) acima da chuva */}
        <main className="flex-auto relative z-10 w-full">
          {children}
        </main>

      </body>
    </html>
  );
}