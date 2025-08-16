import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  History, 
  Shield, 
  AlertTriangle, 
  XCircle, 
  CheckCircle, 
  Calendar, 
  Type, 
  Image, 
  Link, 
  Trash2,
  Download,
  Filter,
  Search,
  Eye
} from 'lucide-react';

interface AnalysisHistory {
  id: string;
  type: 'text' | 'image' | 'url';
  content: string;
  result: {
    status: 'aman' | 'mencurigakan' | 'berbahaya';
    confidence: number;
    threats: string[];
    recommendations: string[];
    details: string;
  };
  timestamp: Date;
  userId: string;
}

const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [filteredHistory, setFilteredHistory] = useState<AnalysisHistory[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'text' | 'image' | 'url'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'aman' | 'mencurigakan' | 'berbahaya'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisHistory | null>(null);

  // Load history from localStorage (in real app, this would be from Firebase)
  useEffect(() => {
    if (currentUser) {
      const savedHistory = localStorage.getItem(`analysis_history_${currentUser.uid}`);
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory).map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp)
        }));
        setHistory(parsedHistory);
        setFilteredHistory(parsedHistory);
      }
    }
  }, [currentUser]);

  // Filter and search functionality
  useEffect(() => {
    let filtered = history;

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(item => item.type === filterType);
    }

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(item => item.result.status === filterStatus);
    }

    // Search functionality
    if (searchQuery) {
      filtered = filtered.filter(item => 
        item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.result.details.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort by timestamp (newest first)
    filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    setFilteredHistory(filtered);
  }, [history, filterType, filterStatus, searchQuery]);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'aman':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-100',
          label: 'Aman'
        };
      case 'mencurigakan':
        return {
          icon: AlertTriangle,
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-100',
          label: 'Mencurigakan'
        };
      case 'berbahaya':
        return {
          icon: XCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-100',
          label: 'Berbahaya'
        };
      default:
        return {
          icon: Shield,
          color: 'text-gray-600',
          bgColor: 'bg-gray-100',
          label: 'Unknown'
        };
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text':
        return Type;
      case 'image':
        return Image;
      case 'url':
        return Link;
      default:
        return Shield;
    }
  };

  const deleteAnalysis = (id: string) => {
    const updatedHistory = history.filter(item => item.id !== id);
    setHistory(updatedHistory);
    if (currentUser) {
      localStorage.setItem(`analysis_history_${currentUser.uid}`, JSON.stringify(updatedHistory));
    }
  };

  const exportHistory = () => {
    const dataStr = JSON.stringify(history, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `cekiceki_history_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const clearAllHistory = () => {
    if (confirm('Apakah Anda yakin ingin menghapus semua riwayat analisis?')) {
      setHistory([]);
      if (currentUser) {
        localStorage.removeItem(`analysis_history_${currentUser.uid}`);
      }
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('id-ID', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const truncateContent = (content: string, maxLength: number = 100) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  const getStats = () => {
    const total = history.length;
    const safe = history.filter(item => item.result.status === 'aman').length;
    const suspicious = history.filter(item => item.result.status === 'mencurigakan').length;
    const dangerous = history.filter(item => item.result.status === 'berbahaya').length;

    return { total, safe, suspicious, dangerous };
  };

  const stats = getStats();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Login Required</h2>
          <p className="text-gray-600">Please login to view your analysis history.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-1">Riwayat analisis keamanan Anda</p>
            </div>
            <div className="flex space-x-3">
              <button
                onClick={exportHistory}
                disabled={history.length === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Export</span>
              </button>
              <button
                onClick={clearAllHistory}
                disabled={history.length === 0}
                className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <History className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Analisis</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Aman</p>
                <p className="text-2xl font-bold text-gray-900">{stats.safe}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Mencurigakan</p>
                <p className="text-2xl font-bold text-gray-900">{stats.suspicious}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Berbahaya</p>
                <p className="text-2xl font-bold text-gray-900">{stats.dangerous}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari dalam riwayat..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex space-x-4">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Semua Tipe</option>
                <option value="text">Teks</option>
                <option value="image">Gambar</option>
                <option value="url">URL</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">Semua Status</option>
                <option value="aman">Aman</option>
                <option value="mencurigakan">Mencurigakan</option>
                <option value="berbahaya">Berbahaya</option>
              </select>
            </div>
          </div>
        </div>

        {/* History List */}
        <div className="bg-white rounded-xl shadow-sm">
          {filteredHistory.length === 0 ? (
            <div className="p-12 text-center">
              <History className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {history.length === 0 ? 'Belum Ada Riwayat' : 'Tidak Ada Hasil'}
              </h3>
              <p className="text-gray-600">
                {history.length === 0 
                  ? 'Mulai analisis pertama Anda untuk melihat riwayat di sini.'
                  : 'Tidak ada riwayat yang sesuai dengan filter Anda.'
                }
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredHistory.map((analysis) => {
                const statusConfig = getStatusConfig(analysis.result.status);
                const TypeIcon = getTypeIcon(analysis.type);
                const StatusIcon = statusConfig.icon;

                return (
                  <div key={analysis.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                          <TypeIcon className="w-5 h-5 text-gray-600" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3 mb-2">
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.bgColor} ${statusConfig.color}`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {statusConfig.label}
                            </span>
                            <span className="text-sm text-gray-500 capitalize">{analysis.type}</span>
                            <span className="text-sm text-gray-500">{analysis.result.confidence}% confidence</span>
                          </div>
                          
                          <p className="text-gray-900 font-medium mb-1">
                            {truncateContent(analysis.content)}
                          </p>
                          
                          <p className="text-sm text-gray-600 mb-2">
                            {truncateContent(analysis.result.details, 150)}
                          </p>
                          
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{formatDate(analysis.timestamp)}</span>
                            </div>
                            <span>{analysis.result.threats.length} ancaman terdeteksi</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <button
                          onClick={() => setSelectedAnalysis(analysis)}
                          className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteAnalysis(analysis.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedAnalysis && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900">Detail Analisis</h3>
                <button
                  onClick={() => setSelectedAnalysis(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <XCircle className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Konten yang Dianalisis</h4>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-gray-700">{selectedAnalysis.content}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Hasil Analisis</h4>
                  <p className="text-gray-600">{selectedAnalysis.result.details}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Ancaman Terdeteksi</h4>
                  <div className="space-y-2">
                    {selectedAnalysis.result.threats.map((threat, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-orange-50 rounded-lg">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                        <p className="text-gray-700">{threat}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Rekomendasi</h4>
                  <div className="space-y-2">
                    {selectedAnalysis.result.recommendations.map((recommendation, index) => (
                      <div key={index} className="flex items-start space-x-2 p-3 bg-blue-50 rounded-lg">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                        <p className="text-gray-700">{recommendation}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;