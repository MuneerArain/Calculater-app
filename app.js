let display = document.getElementById('display');
    let currentInput = '';

    function appendNumber(num) {
      if (currentInput === '0' && num !== '.') {
        currentInput = num;
      } else {
        currentInput += num;
      }
      updateDisplay();
    }

    function appendOperator(op) {
      if (currentInput === '' || /[+\-*/%]$/.test(currentInput)) return;
      currentInput += op;
      updateDisplay();
    }

    function allClear() {
      currentInput = '';
      updateDisplay();
    }

    function clearLast() {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    }

    function calculate() {
      try {
        currentInput = eval(currentInput).toString();
      } catch (e) {
        currentInput = 'Error';
      }
      updateDisplay();
    }

    function updateDisplay() {
      display.textContent = currentInput || '0';
    }