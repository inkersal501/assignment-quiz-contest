export default function Start({ onStart }) {
  return (
    <div className="start-screen">
      <h1 className="quiz-title">Welcome to Capitals Quiz!</h1>
      <p className="quiz-tagline">Think you know your world capitals? Let’s find out!</p>
      
      <div className="quiz-info">
        <p>You’ll get <strong>5 questions</strong>.</p> 
        <p>Try to score the maximum and climb the leaderboard!</p>
      </div>

      <button className="primary-btn start-btn" onClick={onStart}>
        Start Quiz
      </button>
    </div>
  );
}
