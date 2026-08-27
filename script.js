function updateDateTime() {
  const now = new Date();
  const options = {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  };

  document.getElementById("datetime").innerText = now.toLocaleString(
    "en-US",
    options,
  );
}
updateDateTime();
setInterval(updateDateTime, 1000);
