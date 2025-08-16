import React from 'react';
import { CheckCircle, AlertTriangle, XCircle, Shield, Loader2, RotateCcw, Share } from 'lucide-react';
import UpgradePrompt from './UpgradePrompt';
import type { AnalysisResult } from '../App';

interface ResultsProps {
  result: AnalysisResult | null;
  isAnalyzing: boolean;
  onNewScan: () => void;
  showUpgrade?: boolean;
}

const Results: React.FC<ResultsProps> = ({ result, isAnalyzing, onNewScan, showUpgrade = false }) => {
  if (isAnalyzing) {
    return (
      <div className="mt-12 bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Analyzing Content...</h3>
          <p className="text-gray-600 max-w-md mx-auto">
            Our AI is carefully examining your content for potential threats, scams, and security risks.
          </p>
          <div className="mt-6 bg-gray-100 rounded-full h-2 w-64 mx-auto">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  if (!result) return null;

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'aman':
        return {
          icon: CheckCircle,
          bgColor: 'bg-green-100',
          iconColor: 'text-green-600',
          title: 'Konten Aman',
          titleColor: 'text-green-800',
          borderColor: 'border-green-200'
        };
      case 'mencurigakan':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-yellow-100',
          iconColor: 'text-yellow-600',
          title: 'Berpotensi Mencurigakan',
          titleColor: 'text-yellow-800',
          borderColor: 'border-yellow-200'
        };
      case 'berbahaya':
        return {
          icon: XCircle,
          bgColor: 'bg-red-100',
          iconColor: 'text-red-600',
          title: 'Risiko Tinggi Terdeteksi',
          titleColor: 'text-red-800',
          borderColor: 'border-red-200'
        };
      default:
        return {
          icon: Shield,
          bgColor: 'bg-gray-100',
          iconColor: 'text-gray-600',
          title: 'Analisis Selesai',
          titleColor: 'text-gray-800',
          borderColor: 'border-gray-200'
        };
    }
  };

  const statusConfig = getStatusConfig(result.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="mt-12 bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className={`${statusConfig.bgColor} ${statusConfig.borderColor} border-b p-8`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-16 h-16 ${statusConfig.bgColor} rounded-full flex items-center justify-center ring-4 ring-white`}>
              <StatusIcon className={`w-8 h-8 ${statusConfig.iconColor}`} />
            </div>
            <div>
              <h3 className={`text-2xl font-bold ${statusConfig.titleColor}`}>
                {statusConfig.title}
              </h3>
              <p className="text-gray-600 mt-1">
                Kepercayaan: {result.confidence}% | Tipe: {result.analysisType.toUpperCase()}
              </p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={onNewScan}
              className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Scan Baru</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Share className="w-4 h-4" />
              <span>Bagikan</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8">
        {/* Analysis Details */}
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-4">Detail Analisis</h4>
          <p className="text-gray-600 leading-relaxed">{result.details}</p>
        </div>

        {/* Threats and Recommendations Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Threats */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <AlertTriangle className="w-5 h-5 text-orange-500 mr-2" />
              Ancaman yang Teridentifikasi
            </h4>
            <div className="space-y-3">
              {result.threats.map((threat, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg"
                >
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">{threat}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Shield className="w-5 h-5 text-blue-500 mr-2" />
              Rekomendasi
            </h4>
            <div className="space-y-3">
              {result.recommendations.map((recommendation, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg"
                >
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-gray-700">{recommendation}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Level Indicator */}
        <div className="bg-gray-50 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold text-gray-900">Penilaian Risiko</h4>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusConfig.bgColor} ${statusConfig.titleColor}`}>
              {result.status.toUpperCase()}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className={`h-3 rounded-full transition-all duration-1000 ${
                result.status === 'safe' ? 'bg-green-500' :
                result.status === 'suspicious' ? 'bg-yellow-500' : 'bg-red-500'
              }`}
              style={{ width: `${result.confidence}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>Risiko Rendah</span>
            <span>Risiko Sedang</span>
            <span>Risiko Tinggi</span>
          </div>
        </div>
      </div>

      {/* Upgrade Prompt for Free Trial Users */}
      {showUpgrade && result && (
        <UpgradePrompt analysisType={result.analysisType} />
      )}
    </div>
  );
};

export default Results;