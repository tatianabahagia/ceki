import React, { useState } from 'react';
import { X, Shield, Star, CheckCircle, AlertTriangle, Users } from 'lucide-react';
import { trialLimitService } from '../services/trialLimitService';
import { useAuth } from '../contexts/AuthContext';
import LoginModal from './auth/LoginModal';
import SignupModal from './auth/SignupModal';

interface TrialLimitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TrialLimitModal: React.FC<TrialLimitModalProps> = ({ isOpen, onClose }) => {
  const { isConfigured } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSignupModal, setShowSignupModal] = useState(false);
  
  if (!isOpen) return null;

  const trialInfo = trialLimitService.getTrialInfo();

  const handleSignupClick = () => {
    if (!isConfigured) {
      alert('Firebase belum dikonfigurasi. Silakan setup Firebase untuk menggunakan fitur authentication.');
      return;
    }
    onClose();
    setShowSignupModal(true);
  };

  const handleLoginClick = () => {
    if (!isConfigured) {
      alert('Firebase belum dikonfigurasi. Silakan setup Firebase untuk menggunakan fitur authentication.');
      return;
    }
    onClose();
    setShowLoginModal(true);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Batas Percobaan Tercapai</h2>
                  <p className="text-sm text-gray-600">Maksimal 3 kali analisis gratis</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Trial Usage Stats */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">Penggunaan Percobaan</span>
                <span className="text-sm text-gray-600">{trialInfo.used}/{trialInfo.total}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(trialInfo.used / trialInfo.total) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Anda telah menggunakan semua {trialInfo.total} percobaan gratis
              </p>
            </div>

            {/* Benefits of Registration */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                🚀 Daftar Sekarang & Dapatkan:
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Analisis unlimited tanpa batas</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Riwayat analisis tersimpan</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Dashboard pribadi</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">Export hasil analisis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Star className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                  <span className="text-gray-700">Akses fitur premium (segera)</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleSignupClick}
                className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Users className="w-5 h-5" />
                <span>Daftar Gratis Sekarang</span>
              </button>
              
              <button
                onClick={handleLoginClick}
                className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Sudah Punya Akun? Masuk
              </button>
            </div>

            {/* Additional Info */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <div className="flex items-start space-x-3">
                <Shield className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-blue-900">100% Gratis & Aman</h4>
                  <p className="text-sm text-blue-700 mt-1">
                    Pendaftaran gratis selamanya. Data Anda aman dan tidak akan dibagikan ke pihak ketiga.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Login and Signup Modals */}
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onSwitchToSignup={() => {
          setShowLoginModal(false);
          setShowSignupModal(true);
        }}
      />

      <SignupModal
        isOpen={showSignupModal}
        onClose={() => setShowSignupModal(false)}
        onSwitchToLogin={() => {
          setShowSignupModal(false);
          setShowLoginModal(true);
        }}
      />
    </>
  );
};

export default TrialLimitModal;