from flask import Flask, render_template, jsonify
import json

app = Flask(__name__)

# Load bank data from JSON
def load_bank_data():
    with open("data.json", "r") as file:
        return json.load(file)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/api/bank_rates")
def get_bank_rates():
    data = load_bank_data()
    return jsonify(data)

if __name__ == "__main__":
    app.run(debug=True)
