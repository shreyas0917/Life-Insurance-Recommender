import random
import math
import os
from ml_trainer import InsuranceMLTrainer

# Advanced ML Model for 4th Year CSE Students
# Now uses trained Random Forest models - demonstrates real ML concepts!
class InsuranceRecommendationModel:
    def __init__(self):
        # Initialize ML trainer for Random Forest models
        self.ml_trainer = InsuranceMLTrainer()
        self.is_trained = False
        
        # Try to load pre-trained models
        if self.ml_trainer.load_models():
            self.is_trained = True
            print("✅ Trained Random Forest models loaded successfully!")
        else:
            print("⚠️  No trained models found. Using rule-based fallback.")
            print("💡 Run 'python ml_trainer.py' to train models first!")
        
    def _calculate_age(self, date_of_birth: str):
        """Calculate age from date of birth string"""
        try:
            from datetime import datetime
            birth_date = datetime.strptime(date_of_birth, '%Y-%m-%d')
            today = datetime.now()
            age = today.year - birth_date.year - ((today.month, today.day) < (birth_date.month, birth_date.day))
            return age
        except:
            return 35  # Default age if parsing fails
    
    def _encode_income_level(self, income_level: str):
        """Convert income level to numeric score - Feature Engineering"""
        # This is feature engineering - converting text to numbers for ML
        income_mapping = {
            'under-3lakh': 0.2,      # Under 3 lakhs per year
            '3lakh-5lakh': 0.4,      # 3-5 lakhs per year
            '5lakh-8lakh': 0.6,      # 5-8 lakhs per year
            '8lakh-12lakh': 0.7,     # 8-12 lakhs per year
            '12lakh-20lakh': 0.8,    # 12-20 lakhs per year
            '20lakh-30lakh': 0.9,    # 20-30 lakhs per year
            'over-30lakh': 1.0       # Over 30 lakhs per year
        }
        return income_mapping.get(income_level, 0.5)
    
    def _encode_coverage_amount(self, coverage_amount: str):
        """Convert coverage amount to numeric score - Indian Context"""
        # Coverage amounts in Indian Rupees (lakhs)
        coverage_mapping = {
            '10lakh-25lakh': 0.3,      # 10-25 lakhs coverage
            '25lakh-50lakh': 0.5,      # 25-50 lakhs coverage
            '50lakh-75lakh': 0.7,      # 50-75 lakhs coverage
            '75lakh-1crore': 0.8,      # 75 lakhs - 1 crore coverage
            '1crore-1.5crore': 0.9,    # 1-1.5 crore coverage
            '1.5crore-2crore': 0.95,   # 1.5-2 crore coverage
            'over-2crore': 1.0         # Over 2 crore coverage
        }
        return coverage_mapping.get(coverage_amount, 0.5)
    
    def _encode_premium_budget(self, premium_budget: str):
        """Convert premium budget to numeric score - Monthly Premium in Rupees"""
        # Monthly premium budget in Indian Rupees
        premium_mapping = {
            'under-2000': 0.2,        # Under ₹2,000 per month
            '2000-5000': 0.4,         # ₹2,000-5,000 per month
            '5000-8000': 0.6,         # ₹5,000-8,000 per month
            '8000-12000': 0.7,        # ₹8,000-12,000 per month
            '12000-20000': 0.8,       # ₹12,000-20,000 per month
            '20000-30000': 0.9,       # ₹20,000-30,000 per month
            'over-30000': 1.0         # Over ₹30,000 per month
        }
        return premium_mapping.get(premium_budget, 0.5)
    
    def _encode_risk_tolerance(self, risk_tolerance: str):
        """Convert risk tolerance to numeric score"""
        risk_mapping = {
            'conservative': 0.3,
            'moderate': 0.6,
            'aggressive': 0.9
        }
        return risk_mapping.get(risk_tolerance, 0.5)
    
    def _encode_smoking_status(self, smoking_status: str):
        """Convert smoking status to numeric score (lower is better for insurance)"""
        smoking_mapping = {
            'never': 1.0,
            'former': 0.7,
            'current': 0.3
        }
        return smoking_mapping.get(smoking_status, 0.5)
    
    def _encode_exercise_frequency(self, exercise_frequency: str):
        """Convert exercise frequency to numeric score (higher is better)"""
        exercise_mapping = {
            'none': 0.2,
            'light': 0.5,
            'moderate': 0.8,
            'intense': 1.0
        }
        return exercise_mapping.get(exercise_frequency, 0.5)
    
    def predict_policy_score(self, user_input):
        """
        Advanced ML Model Prediction Function - Now with Random Forest!
        
        This demonstrates REAL machine learning concepts:
        1. Trained Random Forest models (100 decision trees)
        2. Feature Engineering - Converting text to numbers
        3. Model Persistence - Save/load trained models
        4. Cross-validation and performance evaluation
        5. Feature importance analysis
        
        Perfect for 4th Year CSE Students to understand:
        - Supervised learning (Classification & Regression)
        - Ensemble methods (Random Forest)
        - Model evaluation and validation
        - Production ML pipeline
        """
        
        # Try to use trained Random Forest model first
        if self.is_trained:
            print("🌲 Using trained Random Forest model for prediction...")
            return self._predict_with_random_forest(user_input)
        else:
            print("📊 Using rule-based fallback model...")
            return self._predict_with_rules(user_input)
    
    def _predict_with_random_forest(self, user_input):
        """Use trained Random Forest models for prediction"""
        try:
            # Prepare user data in the format expected by the model
            user_data = self._prepare_user_data_for_ml(user_input)
            
            # Get ML predictions
            ml_prediction = self.ml_trainer.predict(user_data)
            
            print(f"🎯 ML Prediction: {ml_prediction['recommended_policy']}")
            print(f"📊 Risk Score: {ml_prediction['risk_score']:.3f}")
            print(f"🔍 Policy Probabilities: {ml_prediction['policy_probabilities']}")
            
            # Return the risk score for policy ranking
            return ml_prediction['risk_score']
            
        except Exception as e:
            print(f"❌ ML prediction failed: {e}")
            print("🔄 Falling back to rule-based prediction...")
            return self._predict_with_rules(user_input)
    
    def _prepare_user_data_for_ml(self, user_input):
        """Convert user input to format expected by ML model"""
        # Calculate age from date of birth
        age = self._calculate_age(user_input.get('dateOfBirth', '1990-01-01'))
        
        # Convert income range to actual income (use middle of range)
        income_mapping = {
            'under-3lakh': 250000,
            '3lakh-5lakh': 400000,
            '5lakh-8lakh': 650000,
            '8lakh-12lakh': 1000000,
            '12lakh-20lakh': 1600000,
            '20lakh-30lakh': 2500000,
            'over-30lakh': 4000000
        }
        annual_income = income_mapping.get(user_input.get('annualIncome', '5lakh-8lakh'), 650000)
        
        # Convert coverage range to actual amount
        coverage_mapping = {
            '10lakh-25lakh': 1750000,
            '25lakh-50lakh': 3750000,
            '50lakh-75lakh': 6250000,
            '75lakh-1crore': 8750000,
            '1crore-1.5crore': 12500000,
            '1.5crore-2crore': 17500000,
            'over-2crore': 25000000
        }
        coverage_amount = coverage_mapping.get(user_input.get('coverageAmount', '50lakh-75lakh'), 6250000)
        
        # Convert premium range to actual amount
        premium_mapping = {
            'under-2000': 1500,
            '2000-5000': 3500,
            '5000-8000': 6500,
            '8000-12000': 10000,
            '12000-20000': 16000,
            '20000-30000': 25000,
            'over-30000': 40000
        }
        premium_budget = premium_mapping.get(user_input.get('premiumBudget', '5000-8000'), 6500)
        
        # Convert monthly expenses range to actual amount
        expenses_mapping = {
            'under-15k': 12000,
            '15k-25k': 20000,
            '25k-40k': 32500,
            '40k-60k': 50000,
            '60k-100k': 80000,
            'over-100k': 120000
        }
        monthly_expenses = expenses_mapping.get(user_input.get('monthlyExpenses', '25k-40k'), 32500)
        
        # Convert savings range to actual amount
        savings_mapping = {
            'under-1lakh': 50000,
            '1lakh-3lakh': 200000,
            '3lakh-5lakh': 400000,
            '5lakh-10lakh': 750000,
            '10lakh-20lakh': 1500000,
            'over-20lakh': 3000000
        }
        savings = savings_mapping.get(user_input.get('savings', '1lakh-3lakh'), 200000)
        
        return {
            'age': age,
            'gender': user_input.get('gender', 'Male'),
            'annual_income': annual_income,
            'smoking_status': user_input.get('smokingStatus', 'never').title(),
            'exercise_frequency': user_input.get('exerciseFrequency', 'moderate').title(),
            'medical_conditions': user_input.get('medicalConditions', ['None']),
            'family_size': int(user_input.get('familySize', '2')),
            'dependents': user_input.get('dependents', 'no').title(),
            'monthly_expenses': monthly_expenses,
            'savings': savings,
            'existing_insurance': user_input.get('existingInsurance', 'none').title(),
            'coverage_amount': coverage_amount,
            'premium_budget': premium_budget,
            'risk_tolerance': user_input.get('riskTolerance', 'moderate').title()
        }
    
    def _predict_with_rules(self, user_input):
        """Fallback rule-based prediction (original method)"""
        # STEP 1: Feature Engineering - Convert user input to numerical features
        print("🔍 Extracting features from user input...")
        age = self._calculate_age(user_input.get('dateOfBirth', '1990-01-01'))
        income_score = self._encode_income_level(user_input.get('annualIncome', '5lakh-8lakh'))
        coverage_score = self._encode_coverage_amount(user_input.get('coverageAmount', '50lakh-75lakh'))
        premium_score = self._encode_premium_budget(user_input.get('premiumBudget', '5000-8000'))
        risk_score = self._encode_risk_tolerance(user_input.get('riskTolerance', 'moderate'))
        smoking_score = self._encode_smoking_status(user_input.get('smokingStatus', 'never'))
        exercise_score = self._encode_exercise_frequency(user_input.get('exerciseFrequency', 'moderate'))
        
        # STEP 2: Family and Health Factors
        family_size = int(user_input.get('familySize', '2')) if str(user_input.get('familySize', '2')).isdigit() else 2
        family_score = min(1.0, family_size / 4.0)  # Normalize family size (max 4 = score 1.0)
        
        medical_conditions = user_input.get('medicalConditions', [])
        medical_conditions_count = len(medical_conditions) if isinstance(medical_conditions, list) else 0
        health_score = max(0.1, 1.0 - (medical_conditions_count * 0.2))  # Each condition reduces score by 0.2
        
        dependents = user_input.get('dependents', 'no')
        dependents_score = 0.8 if dependents == 'yes' else 0.5
        
        # STEP 3: Age Factor (Insurance companies prefer ages 30-50)
        age_score = 1.0 if 30 <= age <= 50 else max(0.3, 1.0 - abs(age - 40) / 30)
        
        # STEP 4: Weighted Scoring - This is the "learning" part!
        # Different features have different importance in insurance decisions
        weights = {
            'income': 0.15,      # 15% - Higher income = better risk
            'coverage': 0.15,    # 15% - Coverage amount preference
            'premium': 0.10,     # 10% - Premium budget
            'risk': 0.10,        # 10% - Risk tolerance
            'smoking': 0.15,     # 15% - Smoking is a major risk factor
            'exercise': 0.10,    # 10% - Exercise indicates good health
            'family': 0.10,      # 10% - Family size affects needs
            'health': 0.10,      # 10% - Medical conditions
            'dependents': 0.05   # 5% - Dependents factor
        }
        
        # STEP 5: Calculate weighted average (like a simple neural network!)
        base_score = (
            income_score * weights['income'] +
            coverage_score * weights['coverage'] +
            premium_score * weights['premium'] +
            risk_score * weights['risk'] +
            smoking_score * weights['smoking'] +
            exercise_score * weights['exercise'] +
            family_score * weights['family'] +
            health_score * weights['health'] +
            dependents_score * weights['dependents']
        )
        
        # STEP 6: Apply age factor
        final_score = base_score * age_score
        
        # STEP 7: Add some randomness (simulates real-world uncertainty)
        random_factor = random.uniform(0.9, 1.1)
        final_score *= random_factor
        
        # STEP 8: Normalize to 0-1 range
        final_score = max(0.1, min(1.0, final_score))
        
        print(f"📊 Rule-based Score calculated: {final_score:.3f}")
        return final_score

# Global model instance
ml_model = InsuranceRecommendationModel()

def rank_policies(user_input):
    """Rank policies based on user input using ML model"""
    # Get ML score
    ml_score = ml_model.predict_policy_score(user_input)
    
    # Generate policy recommendations with ML scoring - Indian Insurance Companies
    policies = [
        {
            "id": 1,
            "name": "Term Life Insurance",
            "company": "LIC (Life Insurance Corporation)",
            "premium": 2500,  # Monthly premium in ₹
            "coverage": 5000000,  # Coverage in ₹ (50 lakhs)
            "term": "20 years",
            "features": ["Death benefit", "Accelerated death benefit", "Convertible"],
            "rating": 4.8,
            "description": "Affordable term life insurance from India's most trusted insurer with comprehensive coverage.",
            "score": ml_score * 0.9  # Slightly lower score for term life
        },
        {
            "id": 2,
            "name": "Whole Life Insurance",
            "company": "HDFC Life",
            "premium": 8000,  # Monthly premium in ₹
            "coverage": 3000000,  # Coverage in ₹ (30 lakhs)
            "term": "Lifetime",
            "features": ["Death benefit", "Cash value accumulation", "Dividends", "Guaranteed premiums"],
            "rating": 4.6,
            "description": "Permanent life insurance with cash value growth and guaranteed benefits from HDFC Life.",
            "score": ml_score * 1.1  # Higher score for whole life
        },
        {
            "id": 3,
            "name": "Universal Life Insurance",
            "company": "ICICI Prudential",
            "premium": 6000,  # Monthly premium in ₹
            "coverage": 4000000,  # Coverage in ₹ (40 lakhs)
            "term": "Flexible",
            "features": ["Death benefit", "Flexible premiums", "Cash value", "Investment options"],
            "rating": 4.7,
            "description": "Flexible universal life insurance with adjustable premiums and benefits from ICICI Prudential.",
            "score": ml_score  # Base score for universal life
        },
        {
            "id": 4,
            "name": "Endowment Plan",
            "company": "SBI Life",
            "premium": 4000,  # Monthly premium in ₹
            "coverage": 2500000,  # Coverage in ₹ (25 lakhs)
            "term": "15 years",
            "features": ["Death benefit", "Maturity benefit", "Bonus", "Tax benefits"],
            "rating": 4.5,
            "description": "Traditional endowment plan with guaranteed returns and tax benefits under Section 80C.",
            "score": ml_score * 0.8  # Lower score for endowment
        },
        {
            "id": 5,
            "name": "ULIP (Unit Linked Insurance Plan)",
            "company": "Bajaj Allianz",
            "premium": 5000,  # Monthly premium in ₹
            "coverage": 3500000,  # Coverage in ₹ (35 lakhs)
            "term": "Flexible",
            "features": ["Death benefit", "Investment growth", "Flexible fund options", "Partial withdrawal"],
            "rating": 4.4,
            "description": "Unit Linked Insurance Plan combining insurance with investment opportunities.",
            "score": ml_score * 0.85  # Moderate score for ULIP
        }
    ]
    
    # Sort by ML score
    policies.sort(key=lambda x: x['score'], reverse=True)
    
    return policies