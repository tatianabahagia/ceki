import React from 'react';
import { Shield, Brain, Zap, Eye, Lock, Globe, CheckCircle, Star } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI Canggih',
      description: 'Menggunakan teknologi AI terdepan untuk deteksi ancaman dengan akurasi tinggi',
      color: 'bg-purple-100 text-purple-600',
      benefits: ['Akurasi 95%', 'Pembelajaran Real-time', 'Deteksi Pola Canggih']
    },
    {
      icon: Shield,
      title: 'Multi-Format Analysis',
      description: 'Analisis teks, gambar, dan URL dalam satu platform terintegrasi',
      color: 'bg-blue-100 text-blue-600',
      benefits: ['Teks & Email', 'Gambar & Screenshot', 'URL & Website']
    },
    {
      icon: Zap,
      title: 'Real-time Detection',
      description: 'Deteksi ancaman secara instan dengan respons dalam hitungan detik',
      color: 'bg-yellow-100 text-yellow-600',
      benefits: ['Analisis Instan', 'Respons Cepat', 'Pemindaian Real-time']
    },
    {
      icon: Eye,
      title: 'Visual Recognition',
      description: 'Mendeteksi layar login palsu, QR code mencurigakan, dan brand impersonation',
      color: 'bg-green-100 text-green-600',
      benefits: ['Deteksi QR Code', 'Layar Login Palsu', 'Brand Impersonation']
    },
    {
      icon: Lock,
      title: 'Privacy Protected',
      description: 'Data tidak disimpan, semua analisis dilakukan secara real-time',
      color: 'bg-red-100 text-red-600',
      benefits: ['Zero Data Storage', 'Enkripsi End-to-end', 'Privasi Terjamin']
    },
    {
      icon: Globe,
      title: 'Global Threat Database',
      description: 'Terintegrasi dengan VirusTotal dan Google Safe Browsing',
      color: 'bg-indigo-100 text-indigo-600',
      benefits: ['Database Global', 'Update Real-time', 'Threat Intelligence']
    }
  ];

  const stats = [
    { number: '95%', label: 'Tingkat Akurasi', icon: Star },
    { number: '50+', label: 'Pola Ancaman', icon: Shield },
    { number: '24/7', label: 'Perlindungan', icon: Eye },
    { number: '100%', label: 'Gratis', icon: CheckCircle }
  ];

  return (
    <section id="fitur" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Fitur Unggulan CekiCeki
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Teknologi AI terdepan untuk melindungi Anda dari berbagai ancaman digital
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className="w-8 h-8" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 mb-6">{feature.description}</p>
                
                <div className="space-y-3">
                  {feature.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* How It Works */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Cara Kerja CekiCeki
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Proses analisis yang sederhana namun powerful untuk melindungi Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Input Konten</h4>
              <p className="text-gray-600">
                Masukkan teks, upload gambar, atau paste URL yang ingin Anda periksa
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">AI Analysis</h4>
              <p className="text-gray-600">
                AI canggih menganalisis konten menggunakan database ancaman global
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Hasil & Rekomendasi</h4>
              <p className="text-gray-600">
                Dapatkan hasil analisis detail dengan rekomendasi keamanan yang actionable
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Siap Melindungi Diri Anda?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Mulai gunakan CekiCeki sekarang dan rasakan perlindungan AI canggih untuk keamanan digital Anda
            </p>
            <button 
              onClick={() => {
                const element = document.querySelector('main');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Mulai Analisis Gratis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;