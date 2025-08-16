import React from 'react';
import { Shield, Heart, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">CekiCeki</h3>
                <p className="text-sm text-gray-400">Perlindungan Bertenaga AI</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Melindungi pengguna di seluruh dunia dari penipuan, phishing, dan ancaman online menggunakan teknologi AI canggih.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Produk</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Fitur</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Harga</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">API</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Perusahaan</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Sumber Daya</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Dokumentasi</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Panduan Keamanan</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Dukungan</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Perusahaan</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Tentang</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Karir</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Privasi</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">Syarat</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-gray-400">
              <span>© 2024 CekiCeki. Semua hak dilindungi.</span>
              <span className="flex items-center space-x-1">
                <span>Dibuat dengan</span>
                <Heart className="w-4 h-4 text-red-500" />
                <span>untuk keamanan</span>
              </span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center space-x-1">
                <span>Laporkan Positif Palsu</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Status</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;