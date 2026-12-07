from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

PRODUCTS = [
    {"id": 1, "name": "Laptop", "category": "Electronics"},
    {"id": 2, "name": "Headphones", "category": "Audio"},
    {"id": 3, "name": "Monitor", "category": "Display"},
]

@app.route("/")
def home():
    return jsonify({"status": "Product service running"})

@app.route("/products", methods=["GET"])
def get_products():
    return jsonify(PRODUCTS)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)
