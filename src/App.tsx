import { useState, useEffect } from "react";
import luffy from "./assets/luffy_eatq.gif";
import "./App.css";

function genererFruitDuDemont(nb, gril, positionJoueur) {
  const fruitDuDemont = [];
  while (fruitDuDemont.length < nb) {
    const x = Math.floor(Math.random() * gril);
    const y = Math.floor(Math.random() * gril);
    const dejaPrise =
      fruitDuDemont.some((p) => p.x === x && p.y === y) ||
      (positionJoueur && positionJoueur.x === x && positionJoueur.y === y);
    if (!dejaPrise) {
      fruitDuDemont.push({ x, y, id: `${x}-${y}-${Date.now()}-${fruitDuDemont.length}` });
    }
  }
  return fruitDuDemont;
}

function App() {
  const grille = 8;
  const fruitDuDemontParNiveau = 3;
  const [niveau, setNiveau] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [commande, setCommande] = useState("");
  const [fruitDuDemont, setFruitDuDemont] = useState(() =>
    genererFruitDuDemont(fruitDuDemontParNiveau, grille, { x: 0, y: 0 })
  );
  const [score, setScore] = useState(0);
  const [niveauComplete, setNiveauComplete] = useState(false);

  useEffect(() => {
    setFruitDuDemont((prev) => {
      const nouvelles = prev.filter(
        (p) => !(p.x === position.x && p.y === position.y)
      );
      if (nouvelles.length < prev.length) {
        setScore((s) => s + 1);
      }
      return nouvelles;
    });
  }, [position]);

  useEffect(() => {
    if (fruitDuDemont.length === 0) {
      setNiveauComplete(true);
    }
  }, [fruitDuDemont]);

  function passerNiveauSuivant() {
    if (niveau === 10) return;
    const prochainNiveau = niveau + 1;
    const nbFruitDuDemont = fruitDuDemontParNiveau + prochainNiveau;
    const depart = { x: 0, y: 0 };
    setNiveau(prochainNiveau);
    setPosition(depart);
    setFruitDuDemont(genererFruitDuDemont(nbFruitDuDemont, grille, depart));
    setNiveauComplete(false);
    setCommande("");
  }

  function reinitialiser() {
    const depart = { x: 0, y: 0 };
    setNiveau(1);
    setScore(0);
    setPosition(depart);
    setFruitDuDemont(genererFruitDuDemont(fruitDuDemontParNiveau, grille, depart));
    setNiveauComplete(false);
    setCommande("");
  }

  function executerCommande() {
    const match = commande.match(/(droite|gauche|haut|bas)\((\d+)\)/);
    if (!match) return;
    const direction = match[1];
    const valeur = parseInt(match[2], 10);

    setPosition((prev) => {
      let { x, y } = prev;
      switch (direction) {
        case "droite": x += valeur; break;
        case "gauche": x -= valeur; break;
        case "haut":   y -= valeur; break;
        case "bas":    y += valeur; break;
        default: break;
      }
      x = Math.max(0, Math.min(grille - 1, x));
      y = Math.max(0, Math.min(grille - 1, y));
      return { x, y };
    });
    setCommande("");
  }

  return (
    <div className="app">
      <h2>🏴‍☠️ Luffy - Niveau {niveau}</h2>

      <div className="infos">
        <span>🍈 Restantes : {fruitDuDemont.length}</span>
        <span>🏆 Score total : {score}</span>
      </div>

      {niveauComplete && (
        <div className="niveau-complete">
          {niveau === 10 ? (
            <>
              <p>🏆 Félicitations tu as terminé tous les niveaux !</p>
              <button onClick={reinitialiser}>🔄 Rejouer depuis le début</button>
            </>
          ) : (
            <>
              <p>🎉 Niveau {niveau} complété !</p>
              <button onClick={passerNiveauSuivant}>➡️ Niveau {niveau + 1}</button>
              <button onClick={reinitialiser}>🔄 Recommencer</button>
            </>
          )}
        </div>
      )}

      {!niveauComplete && (
        <div className="controls">
          <input
            type="text"
            value={commande}
            onChange={(e) => setCommande(e.target.value)}
            placeholder="Ex: droite(3)"
            onKeyDown={(e) => e.key === "Enter" && executerCommande()}
          />
          <button onClick={executerCommande}>Exécuter</button>
          <button onClick={reinitialiser}>🔄 Restart</button>
        </div>
      )}

      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${grille}, 120px)` }}
      >
        {[...Array(grille * grille)].map((_, index) => {
          const x = index % grille;
          const y = Math.floor(index / grille);
          const isPlayer = position.x === x && position.y === y;
          const fruit = fruitDuDemont.find((p) => p.x === x && p.y === y);

          return (
            <div key={index} className={`cell ${isPlayer ? "player" : ""}`}>
              {isPlayer ? <img src={luffy} alt="luffy" /> : fruit ? "🍈" : ""}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;