// Небольшое управление газетой. Сейчас макет состоит из одного разворота.
const prevButton = document.getElementById("prevPage");
const nextButton = document.getElementById("nextPage");
const indicator = document.getElementById("pageIndicator");

function updateNavigation() {
  // Когда появятся дополнительные развороты, здесь можно подключить перелистывание.
  prevButton.disabled = true;
  nextButton.disabled = true;
  indicator.textContent = "РАЗВОРОТ 1 ИЗ 1";
}
updateNavigation();

// Автоматически подставляем текущую дату в верхнюю строку.
const dateNode = document.getElementById("today");
if (dateNode) {
  dateNode.textContent = new Intl.DateTimeFormat("en-US", {
    month: "long", day: "numeric", year: "numeric"
  }).format(new Date()).toUpperCase();
}
