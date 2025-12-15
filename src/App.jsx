import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [joke, setJoke] = useState("");

  const getJoke = () => {
    fetch("https://v2.jokeapi.dev/joke/Any?safe-mode=false")
      .then(res => res.json())
      .then(data => {
        if (data.type === "twopart") {
          setJoke(`${data.setup}\n${data.delivery}`);
        } else {
          setJoke(data.joke);
        }
      })
      .catch(() => {
        setJoke("Error loading adult joke.");
      });
  };

  useEffect(() => {
    getJoke();
  }, []);

  return (
    <div className="container text-center mt-5">
      <h1 className="text-success"> Joke Generator</h1>

      <pre>{joke}</pre>

      <button onClick={getJoke} className="btn btn-success mt-3">
        Get Joke
      </button>
    </div>
  );
}

export default App;
