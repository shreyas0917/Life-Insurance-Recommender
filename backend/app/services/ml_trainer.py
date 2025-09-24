import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import classification_report, mean_squared_error, r2_score
import joblib
import os
from data_generator import create_insurance_dataset

class InsuranceMLTrainer:
    """
    Random Forest Model Trainer for Life Insurance Recommendations
    Perfect for 4th Year CSE Students - demonstrates real ML concepts
    """
    
    def __init__(self):
        self.policy_classifier = None
        self.risk_regressor = None
        self.label_encoders = {}
        self.feature_columns = []
        self.is_trained = False
        
    def prepare_data(self, df):
        """
        Data Preprocessing - Essential ML Step!
        Convert categorical data to numerical for Random Forest
        """
        print("🔄 Preprocessing data for ML training...")
        
        # Create a copy to avoid modifying original
        data = df.copy()
        
        # Handle categorical variables with Label Encoding
        categorical_columns = [
            'gender', 'smoking_status', 'exercise_frequency', 
            'dependents', 'existing_insurance', 'risk_tolerance'
        ]
        
        for col in categorical_columns:
            if col in data.columns:
                le = LabelEncoder()
                data[col] = le.fit_transform(data[col])
                self.label_encoders[col] = le
                print(f"✅ Encoded {col}: {list(le.classes_)}")
        
        # Handle medical conditions (convert list to count)
        if 'medical_conditions' in data.columns:
            data['medical_conditions_count'] = data['medical_conditions'].apply(
                lambda x: len(x) if isinstance(x, list) and 'None' not in x else 0
            )
            data = data.drop('medical_conditions', axis=1)
            print("✅ Processed medical conditions")
        
        # Define feature columns (everything except targets)
        target_columns = ['recommended_policy', 'risk_score']
        self.feature_columns = [col for col in data.columns if col not in target_columns]
        
        print(f"📊 Features: {self.feature_columns}")
        print(f"🎯 Targets: {target_columns}")
        
        return data
    
    def train_models(self, data):
        """
        Train Random Forest Models
        - Classifier for Policy Type Prediction
        - Regressor for Risk Score Prediction
        """
        print("🌲 Training Random Forest models...")
        
        # Prepare features and targets
        X = data[self.feature_columns]
        
        # Target 1: Policy Type Classification
        y_policy = data['recommended_policy']
        
        # Target 2: Risk Score Regression
        y_risk = data['risk_score']
        
        # Split data for training and testing
        X_train, X_test, y_policy_train, y_policy_test = train_test_split(
            X, y_policy, test_size=0.2, random_state=42, stratify=y_policy
        )
        
        _, _, y_risk_train, y_risk_test = train_test_split(
            X, y_risk, test_size=0.2, random_state=42
        )
        
        print(f"📈 Training set: {X_train.shape[0]} samples")
        print(f"📊 Test set: {X_test.shape[0]} samples")
        
        # Train Random Forest Classifier for Policy Type
        print("🎯 Training Policy Type Classifier...")
        self.policy_classifier = RandomForestClassifier(
            n_estimators=100,           # 100 decision trees
            max_depth=10,               # Prevent overfitting
            min_samples_split=5,        # Minimum samples to split
            min_samples_leaf=2,         # Minimum samples in leaf
            random_state=42,
            n_jobs=-1                   # Use all CPU cores
        )
        
        self.policy_classifier.fit(X_train, y_policy_train)
        
        # Train Random Forest Regressor for Risk Score
        print("📊 Training Risk Score Regressor...")
        self.risk_regressor = RandomForestRegressor(
            n_estimators=100,
            max_depth=10,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
            n_jobs=-1
        )
        
        self.risk_regressor.fit(X_train, y_risk_train)
        
        # Evaluate models
        self._evaluate_models(X_test, y_policy_test, y_risk_test)
        
        self.is_trained = True
        print("✅ Models trained successfully!")
        
    def _evaluate_models(self, X_test, y_policy_test, y_risk_test):
        """Evaluate model performance - Essential for ML validation!"""
        print("\n📊 Model Evaluation Results:")
        
        # Policy Classifier Evaluation
        y_policy_pred = self.policy_classifier.predict(X_test)
        print("\n🎯 Policy Type Classification Report:")
        print(classification_report(y_policy_test, y_policy_pred))
        
        # Cross-validation for classifier
        cv_scores = cross_val_score(self.policy_classifier, X_test, y_policy_test, cv=5)
        print(f"📈 Policy Classifier CV Accuracy: {cv_scores.mean():.3f} (+/- {cv_scores.std() * 2:.3f})")
        
        # Risk Regressor Evaluation
        y_risk_pred = self.risk_regressor.predict(X_test)
        mse = mean_squared_error(y_risk_test, y_risk_pred)
        r2 = r2_score(y_risk_test, y_risk_pred)
        
        print(f"\n📊 Risk Score Regression Results:")
        print(f"   Mean Squared Error: {mse:.4f}")
        print(f"   R² Score: {r2:.4f}")
        
        # Cross-validation for regressor
        cv_scores = cross_val_score(self.risk_regressor, X_test, y_risk_test, cv=5, scoring='r2')
        print(f"📈 Risk Regressor CV R²: {cv_scores.mean():.3f} (+/- {cv_scores.std() * 2:.3f})")
        
        # Feature Importance Analysis
        self._analyze_feature_importance()
    
    def _analyze_feature_importance(self):
        """Analyze which features are most important - Great for ML understanding!"""
        print("\n🔍 Feature Importance Analysis:")
        
        # Policy Classifier Feature Importance
        policy_importance = pd.DataFrame({
            'feature': self.feature_columns,
            'importance': self.policy_classifier.feature_importances_
        }).sort_values('importance', ascending=False)
        
        print("\n🎯 Top 10 Features for Policy Type Prediction:")
        for i, (_, row) in enumerate(policy_importance.head(10).iterrows()):
            print(f"   {i+1:2d}. {row['feature']:20s} {row['importance']:.3f}")
        
        # Risk Regressor Feature Importance
        risk_importance = pd.DataFrame({
            'feature': self.feature_columns,
            'importance': self.risk_regressor.feature_importances_
        }).sort_values('importance', ascending=False)
        
        print("\n📊 Top 10 Features for Risk Score Prediction:")
        for i, (_, row) in enumerate(risk_importance.head(10).iterrows()):
            print(f"   {i+1:2d}. {row['feature']:20s} {row['importance']:.3f}")
    
    def save_models(self, model_dir='models'):
        """Save trained models and encoders for later use"""
        if not self.is_trained:
            print("❌ Models not trained yet!")
            return
        
        # Create models directory
        os.makedirs(model_dir, exist_ok=True)
        
        # Save models
        joblib.dump(self.policy_classifier, f'{model_dir}/policy_classifier.pkl')
        joblib.dump(self.risk_regressor, f'{model_dir}/risk_regressor.pkl')
        joblib.dump(self.label_encoders, f'{model_dir}/label_encoders.pkl')
        joblib.dump(self.feature_columns, f'{model_dir}/feature_columns.pkl')
        
        print(f"💾 Models saved to {model_dir}/")
        print("   - policy_classifier.pkl")
        print("   - risk_regressor.pkl")
        print("   - label_encoders.pkl")
        print("   - feature_columns.pkl")
    
    def load_models(self, model_dir='models'):
        """Load pre-trained models"""
        try:
            self.policy_classifier = joblib.load(f'{model_dir}/policy_classifier.pkl')
            self.risk_regressor = joblib.load(f'{model_dir}/risk_regressor.pkl')
            self.label_encoders = joblib.load(f'{model_dir}/label_encoders.pkl')
            self.feature_columns = joblib.load(f'{model_dir}/feature_columns.pkl')
            
            self.is_trained = True
            print("✅ Models loaded successfully!")
            return True
        except FileNotFoundError:
            print("❌ Model files not found. Train models first!")
            return False
    
    def predict(self, user_data):
        """
        Make predictions using trained models
        This is what the API will use!
        """
        if not self.is_trained:
            print("❌ Models not trained yet!")
            return None
        
        # Convert user data to DataFrame
        df = pd.DataFrame([user_data])
        
        # Apply same preprocessing as training
        for col, encoder in self.label_encoders.items():
            if col in df.columns:
                # Handle unseen categories
                try:
                    df[col] = encoder.transform(df[col])
                except ValueError:
                    # If category not seen during training, use most common
                    df[col] = 0
        
        # Handle medical conditions
        if 'medical_conditions' in df.columns:
            df['medical_conditions_count'] = df['medical_conditions'].apply(
                lambda x: len(x) if isinstance(x, list) and 'None' not in x else 0
            )
            df = df.drop('medical_conditions', axis=1)
        
        # Ensure all feature columns are present
        for col in self.feature_columns:
            if col not in df.columns:
                df[col] = 0  # Default value
        
        # Select features in correct order
        X = df[self.feature_columns]
        
        # Make predictions
        policy_prediction = self.policy_classifier.predict(X)[0]
        risk_prediction = self.risk_regressor.predict(X)[0]
        
        # Get prediction probabilities for policy
        policy_probabilities = self.policy_classifier.predict_proba(X)[0]
        policy_classes = self.policy_classifier.classes_
        
        return {
            'recommended_policy': policy_prediction,
            'risk_score': float(risk_prediction),
            'policy_probabilities': dict(zip(policy_classes, policy_probabilities))
        }

def train_insurance_models(num_samples=1000):
    """
    Complete ML Pipeline - Perfect for CSE Students!
    1. Generate/Load Data
    2. Preprocess Data
    3. Train Models
    4. Evaluate Performance
    5. Save Models
    """
    print("🚀 Starting Complete ML Training Pipeline...")
    
    # Step 1: Generate or load dataset
    if os.path.exists('insurance_dataset.csv'):
        print("📂 Loading existing dataset...")
        df = pd.read_csv('insurance_dataset.csv')
    else:
        print("🔄 Generating new dataset...")
        df = create_insurance_dataset(num_samples)
    
    print(f"📊 Dataset shape: {df.shape}")
    
    # Step 2: Initialize trainer
    trainer = InsuranceMLTrainer()
    
    # Step 3: Prepare data
    processed_data = trainer.prepare_data(df)
    
    # Step 4: Train models
    trainer.train_models(processed_data)
    
    # Step 5: Save models
    trainer.save_models()
    
    print("\n🎉 ML Training Pipeline Complete!")
    print("✅ Random Forest models trained and saved")
    print("✅ Ready for production use!")
    
    return trainer

if __name__ == "__main__":
    # Run training when executed directly
    trainer = train_insurance_models(1000)
    
    # Test prediction
    print("\n🧪 Testing prediction with sample data...")
    sample_data = {
        'age': 35,
        'gender': 'Male',
        'annual_income': 800000,
        'smoking_status': 'Never',
        'exercise_frequency': 'Moderate',
        'medical_conditions': ['None'],
        'family_size': 3,
        'dependents': 'Yes',
        'monthly_expenses': 50000,
        'savings': 200000,
        'existing_insurance': 'None',
        'coverage_amount': 5000000,
        'premium_budget': 5000,
        'risk_tolerance': 'Moderate'
    }
    
    prediction = trainer.predict(sample_data)
    print(f"🎯 Prediction: {prediction}")
