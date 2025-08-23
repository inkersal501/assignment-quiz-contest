import { useState } from "react";

export default function Results({ score, total, onViewLeaderboard }) {
  
  const [toast, setToast] = useState("");

  const handleShare = async () => {
    const shareData = {
      title: "Capitals Quiz Results",
      text: `I just scored ${score}/${total} in the Capitals Quiz! Can you beat me?`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setToast("Shared successfully!");
        setTimeout(() => setToast(""), 2000);
      } catch (err) {
        console.error("Share failed:", err);
        setToast("Sharing cancelled or failed");
        setTimeout(() => setToast(""), 2000);
      }
    } else {
      // Fallback for unsupported browsers
      try {
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        setToast("Link copied to clipboard!");
        setTimeout(() => setToast(""), 2000);
      } catch {
        setToast("Could not copy link. Share manually.");
        setTimeout(() => setToast(""), 2000);
      }
    }
  };

  return (
    <div className="results">
      <h2>Results</h2>
      <div>
        <h1 style={{ margin: "0px", fontWeight: "bold", color: "#b300ff" }}>
          {score} / {total}
        </h1>
        <p style={{ margin: "0px" }}>You scored {score} out of {total}</p>
      </div>

      <div
        style={{
          marginTop: "40px",
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={onViewLeaderboard}
          className="secondary-btn uppercase"
          style={{ width: "90%" }}
        >
          View Leaderboard
        </button>

        <button
          onClick={handleShare}
          className="primary-btn uppercase"
          style={{ width: "90%" }}
        >
          Share Results
        </button>
      </div>

      {toast && (
        <div className="toast">
          {toast}
        </div>
      )}
    </div>
  );
}
