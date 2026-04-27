import subprocess
import sys
import time
import requests
import os

def check_dependencies():
    """Check if required dependencies are installed"""
    print("🔍 Checking dependencies...")
    
    # Check Python packages
    required_packages = ['flask', 'scikit-learn', 'pandas', 'nltk']
    missing_packages = []
    
    for package in required_packages:
        try:
            __import__(package)
            print(f"✅ {package}")
        except ImportError:
            missing_packages.append(package)
            print(f"❌ {package}")
    
    if missing_packages:
        print(f"\n📦 Installing missing packages: {missing_packages}")
        subprocess.check_call([sys.executable, '-m', 'pip', 'install'] + missing_packages)
    
    # Check Node.js
    try:
        subprocess.run(['node', '--version'], check=True, capture_output=True)
        print("✅ Node.js")
    except (subprocess.CalledProcessError, FileNotFoundError):
        print("❌ Node.js not found. Please install Node.js from https://nodejs.org/")
        return False
    
    return True

def setup_environment():
    """Set up environment files"""
    print("\n⚙️ Setting up environment...")
    
    # Create backend .env
    if not os.path.exists('backend/.env'):
        with open('backend/.env', 'w') as f:
            f.write("PORT=3001\nPYTHON_API_URL=http://localhost:5000\n")
        print("✅ Created backend/.env")
    
    # Create frontend .env
    if not os.path.exists('frontend/.env'):
        with open('frontend/.env', 'w') as f:
            f.write("REACT_APP_API_URL=http://localhost:3001/api\n")
        print("✅ Created frontend/.env")

def install_node_dependencies():
    """Install Node.js dependencies"""
    print("\n📦 Installing Node.js dependencies...")
    
    # Backend dependencies
    os.chdir('backend')
    subprocess.run(['npm', 'install'], check=True)
    print("✅ Backend dependencies installed")
    os.chdir('..')
    
    # Frontend dependencies
    os.chdir('frontend')
    subprocess.run(['npm', 'install'], check=True)
    print("✅ Frontend dependencies installed")
    os.chdir('..')

def test_model():
    """Test if the model can be loaded"""
    print("\n🧠 Testing model...")
    try:
        import pickle
        model = pickle.load(open('model.pkl', 'rb'))
        vectorizer = pickle.load(open('vectorizer.pkl', 'rb'))
        print(f"✅ Model loaded successfully")
        print(f"   Classes: {list(model.classes_)}")
        print(f"   Features: {vectorizer.max_features}")
        return True
    except Exception as e:
        print(f"❌ Model loading failed: {e}")
        return False

def main():
    """Main setup function"""
    print("🚀 EmoSense Quick Setup")
    print("=" * 50)
    
    # Change to project directory
    script_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(script_dir)
    
    # Check dependencies
    if not check_dependencies():
        print("\n❌ Setup failed due to missing dependencies")
        return
    
    # Setup environment
    setup_environment()
    
    # Install Node.js dependencies
    try:
        install_node_dependencies()
    except subprocess.CalledProcessError:
        print("\n❌ Failed to install Node.js dependencies")
        return
    
    # Test model
    if not test_model():
        print("\n❌ Setup failed due to model issues")
        return
    
    print("\n🎉 Setup completed successfully!")
    print("\n📋 Next steps:")
    print("1. Start Python API: python flask_api.py")
    print("2. Start Backend: cd backend && npm start")
    print("3. Start Frontend: cd frontend && npm start")
    print("4. Open http://localhost:3000 in your browser")
    print("\n💡 Or run 'start.bat' (Windows) or './start.sh' (Linux/Mac) to start all services")

if __name__ == "__main__":
    main()
