#!/usr/bin/env python3
"""
Application runner script for the reorganized project structure.
This script provides a clean way to start the application.
"""

import sys
import os

# Add project root to Python path
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, project_root)

# Add src directory to Python path
src_path = os.path.join(project_root, 'src')
sys.path.insert(0, src_path)

def main():
    """Main function to run the application"""
    try:
        from backend.app import app
        
        print("🚀 Starting Safety Detection Dashboard...")
        print("📊 Dashboard will be available at: http://localhost:5000")
        print("🔧 API endpoints available at: http://localhost:5000/api/")
        print("📖 Documentation: http://localhost:5000/docs")
        print("\nPress Ctrl+C to stop the server")
        
        app.run(
            host='0.0.0.0',
            port=5000,
            debug=True,
            threaded=True
        )
        
    except ImportError as e:
        print(f"❌ Import error: {e}")
        print("💡 Make sure you have installed all dependencies: pip install -r requirements.txt")
        sys.exit(1)
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == '__main__':
    main()
