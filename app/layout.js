import "./globals.css";

export const metadata = {
  title: "اسلامی مسائل - Islamic Masail",
  description: "اسلامی سوالات و جوابات - Islamic Questions and Answers. Search Islamic rulings in Urdu and Roman Urdu.",
  keywords: ["Islamic rulings", "masail", "fatwa", "urdu", "اسلامی مسائل", "فتاوی"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ur" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#1B4332" />
      </head>
      <body className="min-h-screen bg-[#FAFAFA]">
        {/* Header */}
        <header className="header-gradient text-white shadow-lg sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <a href="/" className="flex items-center gap-3 no-underline text-white">
                {/* Islamic crescent icon */}
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#1B4332] text-xl font-bold shadow-md">
                  ☪
                </div>
                <div>
                  <h1 className="text-2xl font-bold leading-tight" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
                    اسلامی مسائل
                  </h1>
                  <p className="text-xs text-[#D4AF37] opacity-90">سوالات و جوابات</p>
                </div>
              </a>
              <nav className="flex gap-4 text-sm">
                <a href="/" className="text-white hover:text-[#D4AF37] transition-colors no-underline">
                  🏠 ہوم
                </a>
                <a href="/submit" className="text-white hover:text-[#D4AF37] transition-colors no-underline">
                  ✉️ سوال بھیجیں
                </a>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 py-6">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-[#1B4332] text-white text-center py-6 mt-12">
          <div className="max-w-5xl mx-auto px-4">
            <p className="text-[#D4AF37] text-lg mb-1" style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}>
              اسلامی مسائل
            </p>
            <p className="text-sm opacity-70">
              تمام جوابات معتبر علماء کے فتاوی سے لیے گئے ہیں
            </p>
            <p className="text-xs opacity-50 mt-2">
              © {new Date().getFullYear()} Islamic Masail
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
