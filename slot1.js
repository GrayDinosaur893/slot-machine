const reels = document.querySelectorAll(".reel");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");
const coins = document.getElementById("coincount");

// ===== CONFIG =====
const SYMBOL_COUNT = 5;   // 🍒 🍋 🔔 7️⃣ ⭐
const EXTRA_SPINS = 6;    // fake spins for realism
const STOP_DELAY = 300;  // delay between reels (ms)
const SPIN_TIME = 1500;  // base animation time (ms)

// ===== SPIN BUTTON =====
spinButton.addEventListener("click", spinSlots);

function spinSlots() {
    coins.textContent = parseInt(coins.textContent) - 1;
    if (parseInt(coins.textContent) <= 0) {
        alert("Not enough coins to spin!");
        return;
    }
  spinButton.disabled = true;
  result.textContent = "";

  const SYMBOL_HEIGHT = reels[0].offsetHeight; // auto from CSS
  const finalIndexes = [];

  reels.forEach((reel, index) => {
    const stopIndex = getRandomIndex();
    finalIndexes.push(stopIndex);

    const moveY =
      -(stopIndex + SYMBOL_COUNT * EXTRA_SPINS) * SYMBOL_HEIGHT;

    // start spinning (staggered)
    setTimeout(() => {
      reel.style.setProperty("--y", `${moveY}px`);
    }, index * STOP_DELAY);

    // snap back invisibly
    setTimeout(() => {
      reel.style.transition = "none";
      reel.style.setProperty(
        "--y",
        `${-stopIndex * SYMBOL_HEIGHT}px`
      );
      reel.offsetHeight; // force repaint
      reel.style.transition = "";
    }, SPIN_TIME + index * STOP_DELAY);
  });

  // enable button + show result
  setTimeout(() => {
    spinButton.disabled = false;
    checkResult(finalIndexes);
  }, SPIN_TIME + reels.length * STOP_DELAY);
}

// ===== HELPERS =====
function getRandomIndex() {
  return Math.floor(Math.random() * SYMBOL_COUNT);
}

function checkResult(indexes) {
  if (indexes.every(i => i === indexes[0])) {
    result.textContent = "🎉 JACKPOT!";
    coins.textContent = parseInt(coins.textContent) + 10;

  } else {
    result.textContent = "Try Again 😈";
    
  }
}
