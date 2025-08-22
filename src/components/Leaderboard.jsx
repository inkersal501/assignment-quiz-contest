export default function Leaderboard({ myScore }) {
    const leaderboard = [
        { name: "Alice", score: 3 },
        { name: "Bob", score: 2 },
        { name: "You", score: myScore },
    ].sort((a, b) => b.score - a.score);

    return (
        <div className="leaderboard">
            <div className="top-bar">
                <h3>Capitals Quiz</h3> 
            </div>
            <h2>Leaderboard</h2>
            <ol>
                {leaderboard.map((p, i) => (
                    <li key={i} className={p.name === "You" ? "highlight" : ""}>
                        {p.name} - {p.score}
                    </li>
                ))}
            </ol>
        </div>
    );
}
