import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Shield, Menu, User, LogOut } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import LoginModal from './auth/LoginModal';
import SignupModal from './auth/SignupModal';

const Header: React.FC = () => {
  const { currentUser, logout, isConfigured } = useAuth();
  const location = useLocation();
  const [showLoginModal, setShowLoginModal] = React.useState(false);
  const [showSignupModal, setShowSignupModal] = React.useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to logout:', error);
    }
  };

  const handleLoginClick = () => {
    if (!isConfigured) {
      alert('Firebase belum dikonfigurasi. Silakan setup Firebase untuk menggunakan fitur authentication.');
      return;
    }
    setShowLoginModal(true);
  };

  const handleSignupClick = () => {
    if (!isConfigured) {
      alert('Firebase belum dikonfigurasi. Silakan setup Firebase untuk menggunakan fitur authentication.');
      return;
    }
    setShowSignupModal(true);
  };
  return (
    <>
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <Link to="/" className="flex items-center space-x-3">
                <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">CekiCeki</h1>
                  <p className="text-xs text-gray-500">Perlindungan Bertenaga AI</p>
                </div>
              </Link>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <Link 
                to="/" 
                className={`transition-colors ${
                  location.pathname === '/' 
                    ? 'text-blue-600 font-medium' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Beranda
              </Link>
              {currentUser && (
                <Link 
                  to="/dashboard" 
                  className={`transition-colors ${
                    location.pathname === '/dashboard' 
                      ? 'text-blue-600 font-medium' 
                      : 'text-gray-600 hover:text-blue-600'
                  }`}
                >
                  Dashboard
                </Link>
              )}
              <a 
                href="#fitur" 
                onClick={(e) => {
                  e.preventDefault();
                  const element = document.getElementById('fitur');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
              >
                Fitur
              </a>
              <Link 
                to="/tentang" 
                className={`transition-colors ${
                  location.pathname === '/tentang' 
                    ? 'text-blue-600 font-medium' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Tentang
              </Link>
              <Link 
                to="/kontak" 
                className={`transition-colors ${
                  location.pathname === '/kontak' 
                    ? 'text-blue-600 font-medium' 
                    : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                Kontak
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="hidden md:block text-sm text-gray-700">
                      {currentUser.displayName || currentUser.email}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center space-x-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden md:block">Keluar</span>
                  </button>
                </div>
              ) : (
                <>
                  <button
                    onClick={handleLoginClick}
                    className="hidden md:block px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    Masuk
                  </button>
                  <button
                    onClick={handleSignupClick}
                    className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
                  >
                    Mulai Sekarang
                  </button>
                </>
              )}
              <button className="md:hidden p-2 text-gray-600">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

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

export default Header;