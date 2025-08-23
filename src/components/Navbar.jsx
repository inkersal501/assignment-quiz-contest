function Navbar({time=null, timer=null, showRestart=false, restart}) {
  return (
    <div className="top-bar">
        <h3>Capitals Quiz</h3>
        {time} {timer}
        {showRestart && <button className="secondary-btn" onClick={restart}>Restart</button>}
    </div>
  )
}

export default Navbar