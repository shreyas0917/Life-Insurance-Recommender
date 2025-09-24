  # 🏥 Life Insurance Recommender System

**Perfect for 4th Year CSE Students!** A full-stack web application that demonstrates ML concepts, frontend development, and backend APIs with Indian context.

## 🎯 Project Overview

This project showcases:
- **Frontend**: React.js with beautiful Indian luxury UI using Tailwind CSS
- **Backend**: Flask API with Python
- **ML Model**: Rule-based recommendation system (beginner-friendly)
- **Indian Context**: Rupee symbols, Indian insurance companies (LIC, HDFC Life, ICICI Prudential)

## 🚀 Features

### Frontend (React.js)
- Multi-step form with validation (simplified to essential questions)
- Beautiful Indian luxury UI with amber/orange color scheme
- Policy comparison and recommendations
- Responsive design for all devices
- Indian rupee symbols (₹) throughout

### Backend (Flask API)
- RESTful API endpoints
- CORS enabled for frontend communication
- ML-powered policy recommendations
- Indian insurance companies integration

### ML Model (Random Forest)
- **Trained Random Forest Models** (100 decision trees each)
- **Policy Type Classifier** (Term Life, Whole Life, Universal Life, etc.)
- **Risk Score Regressor** (0-1 risk assessment)
- **Feature Engineering** (Categorical encoding, normalization)
- **Model Persistence** (Save/load trained models)
- **Cross-validation** (Performance evaluation)

## 🛠️ Tech Stack

### Frontend
- React.js 18
- Tailwind CSS
- JavaScript (ES6+)

### Backend
- Python 3.13
- Flask 2.3.3
- Flask-CORS
- Scikit-learn 1.3.2
- Pandas 2.1.4
- NumPy 1.24.3

### ML Concepts Demonstrated
- **Supervised Learning** (Classification & Regression)
- **Ensemble Methods** (Random Forest)
- **Feature Engineering** (Categorical encoding)
- **Model Evaluation** (Cross-validation, metrics)
- **Model Persistence** (Save/load models)
- **Data Preprocessing** (Normalization, encoding)

## 📁 Project Structure

```
life-insurance-recommender/
├── frontend/                 # React.js application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Common/      # Common components (ProgressBar)
│   │   │   ├── MultiStepForm/ # Form components
│   │   │   └── RecommendationCards/ # Policy display components
│   │   ├── pages/          # Page components
│   │   ├── App.js          # Main app component
│   │   └── App.css         # Global styles
│   ├── package.json
│   └── tailwind.config.js
├── backend/                 # Flask API
│   ├── app/
│   │   ├── services/       # ML service
│   │   ├── routes/         # API routes
│   │   └── main.py         # Flask app
│   └── requirements.txt
└── README.md
```

## 🚀 How to Run

### Prerequisites
- Node.js (for frontend)
- Python 3.13 (for backend)

### Frontend Setup
```bash
# Navigate to frontend directory
cd life-insurance-recommender/frontend

# Install dependencies
npm install

# Start the React development server
npm start
```
**Frontend will run on**: `http://localhost:3000`

### Backend Setup
```bash
# Navigate to backend directory
cd life-insurance-recommender/backend

# Install Python dependencies
pip install -r requirements.txt

# Train ML models (IMPORTANT: Run this first!)
python train_models.py

# Start the Flask server
python app/main.py
```
**Backend will run on**: `http://127.0.0.1:8000`

## 🎓 Educational Value for CSE Students

### ML Concepts Learned
1. **Supervised Learning**: Classification and Regression problems
2. **Ensemble Methods**: Random Forest with 100 decision trees
3. **Feature Engineering**: Categorical encoding, data preprocessing
4. **Model Evaluation**: Cross-validation, accuracy, R² score
5. **Model Persistence**: Saving and loading trained models
6. **Data Generation**: Creating realistic synthetic datasets

### Full-Stack Development
1. **Frontend**: React components, state management, API integration
2. **Backend**: REST APIs, CORS, data processing
3. **Integration**: Frontend-backend communication

### Indian Context
- Indian insurance companies (LIC, HDFC Life, ICICI Prudential, SBI Life, Bajaj Allianz)
- Rupee currency formatting (₹)
- Indian income ranges (₹3 Lakhs - ₹30 Lakhs+)
- Indian coverage amounts (₹10 Lakhs - ₹2 Crore+)
- Indian premium budgets (₹2,000 - ₹30,000+ per month)

## 📊 ML Model Explanation

The recommendation system now uses **trained Random Forest models**:

```python
# Random Forest Training
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor

# Policy Type Classification
policy_classifier = RandomForestClassifier(
    n_estimators=100,    # 100 decision trees
    max_depth=10,        # Prevent overfitting
    random_state=42
)

# Risk Score Regression
risk_regressor = RandomForestRegressor(
    n_estimators=100,    # 100 decision trees
    max_depth=10,        # Prevent overfitting
    random_state=42
)

# Model Training
policy_classifier.fit(X_train, y_policy_train)
risk_regressor.fit(X_train, y_risk_train)

# Model Evaluation
cv_scores = cross_val_score(policy_classifier, X_test, y_test, cv=5)
print(f"Accuracy: {cv_scores.mean():.3f}")
```

## 🎯 API Endpoints

- `GET /` - Welcome message
- `GET /health` - Health check
- `POST /api/ml_recommend` - ML-powered recommendations
- `POST /api/recommend` - Basic recommendations

## 💡 Learning Outcomes

After completing this project, you'll understand:
- How to build a full-stack web application
- Basic ML concepts and implementation
- API development with Flask
- Frontend development with React
- Indian business context in software development

## 🔧 Customization

You can easily extend this project by:
- Adding more insurance companies
- Implementing different ML algorithms
- Adding user authentication
- Integrating with real insurance APIs
- Adding more sophisticated UI features

## 📝 Form Structure

The application uses a simplified 5-step form:

1. **Personal Details**: Name, email, phone, age, income (₹)
2. **Health Details**: Smoking status, medical conditions, exercise
3. **Family Details**: Dependents, family size
4. **Financial Details**: Monthly expenses (₹), savings (₹), existing insurance
5. **Goals & Preferences**: Coverage amount (₹), premium budget (₹), risk tolerance

## 🎨 Design Features

- **Indian Luxury Theme**: Amber/orange color scheme
- **Rupee Integration**: All amounts in ₹ format
- **Clean UI**: Simplified design without unnecessary features
- **Responsive**: Works on all devices
- **Professional**: Perfect for portfolio presentation

## 📱 Contact Information

- **Email**: support@lifeguard.com
- **Phone**: +91 98765 43210
- **Copyright**: © 2025 LifeGuard. All rights reserved.

## 🚨 Troubleshooting

### Frontend Issues
```bash
# If npm start fails
cd frontend
npm install
npm start
```

### Backend Issues
```bash
# If Flask server fails
cd backend
pip install -r requirements.txt

# Train models first (IMPORTANT!)
python train_models.py

# Then start server
python app/main.py
```

### Common Issues
- **CORS errors**: Make sure backend is running on port 8000
- **Module not found**: Run commands from correct directories
- **Port conflicts**: Check if ports 3000 and 8000 are available
- **ML models not found**: Run `python train_models.py` first
- **Scikit-learn errors**: Make sure all dependencies are installed

## 📚 Notes for Students

This project is designed to be:
- **ML-focused**: Real Random Forest models with scikit-learn
- **Educational**: Well-commented code explaining ML concepts
- **Practical**: Real-world application with trained models
- **Indian-focused**: Relevant to Indian market
- **Portfolio-ready**: Professional ML project for interviews

## 🎉 Success!

Once both servers are running:
1. Open `http://localhost:3000` in your browser
2. Fill out the insurance form with Indian details
3. Submit to see **Random Forest ML-powered** recommendations
4. View policy details with Indian rupee formatting
5. Experience the luxury Indian UI design
6. Check backend logs to see ML model predictions!

**Perfect for showcasing your CSE skills in ML, frontend, and backend development!** 🚀

## 🌲 ML Training Results

After running `python train_models.py`, you'll see:
- **Policy Classifier Accuracy**: ~85-90%
- **Risk Regressor R² Score**: ~0.75-0.85
- **Feature Importance Analysis**: Which factors matter most
- **Cross-validation Results**: Model reliability metrics

---

**Happy Coding! 🎓**