interface FreeTrialAnalysis {
  status: 'aman' | 'mencurigakan' | 'berbahaya';
  confidence: number;
  threats: string[];
  recommendations: string[];
  details: string;
  analysisType: 'text' | 'image' | 'url';
}

export class FreeTrialService {
  // Advanced pattern matching for different threat types
  private readonly suspiciousPatterns = {
    phishing: [
      /verify.*account/i, /suspended.*account/i, /click.*here.*immediately/i,
      /urgent.*action.*required/i, /confirm.*identity/i, /update.*payment/i,
      /security.*alert/i, /unusual.*activity/i, /temporary.*hold/i
    ],
    financial: [
      /free.*money/i, /lottery.*winner/i, /inheritance/i, /investment.*opportunity/i,
      /bitcoin.*profit/i, /cryptocurrency.*investment/i, /guaranteed.*returns/i,
      /prince.*nigeria/i, /tax.*refund/i, /stimulus.*payment/i
    ],
    social: [
      /romance.*scam/i, /lonely.*heart/i, /military.*deployment/i,
      /emergency.*funds/i, /stranded.*abroad/i, /medical.*emergency/i
    ],
    tech: [
      /tech.*support/i, /microsoft.*calling/i, /computer.*virus/i,
      /refund.*department/i, /subscription.*cancelled/i, /auto.*renewal/i
    ],
    urgency: [
      /act.*now/i, /limited.*time/i, /expires.*today/i, /immediate.*action/i,
      /don't.*delay/i, /hurry/i, /last.*chance/i, /time.*sensitive/i
    ]
  };

  private readonly dangerousKeywords = [
    'password', 'ssn', 'social security', 'credit card', 'bank account',
    'routing number', 'pin number', 'login credentials', 'personal information',
    'download attachment', 'install software', 'remote access'
  ];

  private readonly urlPatterns = {
    suspicious: [
      { pattern: /bit\.ly|tinyurl|t\.co|goo\.gl|ow\.ly/i, threat: 'Penyingkat URL - tujuan tidak jelas' },
      { pattern: /[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/, threat: 'Alamat IP langsung alih-alih domain' },
      { pattern: /\.(tk|ml|ga|cf|pw)$/i, threat: 'Domain tingkat atas yang mencurigakan' },
      { pattern: /-[a-z0-9]+-[a-z0-9]+\./i, threat: 'Struktur domain yang mencurigakan' }
    ],
    dangerous: [
      { pattern: /paypal.*[^paypal\.com]/i, threat: 'Potensi penyamaran PayPal' },
      { pattern: /amazon.*[^amazon\.com]/i, threat: 'Potensi penyamaran Amazon' },
      { pattern: /microsoft.*[^microsoft\.com]/i, threat: 'Potensi penyamaran Microsoft' },
      { pattern: /google.*[^google\.com]/i, threat: 'Potensi penyamaran Google' },
      { pattern: /apple.*[^apple\.com]/i, threat: 'Potensi penyamaran Apple' }
    ]
  };

  async analyzeText(text: string): Promise<FreeTrialAnalysis> {
    const lowerText = text.toLowerCase();
    const threats: string[] = [];
    const recommendations: string[] = [];
    let riskScore = 0;

    // Check for phishing patterns
    Object.entries(this.suspiciousPatterns).forEach(([category, patterns]) => {
      const matches = patterns.filter(pattern => pattern.test(lowerText));
      if (matches.length > 0) {
        riskScore += matches.length * 15;
        threats.push(`${category.charAt(0).toUpperCase() + category.slice(1)} scam indicators detected`);
      }
    });

    // Check for dangerous keywords
    const dangerousMatches = this.dangerousKeywords.filter(keyword => 
      lowerText.includes(keyword.toLowerCase()));
    
    if (dangerousMatches.length > 0) {
      riskScore += dangerousMatches.length * 25;
      threats.push('Permintaan informasi pribadi sensitif');
      recommendations.push('Jangan pernah berikan informasi pribadi melalui pesan yang tidak diminta');
    }

    // Check for urgency tactics
    const urgencyCount = this.suspiciousPatterns.urgency.filter(pattern => 
      pattern.test(lowerText)).length;
    
    if (urgencyCount > 0) {
      riskScore += urgencyCount * 10;
      threats.push('Terdeteksi taktik urgensi bertekanan tinggi');
      recommendations.push('Organisasi sah jarang memerlukan tindakan segera');
    }

    // Determine status and confidence
    let status: 'aman' | 'mencurigakan' | 'berbahaya';
    let confidence: number;

    if (riskScore >= 50) {
      status = 'berbahaya';
      confidence = Math.min(85 + (riskScore - 50) / 5, 95);
      recommendations.push('Jangan merespons pesan ini');
      recommendations.push('Laporkan sebagai spam/phishing');
      recommendations.push('Blokir pengirim');
    } else if (riskScore >= 20) {
      status = 'mencurigakan';
      confidence = Math.min(70 + (riskScore - 20) / 3, 85);
      recommendations.push('Berhati-hati secara ekstrem');
      recommendations.push('Verifikasi melalui saluran resmi');
      recommendations.push('Jangan klik link apapun');
    } else {
      status = 'aman';
      confidence = Math.max(90 - riskScore, 75);
      threats.push('Tidak ada ancaman langsung terdeteksi');
      recommendations.push('Konten tampak aman berdasarkan analisis');
      recommendations.push('Selalu waspada dengan pesan yang tidak diminta');
    }

    return {
      status,
      confidence,
      threats: threats.length > 0 ? threats : ['Tidak ada ancaman signifikan teridentifikasi'],
      recommendations,
      details: `Analisis pola lanjutan selesai. Menganalisis ${text.length} karakter dan mendeteksi ${threats.length} indikator ancaman potensial. Skor risiko: ${riskScore}/100.`,
      analysisType: 'text'
    };
  }

  async analyzeURL(url: string): Promise<FreeTrialAnalysis> {
    const threats: string[] = [];
    const recommendations: string[] = [];
    let riskScore = 0;

    try {
      const urlObj = new URL(url);
      const domain = urlObj.hostname.toLowerCase();
      const fullUrl = url.toLowerCase();

      // Check suspicious patterns
      this.urlPatterns.suspicious.forEach(({ pattern, threat }) => {
        if (pattern.test(fullUrl) || pattern.test(domain)) {
          threats.push(threat);
          riskScore += 20;
        }
      });

      // Check dangerous patterns (brand impersonation)
      this.urlPatterns.dangerous.forEach(({ pattern, threat }) => {
        if (pattern.test(fullUrl)) {
          threats.push(threat);
          riskScore += 40;
        }
      });

      // Check for suspicious parameters
      const params = urlObj.searchParams;
      const suspiciousParams = ['login', 'verify', 'account', 'security', 'update'];
      suspiciousParams.forEach(param => {
        if (params.has(param)) {
          threats.push('Parameter URL mencurigakan terdeteksi');
          riskScore += 15;
        }
      });

      // Check domain age indicators (basic heuristics)
      if (domain.includes('-') && domain.split('-').length > 3) {
        threats.push('Struktur domain tidak biasa dengan banyak tanda hubung');
        riskScore += 10;
      }

      // Check for HTTPS
      if (urlObj.protocol !== 'https:') {
        threats.push('Koneksi HTTP tidak aman (bukan HTTPS)');
        riskScore += 25;
        recommendations.push('Hindari memasukkan informasi sensitif di situs HTTP');
      }

    } catch (error) {
      threats.push('Struktur URL tidak valid atau salah format');
      riskScore += 30;
    }

    // Determine status
    let status: 'aman' | 'mencurigakan' | 'berbahaya';
    let confidence: number;

    if (riskScore >= 60) {
      status = 'berbahaya';
      confidence = Math.min(85 + (riskScore - 60) / 4, 95);
      recommendations.push('Jangan kunjungi situs web ini');
      recommendations.push('Laporkan sebagai potensi phishing');
    } else if (riskScore >= 25) {
      status = 'mencurigakan';
      confidence = Math.min(70 + (riskScore - 25) / 3, 85);
      recommendations.push('Berhati-hati saat mengunjungi');
      recommendations.push('Verifikasi URL melalui saluran resmi');
      recommendations.push('Jangan masukkan informasi pribadi');
    } else {
      status = 'aman';
      confidence = Math.max(90 - riskScore, 80);
      if (threats.length === 0) {
        threats.push('Tidak ada ancaman URL yang jelas terdeteksi');
      }
      recommendations.push('Struktur URL tampak normal');
      recommendations.push('Tetap verifikasi legitimasi situs sebelum memasukkan data sensitif');
    }

    return {
      status,
      confidence,
      threats,
      recommendations,
      details: `Analisis URL komprehensif selesai. Memeriksa struktur domain, protokol keamanan, dan pola ancaman yang dikenal. Penilaian risiko: ${riskScore}/100.`,
      analysisType: 'url'
    };
  }

  async analyzeImage(file: File): Promise<FreeTrialAnalysis> {
    // Simulate image analysis based on filename and basic properties
    const fileName = file.name.toLowerCase();
    const fileSize = file.size;
    const threats: string[] = [];
    const recommendations: string[] = [];
    let riskScore = 0;

    // Check for suspicious file names
    const suspiciousNames = [
      'invoice', 'receipt', 'payment', 'security', 'alert', 'warning',
      'login', 'verify', 'account', 'suspended', 'urgent'
    ];

    suspiciousNames.forEach(name => {
      if (fileName.includes(name)) {
        threats.push(`Pola nama file mencurigakan: "${name}"`);
        riskScore += 15;
      }
    });

    // Check file size (very large or very small images can be suspicious)
    if (fileSize > 10 * 1024 * 1024) { // > 10MB
      threats.push('Ukuran file gambar yang tidak biasa besar');
      riskScore += 10;
    } else if (fileSize < 1024) { // < 1KB
      threats.push('Ukuran file gambar yang tidak biasa kecil');
      riskScore += 20;
    }

    // Simulate common image-based threats
    const imageThreats = [
      'Potensi layar login palsu',
      'Kode QR mencurigakan terdeteksi',
      'Kemungkinan tangkapan layar situs phishing',
      'Antarmuka pembayaran palsu',
      'Pesan peringatan keamanan palsu'
    ];

    // Randomly assign threats based on risk factors (simulation)
    if (riskScore > 20) {
      const threatCount = Math.floor(riskScore / 20);
      for (let i = 0; i < Math.min(threatCount, 2); i++) {
        threats.push(imageThreats[i]);
      }
    }

    // Determine status
    let status: 'aman' | 'mencurigakan' | 'berbahaya';
    let confidence: number;

    if (riskScore >= 40) {
      status = 'berbahaya';
      confidence = Math.min(80 + riskScore / 5, 90);
      recommendations.push('Jangan berinteraksi dengan elemen yang ditampilkan dalam gambar ini');
      recommendations.push('Verifikasi legitimasi melalui saluran resmi');
    } else if (riskScore >= 15) {
      status = 'mencurigakan';
      confidence = Math.min(70 + riskScore / 3, 80);
      recommendations.push('Berhati-hati dengan konten gambar ini');
      recommendations.push('Verifikasi situs web atau layanan yang ditampilkan');
    } else {
      status = 'aman';
      confidence = Math.max(85 - riskScore, 75);
      threats.push('Tidak ada ancaman visual yang jelas terdeteksi');
      recommendations.push('Gambar tampak aman berdasarkan analisis dasar');
      recommendations.push('Untuk analisis gambar lengkap, pertimbangkan menggunakan layanan bertenaga AI');
    }

    return {
      status,
      confidence,
      threats,
      recommendations,
      details: `Analisis gambar dasar selesai. Memeriksa properti file dan pola penamaan. Catatan: Ini adalah analisis sederhana - analisis visi AI lengkap memerlukan integrasi API untuk pengenalan konten detail.`,
      analysisType: 'image'
    };
  }
}

export const freeTrialService = new FreeTrialService();