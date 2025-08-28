# 🛡️ Safety Detection Dashboard

Dashboard modern untuk deteksi peralatan keselamatan menggunakan model YOLOv12 dengan backend Flask dan frontend JavaScript.

## 📋 Quick Start

### 🚀 **Jalankan Dashboard**
```bash
# Install dependencies
pip install -r requirements.txt

# Jalankan dashboard
python run_dashboard.py

# Atau gunakan batch file (Windows)
run_dashboard.bat
```

### 🌐 **Akses Dashboard**
- **URL**: http://localhost:5000
- **API Base**: http://localhost:5000/api

## 📁 Struktur Proyek

```
safety-detection-dashboard/
├── 📄 README.md                    # Dokumentasi utama (file ini)
├── 📄 requirements.txt             # Dependencies Python
├── 📄 env_example.txt              # Template environment variables
│
├── 🔧 Backend/
│   ├── 📄 app.py                   # Flask application & API endpoints
│   ├── 📄 config.py                # Configuration management
│   ├── 📄 utils.py                 # Utility functions
│   └── 📄 run_dashboard.py         # Dashboard runner
│
├── 🎨 Frontend/
│   └── 📁 static/
│       ├── 📄 index.html           # Main dashboard page
│       ├── 📁 css/
│       │   └── 📄 style.css        # Custom styling
│       └── 📁 js/
│           └── 📄 dashboard.js      # Dashboard functionality
│
├── 🎯 Models/
│   └── 📁 model/
│       ├── 🎯 BESTSModel.pt        # Small model (18MB)
│       ├── 🎯 BESTMModel.pt        # Medium model (39MB)
│       └── 🎯 BESTNModel.pt        # Large model (5.2MB)
│
├── 🚀 Scripts/
│   ├── 📄 run_dashboard.bat        # Windows batch file
│   ├── 📄 test_api.py              # API testing script
│   └── 📄 test_dashboard.bat       # Test batch file
│
├── 📚 Documentation/
│   ├── 📄 DASHBOARD_README.md      # Panduan lengkap
│   ├── 📄 ARCHITECTURE.md          # Dokumentasi arsitektur
│   └── 📄 PROJECT_STRUCTURE.md     # Struktur proyek detail
│
├── 📁 uploads/                     # Upload directory (auto-created)
├── 📁 logs/                        # Log files (auto-created)
└── 📁 image/                       # Sample images
```

## 🎯 Fitur Utama

### 🖼️ **Image Detection**
- Upload gambar dengan drag & drop
- Deteksi helm dan vest secara real-time
- Visualisasi hasil dengan bounding box
- Statistik deteksi yang detail

### 🎥 **Video Detection**
- Upload video untuk analisis batch
- Processing video dengan progress indicator
- Output video dengan bounding box
- Statistik frame dan deteksi

### 📹 **Real-time Detection**
- Live camera feed
- Deteksi real-time
- Statistik live yang update otomatis
- Riwayat deteksi terbaru

### ⚙️ **Model Management**
- Multiple model support (S, M, N)
- Dynamic model loading
- Confidence threshold adjustment
- Health monitoring

## 🔧 Konfigurasi

### Environment Variables
```bash
# Copy template
cp env_example.txt .env

# Edit sesuai kebutuhan
nano .env
```

### Model Configuration
- **BESTSModel.pt**: Fast, small, moderate accuracy
- **BESTMModel.pt**: Balanced performance
- **BESTNModel.pt**: Slow, large, high accuracy

## 📡 API Endpoints

```http
GET  /api/health           # Health check
GET  /api/models           # List available models
POST /api/load-model       # Load specific model
POST /api/detect/image     # Image detection
POST /api/detect/video     # Video detection
GET  /api/stream           # Real-time stream
```

## 🧪 Testing

```bash
# Test API endpoints
python test_api.py

# Atau gunakan batch file
test_dashboard.bat
```

## 🚀 Deployment

### Development
```bash
python run_dashboard.py
```

### Production
```bash
export FLASK_CONFIG=production
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 📊 Monitoring

- Health monitoring
- Model loading status
- API connectivity
- Real-time statistics

## 🔒 Security

- CORS configuration
- File type validation
- Size limits
- Environment-based secrets

## 🐛 Troubleshooting

### Common Issues
1. **Model not loading** - Check model files exist
2. **CORS errors** - Verify CORS_ORIGINS in .env
3. **Upload failures** - Check file size limits
4. **Camera not working** - Verify camera permissions

### Debug Mode
```bash
FLASK_DEBUG=True python run_dashboard.py
```

## 📚 Dokumentasi Lengkap

- **[DASHBOARD_README.md](DASHBOARD_README.md)** - Panduan lengkap penggunaan
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Dokumentasi arsitektur teknis
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - Struktur proyek detail

## 🤝 Contributing

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

This project is licensed under the MIT License.

---

**Safety Detection Dashboard** - Dibuat dengan ❤️ untuk keselamatan kerja
