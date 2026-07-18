"""
=========================================================
AI LANGUAGE TRANSLATOR
Flask Backend
Compatible with Python 3.14
=========================================================
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
from deep_translator import GoogleTranslator

app = Flask(__name__)
CORS(app)


# =========================================================
# HOME ROUTE
# =========================================================

@app.route("/")
def home():
    return jsonify({
        "status": "running",
        "message": "AI Language Translator Backend is Running 🚀"
    })


# =========================================================
# TRANSLATE ROUTE
# =========================================================

@app.route("/translate", methods=["POST"])
def translate():

    try:

        data = request.get_json()

        if not data:
            return jsonify({
                "error": "No JSON data received."
            }), 400

        text = data.get("text", "").strip()
        source = data.get("source", "auto")
        target = data.get("target", "en")

        if text == "":
            return jsonify({
                "error": "Please enter some text."
            }), 400

        translator = GoogleTranslator(
            source=source,
            target=target
        )

        translated_text = translator.translate(text)

        return jsonify({
            "success": True,
            "translation": translated_text
        })

    except Exception as e:

        return jsonify({
            "success": False,
            "error": str(e)
        }), 500


# =========================================================
# RUN SERVER
# =========================================================

if __name__ == "__main__":

    print("=" * 50)
    print("AI Language Translator Backend Started 🚀")
    print("Running on: http://127.0.0.1:5000")
    print("=" * 50)

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )