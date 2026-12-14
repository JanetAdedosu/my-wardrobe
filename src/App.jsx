
import { useState } from "react";
import Wardrobe from "./components/Wardrobe";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  const navigation = [
    { id: "home", label: "Home" },
    { id: "closet", label: "Closet" },
    { id: "generator", label: "Generator" },
    { id: "saved", label: "Saved" },
  ];

  return (
    <div className="app">
      <header className="top-bar">
        <div className="window-dots">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>

        <h1 className="brand">MyWardrobe ♡</h1>

        <nav className="nav-links">
          {navigation.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? "selected" : ""}
              onClick={() => setPage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <img
          src="/images/profile.jpg"
          alt="Profile"
          className="nav-profile"
        />
      </header>

      {page === "home" ? (
        <main className="retro-home">
          <div className="retro-scene">

            {/* COMPUTER */}
            <div className="computer-wrapper">
              <img
                src="/images/retro-computer.png"
                alt="Retro computer"
                className="computer-image"
              />

              <div className="interactive-screen">
                <h2>MyWardrobe ♡</h2>

                <p>
                  Your digital closet
                  <br />
                  & outfit planner
                </p>

                <div className="screen-buttons">
                  <button
                    onClick={() => setPage("closet")}
                  >
                    <span>♧</span>
                    My Closet
                  </button>

                  <button
                    onClick={() => setPage("generator")}
                  >
                    <span>✨</span>
                    Outfit Generator
                  </button>

                  <button
                    onClick={() => setPage("saved")}
                  >
                    <span>♡</span>
                    Saved Looks
                  </button>
                </div>
              </div>
            </div>

            {/* YOUR PORTRAIT */}
            <img
              src="/images/portrait-transparent.png"
              alt="My portrait"
              className="hero-portrait"
            />

          </div>
        </main>
      ) : (
        <main className="page-area">
          <button
            className="back-button"
            onClick={() => setPage("home")}
          >
            ← Back Home
          </button>

          {page === "closet" && <Wardrobe />}

          {page === "generator" && (
            <div className="coming-soon">
              <h2>Outfit Generator ♡</h2>
              <p>Your personal stylist is coming soon!</p>
            </div>
          )}

          {page === "saved" && (
            <div className="coming-soon">
              <h2>Saved Looks ♡</h2>
              <p>Your favorite outfits will appear here.</p>
            </div>
          )}
        </main>
      )}
    </div>
  );
}

export default App;
