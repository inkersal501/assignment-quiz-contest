export default function Results({ score, total, onViewLeaderboard }) {
    
    const handleShare = async () => {
        const shareData = {
            title: "Contest Results",
            text: `I just scored ${score}/${total} in the Capitals Quiz! Can you beat me?`,
            url: window.location.href, 
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
                // console.log("Shared successfully");
            } catch (error) {
                console.error("Sharing failed: ", error);
            }
        } else { 
            navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
            alert("Link copied! Share it with your friends.");
        }
    };

    return (
        <div className="results">
            <div className="top-bar">
                <h3>Capitals Quiz</h3> 
            </div>
            <h2>Results</h2>
            <div>
                <h1 style={{margin:"0px", fontWeight:"bold"}}>{score} / {total}</h1>
                <p style={{margin:"0px"}}>You scored {score} out of {total}</p>
            </div>
            <div style={{marginTop:"40px",display:"flex", gap: "10px", justifyContent:"center",flexWrap:"wrap"}}>
                <button onClick={onViewLeaderboard} className="action-btn uppercase">View Leaderboard</button>
                <button onClick={handleShare} className="action-btn uppercase">Share Results</button>
            </div>
        </div>
    );
}
