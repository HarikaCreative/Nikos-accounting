'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function Contact() {
  const { language } = useLanguage();
  const t = translations[language];
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    console.log('Form submitted:', formData);
    alert(language === 'en' ? 'Message sent!' : language === 'el' ? 'Το μήνυμα στάλθηκε!' : 'Melding sendt!');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const team = [
    {
      name: language === 'el' ? 'Νίκος Κουρνιδάκης' : 'Nikos Kournidakis',
      role: language === 'en' ? 'Senior Accountant' : language === 'el' ? 'Ανώτερος Λογιστής' : 'Senior Regnskapsfører',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    },
    {
      name: 'Maria Angelaki',
      role: language === 'en' ? 'Tax Specialist' : language === 'el' ? 'Φορολογικός Σύμβουλος' : 'Skatterådgiver',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    },
    {
      name: 'Dimitris Kontakis',
      role: language === 'en' ? 'Financial Consultant' : language === 'el' ? 'Οικονομικός Σύμβουλος' : 'Økonomisk Rådgiver',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    },
  ];

  return (
    <main className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            {t.contact.title}
          </h1>
          <p className="text-xl text-slate-600">
            {t.contact.subtitle}
          </p>
        </div>

        {/* Team Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
            {t.contact.team}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 mx-auto w-32 h-32 rounded-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">
                  {member.name}
                </h3>
                <p className="text-slate-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form and Info */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  {t.contact.form.name}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                  {t.contact.form.email}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                  {t.contact.form.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>
              
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                {t.contact.form.submit}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="bg-slate-50 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              {language === 'en' ? 'Contact Information' : language === 'el' ? 'Πληροφορίες Επικοινωνίας' : 'Kontaktinformasjon'}
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-slate-700 mb-2">
                  {t.contact.info.address}
                </h4>
                <p className="text-slate-600">
                  {t.contact.info.addressLine}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-700 mb-2">
                  {t.contact.info.phone}
                </h4>
                <p className="text-slate-600">+30 28210 12345</p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-700 mb-2">
                  {t.contact.info.email}
                </h4>
                <p className="text-slate-600">kournidakisoffice@yahoo.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
