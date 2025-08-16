import React from 'react';
import { Shield, AlertTriangle, Lock, Eye } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Periksa Teks, Gambar atau URL untuk{' '}
            <span className="text-blue-600">Keamanan</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">
            Deteksi apakah itu penipuan, phishing, atau ancaman potensial lainnya
          </p>
          
          <div className="inline-block bg-blue-100 text-blue-800 px-6 py-3 rounded-full font-semibold mb-12">
            🚀 COBA GRATIS - TANPA PERLU DAFTAR!
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-16">
            <div className="flex-1 max-w-lg">
              <div className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-xl">
                  <div className="flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mx-auto mb-4">
                    <AlertTriangle className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-sm font-medium text-orange-800 bg-orange-100 px-3 py-1 rounded-full inline-block mb-4">
                    PERINGATAN PENIPUAN
                  </div>
                  <p className="text-gray-600">Konten mencurigakan terdeteksi</p>
                </div>
                
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>

            <div className="flex-1 max-w-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <Shield className="w-8 h-8 text-green-600 mx-auto mb-3" />
                  <p className="text-sm font-medium text-gray-800">Analisis Aman</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <Eye className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <p className="text-sm font-medium text-gray-800">Inspeksi Mendalam</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <Lock className="w-8 h-8 text-purple-600 mx-auto mb-3" />
                  <p className="text-sm font-medium text-gray-800">Privasi Terlindungi</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                  <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-yellow-600 font-bold">AI</span>
                  </div>
                  <p className="text-sm font-medium text-gray-800">Bertenaga AI</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;