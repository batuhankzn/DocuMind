# 📊 DocuMind - Akıllı Belge Analizi Platformu

DocuMind, çeşitli belge formatlarını (PDF, DOCX, TXT, MD, RTF) analiz edip AI destekli özetler oluşturan modern bir web uygulamasıdır. OpenAI GPT ve Anthropic Claude modellerini kullanarak profesyonel belge raporları üretir.

## ✨ Özellikler

### 🔄 Belge Dönüştürme
- **Desteklenen Formatlar**: PDF, DOCX, DOC, TXT, MD, RTF
- **Toplu İşlem**: Birden fazla dosyayı aynı anda yükleme
- **Markdown Dönüştürme**: Tüm belgeleri markdown formatına dönüştürme

### 🤖 AI Destekli Analiz
- **Çoklu Model Desteği**: OpenAI GPT-3.5-turbo ve Anthropic Claude-3-haiku
- **Çeşitli Özet Türleri**:
  - 📋 Kısa Özet (Brief)
  - 📊 Detaylı Analiz (Detailed)
  - 📝 Madde Madde Rapor (Bullet Points)
  - 🎯 Özel Prompt ile Analiz (Custom)
- **Çoklu Dil Desteği**: Türkçe ve İngilizce

### 🎨 Modern Web Arayüzü
- **React + Vite**: Hızlı ve modern frontend
- **Responsive Tasarım**: Mobil ve masaüstü uyumlu
- **Drag & Drop**: Kolay dosya yükleme
- **Gerçek Zamanlı Önizleme**: Markdown içeriğini anında görüntüleme

### 🔧 Teknik Özellikler
- **FastAPI Backend**: Yüksek performanslı Python API
- **CORS Desteği**: Güvenli cross-origin istekler
- **Dosya Boyutu Kontrolü**: Maksimum 10MB dosya desteği
- **Hata Yönetimi**: Kapsamlı hata yakalama ve kullanıcı dostu mesajlar

## 🚀 Kurulum

### Gereksinimler
- Python 3.8+
- Node.js 16+
- npm veya yarn

### 1. Projeyi Klonlayın
```bash
git clone <repository-url>
cd DocuMind
```

### 2. Hızlı Başlatma (Tüm Servisler)
```bash
# Tüm servisleri tek komutla başlat
chmod +x start_all.sh
./start_all.sh
```

Bu komut:
- Backend virtual environment'ını oluşturur
- Gerekli Python paketlerini yükler
- Frontend bağımlılıklarını yükler
- Her iki servisi de başlatır

### 3. Manuel Kurulum

#### Backend Kurulumu
```bash
cd backend

# Virtual environment oluştur
python3 -m venv venv

# Virtual environment'ı aktifleştir
source venv/bin/activate  # Linux/Mac
# veya
venv\Scripts\activate     # Windows

# Bağımlılıkları yükle
pip install -r requirements.txt

# Backend'i başlat
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend Kurulumu
```bash
cd frontend

# Bağımlılıkları yükle
npm install

# Frontend'i başlat
npm run dev
```

### 4. API Key'leri Yapılandırma

Proje klasöründe `.env` dosyası oluşturun:

```env
# OpenAI API Key (opsiyonel)
OPENAI_API_KEY=your_openai_api_key_here

# Anthropic API Key (opsiyonel)
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

**Not**: En az bir API key'i yapılandırmanız önerilir. Her iki key de yoksa özetleme özelliği çalışmaz.

## 🌐 Kullanım

### Web Arayüzü
1. **http://localhost:5173** adresine gidin
2. Dosyalarınızı sürükleyip bırakın veya "Dosya Seç" butonuna tıklayın
3. Özet türünü seçin (Kısa, Detaylı, Madde Madde, Özel)
4. Dil seçin (Türkçe/İngilizce)
5. "Analiz Et" butonuna tıklayın

### API Kullanımı

#### Belge Yükleme
```bash
curl -X POST "http://localhost:8000/upload" \
  -H "Content-Type: multipart/form-data" \
  -F "file=@document.pdf"
```

#### Toplu Belge Yükleme
```bash
curl -X POST "http://localhost:8000/upload-multiple" \
  -H "Content-Type: multipart/form-data" \
  -F "files=@doc1.pdf" \
  -F "files=@doc2.docx"
```

#### İçerik Özetleme
```bash
curl -X POST "http://localhost:8000/summarize" \
  -H "Content-Type: application/json" \
  -d '{
    "markdown_content": "Belge içeriği...",
    "summary_type": "brief",
    "language": "turkish"
  }'
```

#### LLM Durumu Kontrolü
```bash
curl "http://localhost:8000/llm-status"
```

## 📖 API Dokümantasyonu

Backend çalışırken aşağıdaki adreslerde detaylı API dokümantasyonuna erişebilirsiniz:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## 🛠️ Geliştirme

### Proje Yapısı
```
DocuMind/
├── backend/                 # FastAPI backend
│   ├── main.py             # Ana API dosyası
│   ├── requirements.txt    # Python bağımlılıkları
│   └── venv/              # Virtual environment
├── frontend/               # React frontend
│   ├── src/
│   │   ├── App.jsx        # Ana React komponenti
│   │   └── components/
│   │       └── UploadForm.jsx  # Dosya yükleme formu
│   ├── package.json       # Node.js bağımlılıkları
│   └── vite.config.js     # Vite yapılandırması
├── start_all.sh           # Tüm servisleri başlat
├── start_backend.sh       # Sadece backend başlat
├── start_frontend.sh      # Sadece frontend başlat
└── README.md              # Bu dosya
```

### Backend Geliştirme
```bash
cd backend
source venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Geliştirme
```bash
cd frontend
npm run dev
```

### Yeni Bağımlılık Ekleme

#### Backend
```bash
cd backend
source venv/bin/activate
pip install yeni-paket
pip freeze > requirements.txt
```

#### Frontend
```bash
cd frontend
npm install yeni-paket
```

## 🔧 Yapılandırma

### Desteklenen Dosya Türleri
- PDF (.pdf)
- Microsoft Word (.docx, .doc)
- Metin dosyaları (.txt)
- Markdown (.md)
- Rich Text Format (.rtf)

### Dosya Boyutu Limitleri
- Maksimum dosya boyutu: 10MB
- Maksimum dosya sayısı (toplu yükleme): 10

### CORS Ayarları
Backend, aşağıdaki origin'lere izin verir:
- http://localhost:5173 (Vite default)
- http://localhost:5174 (Vite alternatif)
- http://localhost:3000 (React default)

## 🐛 Sorun Giderme

### Yaygın Sorunlar

#### 1. "API key not configured" Hatası
```bash
# .env dosyasının varlığını kontrol edin
ls -la .env

# API key'lerinizi kontrol edin
echo $OPENAI_API_KEY
echo $ANTHROPIC_API_KEY
```

#### 2. "Port already in use" Hatası
```bash
# Port 8000'i kullanan process'i bulun
lsof -i :8000

# Process'i sonlandırın
kill -9 <PID>
```

#### 3. "Module not found" Hatası
```bash
# Virtual environment'ı yeniden oluşturun
cd backend
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

#### 4. Frontend Bağlantı Hatası
- Backend'in çalıştığını kontrol edin: http://localhost:8000/health
- CORS ayarlarını kontrol edin
- Browser console'da hata mesajlarını inceleyin

### Log Kontrolü
```bash
# Backend logları
tail -f backend/logs/app.log

# Real-time log monitoring
uvicorn main:app --reload --log-level debug
```

## 📊 Performans

### Önerilen Sistem Gereksinimleri
- **RAM**: Minimum 4GB, önerilen 8GB+
- **CPU**: 2+ core
- **Disk**: 1GB boş alan

### Optimizasyon İpuçları
- Büyük dosyalar için chunk'lar halinde işleyin
- API key'lerinizi güvenli tutun
- Production'da HTTPS kullanın
- Rate limiting uygulayın

## 🔒 Güvenlik

### API Key Güvenliği
- API key'lerinizi `.env` dosyasında saklayın
- `.env` dosyasını `.gitignore`'a ekleyin
- Production'da environment variables kullanın

### Dosya Güvenliği
- Yüklenen dosyalar geçici olarak saklanır
- Dosya türü kontrolü yapılır
- Dosya boyutu limitleri uygulanır

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 📞 Destek

Sorunlarınız için:
- GitHub Issues kullanın
- API dokümantasyonunu inceleyin: http://localhost:8000/docs
- Log dosyalarını kontrol edin

## 🚀 Gelecek Özellikler

- [ ] Daha fazla dosya formatı desteği
- [ ] Batch processing
- [ ] User authentication
- [ ] Database integration
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Docker containerization

---

**DocuMind** - Akıllı belge analizi ile iş süreçlerinizi hızlandırın! 🚀