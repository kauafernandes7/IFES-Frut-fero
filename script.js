function toggleInfo(button) {
  const info = button.nextElementSibling;

  info.classList.toggle("active");

  if (info.classList.contains("active")) {
    button.textContent = "Ver menos";
  } else {
    button.textContent = "Ver mais";
  }
}