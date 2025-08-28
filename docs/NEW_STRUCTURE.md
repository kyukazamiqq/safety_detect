# 📁 New Project Structure

This document describes the reorganized project structure for better maintainability and scalability.

## 🏗️ Directory Structure

```
safety-detection-dashboard/
├── 📄 main.py                    # Main entry point
├── 📄 requirements.txt           # Python dependencies
├── 📄 env_example.txt           # Environment variables example
│
├── 📁 src/                      # Source code
│   ├── 📁 backend/              # Backend application
│   │   ├── 📄 app.py            # Main Flask application
│   │   ├── 📄 config.py         # Configuration management
│   │   └── 📁 models/           # YOLO model files
│   │       ├── 🎯 BESTSModel.pt
│   │       ├── 🎯 BESTMModel.pt
│   │       └── 🎯 BESTNModel.pt
│   │
│   ├── 📁 frontend/             # Frontend files
│   │   └── 📁 static/           # Static assets
│   │       ├── 📄 index.html    # Main dashboard page
│   │       ├── 📁 css/
│   │       │   └── 📄 style.css # Custom styling
│   │       ├── 📁 js/
│   │       │   └── 📄 dashboard.js # Dashboard functionality
│   │       └── 📁 images/       # Sample images
│   │           ├── 📷 BoxF1_curve.png
│   │           ├── 📷 BoxP_curve.png
│   │           ├── 📷 BoxPR_curve.png
│   │           ├── 📷 BoxR_curve.png
│   │           ├── 📷 results.png
│   │           ├── 📷 val_batch0_pred.jpg
│   │           ├── 📷 val_batch1_pred.jpg
│   │           └── 📷 val_batch2_pred.jpg
│   │
│   ├── 📁 utils/                # Utility functions
│   │   └── 📄 utils.py          # Helper functions
│   │
│   └── 📄 simple_app.py         # Original Streamlit app
│
├── 📁 scripts/                  # Scripts and automation
│   ├── 📄 run_app.py           # Application runner
│   ├── 📄 run_app.bat          # Windows batch file
│   ├── 📄 run_dashboard.py     # Dashboard runner
│   ├── 📄 run_dashboard.bat    # Dashboard batch file
│   ├── 📄 test_dashboard.bat   # Test batch file
│   └── 📄 test_api.py          # API testing script
│
├── 📁 tests/                    # Test files
│   └── 📄 test_api.py          # API tests
│
├── 📁 docs/                     # Documentation
│   ├── 📄 README.md            # Main documentation
│   ├── 📄 DASHBOARD_README.md  # Dashboard guide
│   ├── 📄 ARCHITECTURE.md      # Architecture docs
│   ├── 📄 PROJECT_STRUCTURE.md # Structure overview
│   └── 📄 NEW_STRUCTURE.md     # This file
│
├── 📁 uploads/                  # Upload directory (auto-created)
├── 📁 logs/                     # Log files (auto-created)
└── 📁 __pycache__/             # Python cache (auto-created)
```

## 🔄 Migration Changes

### What Changed

1. **Organized Source Code**: All source code is now in the `src/` directory
2. **Separated Backend/Frontend**: Clear separation between backend and frontend code
3. **Centralized Scripts**: All scripts are now in the `scripts/` directory
4. **Documentation Hub**: All documentation is centralized in `docs/`
5. **Test Organization**: Tests are now in a dedicated `tests/` directory
6. **Model Management**: Models are organized in `src/backend/models/`

### Benefits

- **Better Maintainability**: Clear separation of concerns
- **Easier Navigation**: Logical grouping of related files
- **Scalability**: Structure supports future growth
- **Team Collaboration**: Easier for multiple developers to work together
- **Deployment Ready**: Structure supports different deployment strategies

## 🚀 How to Run

### Option 1: Using main.py (Recommended)
```bash
python main.py
```

### Option 2: Using the script
```bash
python scripts/run_app.py
```

### Option 3: Using batch file (Windows)
```bash
scripts/run_app.bat
```

## 📝 File Path Updates

If you have any hardcoded file paths in your code, you'll need to update them:

### Old Paths → New Paths

- `model/BESTSModel.pt` → `src/backend/models/BESTSModel.pt`
- `static/index.html` → `src/frontend/static/index.html`
- `static/css/style.css` → `src/frontend/static/css/style.css`
- `static/js/dashboard.js` → `src/frontend/static/js/dashboard.js`
- `image/` → `src/frontend/static/images/`

## 🔧 Configuration Updates

The application automatically handles the new structure, but if you need to modify paths:

1. **Model Path**: Update in `src/backend/app.py` line 25
2. **Static Files**: Update in `src/backend/app.py` line 15
3. **Upload Directory**: Update in `src/backend/app.py` if needed

## 📚 Next Steps

1. Test the application with the new structure
2. Update any remaining hardcoded paths
3. Consider adding more tests in the `tests/` directory
4. Add logging configuration in the `logs/` directory
5. Consider adding a proper package structure with `setup.py`

## 🆘 Troubleshooting

If you encounter import errors:

1. Make sure you're running from the project root
2. Check that all `__init__.py` files are present
3. Verify that the Python path includes the `src/` directory
4. Ensure all dependencies are installed: `pip install -r requirements.txt`
