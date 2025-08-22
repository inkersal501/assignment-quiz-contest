import { useState } from "react";
import ContestPlay from "./components/ContestPlay";
import Results from "./components/Results";
import Leaderboard from "./components/Leaderboard";
import questions from "./data/questions";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("play");
  const [score, setScore] = useState(0);

  return (
    <div className="App">
      {screen === "play" && (
        <ContestPlay onFinish={(s) => { setScore(s); setScreen("results"); }} />
      )}
      {screen === "results" && (
        <Results score={score} total={questions.length} onViewLeaderboard={() => setScreen("leaderboard")} />
      )}
      {screen === "leaderboard" && <Leaderboard myScore={score} />}
    </div>
  );
}

export default App;
