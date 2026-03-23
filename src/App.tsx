import { useState, useEffect } from "react";
import luffy from "./assets/luffy_eatq.gif";
import "./App.css";

interface Question {
  question: string;
  choix: string[];
  reponse: string;
  indice: string;
}

interface Position {
  x: number;
  y: number;
}

interface Fruit {
  x: number;
  y: number;
}

const questions: Question[] = [
  {
    question: "Quel mot clé déclare une variable qui ne change pas ?",
    choix: ["let", "const", "var", "function"],
    reponse: "const",
    indice: "Son nom vient du mot 'constante'... elle ne change jamais !",
  },
  {
    question: "Quel symbole vérifie l'égalité stricte en JS ?",
    choix: ["==", "=", "===", "!="],
    reponse: "===",
    indice: "Il vérifie à la fois la valeur ET le type. Il a trois signes.",
  },
  {
    question: "Quelle méthode ajoute un élément à la fin d'un tableau ?",
    choix: ["pop", "shift", "push", "splice"],
    reponse: "push",
    indice: "Imagine que tu 'pousses' un élément dans le tableau.",
  },
  {
    question: "Quel mot clé crée une fonction ?",
    choix: ["const", "function", "return", "class"],
    reponse: "function",
    indice: "C'est le mot anglais qui signifie... 'fonction' !",
  },
  {
    question: "Quelle méthode supprime le dernier élément d'un tableau ?",
    choix: ["push", "shift", "splice", "pop"],
    reponse: "pop",
    indice: "Comme une bulle qui éclate à la fin : 'pop' !",
  },
  {
    question: "Quel type de boucle s'arrête quand une condition est fausse ?",
    choix: ["for", "forEach", "while", "map"],
    reponse: "while",
    indice: "En anglais ça veut dire 'tant que'. Elle tourne tant que la condition est vraie.",
  },
  {
    question: "Quelle méthode convertit un string en nombre entier ?",
    choix: ["parseFloat", "parseInt", "Number", "toString"],
    reponse: "parseInt",
    indice: "'parse' = analyser, 'Int' = integer (entier). Pas de virgule !",
  },
  {
    question: "Quel mot clé renvoie une valeur dans une fonction ?",
    choix: ["break", "continue", "return", "yield"],
    reponse: "return",
    indice: "En anglais ça veut dire 'retourner'. La fonction te retourne quelque chose.",
  },
  {
    question: "Quelle méthode filtre les éléments d'un tableau ?",
    choix: ["map", "find", "filter", "reduce"],
    reponse: "filter",
    indice: "Son nom en anglais est exactement ce qu'elle fait : elle 'filtre' !",
  },
  {
    question: "Quel opérateur donne le reste d'une division ?",
    choix: ["/", "*", "-", "%"],
    reponse: "%",
    indice: "10 divisé par 3 = 3, reste 1. Cet opérateur te donne ce reste.",
  },
  {
    question: "Quelle méthode transforme chaque élément d'un tableau en un nouveau tableau ?",
    choix: ["filter", "forEach", "map", "reduce"],
    reponse: "map",
    indice: "Elle 'mappe' chaque valeur vers une nouvelle valeur. Le tableau résultat a la même taille.",
  },
  {
    question: "Comment accède-t-on à la longueur d'un tableau ?",
    choix: ["tableau.size", "tableau.count", "tableau.length", "tableau.len"],
    reponse: "tableau.length",
    indice: "C'est une propriété, pas une méthode. Pas de parenthèses !",
  },
  {
    question: "Quel opérateur combine deux conditions qui doivent être vraies toutes les deux ?",
    choix: ["||", "!", "??", "&&"],
    reponse: "&&",
    indice: "En anglais 'AND'. Les deux doivent être vraies.",
  },
  {
    question: "Comment écrire une fonction fléchée qui double un nombre ?",
    choix: ["function(x) { x * 2 }", "x => x * 2", "x -> x * 2", "(x) { return x * 2 }"],
    reponse: "x => x * 2",
    indice: "Syntaxe ES6 : paramètre, flèche, expression. Pas besoin de 'return' si c'est une seule expression.",
  },
  {
    question: "Quelle méthode vérifie si au moins un élément d'un tableau respecte une condition ?",
    choix: ["every", "find", "includes", "some"],
    reponse: "some",
    indice: "Son contraire est 'every' (tous). 'some' = au moins un.",
  },
  {
    question: "Quel mot clé utilise-t-on pour attendre le résultat d'une promesse ?",
    choix: ["wait", "async", "then", "await"],
    reponse: "await",
    indice: "En anglais 'attendre'. Il doit être dans une fonction 'async'.",
  },
  {
    question: "Comment copier un tableau sans modifier l'original ?",
    choix: ["[...tableau]", "tableau.copy()", "Object.clone(tableau)", "tableau.duplicate()"],
    reponse: "[...tableau]",
    indice: "L'opérateur spread '...' étale les éléments dans un nouveau tableau.",
  },
  {
    question: "Quelle méthode retourne le premier élément d'un tableau qui vérifie une condition ?",
    choix: ["filter", "findIndex", "find", "some"],
    reponse: "find",
    indice: "Elle retourne l'élément lui-même (pas son index). Si rien trouvé, retourne undefined.",
  },
  {
    question: "Comment convertir la string '42' en nombre avec la méthode moderne ?",
    choix: ["parseInt('42')", "+'42'", "Number('42')", "Toutes ces réponses"],
    reponse: "Toutes ces réponses",
    indice: "parseInt, le + unaire, et Number() fonctionnent tous. Le + unaire est le plus court !",
  },
  {
    question: "Quelle structure permet de tester plusieurs valeurs d'une variable ?",
    choix: ["if / else if", "switch", "try / catch", "while"],
    reponse: "switch",
    indice: "Très utile quand on a beaucoup de cas. Chaque cas commence par 'case' et finit par 'break'.",
  },
];

function genererFruits(nb: number, grille: number, positionJoueur: Position): Fruit[] {
  const fruits: Fruit[] = [];
  while (fruits.length < nb) {
    const x = Math.floor(Math.random() * grille);
    const y = Math.floor(Math.random() * grille);
    const dejaPrise =
      fruits.some((f) => f.x === x && f.y === y) ||
      (positionJoueur.x === x && positionJoueur.y === y);
    if (!dejaPrise) {
      fruits.push({ x, y });
    }
  }
  return fruits;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function App() {
  const grille = 8;
  const fruitsParNiveau = 3;

  const [niveau, setNiveau] = useState(1);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [commande, setCommande] = useState("");
  const [fruits, setFruits] = useState<Fruit[]>(() =>
    genererFruits(fruitsParNiveau, grille, { x: 0, y: 0 })
  );
  const [score, setScore] = useState(0);
  const [niveauComplete, setNiveauComplete] = useState(false);
  const [afficherQuestion, setAfficherQuestion] = useState(false);
  const [messageErreur, setMessageErreur] = useState("");
  const [passMobile, setPasMobile] = useState(1);

  useEffect(() => {
    setFruits((prev) => {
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
    if (fruits.length === 0) {
      setNiveauComplete(true);
      setAfficherQuestion(true);
    }
  }, [fruits]);

  function deplacer(dx: number, dy: number) {
    setPosition((prev) => ({
      x: clamp(prev.x + dx, 0, grille - 1),
      y: clamp(prev.y + dy, 0, grille - 1),
    }));
  }

  function validerReponse(choix: string) {
    const bonneReponse = questions[niveau - 1].reponse;
    if (choix === bonneReponse) {
      setAfficherQuestion(false);
      setMessageErreur("");
      passerNiveauSuivant();
    } else {
      setMessageErreur("❌ Mauvaise réponse ! Le niveau recommence...");
      setTimeout(() => {
        const depart: Position = { x: 0, y: 0 };
        setPosition(depart);
        setFruits(genererFruits(fruitsParNiveau + niveau, grille, depart));
        setNiveauComplete(false);
        setAfficherQuestion(false);
        setMessageErreur("");
      }, 1500);
    }
  }

  function passerNiveauSuivant() {
    if (niveau === questions.length) return;
    const prochainNiveau = niveau + 1;
    const depart: Position = { x: 0, y: 0 };
    setNiveau(prochainNiveau);
    setPosition(depart);
    setFruits(genererFruits(fruitsParNiveau + prochainNiveau, grille, depart));
    setNiveauComplete(false);
    setCommande("");
  }

  function reinitialiser() {
    const depart: Position = { x: 0, y: 0 };
    setNiveau(1);
    setScore(0);
    setPosition(depart);
    setFruits(genererFruits(fruitsParNiveau, grille, depart));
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
    deplacer(
      direction === "droite" ? valeur : direction === "gauche" ? -valeur : 0,
      direction === "bas" ? valeur : direction === "haut" ? -valeur : 0
    );
    setCommande("");
  }

  const total = questions.length;
  const progressPercent = ((niveau - 1) / total) * 100;

  return (
    <div className="app">
      <h2>🏴‍☠️ InitierCode — Niveau {niveau}/{questions.length}</h2>

      {/* Barre de progression */}
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        <div className="progress-labels">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={`progress-dot ${i < niveau ? "done" : i === niveau - 1 ? "current" : ""}`} />
          ))}
        </div>
      </div>

      <div className="tuto">
        <p>Tape une commande : <code>droite(2)</code>, <code>gauche(1)</code>, <code>haut(3)</code>, <code>bas(2)</code></p>
        <p>🍈 Collecte tous les fruits du démon, puis réponds à la question JS pour passer au niveau suivant !</p>
      </div>

      <div className="infos">
        <span>🍈 Restantes : {fruits.length}</span>
        <span>🏆 Score : {score}</span>
      </div>

      {niveauComplete && (
        <div className="niveau-complete">
          {niveau === total ? (
            <>
              <p className="victoire">🏆 Félicitations, tu as terminé les 10 niveaux !</p>
              <p className="score-final">Score final : {score} fruits collectés</p>
              <button onClick={reinitialiser}>🔄 Rejouer depuis le début</button>
            </>
          ) : afficherQuestion ? (
            <>
              <p>🎉 Niveau {niveau} complété ! Réponds pour continuer :</p>
              <p className="question">{questions[niveau - 1].question}</p>
              <p className="indice">💡 {questions[niveau - 1].indice}</p>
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
        <>
          {/* Commande clavier */}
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

          {/* Contrôles mobiles */}
          <div className="mobile-controls">
            <div className="mobile-step">
              <span>Pas :</span>
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  className={`step-btn ${passMobile === n ? "active" : ""}`}
                  onClick={() => setPasMobile(n)}
                >
                  {n}
                </button>
              ))}
            </div>
            <div className="dpad">
              <button className="dpad-btn" onClick={() => deplacer(0, -passMobile)}>▲</button>
              <div className="dpad-row">
                <button className="dpad-btn" onClick={() => deplacer(-passMobile, 0)}>◀</button>
                <div className="dpad-center">🏴‍☠️</div>
                <button className="dpad-btn" onClick={() => deplacer(passMobile, 0)}>▶</button>
              </div>
              <button className="dpad-btn" onClick={() => deplacer(0, passMobile)}>▼</button>
            </div>
          </div>
        </>
      )}

      <div
        className="grid"
        style={{ gridTemplateColumns: `repeat(${grille}, 1fr)` }}
      >
        {Array.from({ length: grille * grille }, (_, index) => {
          const x = index % grille;
          const y = Math.floor(index / grille);
          const isPlayer = position.x === x && position.y === y;
          const fruit = fruits.find((f) => f.x === x && f.y === y);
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
