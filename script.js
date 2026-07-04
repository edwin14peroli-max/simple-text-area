const messageBox = document.getElementById('messageBox');
const counter = document.getElementById('counter');
const warningMsg = document.getElementById('warningMsg');

const MAX_CHARS = 200;

function updateCounter() {
  const currentLength = messageBox.value.length;
  const remaining = MAX_CHARS - currentLength;

  counter.textContent = `${currentLength}/${MAX_CHARS} characters`;

  // Reset styling classes
  counter.classList.remove('limit-near', 'limit-reached');

  if (currentLength >= MAX_CHARS) {
    // Limit hit — prevent further typing and show warning
    counter.classList.add('limit-reached');
    warningMsg.textContent = 'Character limit reached! You cannot type more.';
  } else if (remaining <= 20) {
    // Getting close to the limit
    counter.classList.add('limit-near');
    warningMsg.textContent = '';
  } else {
    warningMsg.textContent = '';
  }
}

// Real-time tracking as user types
messageBox.addEventListener('input', function () {
  // Extra safety: hard stop at MAX_CHARS even if maxlength is somehow bypassed
  if (messageBox.value.length > MAX_CHARS) {
    messageBox.value = messageBox.value.substring(0, MAX_CHARS);
  }
  updateCounter();
});

// Initialize counter on page load
updateCounter();