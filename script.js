// Simple Rock Paper Scissors game with leaderboard (localStorage)
(function(){
  const choices = ['rock','paper','scissors'];
  const defeats = {rock:'scissors', paper:'rock', scissors:'paper'};

  const playerNameInput = document.getElementById('playerName');
  const playerScoreEl = document.getElementById('playerScore');
  const compScoreEl = document.getElementById('compScore');
  const tieScoreEl = document.getElementById('tieScore');
  const resultText = document.getElementById('resultText');
  const lastPlayer = document.getElementById('lastPlayer');
  const lastComp = document.getElementById('lastComp');
  const lb = document.getElementById('leaderboard');
  const showLbBtn = document.getElementById('showLeaderboardBtn');
  const closeLb = document.getElementById('closeLb');
  const lbList = document.getElementById('lbList');
  const resetBtn = document.getElementById('resetBtn');

  let state = {player:0, comp:0, ties:0};

  function randChoice(){
    return choices[Math.floor(Math.random()*choices.length)];
  }

  function updateScores(){
    playerScoreEl.textContent = state.player;
    compScoreEl.textContent = state.comp;
    tieScoreEl.textContent = state.ties;
  }

  function playRound(playerChoice){
    const compChoice = randChoice();
    lastPlayer.textContent = playerChoice;
    lastComp.textContent = compChoice;

    if(playerChoice === compChoice){
      state.ties++;
      resultText.textContent = "It's a tie!";
    } else if(defeats[playerChoice] === compChoice){
      state.player++;
      resultText.textContent = "You win this round!";
    } else {
      state.comp++;
      resultText.textContent = "Computer wins this round.";
    }

    updateScores();
    saveToLeaderboard();
  }

  function saveToLeaderboard(){
    const name = (playerNameInput.value || 'Player').trim();
    const raw = localStorage.getItem('rpsLeaderboard');
    const board = raw ? JSON.parse(raw) : {};
    const current = board[name] || 0;
    // Use wins minus losses as score (simple metric)
    const score = (state.player - state.comp);
    board[name] = Math.max(current, score);
    localStorage.setItem('rpsLeaderboard', JSON.stringify(board));
    renderLeaderboard();
  }

  function renderLeaderboard(){
    const raw = localStorage.getItem('rpsLeaderboard');
    const board = raw ? JSON.parse(raw) : {};
    const entries = Object.entries(board).sort((a,b)=>b[1]-a[1]);
    lbList.innerHTML = '';
    if(entries.length===0){
      lbList.innerHTML = '<li>No scores yet — play to add your name!</li>';
      return;
    }
    entries.forEach(([name,score])=>{
      const li = document.createElement('li');
      li.innerHTML = `<span>${escapeHtml(name)}</span><strong>${score}</strong>`;
      lbList.appendChild(li);
    });
  }

  function escapeHtml(s){
    return s.replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
  }

  // Wire up choice buttons
  document.querySelectorAll('.choice').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const c = btn.getAttribute('data-choice');
      playRound(c);
    });
  });

  // Leaderboard toggles
  showLbBtn.addEventListener('click', ()=>{ lb.classList.toggle('open'); renderLeaderboard(); });
  closeLb.addEventListener('click', ()=> lb.classList.remove('open'));

  // Reset button
  resetBtn.addEventListener('click', ()=>{
    state = {player:0,comp:0,ties:0};
    updateScores();
    resultText.textContent = 'Scores reset. Make your move.';
  });

  // initialize
  playerNameInput.value = 'Player';
  updateScores();
  renderLeaderboard();

})();
