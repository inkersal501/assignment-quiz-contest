import { useState } from "react";
import Timer from "./Timer";
import Question from "./Question";
import questions from "../data/questions";

export default function ContestPlay({ onFinish }) {

    const [current, setCurrent] = useState(0);
    const [answers, setAnswers] = useState({});
    const [error, setError] = useState("");

    const handleNext = () => {
        if (!answers[current] || answers[current] === "") {
            const qType = questions[current]["type"];

            if(qType === "mcq" || qType === "boolean")
                setError("Please select an option."); 
            else if(qType === "short")
                setError("Please provide your answer.");
            return;
        }
        setError("");
        
        if(current === questions.length - 1){
            handleSubmit();
        }else{
            setCurrent(current + 1);  
        }      
    };
    
    const handlePrev = () => {
        if(error !=="" )
            setError("");
        setCurrent(current - 1);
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
            <Question
                data={questions[current]}
                value={answers[current]}
                onChange={(val) => setAnswers({ ...answers, [current]: val })}
            />
            {error && <p className="error">{error}</p>}
            <div className="nav-buttons">
                {current > 0 && <button onClick={handlePrev} className="secondary-btn">Previous</button>}
                {current < questions.length - 1 && <button onClick={handleNext} className="primary-btn">Next</button>}
                {current === questions.length - 1 && <button onClick={handleNext} className="primary-btn">Submit</button>}
            </div>
        </div>
    );
}
ContestPlay.Timer = Timer;