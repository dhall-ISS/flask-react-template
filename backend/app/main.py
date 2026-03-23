import os

from flask import Flask, jsonify
from flask_cors import CORS

from . import db


def create_app() -> Flask:
    app = Flask(__name__)

    # Compose provides `DATABASE_URL` via environment.
    app.config["SQLALCHEMY_DATABASE_URI"] = os.environ.get("DATABASE_URL")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

    # Allow browser-based frontend to call the backend on a different port.
    CORS(app)

    db.init_app(app)

    @app.get("/health")
    def health():
        # Intentionally does not touch the database so the template boots
        # even before you add models/migrations.
        return jsonify({"status": "ok"})

    return app


app = create_app()

