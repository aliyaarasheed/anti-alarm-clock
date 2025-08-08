const excuses = [
  "The bed is too warm and I can't escape.",
  "Gravity is unusually strong today.",
  "My dreams are more important than meetings.",
  "I'm saving energy for tomorrow.",
  "Waking up is against my religion (today).",
  "I need to finish binge-watching my dreams.",
  "I'm too awesome to wake up early.",
  "Still negotiating with my brain to get up.",
  "My blanket kidnapped me.",
  "The alarm clock is obviously lying."
];

document.getElementById("excuseBtn").addEventListener("click", () => {
  const excuse = excuses[Math.floor(Math.random() * excuses.length)];
  document.getElementById("excuse").textContent = excuse;
});

const alarmBtn = document.getElementById("alarmBtn");
alarmBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 100);
  alarmBtn.style.left = `${x}px`;
  alarmBtn.style.top = `${y}px`;
});
