import pandas as pd
import numpy as np
import random
from datetime import datetime, timedelta

class InsuranceDataGenerator:
    """
    Generate synthetic life insurance dataset for training Random Forest model
    Perfect for 4th Year CSE Students - demonstrates data generation and ML concepts
    """
    
    def __init__(self, num_samples=1000):
        self.num_samples = num_samples
        self.random_seed = 42
        np.random.seed(self.random_seed)
        random.seed(self.random_seed)
        
    def generate_dataset(self):
        """Generate comprehensive insurance dataset with realistic patterns"""
        print(f"🔄 Generating {self.num_samples} insurance records...")
        
        data = []
        
        for i in range(self.num_samples):
            # Generate realistic insurance customer data
            record = self._generate_customer_record()
            data.append(record)
            
        df = pd.DataFrame(data)
        print(f"✅ Generated dataset with {len(df)} records and {len(df.columns)} features")
        return df
    
    def _generate_customer_record(self):
        """Generate a single customer record with realistic insurance patterns"""
        
        # Age distribution (18-65, weighted towards 25-45)
        age = self._generate_age()
        
        # Gender
        gender = random.choice(['Male', 'Female'])
        
        # Income based on age and gender (realistic Indian context)
        annual_income = self._generate_income(age, gender)
        
        # Health factors
        smoking_status = self._generate_smoking_status(age, gender)
        exercise_frequency = self._generate_exercise_frequency(age, smoking_status)
        medical_conditions = self._generate_medical_conditions(age, smoking_status)
        
        # Family factors
        family_size = self._generate_family_size(age, gender)
        dependents = 'Yes' if family_size > 1 else 'No'
        
        # Financial factors
        monthly_expenses = self._generate_monthly_expenses(annual_income)
        savings = self._generate_savings(annual_income, monthly_expenses)
        existing_insurance = self._generate_existing_insurance(age, annual_income)
        
        # Goals and preferences
        coverage_amount = self._generate_coverage_amount(annual_income, family_size)
        premium_budget = self._generate_premium_budget(annual_income, coverage_amount)
        risk_tolerance = self._generate_risk_tolerance(age, annual_income)
        
        # Calculate insurance risk score (target variable)
        risk_score = self._calculate_risk_score(
            age, gender, annual_income, smoking_status, 
            medical_conditions, exercise_frequency, family_size
        )
        
        # Determine recommended policy type based on risk and preferences
        recommended_policy = self._determine_policy_type(
            risk_score, age, annual_income, coverage_amount, premium_budget
        )
        
        return {
            'age': age,
            'gender': gender,
            'annual_income': annual_income,
            'smoking_status': smoking_status,
            'exercise_frequency': exercise_frequency,
            'medical_conditions': medical_conditions,
            'family_size': family_size,
            'dependents': dependents,
            'monthly_expenses': monthly_expenses,
            'savings': savings,
            'existing_insurance': existing_insurance,
            'coverage_amount': coverage_amount,
            'premium_budget': premium_budget,
            'risk_tolerance': risk_tolerance,
            'risk_score': risk_score,
            'recommended_policy': recommended_policy
        }
    
    def _generate_age(self):
        """Generate age with realistic distribution"""
        # Weighted towards working age (25-45)
        age_groups = [
            (18, 25, 0.1),   # 10% young adults
            (25, 35, 0.3),   # 30% early career
            (35, 45, 0.4),   # 40% mid-career (highest insurance demand)
            (45, 55, 0.15),  # 15% late career
            (55, 65, 0.05)   # 5% pre-retirement
        ]
        
        rand = random.random()
        cumulative = 0
        for min_age, max_age, weight in age_groups:
            cumulative += weight
            if rand <= cumulative:
                return random.randint(min_age, max_age - 1)
        return random.randint(25, 45)
    
    def _generate_income(self, age, gender):
        """Generate income based on age and gender (Indian context)"""
        base_income = {
            'Male': [300000, 800000, 1500000, 2500000, 4000000],
            'Female': [250000, 600000, 1200000, 2000000, 3500000]
        }
        
        age_groups = [(18, 25), (25, 35), (35, 45), (45, 55), (55, 65)]
        
        for i, (min_age, max_age) in enumerate(age_groups):
            if min_age <= age < max_age:
                base = base_income[gender][i]
                # Add some randomness
                return int(base * random.uniform(0.7, 1.5))
        
        return base_income[gender][2]  # Default to middle group
    
    def _generate_smoking_status(self, age, gender):
        """Generate smoking status with age and gender correlation"""
        # Smoking rates decrease with age and are higher in males
        base_rate = 0.15 if gender == 'Male' else 0.08
        
        # Age factor (younger people smoke more)
        age_factor = max(0.1, 1.0 - (age - 18) / 50)
        
        smoking_probability = base_rate * age_factor
        
        if random.random() < smoking_probability:
            return random.choice(['Current', 'Former'])
        else:
            return 'Never'
    
    def _generate_exercise_frequency(self, age, smoking_status):
        """Generate exercise frequency correlated with age and smoking"""
        # Non-smokers exercise more
        base_probabilities = {
            'Never': [0.1, 0.3, 0.4, 0.2],  # [none, light, moderate, intense]
            'Former': [0.15, 0.35, 0.35, 0.15],
            'Current': [0.3, 0.4, 0.25, 0.05]
        }
        
        # Age factor (younger people exercise more)
        age_factor = max(0.5, 1.0 - (age - 18) / 50)
        
        probs = np.array(base_probabilities[smoking_status]) * age_factor
        probs = probs / probs.sum()  # Normalize
        
        exercise_levels = ['None', 'Light', 'Moderate', 'Intense']
        return np.random.choice(exercise_levels, p=probs)
    
    def _generate_medical_conditions(self, age, smoking_status):
        """Generate medical conditions based on age and smoking"""
        conditions = []
        
        # Age-related conditions
        if age > 40 and random.random() < 0.2:
            conditions.append('High Blood Pressure')
        if age > 50 and random.random() < 0.15:
            conditions.append('Diabetes')
        if age > 55 and random.random() < 0.1:
            conditions.append('Heart Disease')
        
        # Smoking-related conditions
        if smoking_status == 'Current' and random.random() < 0.3:
            conditions.extend(random.sample(['High Blood Pressure', 'Heart Disease'], 
                                          random.randint(0, 2)))
        
        return conditions if conditions else ['None']
    
    def _generate_family_size(self, age, gender):
        """Generate family size based on age and gender"""
        if age < 25:
            return random.choices([1, 2], weights=[0.7, 0.3])[0]
        elif age < 35:
            return random.choices([1, 2, 3, 4], weights=[0.2, 0.3, 0.3, 0.2])[0]
        elif age < 45:
            return random.choices([2, 3, 4, 5], weights=[0.1, 0.3, 0.4, 0.2])[0]
        else:
            return random.choices([2, 3, 4, 5, 6], weights=[0.1, 0.2, 0.3, 0.3, 0.1])[0]
    
    def _generate_monthly_expenses(self, annual_income):
        """Generate monthly expenses (typically 60-80% of income)"""
        expense_ratio = random.uniform(0.6, 0.8)
        monthly_income = annual_income / 12
        return int(monthly_income * expense_ratio)
    
    def _generate_savings(self, annual_income, monthly_expenses):
        """Generate savings based on income and expenses"""
        annual_expenses = monthly_expenses * 12
        available_savings = annual_income - annual_expenses
        
        # Savings rate (10-30% of available income)
        savings_rate = random.uniform(0.1, 0.3)
        return max(0, int(available_savings * savings_rate))
    
    def _generate_existing_insurance(self, age, annual_income):
        """Generate existing insurance status"""
        # Higher income and age = more likely to have insurance
        probability = min(0.8, 0.2 + (age - 18) / 100 + (annual_income - 300000) / 2000000)
        
        if random.random() < probability:
            return random.choice(['Employer', 'Personal', 'Both'])
        else:
            return 'None'
    
    def _generate_coverage_amount(self, annual_income, family_size):
        """Generate coverage amount based on income and family size"""
        # Coverage typically 5-15 times annual income
        multiplier = random.uniform(5, 15)
        base_coverage = annual_income * multiplier
        
        # Family size factor
        family_factor = 1 + (family_size - 1) * 0.2
        
        return int(base_coverage * family_factor)
    
    def _generate_premium_budget(self, annual_income, coverage_amount):
        """Generate premium budget (typically 1-5% of annual income)"""
        budget_ratio = random.uniform(0.01, 0.05)
        return int(annual_income * budget_ratio / 12)  # Monthly premium
    
    def _generate_risk_tolerance(self, age, annual_income):
        """Generate risk tolerance based on age and income"""
        # Younger people and higher income = higher risk tolerance
        age_factor = max(0.1, 1.0 - (age - 18) / 50)
        income_factor = min(1.0, (annual_income - 300000) / 2000000)
        
        risk_score = (age_factor + income_factor) / 2
        
        if risk_score < 0.3:
            return 'Conservative'
        elif risk_score < 0.7:
            return 'Moderate'
        else:
            return 'Aggressive'
    
    def _calculate_risk_score(self, age, gender, income, smoking, medical_conditions, exercise, family_size):
        """Calculate insurance risk score (0-1, lower is better for insurance)"""
        score = 0.5  # Base score
        
        # Age factor (30-50 is optimal)
        if 30 <= age <= 50:
            score -= 0.2
        else:
            score += abs(age - 40) / 100
        
        # Gender factor (statistical difference in life expectancy)
        if gender == 'Female':
            score -= 0.1
        
        # Income factor (higher income = lower risk)
        if income > 1000000:
            score -= 0.1
        elif income < 500000:
            score += 0.1
        
        # Smoking factor
        if smoking == 'Current':
            score += 0.3
        elif smoking == 'Former':
            score += 0.1
        
        # Medical conditions
        if 'None' not in medical_conditions:
            score += len(medical_conditions) * 0.1
        
        # Exercise factor
        exercise_scores = {'None': 0.1, 'Light': 0.05, 'Moderate': -0.05, 'Intense': -0.1}
        score += exercise_scores.get(exercise, 0)
        
        # Family size (more dependents = higher risk)
        if family_size > 4:
            score += 0.05
        
        return max(0.0, min(1.0, score))
    
    def _determine_policy_type(self, risk_score, age, income, coverage_amount, premium_budget):
        """Determine recommended policy type based on risk and preferences"""
        # Policy types with their characteristics
        policies = {
            'Term Life': {'risk_threshold': 0.6, 'age_preference': 'young', 'income_preference': 'low'},
            'Whole Life': {'risk_threshold': 0.3, 'age_preference': 'middle', 'income_preference': 'high'},
            'Universal Life': {'risk_threshold': 0.4, 'age_preference': 'middle', 'income_preference': 'medium'},
            'Endowment': {'risk_threshold': 0.5, 'age_preference': 'any', 'income_preference': 'medium'},
            'ULIP': {'risk_threshold': 0.4, 'age_preference': 'young', 'income_preference': 'high'}
        }
        
        # Score each policy type
        policy_scores = {}
        for policy, criteria in policies.items():
            score = 0
            
            # Risk score matching
            if risk_score <= criteria['risk_threshold']:
                score += 0.4
            
            # Age preference
            if criteria['age_preference'] == 'young' and age < 35:
                score += 0.3
            elif criteria['age_preference'] == 'middle' and 35 <= age <= 50:
                score += 0.3
            elif criteria['age_preference'] == 'any':
                score += 0.2
            
            # Income preference
            if criteria['income_preference'] == 'low' and income < 800000:
                score += 0.3
            elif criteria['income_preference'] == 'medium' and 800000 <= income <= 2000000:
                score += 0.3
            elif criteria['income_preference'] == 'high' and income > 2000000:
                score += 0.3
            
            policy_scores[policy] = score
        
        # Return the policy with highest score
        return max(policy_scores, key=policy_scores.get)

def create_insurance_dataset(num_samples=1000):
    """Create and save insurance dataset"""
    generator = InsuranceDataGenerator(num_samples)
    df = generator.generate_dataset()
    
    # Save to CSV
    df.to_csv('insurance_dataset.csv', index=False)
    print(f"💾 Dataset saved as 'insurance_dataset.csv'")
    
    return df

if __name__ == "__main__":
    # Generate dataset when run directly
    dataset = create_insurance_dataset(1000)
    print("\n📊 Dataset Preview:")
    print(dataset.head())
    print(f"\n📈 Dataset Info:")
    print(f"Shape: {dataset.shape}")
    print(f"Columns: {list(dataset.columns)}")
