import React, { useState } from 'react';
import { Key, ExternalLink, CheckCircle, AlertCircle, Copy } from 'lucide-react';

const SetupGuide: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, keyType: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(keyType);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const apiServices = [
    {
      name: 'AI Analysis Service',
      key: 'VITE_GEMINI_API_KEY',
      required: true,
      free: true,
      freeLimit: '15 requests per minute, 1,500 requests per day',
      pricing: 'Free tier available, paid plans from $0.35/1M tokens',
      description: 'Menganalisis teks, gambar, dan URL dengan AI canggih',
      setupUrl: 'https://makersuite.google.com/app/apikey',
      instructions: [
        'Kunjungi AI Studio',
        'Masuk dengan akun Anda',
        'Klik "Get API Key"',
        'Buat API key baru',
        'Salin key dan tambahkan ke file .env'
      ]
    },
    {
      name: 'VirusTotal',
      key: 'VITE_VIRUSTOTAL_API_KEY',
      required: false,
      free: true,
      freeLimit: '4 requests per minute, 500 requests per day',
      pricing: 'Free tier available, premium plans from $10/month',
      description: 'Enhanced URL scanning and malware detection',
      setupUrl: 'https://www.virustotal.com/gui/join-us',
      instructions: [
        'Create a VirusTotal account',
        'Go to your profile settings',
        'Find your API key in the API Key section',
        'Copy the key and add it to your .env file'
      ]
    },
    {
      name: 'Google Safe Browsing',
      key: 'VITE_SAFE_BROWSING_API_KEY',
      required: false,
      free: true,
      freeLimit: '10,000 requests per day',
      pricing: 'Free for most use cases',
      description: 'Google\'s URL safety checking service',
      setupUrl: 'https://console.developers.google.com/',
      instructions: [
        'Go to Google Cloud Console',
        'Create a new project or select existing',
        'Enable Safe Browsing API',
        'Create credentials (API Key)',
        'Copy the key and add it to your .env file'
      ]
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
          <Key className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">API Setup Required</h2>
          <p className="text-gray-600">Configure AI services to enable real-time threat detection</p>
        </div>
      </div>

      <div className="space-y-6">
        {apiServices.map((service) => (
          <div key={service.key} className="border border-gray-200 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${service.required ? 'bg-red-500' : 'bg-yellow-500'}`}></div>
                <div>
                  <strong>🚀 Mulai Cepat (100% Gratis)</strong>
                  <p className="text-sm text-gray-600">{service.description}</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                    service.required 
                      ? 'bg-red-100 text-red-800' 
                      : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {service.required ? 'Required' : 'Optional'}
                    1. Dapatkan API key gratis (hanya 2 menit) <br/>
                    2. Tambahkan ke file .env <br/>
                    3. Mulai deteksi penipuan dengan AI canggih! <br/>
                    <strong>Sempurna untuk penggunaan pribadi dan proyek kecil.</strong>
                  </div>
                </div>
              </div>
              <a
                href={service.setupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
              >
                <span>Get API Key</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="font-medium text-green-800">Free Tier Available</span>
              </div>
              <p className="text-sm text-green-700 mb-1">
                <strong>Free Limits:</strong> {service.freeLimit}
              </p>
              <p className="text-sm text-green-700">
                <strong>Pricing:</strong> {service.pricing}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-4">
              <div className="flex items-center justify-between">
                <code className="text-sm font-mono text-gray-700">{service.key}=your_api_key_here</code>
                <button
                  onClick={() => copyToClipboard(service.key, service.key)}
                  className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-800"
                >
                  {copiedKey === service.key ? (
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
            </div>

            <div className="space-y-2">
              <h4 className="font-medium text-gray-900">Setup Instructions:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
                {service.instructions.map((instruction, index) => (
                  <li key={index}>{instruction}</li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-blue-900">💰 All APIs Start FREE!</h4>
            <p className="text-sm text-blue-700 mt-1">
              All these APIs offer generous free tiers perfect for personal use and testing. 
              Create a <code>.env</code> file in your project root and add your API keys. 
              The application works with fallback analysis if APIs aren't configured, 
              but real AI-powered detection requires at least the Gemini API key (FREE!).
            </p>
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-green-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">🚀 Quick Start (100% Free)</h4>
            <p className="text-sm text-green-700 mt-1">
              1. Get a free Gemini API key (takes 2 minutes) <br/>
              2. Add it to your .env file <br/>
              3. Start detecting scams with real AI power! <br/>
              <strong>Perfect for personal use, testing, and small projects.</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SetupGuide;