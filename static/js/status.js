export function setStatus(message) {
  const status = document.getElementById("status");
  if (!status) return;

  if (message) {
    status.textContent = `Disconnected: ${message} - retrying...`;
    status.hidden = false;
  } else {
    status.hidden = true;
  }
}
