import React, { useState, useEffect } from "react";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "sans-serif",
    color: "#000000",
    backgroundColor: "#ffffff",
    minHeight: "100vh",
    boxSizing: "border-box",
  },
  title: {
    margin: "24px 0 16px 0",
    fontWeight: "normal",
    fontSize: "18px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gridTemplateRows: "repeat(5, 1fr)",
    gap: "24px 48px",
    margin: "20px 0",
  },
  card: {
    width: "70px",
    height: "70px",
    border: "1px solid #000000",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    cursor: "pointer",
    backgroundColor: "#ffffff",
    userSelect: "none",
  },
  footer: {
    width: "480px",
    maxWidth: "90vw",
    borderTop: "1px solid #e0e0e0",
    paddingTop: "16px",
    marginTop: "20px",
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "64px",
    fontSize: "14px",
  },
  footerItem: {
    minWidth: "60px",
  },
  statusItem: {
    fontWeight: "bold",
    textTransform: "lowercase",
  },
};

const INITIAL_CARDS = [
  1, 1, 2, 2, 3, 3, 4, 4, 5, 5,
  6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
];

const shuffleCards = () => {
  return [...INITIAL_CARDS]
    .sort(() => Math.random() - 0.5)
    .map((value, index) => ({
      id: index,
      value,
    }));
};

export default function App() {
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [lives, setLives] = useState(10);
  const [clickCount, setClickCount] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  // Initialize and shuffle cards on mount
  useEffect(() => {
    setCards(shuffleCards());
  }, []);

  // Global click event listener to count user clicks
  useEffect(() => {
    const handleGlobalClick = () => {
      setClickCount((prev) => prev + 1);
    };

    window.addEventListener("click", handleGlobalClick);
    return () => {
      window.removeEventListener("click", handleGlobalClick);
    };
  }, []);

  // Handle card matching logic
  useEffect(() => {
    if (flipped.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flipped;

      if (cards[firstIndex].value === cards[secondIndex].value) {
        setMatched((prev) => [...prev, firstIndex, secondIndex]);
        setFlipped([]);
        setIsChecking(false);
      } else {
        const timer = setTimeout(() => {
          setLives((prev) => Math.max(0, prev - 1));
          setFlipped([]);
          setIsChecking(false);
        }, 1000);

        return () => clearTimeout(timer);
      }
    }
  }, [flipped, cards]);

  const handleCardClick = (index) => {
    const isGameOver = lives <= 0 || matched.length === INITIAL_CARDS.length;
    if (isGameOver || isChecking || flipped.includes(index) || matched.includes(index)) {
      return;
    }
    setFlipped((prev) => [...prev, index]);
  };

  const isWon = matched.length === INITIAL_CARDS.length && INITIAL_CARDS.length > 0;
  const isLost = lives === 0 && !isWon;

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Memory Matching</h3>

      <div style={styles.grid}>
        {cards.map((card, index) => {
          const isOpen = flipped.includes(index) || matched.includes(index);
          return (
            <div
              key={card.id}
              onClick={() => handleCardClick(index)}
              style={styles.card}
            >
              {isOpen ? card.value : ""}
            </div>
          );
        })}
      </div>

      <div style={styles.footer}>
        <div style={styles.footerItem}>Match: {matched.length / 2}</div>
        <div style={styles.footerItem}>Live: {lives}</div>
        <div style={styles.statusItem}>
          {isWon && "you win"}
          {isLost && "you lose"}
        </div>
      </div>
    </div>
  );
}
