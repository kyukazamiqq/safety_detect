# 🛡️ Safety Detection Dashboard

A real-time safety equipment detection system using YOLO models for helmet and vest detection.

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Flask
- OpenCV
- Ultralytics (YOLO)

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd safety-detection-dashboard

# Install dependencies
pip install -r requirements.txt

# Run the application
python main.py
```

### Access the Dashboard
- **Dashboard**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health
- **Test Endpoint**: http://localhost:5000/test

## 📁 Project Structure

```
safety-detection-dashboard/
├── 📄 main.py                     # Main entry point with model loading
├── 📄 requirements.txt            # Dependencies
├── 📄 env_example.txt            # Environment variables
│
├── 📁 src/                       # Source code
│   ├── 📁 backend/               # Flask backend
│   ├── 📁 frontend/              # Dashboard frontend
│   ├── 📁 utils/                 # Utility functions
│   └── 📄 simple_app.py          # Streamlit app
│
├── 📁 scripts/                   # Automation scripts
├── 📁 tests/                     # Test files
├── 📁 docs/                      # Documentation
└── 📁 uploads/                   # Upload directory
```

## 🎯 Features

### ✅ Image Detection
- Upload and detect safety equipment in images
- Real-time bounding box visualization
- Confidence threshold adjustment

### ✅ Video Detection
- Process video files for safety equipment detection
- Frame-by-frame analysis
- Progress tracking

### ✅ Real-time Detection
- Live camera feed processing
- Real-time bounding box overlay
- Live statistics and recent detections

### ✅ Dashboard Controls
- Model selection and configuration
- Confidence threshold adjustment
- Reset and retry functionality

## 📚 Documentation

For detailed documentation, please refer to the following files in the `docs/` directory:

- **[📖 README.md](docs/README.md)** - Comprehensive project overview
- **[🏗️ PROJECT_STRUCTURE.md](docs/PROJECT_STRUCTURE.md)** - Detailed project structure
- **[🏛️ ARCHITECTURE.md](docs/ARCHITECTURE.md)** - System architecture
- **[📊 DASHBOARD_README.md](docs/DASHBOARD_README.md)** - Dashboard user guide
- **[🔄 NEW_STRUCTURE.md](docs/NEW_STRUCTURE.md)** - Migration guide
- **[🧹 CLEANUP_SUMMARY.md](docs/CLEANUP_SUMMARY.md)** - File cleanup summary
- **[🤖 MODEL_USAGE.md](docs/MODEL_USAGE.md)** - Model usage guide
- **[🔧 API_ENDPOINTS_FIX.md](docs/API_ENDPOINTS_FIX.md)** - API endpoints fix

## 🛠️ Development

### Running Tests
```bash
python tests/test_api.py
```

### Using Scripts
```bash
# Run with batch file (Windows)
scripts/run_app.bat

# Run dashboard
scripts/run_dashboard.bat

# Test dashboard
scripts/test_dashboard.bat
```

## 🔧 Configuration

Copy `env_example.txt` to `.env` and configure your environment variables:

```bash
cp env_example.txt .env
```

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For support and questions, please refer to the documentation in the `docs/` directory or create an issue in the repository.

---

**Status: ✅ Project Ready for Development!**

**Built with ❤️ for Safety Detection**
