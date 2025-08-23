import { useState } from "react";
import Navbar from "./components/Navbar";
import ContestPlay from "./components/ContestPlay";
import Results from "./components/Results";
import Leaderboard from "./components/Leaderboard";
import questions from "./data/questions";
import Start from "./components/Start";
import "./App.css";

function App() {
  const [screen, setScreen] = useState("start");
  const [score, setScore] = useState(0);

  return (
    <div className="App">
      <Navbar 
        time={screen === "start" ? "Time: 180secs" : null}        
        timer={screen === "play" ? (
          <ContestPlay.Timer seconds={180} onTimeout={() => setScreen("results")} />
        ) : null}
        showRestart={screen === "results" || screen === "leaderboard"}
        restart={()=>setScreen("start")}
      />

      {screen === "start" && (
        <Start onStart={() => setScreen("play")} />
      )}
      {screen === "play" && (
        <ContestPlay onFinish={(s) => { setScore(s); setScreen("results"); }} />
      )}
      {screen === "results" && (
        <Results score={score} total={questions.length} onViewLeaderboard={() => setScreen("leaderboard")} />
      )}
      {screen === "leaderboard" && (
        <Leaderboard myScore={score} />
      )}
    </div>
  );
}

export default App;
