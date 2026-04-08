import { useState } from 'react'
import './App.css'

function App() {

  const [userScore, setUserScore] = useState(0)
  const [compScore, setCompScore] = useState(0)
  const [result, setResult] = useState("")
  const [totalRounds, setTotalRounds] = useState(3)
  const [gameOver, setGameOver] = useState(false)
  const [history, setHistory] = useState([])

  const handleClick = (userChoice) => {
    if (gameOver) return

    const choices = ["rock", "paper", "scissors"]
    const compChoice = choices[Math.floor(Math.random() * 3)]

    let roundResult = ""

    if (userChoice === compChoice) {
      roundResult = "Draw 🤝"
    } 
    else if (
      (userChoice === "rock" && compChoice === "scissors") ||
      (userChoice === "paper" && compChoice === "rock") ||
      (userChoice === "scissors" && compChoice === "paper")
    ) {
      roundResult = "You Win 😎"
    } 
    else {
      roundResult = "Computer Wins 🤖"
    }

    const requiredWins = Math.ceil(totalRounds / 2)

    // update scores safely
    setUserScore(prev => {
      const newScore = roundResult === "You Win 😎" ? prev + 1 : prev
      if (newScore === requiredWins) {
        setGameOver(true)
        setResult("🏆 You Won the Game!")
      }
      return newScore
    })

    setCompScore(prev => {
      const newScore = roundResult === "Computer Wins 🤖" ? prev + 1 : prev
      if (newScore === requiredWins) {
        setGameOver(true)
        setResult("💻 Computer Won the Game!")
      }
      return newScore
    })

    setResult(roundResult)

    // history update (latest on top)
    setHistory(prev => [
      { user: userChoice, comp: compChoice, result: roundResult },
      ...prev
    ])
  }

  const resetGame = () => {
    setUserScore(0)
    setCompScore(0)
    setResult("")
    setGameOver(false)
    setHistory([])
  }

  const changeMode = (rounds) => {
    setTotalRounds(rounds)
    resetGame()
  }

  return (
    <div className="container">

      <div className="title">
        <h1>Rock Paper Scissors 🎮</h1>
      </div>

      <div className="mode">
        <h3>Select Mode</h3>
        <button onClick={() => changeMode(3)}>Best of 3</button>
        <button onClick={() => changeMode(5)}>Best of 5</button>
      </div>

      <div className="score">
        <h3>Computer : User</h3>
        <h2>{compScore} : {userScore}</h2>
      </div>

      <div className="result">
        <h3>{result}</h3>
      </div>

      <div className="buttons">
        <button disabled={gameOver} onClick={() => handleClick("rock")}>🪨 Rock</button>
        <button disabled={gameOver} onClick={() => handleClick("paper")}>📄 Paper</button>
        <button disabled={gameOver} onClick={() => handleClick("scissors")}>✂️ Scissors</button>
      </div>

      <div className="reset">
        <button onClick={resetGame}>Reset Game</button>
      </div>

      <div className="history">
        <h3>Game History 📜</h3>

        {history.length === 0 ? (
          <p>No moves yet</p>
        ) : (
          history.map((item, index) => (
            <div key={index} className="history-item">
              <p>
                #{history.length - index} 👉 You: {item.user} | Computer: {item.comp} → {item.result}
              </p>
            </div>
          ))
        )}
      </div>

    </div>
  )
}

export default App