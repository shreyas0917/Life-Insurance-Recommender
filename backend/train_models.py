#!/usr/bin/env python3
"""
Life Insurance ML Model Training Script
Perfect for 4th Year CSE Students!

This script demonstrates the complete ML pipeline:
1. Data Generation/Loading
2. Data Preprocessing
3. Model Training (Random Forest)
4. Model Evaluation
5. Model Persistence

Run this script to train your Random Forest models:
python train_models.py
"""

import sys
import os

# Add the app directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), 'app'))

from app.services.ml_trainer import train_insurance_models

def main():
    """Main training function"""
    print("🚀 Life Insurance ML Model Training")
    print("=" * 50)
    print("Perfect for 4th Year CSE Students!")
    print("This will train Random Forest models for insurance recommendations.")
    print("=" * 50)
    
    try:
        # Train models with 1000 samples
        print("\n📊 Training with 1000 samples...")
        trainer = train_insurance_models(1000)
        
        print("\n🎉 Training Complete!")
        print("✅ Random Forest models trained successfully")
        print("✅ Models saved to 'models/' directory")
        print("✅ Ready for production use!")
        
        print("\n📋 What was trained:")
        print("   🌲 Policy Type Classifier (Random Forest)")
        print("   📊 Risk Score Regressor (Random Forest)")
        print("   🔧 Feature Engineering Pipeline")
        print("   📈 Model Evaluation & Validation")
        
        print("\n🚀 Next Steps:")
        print("   1. Start your Flask backend: python app/main.py")
        print("   2. Start your React frontend: npm start")
        print("   3. Test the ML-powered recommendations!")
        
    except Exception as e:
        print(f"\n❌ Training failed: {e}")
        print("💡 Make sure you have all dependencies installed:")
        print("   pip install -r requirements.txt")
        return 1
    
    return 0

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)
