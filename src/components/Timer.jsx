import { useEffect, useState } from "react";

export default function Timer({ seconds, onTimeout }) {

    const [time, setTime] = useState(seconds);

    useEffect(() => {
        if (time <= 0) {
            onTimeout();
            return;
        }        
        const interval = setInterval(() => setTime((s) => s - 1), 1000);
        return () => clearInterval(interval);

        //eslint-disable-next-line
    }, [time]);

    return (<span className="timer">Time left : {time}s</span>);
}
