import './globals.css';

export const metadata = {
  title: "DARREN'S REALM — TH3SISYPHUS | Game AI & Full-Stack Portfolio",
  description:
    'Interactive 3D Anime Pixel gallery of Yehezkiel Darren Putra Wardoyo (th3Sisyphus) — Game AI Engineer & Full-Stack Developer.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=JetBrains+Mono:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&family=Silkscreen:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-bone font-mono antialiased overflow-x-hidden selection:bg-crimson/40 selection:text-bone">
        {children}
      </body>
    </html>
  );
}
