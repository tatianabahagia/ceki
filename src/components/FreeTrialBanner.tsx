import React from 'react';
import { Zap, Shield, CheckCircle } from 'lucide-react';
import { trialLimitService } from '../services/trialLimitService';
import { useAuth } from '../contexts/AuthContext';

const FreeTrialBanner: React.FC = () => {
  const { currentUser } = useAuth();
  const trialInfo = trialLimitService.getTrialInfo();
  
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

  // Show trial limit info for non-registered users
  if (!currentUser && trialInfo.used > 0) {
    return (
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-4 px-6 rounded-2xl mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold">⚡ Percobaan Gratis: {trialInfo.remaining}/{trialInfo.total}</h3>
              <p className="text-orange-100">
                {trialInfo.remaining > 0 
                  ? `Sisa ${trialInfo.remaining} kali analisis gratis • Daftar untuk unlimited!`
                  : 'Batas percobaan tercapai • Daftar sekarang untuk melanjutkan!'
                }
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center">
            <div className="text-right">
              <div className="text-sm text-orange-100">Progress</div>
              <div className="w-24 bg-white/20 rounded-full h-2 mt-1">
                <div 
                  className="bg-white h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(trialInfo.used / trialInfo.total) * 100}%` }}
                ></div>
              </div>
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
            <p className="text-green-100">3 kali percobaan gratis • Analisis instan • Deteksi ancaman canggih</p>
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
        <div className="mt-3 text-center">
          <p className="text-sm text-yellow-200">
            💡 <strong>Daftar gratis</strong> untuk analisis unlimited dan fitur premium!
          </p>
        </div>
      </div>
    </div>
  );
};

export default FreeTrialBanner;