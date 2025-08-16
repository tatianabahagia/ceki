import React from 'react';
import { Shield, Users, Globe, Award, Heart, Code, Zap, Target } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Tentang CekiCeki
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Platform deteksi ancaman bertenaga AI yang melindungi pengguna dari penipuan, phishing, dan ancaman keamanan digital lainnya.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Misi Kami</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Menciptakan internet yang lebih aman untuk semua orang dengan menyediakan teknologi AI canggih yang dapat mendeteksi dan mencegah berbagai jenis ancaman digital secara real-time.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <Shield className="w-4 h-4 text-green-600" />
                  </div>
                  <span className="text-gray-700">Perlindungan proaktif terhadap ancaman digital</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Zap className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-gray-700">Teknologi AI terdepan untuk deteksi akurat</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <Globe className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-gray-700">Aksesibilitas global untuk semua pengguna</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8">
              <div className="text-center">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">95%</div>
                    <div className="text-sm text-gray-600">Tingkat Akurasi</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600 mb-2">24/7</div>
                    <div className="text-sm text-gray-600">Perlindungan</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
                    <div className="text-sm text-gray-600">Pola Ancaman</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-orange-600 mb-2">100%</div>
                    <div className="text-sm text-gray-600">Gratis</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deborah Tech Section */}
        <div className="bg-gradient-to-br from-blue-600 to-purple-700 text-white rounded-2xl shadow-xl p-8 mb-12">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <Code className="w-10 h-10 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">Dibuat oleh Deborah Tech</h2>
            <p className="text-blue-100 text-lg max-w-2xl mx-auto">
              AI Software House terdepan dari Indonesia yang berfokus pada pengembangan solusi keamanan digital bertenaga kecerdasan buatan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Spesialisasi AI</h3>
              <p className="text-blue-100">
                Mengembangkan solusi AI canggih untuk keamanan digital dan deteksi ancaman
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Made in Indonesia</h3>
              <p className="text-blue-100">
                Bangga sebagai software house Indonesia yang berkarya untuk dunia
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Inovasi Terdepan</h3>
              <p className="text-blue-100">
                Menghadirkan teknologi terbaru untuk melindungi pengguna digital
              </p>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Mengapa CekiCeki?</h2>
            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🚀 Gratis & Mudah Digunakan</h3>
                <p className="text-gray-600 text-sm">
                  Tidak perlu registrasi, langsung bisa digunakan dengan interface yang intuitif
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🧠 AI Canggih</h3>
                <p className="text-gray-600 text-sm">
                  Menggunakan teknologi AI terdepan untuk deteksi ancaman dengan akurasi tinggi
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🔒 Privasi Terjamin</h3>
                <p className="text-gray-600 text-sm">
                  Data tidak disimpan, semua analisis dilakukan secara real-time
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">🌍 Multi-Format</h3>
                <p className="text-gray-600 text-sm">
                  Mendukung analisis teks, gambar, dan URL dalam satu platform
                </p>
              </div>
            </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-2xl flex items-center justify-center">
              <Heart className="w-8 h-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Dibuat dengan ❤️ untuk Keamanan Digital Indonesia
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            CekiCeki adalah kontribusi Deborah Tech untuk menciptakan ekosistem digital yang lebih aman bagi seluruh masyarakat Indonesia dan dunia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/kontak"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Users className="w-5 h-5 mr-2" />
              Hubungi Deborah Tech
            </a>
            <a
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Shield className="w-5 h-5 mr-2" />
              Coba CekiCeki Sekarang
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;