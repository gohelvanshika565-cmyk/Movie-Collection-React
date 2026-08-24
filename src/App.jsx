import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState([]);
  const [page, setPage] = useState(1)

  function fetchData() {
    fetch(`http://localhost:3000/Movie?_page=${page}&_limit=10`)
      .then((res) => res.json())
      .then((data) => setValue(data))
      .catch((err) => console.log(err));
  }

  useEffect(() => {
    fetchData();
  }, [page]);

  return (
    <>
      <h1 className="heading">Movie Collection</h1>

      <div className="movie-container">
        {value.map((el) => (
          <div className="movie-card" key={el.id}>

            <img
              src={el.image}
              alt={el.title}
              className="movie-image"
            />

            <div className="movie-info">
              <span className="movie-id">ID: {el.id}</span>

              <h2>{el.title}</h2>

              <p>
                <strong>Genre:</strong> {el.genre}
              </p>

              <p>
                <strong>Year:</strong> {el.year}
              </p>

              <p className="rating">
                ⭐ {el.rating}
              </p>
            </div>

          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          ← Prev
        </button>

        <span className="page-number">
          {page}
        </span>

        <button disabled={page === 6} onClick={() => setPage(page + 1)}>
          Next →
        </button>
      </div>
    </>
  );
}

export default App;