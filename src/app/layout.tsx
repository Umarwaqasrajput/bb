import "./globals.css";

export const metadata = {
  title: "JBC Telangana",
  description: "Stylish Next.js Project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>🌟 JBC TELANGANA 🌟</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 JBC Telangana | Designed with 💖</footer>
      </body>
    </html>
  );
}
