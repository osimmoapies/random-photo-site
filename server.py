# Python server: shows the website and picks a random photo
import json
import os
import random
from http.server import HTTPServer, SimpleHTTPRequestHandler

FOLDER = os.path.dirname(os.path.abspath(__file__))
PHOTOS = os.path.join(FOLDER, "photos")


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=FOLDER, **kwargs)

    def do_GET(self):
        if self.path == "/random":
            files = [f for f in os.listdir(PHOTOS)
                     if f.lower().endswith((".jpg", ".jpeg", ".png", ".gif"))]
            name = random.choice(files)
            data = json.dumps({"photo": "photos/" + name}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(data)
        else:
            super().do_GET()


if __name__ == "__main__":
    print("Open http://localhost:8000 in your browser")
    HTTPServer(("127.0.0.1", 8000), Handler).serve_forever()
