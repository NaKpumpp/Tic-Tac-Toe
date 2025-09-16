//---html-elements-cacthing---
const root = document.documentElement
const playAgainBtn = document.getElementById('play-again-btn')
const newGameBtn = document.getElementById('new-game-btn')
const clearGameBtn = document.getElementById('clear-game-btn')
const switchThemeBtn = document.getElementById('switch-theme-btn')
const startMenu = document.getElementById('start-menu')
const game = document.getElementById('game')
const winPage = document.getElementById('winPage')
const turnDisplay = document.getElementById('turn-display')
const wonText = document.getElementById('wonText')
const confirmBtn = document.querySelectorAll('.confirm-btn') 
const tableBlock = document.querySelectorAll('.table-block')
const scoreUl = document.getElementById('score-ul')


//---variables---

let playerXName = ''
let playerOName = ''
let turn = 0
let winner = ''
const ends = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [6, 4, 2],
]
const score = []

//---functions---

function isEven(num) {
  return num % 2 === 0
}

function changeDisplay(el, newDisplay){
  el.style.display = newDisplay
}

function runGame(){
    changeDisplay(startMenu, 'none')
    changeDisplay(game, 'block')
    changeDisplay(playAgainBtn, 'none')
    changeDisplay(winPage, 'none')
    turnDisplay.value = playerXName + "'s turn"
    tableBlock.forEach((block)=>{
      block.innerText = ''
      block.dataset.value = ''
      block.style.color = 'var(--O-color)'
    })
    winner = ''
    turn = 0
    scoreUl.innerHTML = ''
}

function checkLine(b1, b2, b3) {
  if(b1 === b2 && b2 === b3 && b1 !== ''){
    winner = b1
    changeDisplay(clearGameBtn, 'none')
    scorePush(winner)
  }
}

function checkEnd() {
  for(let i = 0; i < ends.length; i++){  
    checkLine(
      tableBlock[ends[i][0]].dataset.value,
      tableBlock[ends[i][1]].dataset.value,
       tableBlock[ends[i][2]].dataset.value
    )
  }
}

function scorePush(winner){
 const name = returnWinnerName(winner)
  const player = score.find(p => p.name === name)
  if (player) {
    player.wins++
  } else {
    score.push({ name: name, wins: 1 })
  }
  score.sort((a, b) => b.wins - a.wins)
}

function returnWinnerName(winner){
  switch(winner){
    case 'X':
      return playerXName
    case 'O':
      return playerOName 
    case 'draw':
      return 'draw'
  }
}

function showScore(){
  changeDisplay(clearGameBtn, 'none')
  changeDisplay(playAgainBtn, 'block')
  if(winner){
    score.forEach((player)=>{
    const line = document.createElement('li')
    line.innerText = player.wins + ' wins - Name: '+player.name
    line.setAttribute('class', 'score-li')
    scoreUl.appendChild(line)
  })
  }
}

function showWinPage(winner){
  changeDisplay(game, 'none')
  changeDisplay(winPage, 'block')
  const winnerName = returnWinnerName(winner)
  if (winnerName != 'draw'){
    wonText.innerText = winnerName + ' WON!'
  } else {
    wonText.innerText = 'WE TIED!'
  }
  showScore()
}

function switchTheme(){
  const currentTheme = switchThemeBtn.dataset.theme
  if(currentTheme === 'light'){
    root.style.setProperty('--bg-color', '#1f1f1fff')
    root.style.setProperty('--border-color', '#ebebeb')
    root.style.setProperty('--red', 'hsla(0, 100%, 63%, 1.00)')

    switchThemeBtn.dataset.theme = 'dark'
  } else if (currentTheme === 'dark'){
    root.style.setProperty('--bg-color', '#ebebeb')
    root.style.setProperty('--border-color', '#1f1f1f')
    root.style.setProperty('--red', '#cc0000')


    switchThemeBtn.dataset.theme = 'light'
  }
}

//---events---

switchThemeBtn.addEventListener('click', switchTheme)

newGameBtn.addEventListener('click', ()=>{
    playerXName = ''
    playerOName = ''
    startMenu.style.display = 'block'
    game.style.display = 'none'
    winPage.style.display = 'none'
    confirmBtn.forEach((btn)=>{
        btn.innerText = 'confirm'
        btn.disabled = false
        const input = document.getElementById('player'+btn.dataset.value+'-name')
        input.value = ''
        input.disabled = false
        input.setAttribute('placeholder', 'player name  ')
    })
})

playAgainBtn.addEventListener('click', runGame)

clearGameBtn.addEventListener('click', runGame)

confirmBtn.forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById('player'+btn.dataset.value+'-name')
      if(input.value){
        input.setAttribute('disabled', 'true')
        btn.innerText = 'confirmed'
        btn.disabled = true
        switch(btn.dataset.value){
            case 'X':
                playerXName = input.value
                break
            case 'O':
                playerOName = input.value
                break
        }
      } else {
        input.setAttribute('placeholder', 'enter player name!  ')
      }
      if(playerXName && playerOName){
        runGame()
      }
    })
})

tableBlock.forEach((block)=>{
  block.addEventListener('click', ()=>{
    changeDisplay(clearGameBtn, 'block')
    const Xturn = isEven(turn)
    const isOpen = block.dataset.value
    if(!isOpen){
      if(Xturn){
        if(!winner){
          block.innerText = 'X'
          block.dataset.value = 'X'
          block.style.color = 'var(--red)'
          turn++
          turnDisplay.value = playerOName + "'s turn"
        }
      } else {
        if(!winner){
          block.innerText = 'O'
          block.dataset.value = 'O'
          turn++
          turnDisplay.value = playerXName + "'s turn"
        }
      }
      winner = (turn === 9) && winner === '' ? 'draw' : ''
      checkEnd()
      if(winner){
        showWinPage(winner)
      }
    } 
  })
})