from flask import Flask, jsonify
import glob
import os
from flask_cors import CORS
from pathlib import Path

app = Flask(__name__, static_folder="books", static_url_path="")
CORS(app)


@app.route("/api/pdfs", methods=["GET"])
def get_pdfs():
    """
    Returns a JSON array of PDF files found in the current directory.
    Each object has the shape: {file: filepath}
    """
    # Get all PDF files in the current directory
    pdf_files = glob.glob("books/**/*.pdf", recursive=True)

    # Create array of objects with shape {file: filepath}
    result = []
    for i, filepath in enumerate(pdf_files):
        p = Path(filepath)
        parts = p.parts[1:]  # Remove 'books' from the path
        fname = Path(os.path.join(*parts))
        parts = list(parts)
        parts[-1] = f"{p.stem}.jpg"
        print(p.name.encode("utf-8").decode("utf-8"))
        image = Path(os.path.join(*parts))
        result.append(
            {
                "id": i + 1,
                "filename": p.name,
                "file": fname.as_posix(),
                "image": image.as_posix(),
            }
        )

    return jsonify(result)


@app.route("/", methods=["GET"])
def index():
    return jsonify({"message": "PDF listing API. Use /api/pdfs to get list of PDFs"})


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
