import { Film } from "lucide-react";

function App() {
  return (
    <div className="landing-hero">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="content-wrapper">
              <div className="mb-4">
                <Film
                  size={80}
                  color="#ffffff"
                  strokeWidth={1.5}
                  className="mx-auto"
                />
              </div>

              <h1 className="main-title">Discover Movies Instantly!</h1>

              <p className="subtitle">
                Search through thousands of movies and find your next favorite
                film in seconds
              </p>

              <button
                className="cta-button btn"
                onClick={() => (window.location.href = "/movies")}
              >
                Watch More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
