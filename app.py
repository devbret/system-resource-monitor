from flask import Flask

from monitor.config import HOST, PORT
from monitor.routes import routes

app = Flask(__name__)
app.register_blueprint(routes)

if __name__ == "__main__":
    app.run(host=HOST, port=PORT)
