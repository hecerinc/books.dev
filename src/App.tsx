import { useState, useEffect } from "react";
import "./App.css";

interface Book {
  id: number;
  title: string;
  author: string;
  image: string;
  file: string;
  filename: string;
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/pdfs")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load books");
        }
        return response.json();
      })
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container">
        <h2>Loading books...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <h2>Error: {error}</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Book Collection</h1>
      <div className="books-grid">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <a
              href={`http://localhost:5000/${book.file}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={`http://localhost:5000/${book.image}`}
                alt={book.title}
                className="book-image"
              />
            </a>
            <div className="book-info">
              <h3 className="book-title">{book.filename}</h3>
              <p className="book-author">{book.author}</p>
              <a
                href={`http://localhost:5000/${book.file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="book-link"
              >
                Read Book →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
