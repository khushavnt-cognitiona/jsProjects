function updateTime() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();

  let ampm = hours > 12 ? "PM" : "AM";
  hours = hours % 12;
  hours = hours ? hours : 12;

  hours = hours < 10 ? "0" + hours : hours;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  seconds = seconds < 10 ? "0" + seconds : seconds;

  document.getElementById(
    "time"
  ).innerText = `${hours}:${minutes}:${seconds} ${ampm}
`;
  const options = {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  };
  const date = now.toLocaleDateString(undefined, options);
  document.getElementById("date").innerText = date;
}
setInterval(updateTime, 1000);
updateTime();
