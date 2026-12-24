const message = document.getElementById('message')
const displayScore = document.getElementById('score')
const displayHighScore = document.getElementById('high-score')
const endScore = document.getElementById('end-score')
const guess = document.getElementById('guess')
let randomNumber = Math.trunc(Math.random() * 20) + 1
let score = 20
let highScore

document.getElementById('play-again').addEventListener('click', function () {
  randomNumber = Math.trunc(Math.random() * 20) + 1
  displayScore.textContent = 20
  displayHighScore.textContent = score
  message.textContent = 'Start guessing...'
  endScore.textContent = '?'
  guess.value = ''
  document.querySelector('body').classList.remove('bg-green-900')
  document.querySelector('body').classList.add('bg-stone-900')
})

document.getElementById('check').addEventListener('click', function () {
  const guessedNumber = Number(guess.value)
  if (!guessedNumber) message.textContent = 'No guess ⚠️'
  if (randomNumber === guessedNumber) {
    message.textContent = 'Correct! 🎉'
    document.querySelector('body').classList.add('bg-green-900')
    document.querySelector('body').classList.remove('bg-stone-900')
    if (score > highScore) {
      highScore = score
      displayHighScore.textContent = highScore
    }
    displayScore.textContent = score

    endScore.textContent = score
  } else if (randomNumber > guessedNumber) {
    message.textContent = '📉 Too low!'
    score--
    displayScore.textContent = score
  } else if (randomNumber < guessedNumber) {
    message.textContent = '📈 Too high!'
    score--
    displayScore.textContent = score
  } else {
    message.textContent = 'Please select the number between 1 and 20'
  }
})
