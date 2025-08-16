import React, { useState } from 'react';
import { Key, ExternalLink, CheckCircle, AlertCircle, Copy, Database, Shield } from 'lucide-react';

const FirebaseSetupGuide: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, keyType: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyType);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
          <Database className="w-6 h-6 text-orange-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Setup Firebase Authentication</h2>
          <p className="text-gray-600">Konfigurasi Firebase untuk menggunakan fitur login dan signup</p>
        </div>
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-orange-900">Firebase Belum Dikonfigurasi</h4>
            <p className="text-sm text-orange-700 mt-1">
              Untuk menggunakan fitur login dan signup, Anda perlu setup Firebase Authentication terlebih dahulu.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="border border-gray-200 rounded-lg p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Firebase Authentication</h3>
                <p className="text-sm text-gray-600">Platform authentication Google yang powerful dan aman</p>
                <div className="flex items-center space-x-2 mt-2">
                  <span className="inline-block px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                    Required
                  </span>
                  <span className="inline-block px-2 py-1 text-xs rounded-full bg-green-100 text-green-800">
                    FREE TIER
                  </span>
                </div>
              </div>
            </div>
            <a
              href="https://console.firebase.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
            >
              <span>Firebase Console</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="font-medium text-green-800">100% Gratis untuk Memulai</span>
            </div>
            <p className="text-sm text-green-700 mb-1">
              <strong>Free Limits:</strong> 10,000 verifikasi telepon/bulan, unlimited email/password
            </p>
            <p className="text-sm text-green-700">
              <strong>Features:</strong> Email/Password, Google OAuth, Password Reset, User Management
            </p>
          </div>

          <div className="space-y-2 mb-4">
            <h4 className="font-medium text-gray-900">Langkah Setup Firebase:</h4>
            <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
              <li>Buka <a href="https://console.firebase.google.com/" target="_blank" className="text-blue-600 hover:underline">Firebase Console</a></li>
              <li>Klik "Create a project" atau "Add project"</li>
              <li>Masukkan nama project (contoh: "cekiceki-auth")</li>
              <li>Disable Google Analytics (opsional untuk project ini)</li>
              <li>Klik "Create project"</li>
              <li>Di dashboard, klik "Web" icon (&lt;/&gt;) untuk add web app</li>
              <li>Masukkan app nickname (contoh: "CekiCeki Web")</li>
              <li>Centang "Also set up Firebase Hosting" (opsional)</li>
              <li>Klik "Register app"</li>
              <li>Copy konfigurasi Firebase yang muncul</li>
              <li>Di sidebar, pilih "Authentication" → "Get started"</li>
              <li>Di tab "Sign-in method", enable "Email/Password" dan "Google"</li>
              <li>Untuk Google OAuth, masukkan support email</li>
            </ol>
          </div>

          <div className="bg-gray-50 rounded-lg p-4 mb-4">
            <h4 className="font-medium text-gray-900 mb-3">Tambahkan ke file .env:</h4>
            <div className="space-y-2">
              {[
                'VITE_FIREBASE_API_KEY',
                'VITE_FIREBASE_AUTH_DOMAIN', 
                'VITE_FIREBASE_PROJECT_ID',
                'VITE_FIREBASE_STORAGE_BUCKET',
                'VITE_FIREBASE_MESSAGING_SENDER_ID',
                'VITE_FIREBASE_APP_ID'
              ].map((key) => (
                <div key={key} className="flex items-center justify-between bg-white p-2 rounded border">
                  <code className="text-sm font-mono text-gray-700">{key}=your_value_here</code>
                  <button
                    onClick={() => copyToClipboard(key, key)}
                    className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800"
                  >
                    {copiedKey === key ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-blue-900">Keamanan & Privacy</h4>
                <p className="text-sm text-blue-700 mt-1">
                  Firebase Authentication menggunakan industry-standard security practices. 
                  Data user terenkripsi dan tersimpan aman di Google Cloud Platform.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-green-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">🚀 Setelah Setup Selesai</h4>
            <p className="text-sm text-green-700 mt-1">
              1. Restart development server (npm run dev) <br/>
              2. Fitur login/signup akan otomatis aktif <br/>
              3. User bisa daftar dengan email/password atau Google <br/>
              4. Data user tersimpan aman di Firebase
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirebaseSetupGuide;