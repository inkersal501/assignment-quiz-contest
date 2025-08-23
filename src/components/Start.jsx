import React from 'react';

export default function Start({ onStart }) {
  return (
    <div className="start-screen">
      <h1>Welcome to Capitals Quiz!</h1>
      <p>Test your knowledge and see how many capitals you can score!</p>
      <button className="primary-btn start-btn" onClick={onStart}>
        Start Quiz
      </button>
    </div>
  );
}
