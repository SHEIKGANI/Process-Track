import { useState, useEffect } from "react";
import "./styles.css";

const ProgressBar = ({ progress }) => {
  const [animation, setAnimation] = useState(0);

  useEffect(() => {
    setTimeout(() => setAnimation(progress), 100);
  }, [progress]);

  return (
    <div className="outer">
      <div
        className="inner"
        style={{
          // width: `${progress}%`,
          transform: `translateX(${animation - 100}%)`,
          color: animation < 5 ? "black" : "white",
        }}
        role="progressBar"
        aria-valuenow={progress}
        aria-valuemax="100"
        aria-valuemn="0"
      >
        {progress}%
      </div>
    </div>
  );
};

export default function App() {
  const bars = [1, 5, 10, 30, 50, 90];
  return (
    <div className="App">
      <h1>Progress Bar Task</h1>
      {bars.map((value) => (
        <ProgressBar key={value} progress={value} />
      ))}
    </div>
  );
}
