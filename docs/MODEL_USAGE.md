# 🤖 Model Usage Guide

## 📋 Overview

The Safety Detection Dashboard supports YOLO models for real-time safety equipment detection. The system can automatically load models and fall back to mock detection if models are not available.

## 🚀 Running with Model

### **Method 1: Using main.py (Recommended)**
```bash
# Run with automatic model loading
python main.py
```

**Features:**
- ✅ Automatic model detection and loading
- ✅ Fallback to simple mode if model fails
- ✅ CUDA/CPU detection
- ✅ Model information display

### **Method 2: Using Batch Script**
```bash
# Windows
run_with_model.bat

# Or manually
python main.py
```

### **Method 3: Direct Flask App**
```bash
# Run with model (if available)
python src/backend/app.py

# Run without model (simple mode)
python src/backend/app_simple.py
```

## 📁 Model Files

### **Location:**
```
src/backend/models/
├── BESTMModel.pt    # Medium model
├── BESTNModel.pt    # Nano model  
└── BESTSModel.pt    # Small model (default)
```

### **Model Selection:**
The system automatically loads `BESTSModel.pt` by default. You can change this by:

1. **Modifying main.py:**
```python
model_path = os.path.join(os.path.dirname(__file__), 'src', 'backend', 'models', 'BESTMModel.pt')
```

2. **Using API endpoint:**
```bash
curl -X POST http://localhost:5000/api/load-model \
  -H "Content-Type: application/json" \
  -d '{"model_path": "path/to/your/model.pt"}'
```

## 🔧 Model Loading Process

### **1. Automatic Detection:**
```python
def load_yolo_model():
    try:
        from ultralytics import YOLO
        import torch
        
        # Check model file
        model_path = "src/backend/models/BESTSModel.pt"
        
        # Load model
        model = YOLO(model_path)
        
        # Check device
        device = 'cuda' if torch.cuda.is_available() else 'cpu'
        
        return model
    except Exception as e:
        return None
```

### **2. Fallback Mechanism:**
- If YOLO model fails to load → Use `app_simple.py`
- If model file not found → Show available models
- If import error → Install ultralytics

### **3. Model Configuration:**
```python
# In main.py
if model is not None:
    app.config['MODEL'] = model
    print("✅ Running with YOLO model")
else:
    print("⚠️  Running in simple mode")
```

## 🎯 Model Performance

### **Supported Classes:**
- **Helmet** (Class 0): Safety helmets
- **Vest** (Class 1): Safety vests

### **Detection Parameters:**
- **Confidence Threshold**: 0.0 - 1.0 (default: 0.5)
- **Device**: Auto-detect CUDA/CPU
- **Input Size**: Variable (model-dependent)

### **Performance Metrics:**
```python
# Model information
model.info()
# Returns: model size, parameters, FLOPs, etc.
```

## 🛠️ Troubleshooting

### **Common Issues:**

#### **1. Model File Not Found:**
```
❌ Model file not found at: src/backend/models/BESTSModel.pt
📁 Available models:
   - BESTMModel.pt
   - BESTNModel.pt
   - BESTSModel.pt
```

**Solution:**
- Check if model files exist in `src/backend/models/`
- Download models if missing
- Update model path in `main.py`

#### **2. Ultralytics Import Error:**
```
❌ Error importing ultralytics: No module named 'ultralytics'
💡 Please install ultralytics: pip install ultralytics
```

**Solution:**
```bash
pip install ultralytics
# or
pip install -r requirements.txt
```

#### **3. CUDA Not Available:**
```
🚀 Model loaded successfully on cpu
```

**Solution:**
- Install CUDA toolkit if you have NVIDIA GPU
- Model will work on CPU (slower but functional)

#### **4. Memory Issues:**
```
❌ Error loading model: CUDA out of memory
```

**Solution:**
- Use smaller model (BESTNModel.pt)
- Reduce batch size
- Use CPU mode

## 📊 Model Comparison

| Model | Size | Speed | Accuracy | Use Case |
|-------|------|-------|----------|----------|
| BESTNModel.pt | Small | Fast | Good | Real-time |
| BESTSModel.pt | Medium | Balanced | Better | Production |
| BESTMModel.pt | Large | Slow | Best | High accuracy |

## 🔄 Model Switching

### **Runtime Model Switching:**
```python
# Load different model
from ultralytics import YOLO

# Switch to nano model
model = YOLO("src/backend/models/BESTNModel.pt")

# Switch to medium model  
model = YOLO("src/backend/models/BESTMModel.pt")
```

### **API Model Switching:**
```bash
# Get available models
curl http://localhost:5000/api/models

# Load specific model
curl -X POST http://localhost:5000/api/load-model \
  -H "Content-Type: application/json" \
  -d '{"model_path": "src/backend/models/BESTNModel.pt"}'
```

## 🎯 Best Practices

### **1. Model Selection:**
- **Development**: Use BESTNModel.pt (fast)
- **Production**: Use BESTSModel.pt (balanced)
- **High Accuracy**: Use BESTMModel.pt (best)

### **2. Performance Optimization:**
- Use CUDA if available
- Adjust confidence threshold
- Monitor memory usage
- Use appropriate input size

### **3. Error Handling:**
- Always check model loading status
- Implement fallback mechanisms
- Log model errors
- Provide user feedback

## 📝 Example Usage

### **Complete Example:**
```python
#!/usr/bin/env python3
import sys
import os

# Add src to path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

def main():
    # Try to load model
    model = load_yolo_model()
    
    if model is not None:
        # Run with model
        from backend.app import app
        app.config['MODEL'] = model
        print("✅ Running with YOLO model")
    else:
        # Run without model
        from backend.app_simple import app
        print("⚠️  Running in simple mode")
    
    # Start server
    app.run(host='0.0.0.0', port=5000, debug=True)

if __name__ == '__main__':
    main()
```

---

**Status: ✅ Model Integration Complete!**

**The system now supports automatic model loading with fallback mechanisms! 🎉**
