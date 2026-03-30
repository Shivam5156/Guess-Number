import { useState } from 'react'


function App() {
  const [number, setNumber] = useState('')
  const [result, setResult] = useState(null)

  const guessNumber = () => {

    const randomNumber = Math.floor(Math.random() * 100) + 1;

    const userNumber = Number(number)


    if (!userNumber || userNumber < 1 || userNumber > 100) {
      alert("please input number between 1 to 100")
      return;
    }

    if (userNumber === randomNumber) {
      setResult('🎉 You Won !....')

    } else {
      setResult('😢 Better Luck Next Time !....')
    }

  }

  const resetGame = () => {
    setNumber('');
    setResult(null);

  }

  return (
    <div>
      <h1>Random Number Generator</h1>
      <h4>Please input number
        between 1 to 100 </h4>
      <input type="number" placeholder='Enter number '
        value={number}
        onChange={(e) => setNumber(e.target.value)} />

      <div className="buttons">
        <button onClick={guessNumber}>Guess</button>
        <button onClick={resetGame} className="reset">Reset</button>
      </div>

      {result !== null && (
        <p>{result}</p>
      )}
    </div>
  )
}

export default App
