import './globals.css'
import { Assistant } from 'next/font/google'

const assistant = Assistant({ subsets: ['hebrew', 'latin'] })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className={assistant.className}>
        <div className="flex min-h-screen bg-gray-50 text-right">
          <aside className="w-64 bg-blue-900 text-white p-6 hidden md:block shrink-0">
            <h1 className="text-2xl font-bold mb-10">לוגיסטיקה - מפקדה</h1>
            <nav className="space-y-4">
              <a href="/" className="block p-3 hover:bg-blue-800 rounded-lg text-lg text-white no-underline hover:bg-blue-800 transition-colors">🏠 דשבורד</a>
              <a href="/issue" className="block p-3 hover:bg-blue-800 rounded-lg text-lg text-white no-underline hover:bg-blue-800 transition-colors">📦 הנפקה חדשה</a>
            </nav>
          </aside>
          <main className="flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  )
}
