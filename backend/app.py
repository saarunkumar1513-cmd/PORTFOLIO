"""Optional Flask + SQLite contact API for the portfolio.

Stores contact submissions in SQLite and optionally forwards them via SMTP
using environment variables (never hardcoded).
"""

import os
import re
import smtplib
import sqlite3
from datetime import datetime, timezone
from email.message import EmailMessage

from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=os.environ.get("ALLOWED_ORIGINS", "*").split(","))

DB_PATH = os.environ.get("CONTACT_DB_PATH", "contact_messages.db")
EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def init_db():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                subject TEXT NOT NULL,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def send_email_notification(name: str, sender_email: str, subject: str, body: str):
    smtp_host = os.environ.get("SMTP_HOST")
    smtp_port = int(os.environ.get("SMTP_PORT", "587"))
    smtp_user = os.environ.get("SMTP_USER")
    smtp_password = os.environ.get("SMTP_PASSWORD")
    recipient = os.environ.get("CONTACT_RECIPIENT_EMAIL")

    if not all([smtp_host, smtp_user, smtp_password, recipient]):
        return False

    msg = EmailMessage()
    msg["Subject"] = f"[Portfolio Contact] {subject}"
    msg["From"] = smtp_user
    msg["To"] = recipient
    msg["Reply-To"] = sender_email
    msg.set_content(f"Name: {name}\nEmail: {sender_email}\n\n{body}")

    with smtplib.SMTP(smtp_host, smtp_port, timeout=15) as server:
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.send_message(msg)
    return True


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200


@app.route("/api/contact", methods=["POST"])
def submit_contact():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip()
    subject = (data.get("subject") or "").strip()
    message = (data.get("message") or "").strip()

    if not name or not email or not subject or len(message) < 10:
        return jsonify({"error": "All fields are required and message must be at least 10 characters."}), 400

    if not EMAIL_PATTERN.match(email):
        return jsonify({"error": "Invalid email format."}), 400

    init_db()
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            "INSERT INTO messages (name, email, subject, message, created_at) VALUES (?, ?, ?, ?, ?)",
            (name, email, subject, message, datetime.now(timezone.utc).isoformat()),
        )
        conn.commit()

    emailed = False
    try:
        emailed = send_email_notification(name, email, subject, message)
    except Exception:
        return jsonify({"error": "Message saved, but email forwarding failed."}), 502

    return jsonify({"status": "received", "emailed": emailed}), 201


if __name__ == "__main__":
    init_db()
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")))

