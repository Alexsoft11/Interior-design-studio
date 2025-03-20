import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from "@/components/ui/sonner";

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Interior Design Studio',
  description: 'Transform your space with our professional interior design services',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="fixed w-full z-50 bg-white bg-opacity-90 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between h-20">
              <div className="text-2xl font-bold">Design Studio</div>
              <div className="hidden md:flex space-x-8">
                <a href="/" className="hover:text-primary transition-colors">Главная</a>
                <a href="/portfolio" className="hover:text-primary transition-colors">Портфолио</a>
                <a href="/blog" className="hover:text-primary transition-colors">Блог</a>
                <a href="/booking" className="hover:text-primary transition-colors">Консультация</a>
                <a href="/contact" className="hover:text-primary transition-colors">Контакты</a>
              </div>
            </div>
          </div>
        </nav>
        {children}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-xl font-bold mb-4">Design Studio</h3>
                <p className="text-gray-400">Создаем красивые пространства, которые вдохновляют.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Услуги</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Жилые помещения</li>
                  <li>Коммерческие помещения</li>
                  <li>Консультации</li>
                  <li>Планировка пространства</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Контакты</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>info@designstudio.com</li>
                  <li>+7 (999) 123-4567</li>
                  <li>ул. Дизайнерская, 123</li>
                  <li>Москва, Россия</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Социальные сети</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Instagram</li>
                  <li>Pinterest</li>
                  <li>LinkedIn</li>
                  <li>Houzz</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
              <p>&copy; 2025 Design Studio. Все права защищены.</p>
            </div>
          </div>
        </footer>
        <Toaster />
      </body>
    </html>
  );
}