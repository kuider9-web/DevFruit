import { useState, useEffect, useMemo } from "react";
import luffy from "./assets/luffy_eatq.gif";
import { playSound } from "./sounds";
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

interface Raté {
  question: string;
  bonneReponse: string;
}

interface Particle {
  left: string;
  delay: string;
  duration: string;
  size: string;
  opacity: number;
}

const questions: Question[] = [
  { question: "Quel mot clé déclare une variable qui ne change pas ?", choix: ["let", "const", "var", "function"], reponse: "const", indice: "Son nom vient du mot 'constante'... elle ne change jamais !" },
  { question: "Quel symbole vérifie l'égalité stricte en JS ?", choix: ["==", "=", "===", "!="], reponse: "===", indice: "Il vérifie à la fois la valeur ET le type. Il a trois signes." },
  { question: "Quelle méthode ajoute un élément à la fin d'un tableau ?", choix: ["pop", "shift", "push", "splice"], reponse: "push", indice: "Imagine que tu 'pousses' un élément dans le tableau." },
  { question: "Quel mot clé crée une fonction ?", choix: ["const", "function", "return", "class"], reponse: "function", indice: "C'est le mot anglais qui signifie... 'fonction' !" },
  { question: "Quelle méthode supprime le dernier élément d'un tableau ?", choix: ["push", "shift", "splice", "pop"], reponse: "pop", indice: "Comme une bulle qui éclate à la fin : 'pop' !" },
  { question: "Quel type de boucle s'arrête quand une condition est fausse ?", choix: ["for", "forEach", "while", "map"], reponse: "while", indice: "En anglais ça veut dire 'tant que'. Elle tourne tant que la condition est vraie." },
  { question: "Quelle méthode convertit un string en nombre entier ?", choix: ["parseFloat", "parseInt", "Number", "toString"], reponse: "parseInt", indice: "'parse' = analyser, 'Int' = integer (entier). Pas de virgule !" },
  { question: "Quel mot clé renvoie une valeur dans une fonction ?", choix: ["break", "continue", "return", "yield"], reponse: "return", indice: "En anglais ça veut dire 'retourner'. La fonction te retourne quelque chose." },
  { question: "Quelle méthode filtre les éléments d'un tableau ?", choix: ["map", "find", "filter", "reduce"], reponse: "filter", indice: "Son nom en anglais est exactement ce qu'elle fait : elle 'filtre' !" },
  { question: "Quel opérateur donne le reste d'une division ?", choix: ["/", "*", "-", "%"], reponse: "%", indice: "10 divisé par 3 = 3, reste 1. Cet opérateur te donne ce reste." },
  { question: "Quelle méthode transforme chaque élément d'un tableau en un nouveau tableau ?", choix: ["filter", "forEach", "map", "reduce"], reponse: "map", indice: "Elle 'mappe' chaque valeur vers une nouvelle valeur. Le tableau résultat a la même taille." },
  { question: "Comment accède-t-on à la longueur d'un tableau ?", choix: ["tableau.size", "tableau.count", "tableau.length", "tableau.len"], reponse: "tableau.length", indice: "C'est une propriété, pas une méthode. Pas de parenthèses !" },
  { question: "Quel opérateur combine deux conditions qui doivent être vraies toutes les deux ?", choix: ["||", "!", "??", "&&"], reponse: "&&", indice: "En anglais 'AND'. Les deux doivent être vraies." },
  { question: "Comment écrire une fonction fléchée qui double un nombre ?", choix: ["function(x) { x * 2 }", "x => x * 2", "x -> x * 2", "(x) { return x * 2 }"], reponse: "x => x * 2", indice: "Syntaxe ES6 : paramètre, flèche, expression. Pas besoin de 'return' si c'est une seule expression." },
  { question: "Quelle méthode vérifie si au moins un élément d'un tableau respecte une condition ?", choix: ["every", "find", "includes", "some"], reponse: "some", indice: "Son contraire est 'every' (tous). 'some' = au moins un." },
  { question: "Quel mot clé utilise-t-on pour attendre le résultat d'une promesse ?", choix: ["wait", "async", "then", "await"], reponse: "await", indice: "En anglais 'attendre'. Il doit être dans une fonction 'async'." },
  { question: "Comment copier un tableau sans modifier l'original ?", choix: ["[...tableau]", "tableau.copy()", "Object.clone(tableau)", "tableau.duplicate()"], reponse: "[...tableau]", indice: "L'opérateur spread '...' étale les éléments dans un nouveau tableau." },
  { question: "Quelle méthode retourne le premier élément d'un tableau qui vérifie une condition ?", choix: ["filter", "findIndex", "find", "some"], reponse: "find", indice: "Elle retourne l'élément lui-même (pas son index). Si rien trouvé, retourne undefined." },
  { question: "Comment convertir la string '42' en nombre avec la méthode moderne ?", choix: ["parseInt('42')", "+'42'", "Number('42')", "Toutes ces réponses"], reponse: "Toutes ces réponses", indice: "parseInt, le + unaire, et Number() fonctionnent tous. Le + unaire est le plus court !" },
  { question: "Quelle structure permet de tester plusieurs valeurs d'une variable ?", choix: ["if / else if", "switch", "try / catch", "while"], reponse: "switch", indice: "Très utile quand on a beaucoup de cas. Chaque cas commence par 'case' et finit par 'break'." },
  { question: "Quel opérateur retourne le type d'une valeur ?", choix: ["typeOf", "typeof", "getType", "instanceof"], reponse: "typeof", indice: "Tout en minuscules. typeof 42 retourne 'number', typeof 'salut' retourne 'string'." },
  { question: "Comment insérer une variable dans une chaîne en ES6 ?", choix: ["'Bonjour ' + nom", "`Bonjour ${nom}`", "'Bonjour {nom}'", "f'Bonjour {nom}'"], reponse: "`Bonjour ${nom}`", indice: "On utilise des backticks (`) et ${} pour insérer une variable. C'est un template literal." },
  { question: "Quelle est la syntaxe de l'opérateur ternaire ?", choix: ["condition ? siVrai : siFaux", "if condition then siVrai else siFaux", "condition ?? siVrai : siFaux", "condition -> siVrai | siFaux"], reponse: "condition ? siVrai : siFaux", indice: "Un if/else en une ligne. Le ? sépare la condition du résultat vrai, le : du résultat faux." },
  { question: "Quel opérateur retourne true si au moins UNE condition est vraie ?", choix: ["&&", "!", "??", "||"], reponse: "||", indice: "En anglais 'OR'. Au moins une suffit. Son contraire est && (AND)." },
  { question: "Quelle méthode divise une string en tableau selon un séparateur ?", choix: ["slice", "split", "cut", "divide"], reponse: "split", indice: "'hello world'.split(' ') donne ['hello', 'world']. Le contraire de join()." },
  { question: "Quelle méthode réunit les éléments d'un tableau en une string ?", choix: ["toString", "concat", "join", "merge"], reponse: "join", indice: "['a','b','c'].join('-') donne 'a-b-c'. Le contraire de split()." },
  { question: "Comment accéder à la propriété 'age' d'un objet 'personne' ?", choix: ["personne->age", "personne[age]", "personne.age", "personne::age"], reponse: "personne.age", indice: "La notation pointée : objet.propriété. On peut aussi écrire personne['age'] avec des guillemets." },
  { question: "Quelle méthode retourne un tableau de toutes les clés d'un objet ?", choix: ["Object.values()", "Object.keys()", "Object.entries()", "Object.props()"], reponse: "Object.keys()", indice: "Object.keys({a:1, b:2}) retourne ['a', 'b']. Très utile pour parcourir un objet." },
  { question: "Quelle boucle parcourt directement les valeurs d'un tableau ?", choix: ["for (let i = 0...)", "for...in", "for...of", "forEach"], reponse: "for...of", indice: "for (const fruit of fruits) — on récupère chaque valeur directement, sans index." },
  { question: "Quelle est la différence principale entre let et var ?", choix: ["let est global, var est local", "let a une portée de bloc {}, var a une portée de fonction", "let est plus rapide que var", "Il n'y a aucune différence"], reponse: "let a une portée de bloc {}, var a une portée de fonction", indice: "Une variable let dans un if {} n'existe pas en dehors. Une var si. C'est pourquoi on préfère let." },
  { question: "Que vaut 'typeof null' en JavaScript ?", choix: ["'null'", "'undefined'", "'object'", "'boolean'"], reponse: "'object'", indice: "C'est un bug historique de JS ! typeof null retourne 'object' alors que null n'est pas un objet." },
  { question: "Quelle méthode vérifie si un tableau contient une valeur précise ?", choix: ["find", "some", "has", "includes"], reponse: "includes", indice: "[1,2,3].includes(2) retourne true. Simple et lisible, parfait pour vérifier la présence d'une valeur." },
  { question: "Quelle méthode supprime les espaces en début et fin d'une string ?", choix: ["strip", "clean", "trim", "remove"], reponse: "trim", indice: "'  bonjour  '.trim() donne 'bonjour'. Très utile pour nettoyer les saisies utilisateur." },
  { question: "Comment extraire 'a' et 'b' depuis l'objet { a: 1, b: 2 } en une ligne ?", choix: ["let a = obj.a, b = obj.b", "const { a, b } = obj", "const [a, b] = obj", "let (a, b) = obj"], reponse: "const { a, b } = obj", indice: "C'est la déstructuration d'objet. Les accolades {} extraient les propriétés par leur nom." },
  { question: "Quel bloc capture et gère les erreurs en JavaScript ?", choix: ["if / else", "try / catch", "throw / handle", "error / rescue"], reponse: "try / catch", indice: "Le code risqué va dans try{}, si une erreur se produit elle est capturée dans catch(err){}." },
  { question: "Quelle méthode convertit un objet JavaScript en string JSON ?", choix: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.encode()"], reponse: "JSON.stringify()", indice: "stringify = 'transformer en string'. JSON.parse() fait l'inverse : string → objet." },
  { question: "Quelle méthode retourne l'index d'un élément dans un tableau ?", choix: ["findIndex", "search", "indexOf", "position"], reponse: "indexOf", indice: "['a','b','c'].indexOf('b') retourne 1. Si l'élément n'existe pas, retourne -1." },
  { question: "Comment définir une valeur par défaut pour un paramètre de fonction ?", choix: ["function f(x || 0) {}", "function f(x = 0) {}", "function f(x ?? 0) {}", "function f(default x = 0) {}"], reponse: "function f(x = 0) {}", indice: "Le = dans les paramètres définit la valeur utilisée si on n'en passe pas. C'est l'ES6." },
  { question: "Quelle méthode génère un nombre décimal aléatoire entre 0 et 1 ?", choix: ["Math.random()", "Math.rand()", "Math.floor()", "Number.random()"], reponse: "Math.random()", indice: "Pour un entier entre 0 et N : Math.floor(Math.random() * N). Très utilisé dans les jeux !" },
  { question: "Comment extraire les éléments 1 et 2 d'un tableau avec la déstructuration ?", choix: ["const { 0, 1 } = arr", "const [a, b] = arr", "const (a, b) = arr", "const a, b = arr"], reponse: "const [a, b] = arr", indice: "La déstructuration de tableau utilise des crochets []. L'ordre compte, pas les noms." },
  { question: "Que retourne 'every()' si tous les éléments respectent la condition ?", choix: ["le tableau filtré", "undefined", "true", "1"], reponse: "true", indice: "[2,4,6].every(n => n % 2 === 0) retourne true car tous sont pairs. Un seul faux → false." },
];

const BEST_SCORE_KEY = "initierCode_bestScore";
const BASE_TIME = 45;

function timeForLevel(n: number): number {
  return Math.max(20, BASE_TIME - n);
}

function genererFruits(nb: number, grille: number, pos: Position): Fruit[] {
  const fruits: Fruit[] = [];
  while (fruits.length < nb) {
    const x = Math.floor(Math.random() * grille);
    const y = Math.floor(Math.random() * grille);
    const taken = fruits.some((f) => f.x === x && f.y === y) || (pos.x === x && pos.y === y);
    if (!taken) fruits.push({ x, y });
  }
  return fruits;
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function ParticlesBackground({ particles }: { particles: Particle[] }) {
  return (
    <div className="particles-container" aria-hidden>
      {particles.map((p, i) => (
        <span key={i} className="particle" style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration, width: p.size, height: p.size, opacity: p.opacity }} />
      ))}
    </div>
  );
}

function EndScreen({ title, subtitle, titleColor, stats, rateesHistory, btnLabel, onBtn, isRecord }: {
  title: string; subtitle: string; titleColor?: string;
  stats: { icon: string; value: string; label: string }[];
  rateesHistory: Raté[]; btnLabel: string; onBtn: () => void; isRecord?: boolean;
  particles: Particle[];
}) {
  return (
    <div className="app splash">
      <div className="splash-content">
        <h1 className="splash-title" style={titleColor ? { color: titleColor } : {}}>{title}</h1>
        <p className="splash-subtitle">{subtitle}</p>
        <div className="end-stats">
          {stats.map((s, i) => (
            <div key={i} className="end-stat">
              <span>{s.icon}</span>
              <strong>{s.value}</strong>
              <small>{s.label}</small>
            </div>
          ))}
        </div>
        {isRecord && <p className="nouveau-record">🌟 Nouveau record !</p>}
        {rateesHistory.length > 0 && (
          <div className="recap">
            <h3>📋 À retenir</h3>
            {rateesHistory.map((r, i) => (
              <div key={i} className="recap-item">
                <p className="recap-q">{r.question}</p>
                <p className="recap-a">✅ {r.bonneReponse}</p>
              </div>
            ))}
          </div>
        )}
        <button className="splash-btn" onClick={onBtn}>{btnLabel}</button>
      </div>
    </div>
  );
}

export default function App() {
  const grille = 8;
  const fruitsParNiveau = 3;
  const total = questions.length;

  const [started, setStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [muted, setMuted] = useState(false);
  const [niveau, setNiveau] = useState(1);
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [fruits, setFruits] = useState<Fruit[]>(() => genererFruits(fruitsParNiveau, grille, { x: 0, y: 0 }));
  const [score, setScore] = useState(0);
  const [vies, setVies] = useState(3);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [bestScore, setBestScore] = useState(() => parseInt(localStorage.getItem(BEST_SCORE_KEY) ?? "0", 10));
  const [timeLeft, setTimeLeft] = useState(BASE_TIME);
  const [commande, setCommande] = useState("");
  const [niveauComplete, setNiveauComplete] = useState(false);
  const [afficherQuestion, setAfficherQuestion] = useState(false);
  const [messageErreur, setMessageErreur] = useState("");
  const [passMobile, setPasMobile] = useState(1);
  const [collected, setCollected] = useState<Position | null>(null);
  const [rateesHistory, setRateesHistory] = useState<Raté[]>([]);

  const particles = useMemo<Particle[]>(() =>
    Array.from({ length: 25 }, () => ({
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 10}s`,
      duration: `${8 + Math.random() * 8}s`,
      size: `${2 + Math.random() * 4}px`,
      opacity: 0.25 + Math.random() * 0.45,
    })), []
  );

  // Timer
  useEffect(() => {
    if (!started || niveauComplete || gameOver) return;
    if (timeLeft <= 0) {
      playSound("wrong", muted);
      setStreak(0);
      setVies((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setTimeout(() => { setGameOver(true); playSound("gameover", muted); }, 100);
        } else {
          const depart: Position = { x: 0, y: 0 };
          setPosition(depart);
          setFruits(genererFruits(fruitsParNiveau + niveau, grille, depart));
          setTimeLeft(timeForLevel(niveau));
          setMessageErreur("⏱️ Temps écoulé ! Une vie perdue.");
          setTimeout(() => setMessageErreur(""), 2500);
        }
        return next;
      });
      return;
    }
    if (timeLeft <= 10) playSound("tick", muted);
    const t = setTimeout(() => setTimeLeft((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, started, niveauComplete, gameOver]); // eslint-disable-line

  // Collecte de fruit
  useEffect(() => {
    setFruits((prev) => {
      const next = prev.filter((f) => !(f.x === position.x && f.y === position.y));
      if (next.length < prev.length) {
        setScore((s) => s + 1);
        setCollected({ x: position.x, y: position.y });
        setTimeout(() => setCollected(null), 500);
        playSound("collect", muted);
      }
      return next;
    });
  }, [position]); // eslint-disable-line

  // Niveau complété
  useEffect(() => {
    if (fruits.length === 0 && started && !niveauComplete) {
      setNiveauComplete(true);
      setAfficherQuestion(true);
    }
  }, [fruits, started, niveauComplete]);

  // Meilleur score
  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem(BEST_SCORE_KEY, String(score));
    }
  }, [score, bestScore]);

  function deplacer(dx: number, dy: number) {
    setPosition((prev) => ({
      x: clamp(prev.x + dx, 0, grille - 1),
      y: clamp(prev.y + dy, 0, grille - 1),
    }));
  }

  function validerReponse(choix: string) {
    const q = questions[niveau - 1];
    if (choix === q.reponse) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setMaxStreak((s) => Math.max(s, newStreak));
      playSound(niveau === total ? "levelup" : "correct", muted);
      setAfficherQuestion(false);
      setMessageErreur("");
      if (niveau < total) passerNiveauSuivant();
      // sinon, niveauComplete reste true → écran victoire
    } else {
      setStreak(0);
      playSound("wrong", muted);
      setRateesHistory((h) => [...h, { question: q.question, bonneReponse: q.reponse }]);
      setMessageErreur(`❌ La bonne réponse était : « ${q.reponse} »`);
      setVies((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          setTimeout(() => { setGameOver(true); playSound("gameover", muted); }, 2200);
        } else {
          setTimeout(() => {
            const depart: Position = { x: 0, y: 0 };
            setPosition(depart);
            setFruits(genererFruits(fruitsParNiveau + niveau, grille, depart));
            setTimeLeft(timeForLevel(niveau));
            setNiveauComplete(false);
            setAfficherQuestion(false);
            setMessageErreur("");
          }, 2500);
        }
        return next;
      });
    }
  }

  function passerNiveauSuivant() {
    const next = niveau + 1;
    const depart: Position = { x: 0, y: 0 };
    setNiveau(next);
    setPosition(depart);
    setFruits(genererFruits(fruitsParNiveau + next, grille, depart));
    setTimeLeft(timeForLevel(next));
    setNiveauComplete(false);
    setCommande("");
  }

  function reinitialiser() {
    const depart: Position = { x: 0, y: 0 };
    setStarted(false); setGameOver(false); setNiveau(1); setScore(0);
    setVies(3); setStreak(0); setMaxStreak(0);
    setPosition(depart); setFruits(genererFruits(fruitsParNiveau, grille, depart));
    setTimeLeft(BASE_TIME); setNiveauComplete(false); setAfficherQuestion(false);
    setMessageErreur(""); setCommande(""); setRateesHistory([]);
  }

  function executerCommande() {
    const match = commande.match(/^(droite|gauche|haut|bas)\((\d+)\)$/);
    if (!match) return;
    deplacer(
      match[1] === "droite" ? +match[2] : match[1] === "gauche" ? -+match[2] : 0,
      match[1] === "bas" ? +match[2] : match[1] === "haut" ? -+match[2] : 0
    );
    setCommande("");
  }

  const progressPercent = ((niveau - 1) / total) * 100;
  const timerPercent = (timeLeft / BASE_TIME) * 100;
  const timerColor = timeLeft > 20 ? "#22c55e" : timeLeft > 10 ? "#f59e0b" : "#ef4444";
  const commandeValide = commande.length === 0 ? null : /^(droite|gauche|haut|bas)\(\d+\)$/.test(commande);

  // --- Splash ---
  if (!started) {
    return (
      <>
        <ParticlesBackground particles={particles} />
        <div className="app splash">
          <div className="splash-content">
            <h1 className="splash-title">🏴‍☠️ InitierCode</h1>
            <p className="splash-subtitle">Apprends le JavaScript en jouant !</p>
            <div className="splash-desc">
              <p>Déplace <strong>Luffy</strong> sur la grille en tapant des commandes :</p>
              <div className="splash-cmds">
                <code>droite(2)</code><code>gauche(1)</code><code>haut(3)</code><code>bas(2)</code>
              </div>
              <p>Collecte tous les 🍈 fruits du démon, puis réponds à une question JS pour passer au niveau suivant. Tu as <strong>3 vies ❤️</strong> et un <strong>timer ⏱️</strong> par niveau !</p>
            </div>
            <div className="splash-stats">
              <span>📚 {total} niveaux</span>
              <span>❤️ 3 vies</span>
              <span>🏆 Record : {bestScore}</span>
            </div>
            <button className="splash-btn" onClick={() => setStarted(true)}>⚓ Commencer l'aventure</button>
          </div>
        </div>
      </>
    );
  }

  // --- Game Over ---
  if (gameOver) {
    return (
      <>
        <ParticlesBackground particles={particles} />
        <EndScreen
          title="💀 Game Over" subtitle="Tu as manqué de vies..." titleColor="#ef4444"
          stats={[{ icon: "🍈", value: String(score), label: "Score" }, { icon: "🔥", value: String(maxStreak), label: "Meilleur streak" }, { icon: "📚", value: `${niveau}/${total}`, label: "Niveau atteint" }]}
          rateesHistory={rateesHistory} btnLabel="🔄 Réessayer" onBtn={reinitialiser} particles={particles}
        />
      </>
    );
  }

  // --- Victoire ---
  if (niveauComplete && niveau === total && !afficherQuestion) {
    return (
      <>
        <ParticlesBackground particles={particles} />
        <EndScreen
          title="🏆 Victoire !" subtitle="Tu as maîtrisé les bases du JavaScript !"
          stats={[{ icon: "🍈", value: String(score), label: "Score" }, { icon: "🔥", value: String(maxStreak), label: "Meilleur streak" }, { icon: "❤️", value: `${vies}/3`, label: "Vies restantes" }]}
          rateesHistory={rateesHistory} btnLabel="🔄 Rejouer" onBtn={reinitialiser}
          isRecord={score > 0 && score >= bestScore} particles={particles}
        />
      </>
    );
  }

  // --- Jeu ---
  return (
    <>
      <ParticlesBackground particles={particles} />
      <div className="app">
        <div className="game-header">
          <h2>🏴‍☠️ InitierCode — Niveau {niveau}/{total}</h2>
          <button className="mute-btn" onClick={() => setMuted((m) => !m)} title={muted ? "Activer le son" : "Couper le son"}>
            {muted ? "🔇" : "🔊"}
          </button>
        </div>

        {/* Progression niveaux */}
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          <div className="progress-labels">
            {Array.from({ length: total }, (_, i) => (
              <span key={i} className={`progress-dot ${i < niveau - 1 ? "done" : i === niveau - 1 ? "current" : ""}`} />
            ))}
          </div>
        </div>

        {/* Timer */}
        <div className="timer-bar-container">
          <div className="timer-bar" style={{ width: `${timerPercent}%`, background: timerColor, boxShadow: `0 0 8px ${timerColor}80` }} />
          <span className="timer-label" style={{ color: timerColor }}>⏱️ {timeLeft}s</span>
        </div>

        <div className="tuto">
          <p>Tape une commande : <code>droite(2)</code>, <code>gauche(1)</code>, <code>haut(3)</code>, <code>bas(2)</code></p>
        </div>

        <div className="infos">
          <span className="lives">{Array.from({ length: 3 }, (_, i) => i < vies ? "❤️" : "🖤").join("")}</span>
          <span>🍈 {fruits.length}</span>
          <span>🏆 {score}</span>
          {streak >= 2 && <span className="streak-badge">🔥 ×{streak}</span>}
        </div>

        {messageErreur && !niveauComplete && <p className="erreur standalone">{messageErreur}</p>}

        {niveauComplete && afficherQuestion && (
          <div className="niveau-complete">
            <p>🎉 Niveau {niveau} complété ! Réponds pour continuer :</p>
            <p className="question">{questions[niveau - 1].question}</p>
            <p className="indice">💡 {questions[niveau - 1].indice}</p>
            <div className="choix">
              {questions[niveau - 1].choix.map((c) => (
                <button key={c} onClick={() => validerReponse(c)}>{c}</button>
              ))}
            </div>
            {messageErreur && <p className="erreur">{messageErreur}</p>}
          </div>
        )}

        {!niveauComplete && (
          <>
            <div className="controls">
              <input
                type="text" value={commande}
                onChange={(e) => setCommande(e.target.value)}
                placeholder="Ex: droite(3)"
                onKeyDown={(e) => e.key === "Enter" && executerCommande()}
                className={commandeValide === true ? "valid" : commandeValide === false ? "invalid" : ""}
              />
              <button onClick={executerCommande}>Exécuter</button>
              <button onClick={reinitialiser}>🏠 Menu</button>
            </div>

            <div className="mobile-controls">
              <div className="mobile-step">
                <span>Pas :</span>
                {[1, 2, 3].map((n) => (
                  <button key={n} className={`step-btn ${passMobile === n ? "active" : ""}`} onClick={() => setPasMobile(n)}>{n}</button>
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

        <div className="grid" style={{ gridTemplateColumns: `repeat(${grille}, 1fr)` }}>
          {Array.from({ length: grille * grille }, (_, index) => {
            const x = index % grille;
            const y = Math.floor(index / grille);
            const isPlayer = position.x === x && position.y === y;
            const fruit = fruits.find((f) => f.x === x && f.y === y);
            const isCollected = collected?.x === x && collected?.y === y;
            return (
              <div key={index} className={`cell ${isPlayer ? "player" : ""} ${isCollected ? "pop" : ""}`}>
                {isPlayer ? <img src={luffy} alt="luffy" /> : fruit ? "🍈" : ""}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
