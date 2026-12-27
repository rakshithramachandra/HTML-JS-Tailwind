// DOM Element Selection
const message = document.getElementById('message')
const displayScore = document.getElementById('score')
const displayHighScore = document.getElementById('high-score')
const endScore = document.getElementById('end-score')
const guess = document.getElementById('guess')
const playAgain = document.getElementById('play-again')
const check = document.getElementById('check')
const body = document.body

// Initial Values
let randomNumber
let score
let highScore = 0
let gameOver = false

// Reset game
function resetGame() {
  randomNumber = Math.trunc(Math.random() * 20) + 1
  score = 20
  gameOver = false

  displayScore.textContent = score
  displayHighScore.textContent = highScore
  message.textContent = 'Start guessing...'
  endScore.textContent = '?'
  guess.value = ''

  body.classList.replace('bg-green-900', 'bg-stone-900')
}

// Check guess
function checkGuess() {
  if (gameOver) return

  const guessedNumber = Number(guess.value)

  if (!guess.value.trim()) {
    message.textContent = 'No guess ⚠️'
    return
  }

  if (
    !Number.isInteger(guessedNumber) ||
    guessedNumber < 1 ||
    guessedNumber > 20
  ) {
    message.textContent = 'Please enter a number between 1 and 20'
    return
  }

  if (guessedNumber === randomNumber) {
    message.textContent = 'Correct! 🎉'
    body.classList.replace('bg-stone-900', 'bg-green-900')

    gameOver = true

    highScore = Math.max(score, highScore)
    displayHighScore.textContent = highScore
    endScore.textContent = score

    return
  }

  message.textContent =
    guessedNumber < randomNumber ? '📉 Too low!' : '📈 Too high!'

  score--
  displayScore.textContent = score

  if (score === 0) {
    message.textContent = 'You lost the game! 😢'
    gameOver = true
  }
}

// Event listeners
playAgain.addEventListener('click', resetGame)
check.addEventListener('click', checkGuess)

// Initialize game
resetGame()
