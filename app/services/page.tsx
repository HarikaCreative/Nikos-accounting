'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function Services() {
  const { language } = useLanguage();
  const t = translations[language];

  const services = [
    {
      title: t.services.bookkeeping.title,
      description: t.services.bookkeeping.description,
      price: t.services.bookkeeping.price,
      icon: '📊',
    },
    {
      title: t.services.tax.title,
      description: t.services.tax.description,
      price: t.services.tax.price,
      icon: '📋',
    },
    {
      title: t.services.payroll.title,
      description: t.services.payroll.description,
      price: t.services.payroll.price,
      icon: '💰',
    },
    {
      title: t.services.consulting.title,
      description: t.services.consulting.description,
      price: t.services.consulting.price,
      icon: '💼',
    },
  ];

  return (
    <main className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            {t.services.title}
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            {t.services.subtitle}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-8"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-slate-800 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                {service.description}
              </p>
              <div className="text-blue-600 font-bold text-xl">
                {service.price}
              </div>
            </div>
          ))}
        </div>

        {/* VAT Notice */}
        <div className="text-center mb-8">
          <p className="text-slate-500 italic">
            * {t.services.vat}
          </p>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            {t.services.contactCta}
          </Link>
        </div>
      </div>
    </main>
  );
}
