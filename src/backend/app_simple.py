from flask import Flask, request, jsonify, send_file, Response, send_from_directory
from flask_cors import CORS
import os
import json
from datetime import datetime
import cv2
import numpy as np
from PIL import Image
import io
import base64

app = Flask(__name__, static_folder='../frontend/static', static_url_path='/static')
CORS(app)

# Global variables
model_loaded = False
CLASS_LABELS = {0: "Helmet", 1: "Vest"}

def load_model():
    """Load YOLO model - simplified version"""
    global model_loaded
    try:
        model_path = os.path.join(os.path.dirname(__file__), "models", "BESTSModel.pt")
        if os.path.exists(model_path):
            model_loaded = True
            print(f"✅ Model found at {model_path}")
        else:
            print(f"❌ Model not found at {model_path}")
            model_loaded = False
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        model_loaded = False

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        "status": "healthy",
        "model_loaded": model_loaded,
        "timestamp": datetime.now().isoformat(),
        "message": "Application is running with new structure!"
    })

@app.route('/api/models', methods=['GET'])
def get_models():
    """Get available models"""
    models = []
    model_dir = os.path.join(os.path.dirname(__file__), "models")
    if os.path.exists(model_dir):
        for file in os.listdir(model_dir):
            if file.endswith('.pt'):
                models.append({
                    "name": file.replace('.pt', ''),
                    "path": f"{model_dir}/{file}",
                    "size": os.path.getsize(os.path.join(model_dir, file))
                })
    
    return jsonify({"models": models})

@app.route('/api/detect/image', methods=['POST'])
def detect_image():
    """Mock image detection endpoint"""
    return jsonify({
        "success": True,
        "message": "Image detection endpoint working (mock response)",
        "detections": [
            {
                "class": "Helmet",
                "confidence": 0.95,
                "bbox": [100, 100, 200, 200]
            }
        ],
        "total_detections": 1
    })

@app.route('/api/detect/realtime', methods=['POST'])
def detect_realtime():
    """Real-time detection endpoint"""
    try:
        if 'image' not in request.files:
            return jsonify({"error": "No image file provided"}), 400
        
        file = request.files['image']
        confidence = float(request.form.get('confidence', 0.5))
        
        # Read image
        image = Image.open(file.stream)
        
        # Convert to numpy array for processing
        img_array = np.array(image)
        
        # For now, return mock detections with bounding boxes
        # In real implementation, this would use the YOLO model
        detections = []
        
        # Simulate detections based on image size
        height, width = img_array.shape[:2]
        
        # Add some mock detections
        if width > 100 and height > 100:
            # Helmet detection (top left area)
            detections.append({
                "class": "Helmet",
                "confidence": 0.92,
                "bbox": [int(width*0.1), int(height*0.1), int(width*0.3), int(height*0.3)]
            })
            
            # Vest detection (bottom right area)
            detections.append({
                "class": "Vest",
                "confidence": 0.88,
                "bbox": [int(width*0.6), int(height*0.6), int(width*0.9), int(height*0.9)]
            })
        
        return jsonify({
            "success": True,
            "detections": detections,
            "total_detections": len(detections)
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/')
def index():
    """Serve the main dashboard page"""
    return send_from_directory('../frontend/static', 'index.html')

@app.route('/test')
def test():
    """Test endpoint"""
    return jsonify({
        "message": "✅ Application is working with new structure!",
        "static_folder": app.static_folder,
        "model_dir": os.path.join(os.path.dirname(__file__), "models"),
        "files_in_models": os.listdir(os.path.join(os.path.dirname(__file__), "models")) if os.path.exists(os.path.join(os.path.dirname(__file__), "models")) else []
    })

if __name__ == '__main__':
    # Load model on startup
    load_model()
    
    # Run the app
    app.run(debug=True, host='0.0.0.0', port=5000)
