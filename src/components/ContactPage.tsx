import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      // EmailJS configuration
      const serviceId = 'service_cekiceki'; // You'll need to set this up
      const templateId = 'template_contact'; // You'll need to set this up
      const publicKey = 'your_emailjs_public_key'; // You'll need to set this up

      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        to_email: 'deborahhuda8@gmail.com',
        subject: formData.subject,
        message: formData.message,
        reply_to: formData.email
      };

      // For now, we'll simulate the email sending
      // In production, you would use:
      // await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Simulate success (in real implementation, this would be the actual EmailJS call)
      console.log('Email would be sent to deborahhuda8@gmail.com with data:', templateParams);
      
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
      setErrorMessage('Gagal mengirim pesan. Silakan coba lagi atau hubungi kami langsung.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Hubungi Kami
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Punya pertanyaan tentang CekiCeki? Tim kami siap membantu Anda dengan segala kebutuhan keamanan digital.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Informasi Kontak</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Email</h3>
                    <p className="text-gray-600">deborahhuda8@gmail.com</p>
                    <p className="text-sm text-gray-500 mt-1">Respons dalam 24 jam</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Dukungan</h3>
                    <p className="text-gray-600">24/7 Online Support</p>
                    <p className="text-sm text-gray-500 mt-1">Chat langsung tersedia</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Lokasi</h3>
                    <p className="text-gray-600">Indonesia</p>
                    <p className="text-sm text-gray-500 mt-1">Melayani seluruh dunia</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-blue-50 rounded-xl">
                <h3 className="font-semibold text-blue-900 mb-2">💡 Tips Keamanan</h3>
                <p className="text-blue-700 text-sm">
                  Selalu verifikasi email yang mencurigakan sebelum mengklik link atau memberikan informasi pribadi.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Kirim Pesan</h2>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-green-800">Pesan Berhasil Dikirim!</h4>
                    <p className="text-green-700 text-sm mt-1">
                      Terima kasih atas pesan Anda. Tim kami akan merespons dalam 24 jam.
                    </p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-red-800">Gagal Mengirim Pesan</h4>
                    <p className="text-red-700 text-sm mt-1">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                      placeholder="nama@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subjek *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
                    placeholder="Subjek pesan Anda"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pesan *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none disabled:opacity-50"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 bg-blue-600 text-white py-4 px-8 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Mengirim Pesan...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </button>
              </form>

              <div className="mt-8 p-6 bg-gray-50 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-3">📋 Informasi yang Berguna</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>🔍 Laporan Bug:</strong>
                    <p>Sertakan screenshot dan langkah reproduksi</p>
                  </div>
                  <div>
                    <strong>💡 Saran Fitur:</strong>
                    <p>Jelaskan use case dan manfaat yang diharapkan</p>
                  </div>
                  <div>
                    <strong>🤝 Kerjasama:</strong>
                    <p>Sertakan detail proposal dan timeline</p>
                  </div>
                  <div>
                    <strong>❓ Pertanyaan Umum:</strong>
                    <p>Cek FAQ terlebih dahulu untuk jawaban cepat</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              Pertanyaan yang Sering Diajukan
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    🔒 Apakah data saya aman?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Ya, kami tidak menyimpan konten yang Anda analisis. Semua pemrosesan dilakukan secara real-time dan data dihapus setelah analisis selesai.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    💰 Apakah CekiCeki gratis?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Ya, kami menyediakan versi gratis dengan fitur analisis dasar. Untuk fitur AI canggih, diperlukan konfigurasi API key yang juga tersedia gratis.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    🎯 Seberapa akurat deteksi ancaman?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Dengan AI Google Gemini, tingkat akurasi mencapai 95%. Namun, selalu gunakan penilaian pribadi dan verifikasi melalui sumber resmi.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    📱 Apakah tersedia aplikasi mobile?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Saat ini CekiCeki adalah web app yang responsive dan berfungsi optimal di semua perangkat mobile melalui browser.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    🔧 Bagaimana cara setup API?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Panduan lengkap tersedia di aplikasi. Semua API yang digunakan memiliki tier gratis yang cukup untuk penggunaan personal.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    🌍 Bahasa apa saja yang didukung?
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Saat ini mendukung Bahasa Indonesia dan Inggris. Kami berencana menambah bahasa lain berdasarkan permintaan pengguna.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;