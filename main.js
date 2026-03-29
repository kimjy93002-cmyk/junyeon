const generatorBtn = document.getElementById('generator-btn');
const lottoNumbersContainer = document.querySelector('.lotto-numbers');

function generateAndDisplayNumbers() {
  const numbers = new Set();
  while (numbers.size < 6) {
    numbers.add(Math.floor(Math.random() * 45) + 1);
  }

  const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

  lottoNumbersContainer.innerHTML = ''; // Clear previous numbers

  sortedNumbers.forEach(number => {
    const numberEl = document.createElement('div');
    numberEl.classList.add('lotto-number');
    numberEl.textContent = number;
    lottoNumbersContainer.appendChild(numberEl);
  });
}

generatorBtn.addEventListener('click', generateAndDisplayNumbers);

// Initial generation
generateAndDisplayNumbers();
