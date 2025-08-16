import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || '');

export interface ThreatAnalysis {
  status: 'safe' | 'suspicious' | 'dangerous';
  confidence: number;
  threats: string[];
  recommendations: string[];
  details: string;
  analysisType: 'text' | 'image' | 'url';
}

export class AIAnalysisService {
  private model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  async analyzeText(text: string): Promise<ThreatAnalysis> {
    try {
      const prompt = `
        Analyze the following text for potential scams, phishing attempts, or security threats.
        
        Text to analyze: "${text}"
        
        Please provide a JSON response with the following structure:
        {
          "status": "aman" | "mencurigakan" | "berbahaya",
          "confidence": number (0-100),
          "threats": ["daftar ancaman yang teridentifikasi"],
          "recommendations": ["daftar rekomendasi keamanan"],
          "details": "penjelasan detail dari analisis"
        }
        
        Cari tanda-tanda:
        - Upaya phishing
        - Penipuan finansial
        - Taktik rekayasa sosial
        - Manipulasi urgensi
        - Link atau permintaan mencurigakan
        - Upaya pencurian identitas
        - Penipuan cryptocurrency
        - Penipuan percintaan
        - Penipuan dukungan teknis
        
        Berikan respons dalam format JSON yang valid dengan teks bahasa Indonesia.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const analysisText = response.text();
      
      try {
        const analysis = JSON.parse(analysisText);
        return {
          ...analysis,
          analysisType: 'text' as const
        };
      } catch (parseError) {
        // Fallback if JSON parsing fails
        return this.createFallbackAnalysis(text, 'text');
      }
    } catch (error) {
      console.error('AI Analysis Error:', error);
      return this.createFallbackAnalysis(text, 'text');
    }
  }

  async analyzeImage(imageFile: File): Promise<ThreatAnalysis> {
    try {
      // Convert image to base64
      const imageBase64 = await this.fileToBase64(imageFile);
      
      const prompt = `
        Analyze this image for potential scams, phishing attempts, or security threats.
        
        Look for:
        - Fake login screens
        - Phishing websites
        - Suspicious QR codes
        - Fake security warnings
        - Fraudulent payment screens
        - Impersonation of legitimate brands
        - Social engineering tactics
        - Suspicious contact information
        
        Please provide a JSON response with the following structure:
        {
          "status": "aman" | "mencurigakan" | "berbahaya",
          "confidence": number (0-100),
          "threats": ["daftar ancaman yang teridentifikasi"],
          "recommendations": ["daftar rekomendasi keamanan"],
          "details": "penjelasan detail tentang apa yang terlihat dan kekhawatiran"
        }
        
        Berikan respons dalam format JSON yang valid dengan teks bahasa Indonesia.
      `;

      const imagePart = {
        inlineData: {
          data: imageBase64.split(',')[1],
          mimeType: imageFile.type
        }
      };

      const result = await this.model.generateContent([prompt, imagePart]);
      const response = await result.response;
      const analysisText = response.text();
      
      try {
        const analysis = JSON.parse(analysisText);
        return {
          ...analysis,
          analysisType: 'image' as const
        };
      } catch (parseError) {
        return this.createFallbackAnalysis(imageFile.name, 'image');
      }
    } catch (error) {
      console.error('Image Analysis Error:', error);
      return this.createFallbackAnalysis(imageFile.name, 'image');
    }
  }

  async analyzeURL(url: string): Promise<ThreatAnalysis> {
    try {
      // First, analyze the URL structure
      const urlAnalysis = await this.analyzeURLStructure(url);
      
      // Then get AI analysis
      const prompt = `
        Analyze the following URL for potential security threats, phishing, or scams:
        
        URL: "${url}"
        
        Consider:
        - Domain reputation
        - URL structure and patterns
        - Suspicious parameters
        - Typosquatting
        - Shortened URLs
        - Suspicious TLDs
        - Phishing indicators
        
        Please provide a JSON response with the following structure:
        {
          "status": "aman" | "mencurigakan" | "berbahaya",
          "confidence": number (0-100),
          "threats": ["daftar ancaman yang teridentifikasi"],
          "recommendations": ["daftar rekomendasi keamanan"],
          "details": "penjelasan detail dari analisis URL"
        }
        
        Berikan respons dalam format JSON yang valid dengan teks bahasa Indonesia.
      `;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const analysisText = response.text();
      
      try {
        const aiAnalysis = JSON.parse(analysisText);
        
        // Combine AI analysis with URL structure analysis
        const combinedAnalysis = this.combineAnalyses(aiAnalysis, urlAnalysis);
        
        return {
          ...combinedAnalysis,
          analysisType: 'url' as const
        };
      } catch (parseError) {
        return urlAnalysis;
      }
    } catch (error) {
      console.error('URL Analysis Error:', error);
      return this.createFallbackAnalysis(url, 'url');
    }
  }

  private async analyzeURLStructure(url: string): Promise<ThreatAnalysis> {
    const suspiciousPatterns = [
      /bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly/i, // URL shorteners
      /[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/, // IP addresses
      /[a-z0-9]+-[a-z0-9]+-[a-z0-9]+\.(tk|ml|ga|cf)/i, // Suspicious TLDs
      /paypal|amazon|microsoft|google|apple/i, // Brand impersonation
    ];

    const dangerousPatterns = [
      /login|signin|verify|account|security|update/i,
      /urgent|suspended|expire|immediate/i,
      /click|download|install/i,
    ];

    let suspiciousCount = 0;
    let dangerousCount = 0;
    const threats: string[] = [];
    const recommendations: string[] = [];

    // Check for suspicious patterns
    suspiciousPatterns.forEach(pattern => {
      if (pattern.test(url)) {
        suspiciousCount++;
        if (pattern.source.includes('bit.ly')) {
          threats.push('Terdeteksi penyingkat URL - tujuan tidak jelas');
        }
        if (pattern.source.includes('[0-9]')) {
          threats.push('Alamat IP langsung alih-alih nama domain');
        }
      }
    });

    dangerousPatterns.forEach(pattern => {
      if (pattern.test(url)) {
        dangerousCount++;
        threats.push('Kata kunci mencurigakan dalam struktur URL');
      }
    });

    let status: 'aman' | 'mencurigakan' | 'berbahaya' = 'aman';
    let confidence = 85;

    if (dangerousCount > 0 || suspiciousCount > 2) {
      status = 'berbahaya';
      confidence = 90;
      recommendations.push('Jangan kunjungi URL ini');
      recommendations.push('Laporkan sebagai potensi phishing');
    } else if (suspiciousCount > 0) {
      status = 'mencurigakan';
      confidence = 75;
      recommendations.push('Berhati-hati saat mengunjungi');
      recommendations.push('Verifikasi URL melalui saluran resmi');
    } else {
      threats.push('Tidak ada ancaman struktur URL yang jelas terdeteksi');
      recommendations.push('Struktur URL tampak normal');
      recommendations.push('Tetap verifikasi legitimasi situs');
    }

    return {
      status,
      confidence,
      threats,
      recommendations,
      details: `Analisis struktur URL selesai. Memeriksa ${suspiciousPatterns.length + dangerousPatterns.length} pola ancaman yang dikenal.`,
      analysisType: 'url'
    };
  }

  private combineAnalyses(aiAnalysis: any, structureAnalysis: any): any {
    const maxStatus = (a: string, b: string) => {
      const priority = { 'berbahaya': 3, 'mencurigakan': 2, 'aman': 1 };
      return priority[a as keyof typeof priority] > priority[b as keyof typeof priority] ? a : b;
    };

    return {
      status: maxStatus(aiAnalysis.status, structureAnalysis.status),
      confidence: Math.max(aiAnalysis.confidence, structureAnalysis.confidence),
      threats: [...new Set([...aiAnalysis.threats, ...structureAnalysis.threats])],
      recommendations: [...new Set([...aiAnalysis.recommendations, ...structureAnalysis.recommendations])],
      details: `${aiAnalysis.details} ${structureAnalysis.details}`,
      analysisType: 'url'
    };
  }

  private async fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  }

  private createFallbackAnalysis(content: string, type: 'text' | 'image' | 'url'): ThreatAnalysis {
    // Enhanced fallback analysis with pattern matching
    const suspiciousKeywords = [
      'urgent', 'limited time', 'act now', 'click here', 'free money',
      'winner', 'congratulations', 'verify account', 'suspended',
      'bitcoin', 'cryptocurrency', 'investment opportunity',
      'prince', 'lottery', 'inheritance', 'tax refund'
    ];

    const dangerousKeywords = [
      'password', 'ssn', 'social security', 'credit card',
      'bank account', 'routing number', 'paypal', 'login',
      'verify identity', 'confirm account', 'download attachment'
    ];

    const lowerContent = content.toLowerCase();
    const suspiciousCount = suspiciousKeywords.filter(keyword => 
      lowerContent.includes(keyword)).length;
    const dangerousCount = dangerousKeywords.filter(keyword => 
      lowerContent.includes(keyword)).length;

    let status: 'aman' | 'mencurigakan' | 'berbahaya' = 'aman';
    let confidence = 80;
    let threats: string[] = [];
    let recommendations: string[] = [];

    if (dangerousCount > 0) {
      status = 'berbahaya';
      confidence = 85 + dangerousCount * 5;
      threats = [
        'Terdeteksi potensi upaya phishing',
        'Permintaan informasi sensitif',
        'Pola konten berisiko tinggi teridentifikasi'
      ];
      recommendations = [
        'Jangan berikan informasi pribadi apapun',
        'Laporkan konten ini ke otoritas terkait',
        'Blokir pengirim jika diterima via email/pesan'
      ];
    } else if (suspiciousCount > 1) {
      status = 'mencurigakan';
      confidence = 70 + suspiciousCount * 8;
      threats = [
        'Terdeteksi pola bahasa penipuan umum',
        'Taktik urgensi teridentifikasi',
        'Potensi upaya rekayasa sosial'
      ];
      recommendations = [
        'Berhati-hati secara ekstrem',
        'Verifikasi informasi melalui saluran resmi',
        'Jangan klik link atau unduh lampiran apapun'
      ];
    } else {
      threats = ['Tidak ada ancaman langsung terdeteksi'];
      recommendations = [
        'Konten tampak aman berdasarkan analisis pola',
        'Selalu waspada saat online',
        'Terus verifikasi komunikasi yang mencurigakan'
      ];
    }

    return {
      status,
      confidence: Math.min(confidence, 95),
      threats,
      recommendations,
      details: `Analisis cadangan selesai menggunakan pengenalan pola. Menganalisis ${content.length} karakter untuk ${suspiciousKeywords.length + dangerousKeywords.length} indikator ancaman yang dikenal.`,
      analysisType: type
    };
  }
}

export const aiAnalysisService = new AIAnalysisService();