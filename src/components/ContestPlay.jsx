import { useState } from "react";
import Timer from "./Timer";
import Question from "./Question";
import questions from "../data/questions";

export default function ContestPlay({ onFinish }) {

    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState({});
    const [error, setError] = useState("");

    const handleNext = () => {
        if (!answers[current]) {
            setError("Please provide your answer.");
            return;
        }
        setError("");
        setCurrent(current + 1);
    };

    const handleSubmit = () => {
        let score = 0;
        questions.forEach((q, i) => {
            if (answers[i] && answers[i].toLowerCase() === q.correct.toLowerCase()) {
                score++;
            }
        });
        onFinish(score);
    };

    return (
        <div className="play-container">
            <div className="top-bar">
                <h3>Capitals Quiz</h3>
                <Timer seconds={180} onTimeout={handleSubmit} />
            </div>
            <Question
                data={questions[current]}
                value={answers[current]}
                onChange={(val) => setAnswers({ ...answers, [current]: val })}
            />
            {error && <p className="error">{error}</p>}
            <div className="nav-buttons">
                {current > 0 && <button onClick={() => setCurrent(current - 1)} className="prev-btn">Previous</button>}
                {current < questions.length - 1 && <button onClick={handleNext} className="action-btn">Next</button>}
                {current === questions.length - 1 && <button onClick={handleSubmit} className="action-btn">Submit</button>}
            </div>
        </div>
    );
}
