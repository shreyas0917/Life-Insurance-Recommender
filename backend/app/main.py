from flask import Flask, request, jsonify
from flask_cors import CORS
from services.ml_service import rank_policies
import json

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000"])

@app.route("/")
def root():
    return {"message": "Welcome to Life Insurance Recommender API", "version": "1.0.0"}

@app.route("/health")
def health_check():
    return {"status": "healthy", "message": "API is running"}

@app.route("/api/ml_recommend", methods=["POST"])
def ml_recommend():
    try:
        user_input = request.get_json()
        recommendations = rank_policies(user_input)
        return jsonify({"recommendations": recommendations})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/recommend", methods=["POST"])
def recommend():
    try:
        user_input = request.get_json()
        # Simple fallback recommendations
        recommendations = [
            {
                "id": 1,
                "name": "Term Life Insurance",
                "company": "SecureLife",
                "premium": 45,
                "coverage": 500000,
                "term": "20 years",
                "features": ["Death benefit", "Accelerated death benefit", "Convertible"],
                "rating": 4.8,
                "description": "Affordable term life insurance with comprehensive coverage and flexible options."
            },
            {
                "id": 2,
                "name": "Whole Life Insurance",
                "company": "LifetimeGuard",
                "premium": 120,
                "coverage": 300000,
                "term": "Lifetime",
                "features": ["Death benefit", "Cash value accumulation", "Dividends", "Guaranteed premiums"],
                "rating": 4.6,
                "description": "Permanent life insurance with cash value growth and guaranteed benefits."
            },
            {
                "id": 3,
                "name": "Universal Life Insurance",
                "company": "FlexiLife",
                "premium": 85,
                "coverage": 400000,
                "term": "Flexible",
                "features": ["Death benefit", "Flexible premiums", "Cash value", "Investment options"],
                "rating": 4.7,
                "description": "Flexible universal life insurance with adjustable premiums and benefits."
            }
        ]
        return jsonify({"recommendations": recommendations})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=8000)