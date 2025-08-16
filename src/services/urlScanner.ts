import axios from 'axios';

export interface URLScanResult {
  isSafe: boolean;
  threats: string[];
  details: string;
  scanDate: string;
}

export class URLScannerService {
  private virusTotalApiKey = import.meta.env.VITE_VIRUSTOTAL_API_KEY;
  private safeBrowsingApiKey = import.meta.env.VITE_SAFE_BROWSING_API_KEY;

  async scanURL(url: string): Promise<URLScanResult> {
    const results: URLScanResult[] = [];

    // Try VirusTotal scan
    if (this.virusTotalApiKey) {
      try {
        const vtResult = await this.scanWithVirusTotal(url);
        results.push(vtResult);
      } catch (error) {
        console.warn('VirusTotal scan failed:', error);
      }
    }

    // Try Google Safe Browsing
    if (this.safeBrowsingApiKey) {
      try {
        const sbResult = await this.scanWithSafeBrowsing(url);
        results.push(sbResult);
      } catch (error) {
        console.warn('Safe Browsing scan failed:', error);
      }
    }

    // Combine results or return basic analysis
    if (results.length > 0) {
      return this.combineResults(results);
    }

    return this.basicURLAnalysis(url);
  }

  private async scanWithVirusTotal(url: string): Promise<URLScanResult> {
    const encodedUrl = btoa(url).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    
    const response = await axios.get(
      `https://www.virustotal.com/api/v3/urls/${encodedUrl}`,
      {
        headers: {
          'x-apikey': this.virusTotalApiKey
        }
      }
    );

    const data = response.data;
    const stats = data.data.attributes.last_analysis_stats;
    const maliciousCount = stats.malicious || 0;
    const suspiciousCount = stats.suspicious || 0;

    return {
      isSafe: maliciousCount === 0 && suspiciousCount === 0,
      threats: maliciousCount > 0 ? ['Malicious content detected by security vendors'] : [],
      details: `VirusTotal scan: ${maliciousCount} malicious, ${suspiciousCount} suspicious detections`,
      scanDate: new Date().toISOString()
    };
  }

  private async scanWithSafeBrowsing(url: string): Promise<URLScanResult> {
    const response = await axios.post(
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${this.safeBrowsingApiKey}`,
      {
        client: {
          clientId: 'cekiceki',
          clientVersion: '1.0.0'
        },
        threatInfo: {
          threatTypes: ['MALWARE', 'SOCIAL_ENGINEERING', 'UNWANTED_SOFTWARE', 'POTENTIALLY_HARMFUL_APPLICATION'],
          platformTypes: ['ANY_PLATFORM'],
          threatEntryTypes: ['URL'],
          threatEntries: [{ url }]
        }
      }
    );

    const threats = response.data.matches || [];
    
    return {
      isSafe: threats.length === 0,
      threats: threats.map((threat: any) => `${threat.threatType} detected`),
      details: `Google Safe Browsing scan: ${threats.length} threats detected`,
      scanDate: new Date().toISOString()
    };
  }

  private basicURLAnalysis(url: string): URLScanResult {
    const suspiciousPatterns = [
      { pattern: /bit\.ly|tinyurl|t\.co|goo\.gl/i, threat: 'URL shortener - destination unclear' },
      { pattern: /[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}/, threat: 'Direct IP address instead of domain' },
      { pattern: /\.(tk|ml|ga|cf)$/i, threat: 'Suspicious top-level domain' },
      { pattern: /paypal|amazon|microsoft|google|apple/i, threat: 'Potential brand impersonation' }
    ];

    const threats: string[] = [];
    
    suspiciousPatterns.forEach(({ pattern, threat }) => {
      if (pattern.test(url)) {
        threats.push(threat);
      }
    });

    return {
      isSafe: threats.length === 0,
      threats,
      details: `Basic URL analysis completed - ${threats.length} suspicious patterns found`,
      scanDate: new Date().toISOString()
    };
  }

  private combineResults(results: URLScanResult[]): URLScanResult {
    const allThreats = results.flatMap(r => r.threats);
    const isSafe = results.every(r => r.isSafe);
    
    return {
      isSafe,
      threats: [...new Set(allThreats)],
      details: results.map(r => r.details).join('; '),
      scanDate: new Date().toISOString()
    };
  }
}

export const urlScannerService = new URLScannerService();