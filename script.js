function toggleMessage() {
  const note = document.getElementById("demo-note");
  if (!note) return;
  note.textContent =
    note.textContent === "Version 2 JavaScript is active!"
      ? "Click the button to test JavaScript."
      : "Version 2 JavaScript is active!";
}