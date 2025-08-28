#!/usr/bin/env python3
"""
Main entry point for Safety Detection Dashboard with YOLO model loading.
This version loads YOLO models for actual object detection.
"""

import sys
import os
import time

# Add src directory to Python path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'src'))

def load_yolo_model():
    """Load YOLO model for safety equipment detection"""
    try:
        from ultralytics import YOLO
        import torch
        
        print("🔧 Loading YOLO model...")
        
        # Path to the model file
        model_path = os.path.join(os.path.dirname(__file__), 'src', 'backend', 'models', 'BESTSModel.pt')
        
        if not os.path.exists(model_path):
            print(f"❌ Model file not found at: {model_path}")
            print("📁 Available models:")
            models_dir = os.path.join(os.path.dirname(__file__), 'src', 'backend', 'models')
            if os.path.exists(models_dir):
                for file in os.listdir(models_dir):
                    if file.endswith('.pt'):
                        print(f"   - {file}")
            return None
        
        # Load the model
        model = YOLO(model_path)
        
        # Check if CUDA is available
        device = 'cuda' if torch.cuda.is_available() else 'cpu'
        print(f"🚀 Model loaded successfully on {device}")
        print(f"📊 Model info: {model.info()}")
        
        return model
        
    except ImportError as e:
        print(f"❌ Error importing ultralytics: {e}")
        print("💡 Please install ultralytics: pip install ultralytics")
        return None
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        return None

def main():
    """Main function to start the application"""
    print("🛡️ Safety Detection Dashboard")
    print("=" * 50)
    
    # Try to load YOLO model
    model = load_yolo_model()
    
    if model is None:
        print("\n⚠️  Running in simple mode without YOLO model")
        print("📝 Using mock detection for testing")
        from backend.app_simple import app
    else:
        print("\n✅ Running with YOLO model loaded")
        from backend.app import app
        # Set the model in the app
        app.config['MODEL'] = model
    
    print("\n🚀 Starting Flask server...")
    print("📊 Dashboard will be available at: http://localhost:5000")
    print("🔧 API endpoints available at: http://localhost:5000/api/")
    print("🧪 Test endpoint: http://localhost:5000/test")
    print("\nPress Ctrl+C to stop the server")
    
    try:
        app.run(
            host='0.0.0.0',
            port=5000,
            debug=True,
            threaded=True
        )
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
