const newspaper = document.getElementById("newspaper");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let isOpen = false;
let spread = 0;
let busy = false;

function render() {
  newspaper.classList.toggle("is-open", isOpen);
  prev.disabled = busy || (!isOpen);
  next.disabled = busy;
}

function openOrTurnForward() {
  if (busy) return;
  if (!isOpen) {
    isOpen = true;
    spread = 1;
    render();
    return;
  }
  // Пока внутренние страницы оставлены пустыми — можно перелистывать чистые развороты.
  busy = true;
  newspaper.classList.add("is-turning");
  window.setTimeout(() => {
    newspaper.classList.remove("is-turning");
    spread += 1;
    busy = false;
    render();
  }, 760);
}

function goBack() {
  if (busy || !isOpen) return;
  if (spread > 1) {
    busy = true;
    newspaper.classList.add("is-turning");
    window.setTimeout(() => {
      newspaper.classList.remove("is-turning");
      spread -= 1;
      busy = false;
      render();
    }, 760);
  } else {
    isOpen = false;
    spread = 0;
    render();
  }
}

next.addEventListener("click", openOrTurnForward);
prev.addEventListener("click", goBack);
render();
