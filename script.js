const videoToggle = document.getElementById("videoToggle");
const videoLabel = document.getElementById("videoLabel");
const soundIcon = document.getElementById("soundIcon");

const mutedIcon = `
  <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.2 10.1 8.7 14H5.8A1.8 1.8 0 0 0 4 15.8v.4C4 17.2 4.8 18 5.8 18h2.9l4.5 3.9c1 .8 2.5.1 2.5-1.2v-9.4c0-1.3-1.5-2-2.5-1.2Z"/>
    <path d="M20.2 12.1a1.2 1.2 0 0 1 1.7 0 5.8 5.8 0 0 1 0 8.2 1.2 1.2 0 1 1-1.7-1.7 3.4 3.4 0 0 0 0-4.8 1.2 1.2 0 0 1 0-1.7Z"/>
    <path d="M23.6 9a1.2 1.2 0 0 1 1.7 0 10.1 10.1 0 0 1 0 14.2 1.2 1.2 0 1 1-1.7-1.7 7.7 7.7 0 0 0 0-10.8A1.2 1.2 0 0 1 23.6 9Z"/>
  </svg>
`;

const liveIcon = `
  <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.2 10.1 8.7 14H5.8A1.8 1.8 0 0 0 4 15.8v.4C4 17.2 4.8 18 5.8 18h2.9l4.5 3.9c1 .8 2.5.1 2.5-1.2v-9.4c0-1.3-1.5-2-2.5-1.2Z"/>
    <path d="M20.1 12.4a1.2 1.2 0 0 1 1.7 0 5.4 5.4 0 0 1 0 7.6 1.2 1.2 0 0 1-1.7-1.7 3 3 0 0 0 0-4.2 1.2 1.2 0 0 1 0-1.7Z"/>
    <path d="M23.4 9.4a1.2 1.2 0 0 1 1.7 0 9.6 9.6 0 0 1 0 13.6 1.2 1.2 0 0 1-1.7-1.7 7.2 7.2 0 0 0 0-10.2 1.2 1.2 0 0 1 0-1.7Z"/>
    <circle cx="26.7" cy="16" r="1.5"/>
  </svg>
`;

let isMuted = true;

if (videoToggle && videoLabel && soundIcon) {
  videoToggle.addEventListener("click", () => {
    isMuted = !isMuted;
    videoToggle.classList.toggle("is-unmuted", !isMuted);
    videoLabel.textContent = isMuted ? "Click to Unmute" : "Sound Enabled";
    soundIcon.innerHTML = isMuted ? mutedIcon : liveIcon;
  });
}

const faqTriggers = document.querySelectorAll("[data-faq-trigger]");

faqTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const currentItem = trigger.closest("[data-faq-item]");
    const currentAnswer = currentItem?.querySelector("[data-faq-answer]");
    const isOpen = trigger.getAttribute("aria-expanded") === "true";

    faqTriggers.forEach((button) => {
      const item = button.closest("[data-faq-item]");
      const answer = item?.querySelector("[data-faq-answer]");
      button.setAttribute("aria-expanded", "false");
      answer?.classList.add("hidden");
    });

    if (!isOpen) {
      trigger.setAttribute("aria-expanded", "true");
      currentAnswer?.classList.remove("hidden");
    }
  });
});

const countdownDisplays = document.querySelectorAll("[data-countdown]");

if (countdownDisplays.length) {
  let remainingSeconds = 5 * 60 + 48;

  const renderCountdown = () => {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    const formatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    countdownDisplays.forEach((node) => {
      node.textContent = formatted;
    });
  };

  renderCountdown();

  window.setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      renderCountdown();
    }
  }, 1000);
}
