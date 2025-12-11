'use client';

import { useLanguage } from '@/lib/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLanguage('en')}
        className={`transition-opacity hover:opacity-100 ${
          language === 'en' ? 'opacity-100' : 'opacity-50'
        }`}
        title="English"
      >
        <span className="text-2xl">🇬🇧</span>
      </button>
      <button
        onClick={() => setLanguage('el')}
        className={`transition-opacity hover:opacity-100 ${
          language === 'el' ? 'opacity-100' : 'opacity-50'
        }`}
        title="Ελληνικά"
      >
        <span className="text-2xl">🇬🇷</span>
      </button>
      <button
        onClick={() => setLanguage('no')}
        className={`transition-opacity hover:opacity-100 ${
          language === 'no' ? 'opacity-100' : 'opacity-50'
        }`}
        title="Norsk"
      >
        <span className="text-2xl">🇳🇴</span>
      </button>
    </div>
  );
}
