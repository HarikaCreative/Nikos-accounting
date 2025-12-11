'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <main>
      {/* Hero Section with Souda Bay Image */}
      <section className="relative h-[70vh] min-h-[500px]">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2000')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40" />
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              {t.home.welcome}
            </h1>
            <p className="text-xl md:text-2xl mb-2 text-blue-200">
              {t.home.subtitle}
            </p>
            <p className="text-lg mb-8 text-gray-200 leading-relaxed">
              {t.home.description}
            </p>
            <Link
              href="/services"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              {t.home.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">20+</div>
              <div className="text-slate-600">{language === 'en' ? 'Years Experience' : language === 'el' ? 'Χρόνια Εμπειρίας' : 'År Erfaring'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-slate-600">{language === 'en' ? 'Happy Clients' : language === 'el' ? 'Ικανοποιημένοι Πελάτες' : 'Fornøyde Klienter'}</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-slate-600">{language === 'en' ? 'Professional' : language === 'el' ? 'Επαγγελματίας' : 'Profesjonell'}</div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
