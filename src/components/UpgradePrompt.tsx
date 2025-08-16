import React from 'react';
import { Sparkles, Brain, Shield, Zap } from 'lucide-react';

interface UpgradePromptProps {
  analysisType: 'text' | 'image' | 'url';
}

const UpgradePrompt: React.FC<UpgradePromptProps> = ({ analysisType }) => {
  const getUpgradeMessage = () => {
    switch (analysisType) {
      case 'image':
        return {
          title: '🔍 Want Deeper Image Analysis?',
          description: 'Get AI-powered visual recognition that can detect fake login screens, fraudulent payment pages, and suspicious QR codes with 95% accuracy.',
          features: ['AI Vision Recognition', 'QR Code Analysis', 'Brand Impersonation Detection', 'Screenshot Verification']
        };
      case 'url':
        return {
          title: '🛡️ Enhanced URL Protection Available',
          description: 'Upgrade to real-time scanning with VirusTotal and Google Safe Browsing for comprehensive malware and phishing detection.',
          features: ['Real-time Malware Scanning', 'Phishing Database Check', 'Domain Reputation Analysis', 'Live Threat Intelligence']
        };
      default:
        return {
          title: '🧠 Unlock Full AI Analysis',
          description: 'Get advanced AI-powered analysis with Google Gemini for deeper threat detection and more accurate results.',
          features: ['Advanced AI Analysis', 'Context Understanding', 'Behavioral Pattern Detection', 'Real-time Learning']
        };
    }
  };

  const upgrade = getUpgradeMessage();

  return (
    <div className="mt-6 bg-gradient-to-br from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-6 h-6 text-purple-600" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-gray-900 mb-2">{upgrade.title}</h4>
          <p className="text-gray-600 mb-4">{upgrade.description}</p>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            {upgrade.features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              <Brain className="w-4 h-4" />
              <span>Setup AI APIs (Free!)</span>
            </button>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Shield className="w-4 h-4 text-green-500" />
              <span>Free tier available</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradePrompt;