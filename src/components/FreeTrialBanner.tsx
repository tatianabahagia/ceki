import React from 'react';
import { Zap, Shield, CheckCircle } from 'lucide-react';

const FreeTrialBanner: React.FC = () => {
  const hasRealAPI = import.meta.env.VITE_GEMINI_API_KEY && 
                     import.meta.env.VITE_GEMINI_API_KEY !== 'your_gemini_api_key_here';

  if (hasRealAPI) {
    return (
      <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white py-4 px-6 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">🎉 Coba CekiCeki GRATIS!</h3>
              <p className="text-green-100">Deteksi ancaman real-time • Analisis AI canggih • Keamanan tingkat lanjut</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-200" />
              <span className="text-sm">AI Canggih</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-200" />
              <span className="text-sm">VirusTotal</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-5 h-5 text-green-200" />
              <span className="text-sm">Pemindaian Real-time</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white py-4 px-6 rounded-2xl mb-8 shadow-lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold">🎉 Coba CekiCeki GRATIS!</h3>
            <p className="text-green-100">Tanpa perlu daftar • Analisis instan • Deteksi ancaman canggih</p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-200" />
            <span className="text-sm">Analisis Teks</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-200" />
            <span className="text-sm">Pemindaian URL</span>
          </div>
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-200" />
            <span className="text-sm">Pemeriksaan Gambar</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-white/10 rounded-lg">
        <div className="flex items-center space-x-2 mb-2">
          <Shield className="w-5 h-5 text-yellow-200" />
          <span className="font-semibold text-yellow-200">Fitur Uji Coba Gratis:</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <strong>✨ Pengenalan Pola Canggih</strong>
            <p className="text-green-100">Mendeteksi 50+ pola penipuan</p>
          </div>
          <div>
            <strong>🔍 Analisis Multi-Format</strong>
            <p className="text-green-100">Teks, URL, dan analisis gambar dasar</p>
          </div>
          <div>
            <strong>📊 Laporan Detail</strong>
            <p className="text-green-100">Penilaian ancaman dengan rekomendasi</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FreeTrialBanner;