import { useState, useEffect } from "react";
import luffy from "./assets/luffy_eatq.gif";
import "./App.css";

const questions = [
  {
    question: "Quel mot clé déclare une variable qui ne change pas ?",
    choix: ["let", "const", "var", "function"],
    reponse: "const",
  },
  {
    question: "Quel symbole vérifie l'égalité stricte en JS ?",
    choix: ["==", "=", "===", "!="],
    reponse: "===",
  },
  {
    question: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
    choix: ["pop", "shift", "push", "splice"],
    reponse: "push",
  },
  {
    question: "Quel mot clé crée une fonction ?",
    choix: ["const", "function", "return", "class"],
    reponse: "function",
  },
  {
    question: "Quelle méthode supprime le dernier élément d'un tableau ?",
    choix: ["push", "shift", "splice", "pop"],
    reponse: "pop",
  },
  {
    question: "Quel type de boucle s'arrête quand une condition est fausse ?",
    choix: ["for", "forEach", "while", "map"],
    reponse: "while",
  },
  {
    question: "Quelle méthode convertit un string en nombre entier ?",
    choix: ["parseFloat", "parseInt", "Number", "toString"],
    reponse: "parseInt",
  },
  {
    question: "Quel mot clé renvoie une valeur dans une fonction ?",
    choix: ["break", "continue", "return", "yield"],
    reponse: "return",
  },
  {
    question: "Quelle méthode filtre les éléments d'un tableau ?",
    choix: ["map", "find", "filter", "reduce"],
    reponse: "filter",
  },
  {
    question: "Quel opérateur donne le reste d'une division ?",
    choix: ["/", "*", "-", "%"],
    reponse: "%",
  },
];

function genererFruitDuDemont(nb, gril, positionJoueur) {
  const fruitDuDemont = [];
  while (fruitDuDemont.length < nb) {
    const x = Math.floor(Math.random() * gril);
    const y = Math.floor(Math.random() * gril);
    const dejaPrise =
      fruitDuDemont.some((f) => f.x === x && f.y === y) ||
      (positionJoueur && positionJoueur.x === x && positionJoueur.y === y);
    if (!dejaPrise) {
      fruitDuDemont.push({ x, y });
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
  const [afficherQuestion, setAfficherQuestion] = useState(false);
  const [messageErreur, setMessageErreur] = useState("");

  useEffect(() => {
    setFruitDuDemont((prev) => {
      const nouvelles = prev.filter(
        (f) => !(f.x === position.x && f.y === position.y)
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
      setAfficherQuestion(true);
    }
  }, [fruitDuDemont]);

  function validerReponse(choix) {
    const bonneReponse = questions[niveau - 1].reponse;
    if (choix === bonneReponse) {
      setAfficherQuestion(false);
      setMessageErreur("");
      passerNiveauSuivant();
    } else {
      setMessageErreur("❌ Mauvaise réponse ! Le niveau recommence...");
      setTimeout(() => {
        const depart = { x: 0, y: 0 };
        setPosition(depart);
        setFruitDuDemont(genererFruitDuDemont(fruitDuDemontParNiveau + niveau, grille, depart));
        setNiveauComplete(false);
        setAfficherQuestion(false);
        setMessageErreur("");
      }, 1500);
    }
  }

  function passerNiveauSuivant() {
    if (niveau === 10) return;
    const prochainNiveau = niveau + 1;
    const depart = { x: 0, y: 0 };
    setNiveau(prochainNiveau);
    setPosition(depart);
    setFruitDuDemont(genererFruitDuDemont(fruitDuDemontParNiveau + prochainNiveau, grille, depart));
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
    setAfficherQuestion(false);
    setMessageErreur("");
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
          ) : afficherQuestion ? (
            <>
              <p>🎉 Niveau {niveau} complété ! Réponds pour continuer :</p>
              <p className="question">{questions[niveau - 1].question}</p>
              <div className="choix">
                {questions[niveau - 1].choix.map((c) => (
                  <button key={c} onClick={() => validerReponse(c)}>
                    {c}
                  </button>
                ))}
              </div>
              {messageErreur && <p className="erreur">{messageErreur}</p>}
            </>
          ) : null}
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
          const fruit = fruitDuDemont.find((f) => f.x === x && f.y === y);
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