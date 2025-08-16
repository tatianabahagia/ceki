# CekiCeki - AI-Powered Threat Detection

A comprehensive web application that uses AI to detect scams, phishing attempts, and security threats in text, images, and URLs.

## Features

- **Text Analysis**: Detect phishing emails, scam messages, and social engineering attempts
- **Image Analysis**: Identify fake login screens, fraudulent payment pages, and suspicious QR codes
- **URL Analysis**: Check websites for malware, phishing, and suspicious patterns
- **Real-time AI Processing**: Powered by Google Gemini AI for accurate threat detection
- **Multiple Security APIs**: Integration with VirusTotal and Google Safe Browsing
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys

Create a `.env` file in the project root:

```env
# Required for AI analysis
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# Optional for enhanced URL scanning
VITE_VIRUSTOTAL_API_KEY=your_virustotal_api_key_here
VITE_SAFE_BROWSING_API_KEY=your_google_safe_browsing_api_key_here
```

### 3. Get API Keys

#### Google Gemini AI (Required)
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key"
4. Create a new API key
5. Copy the key to your `.env` file

#### VirusTotal (Optional)
1. Create account at [VirusTotal](https://www.virustotal.com/gui/join-us)
2. Go to your profile settings
3. Find your API key in the API Key section
4. Copy the key to your `.env` file

#### Google Safe Browsing (Optional)
1. Go to [Google Cloud Console](https://console.developers.google.com/)
2. Create a new project or select existing
3. Enable Safe Browsing API
4. Create credentials (API Key)
5. Copy the key to your `.env` file

### 4. Start Development Server

```bash
npm run dev
```

## How It Works

### Text Analysis
- Uses Google Gemini AI to analyze text content
- Identifies common scam patterns and phishing attempts
- Provides detailed threat assessment and recommendations

### Image Analysis
- Processes uploaded images using AI vision capabilities
- Detects fake login screens, fraudulent payment pages
- Identifies suspicious QR codes and brand impersonation

### URL Analysis
- Combines AI analysis with security API scanning
- Checks URL structure for suspicious patterns
- Validates against known threat databases

## Security Features

- **Pattern Recognition**: Advanced algorithms detect known scam patterns
- **Multi-layered Analysis**: Combines multiple detection methods
- **Real-time Processing**: Instant threat assessment
- **Privacy Protection**: No data stored or transmitted unnecessarily
- **Fallback Analysis**: Works even without API keys (limited functionality)

## Technology Stack

- **Frontend**: React + TypeScript + Tailwind CSS
- **AI Service**: Google Gemini AI
- **Security APIs**: VirusTotal, Google Safe Browsing
- **Build Tool**: Vite
- **Icons**: Lucide React

## Usage

1. **Select Analysis Type**: Choose between Text, Image, or URL analysis
2. **Input Content**: Paste text, upload image, or enter URL
3. **Get Results**: Receive detailed threat assessment with recommendations
4. **Take Action**: Follow security recommendations to stay protected

## API Limits

### Free Tier Limits (All APIs are FREE to start!)

- **Google Gemini AI**: 
  - ✅ **FREE**: 15 requests/minute, 1,500 requests/day
  - 💰 **Paid**: From $0.35 per 1M tokens (very affordable)

- **VirusTotal**: 
  - ✅ **FREE**: 4 requests/minute, 500 requests/day
  - 💰 **Premium**: From $10/month for higher limits

- **Google Safe Browsing**: 
  - ✅ **FREE**: 10,000 requests/day
  - 💰 **Cost**: Free for most use cases

### Cost Estimation for Personal Use
- **Daily Usage (50 scans)**: Completely FREE
- **Heavy Usage (500+ scans/day)**: Still mostly FREE
- **Enterprise Usage**: Very affordable paid tiers available

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions:
- Check the setup guide in the application
- Review API documentation for each service
- Create an issue in the repository

## Disclaimer

This tool is for educational and security awareness purposes. Always verify suspicious content through multiple sources and official channels.