export default function Leaderboard({ myScore }) {
    
    const leaderboard = [
        { name: "Alice", score: 3 },
        { name: "Bob", score: 2 },
        { name: "You", score: myScore },
    ].sort((a, b) => b.score - a.score);

    return (
        <div className="leaderboard"> 
            <h2>Leaderboard</h2>
            <ol>
                {leaderboard.map((p, i) => (
                    <li key={i} className={`${p.name === "You" ? "highlight" : ""} leaderboard-user`}>
                        <span>{i+1} . {p.name}</span>
                        <span className="score">{p.score}</span>
                    </li>
                ))}
            </ol>
        </div>
    );
}
