from flask import Blueprint, jsonify, render_template, request

from .config import SAMPLE_INTERVAL_S, STALE_AFTER_S
from .sampler import sampler

routes = Blueprint("routes", __name__)


@routes.before_request
def start_sampler():
    sampler.start()


@routes.after_request
def no_cache_for_api(response):
    if request.path.startswith("/api/"):
        response.headers["Cache-Control"] = "no-store"
    return response


@routes.route("/")
def index():
    return render_template("index.html")


@routes.route("/api/resource")
def resource():
    snapshot, age = sampler.latest(timeout=SAMPLE_INTERVAL_S + 1)
    if snapshot is None:
        return jsonify(error="System metrics are not available yet"), 503
    if age > STALE_AFTER_S:
        return jsonify(error="System metrics are stale"), 503
    return jsonify(snapshot)
