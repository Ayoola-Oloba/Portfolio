/* Oloba Isaac Ayoola — vanilla JavaScript */
"use strict";

const projects = [
  {
    name: "Unique Fertility Clinic",
    desc: "A fertility clinic in Ibadan, Oyo State of Nigeria. They help couples get pregnant.",
    liveLink: "https://ayoola-oloba.github.io/Unique-Fertility/",
    githubLink: "https://github.com/Ayoola-Oloba/Unique-Fertility",
    techs: ["HTML", "CSS", "JavaScript"], openSource: true
  },
  {
    name: "Just In Time Group",
    desc: "A group of professionals that owns and runs an online health organisation that works in the United Kingdom and in Nigeria.",
    liveLink: "https://jitgroup.co.uk/", techs: ["WordPress"], openSource: false
  },
  {
    name: "Just In Time Healthcare",
    desc: "An online health organisation that works in the United Kingdom and in Nigeria.",
    liveLink: "https://healthcare.jitgroup.co.uk", techs: ["WordPress"], openSource: false
  },
  {
    name: "Just In Time Training",
    desc: "This website trains people on medical practice and fields to help build them up to work with Just In Time Healthcare.",
    liveLink: "https://training.jitgroup.co.uk", techs: ["WordPress"], openSource: true
  },
  {
    name: "The Feast Conference",
    desc: "The Feast Conference is a church website for a Christian event in Florida, where Christians from all over the world can find information and book tickets.",
    liveLink: "https://thefeastconference.pptm.ng", techs: ["WordPress"], openSource: true
  },
  {
    name: "AF RAF",
    desc: "A website for a wholesaler of Dangote Cement Factory in Kogi State.",
    liveLink: "https://ayoola-oloba.github.io/Velora-Cruise/", techs: ["WordPress"], openSource: true
  },
  {
    name: "Velora Cruise",
    desc: "A website for people to choose any location in five states of America for a luxurious vacation.",
    liveLink: "https://ayoola-oloba.github.io/Velora-Cruise/",
    githubLink: "https://github.com/Ayoola-Oloba/Velora-Cruise",
    techs: ["HTML", "CSS", "JavaScript"], openSource: true
  },
  {
    name: "Gabriel Abraham's Portfolio",
    desc: "Gabriel Abraham's portfolio displaying his various kinds of graphic designs and graphical skills.",
    liveLink: "https://ayoola-oloba.github.io/Gabriel-Abraham/",
    githubLink: "https://github.com/Ayoola-Oloba/Gabriel-Abraham",
    techs: ["HTML", "CSS", "JavaScript"], openSource: true
  },
  {
    name: "O.I.A. Multivendor Store",
    desc: "The O.I.A. Multivendor Store is an online website showing businesses of students available within Lokoja, Kogi State.",
    liveLink: "https://ayoola-oloba.github.io/Multivendor-Store/",
    githubLink: "https://github.com/Ayoola-Oloba/Multivendor-Store",
    techs: ["HTML", "CSS", "JavaScript"], openSource: true
  },
  {
    name: "Oloba Construction Company",
    desc: "This is a website about a construction company. It explains what they do and how to reach them if interested in having a structure constructed.",
    liveLink: "https://ayoola-oloba.github.io/Oloba-Construction-Company/",
    githubLink: "https://github.com/Ayoola-Oloba/Oloba-Construction-Company",
    techs: ["HTML", "CSS", "JavaScript"], openSource: true
  },
  {
    name: "Rae's Luxury Hub",
    desc: "This is an online clothing vendor website. It consists of the different kinds of clothing and brands that Rae's Luxury Hub has to offer.",
    liveLink: "https://ayoola-oloba.github.io/Rae-s/",
    githubLink: "https://github.com/Ayoola-Oloba/Rae-s",
    techs: ["HTML", "CSS", "JavaScript"], openSource: true
  }
];

const projectsGrid = document.getElementById("projectsGrid");
projects.forEach((project) => {
  const card = document.createElement("article");
  card.className = "project-card";
  const techTags = project.techs.map(tech => `<span>${escapeHTML(tech)}</span>`).join("");
  const github = project.openSource && project.githubLink
    ? `<a href="${project.githubLink}" target="_blank" rel="noopener">GitHub</a>` : "";
  const sourceBadge = project.openSource ? '<span class="open-source">Open<br>Source</span>' : "";
  card.innerHTML = `
    ${sourceBadge}
    <h3>${escapeHTML(project.name)}</h3>
    <p>${escapeHTML(project.desc)}</p>
    <div class="project-tech">${techTags}</div>
    <div class="project-actions">
      <a href="${project.liveLink.trim()}" target="_blank" rel="noopener">Live</a>
      ${github}
    </div>`;
  projectsGrid.appendChild(card);
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

// Theme toggle
const app = document.getElementById("app");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
themeToggle.addEventListener("click", () => {
  const isLight = app.classList.toggle("light");
  themeIcon.textContent = isLight ? "☾" : "☀";
  themeToggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
function closeMenu() {
  mobileNav.classList.remove("open");
  mobileNav.setAttribute("aria-hidden", "true");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
}
menuToggle.addEventListener("click", () => {
  const open = mobileNav.classList.toggle("open");
  mobileNav.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
});
mobileNav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => { if (window.innerWidth > 800) closeMenu(); });

// Typewriter effect
const phrases = ["Web Developer", "Graphic Designer", "UI/UX designer", "Don't Forget to Scroll"];
const typewriter = document.getElementById("typewriter");
let phraseIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const phrase = phrases[phraseIndex];
  typewriter.textContent = phrase.slice(0, charIndex);
  if (!deleting && charIndex < phrase.length) {
    charIndex++;
    setTimeout(typeLoop, 35);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeLoop, 1500);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeLoop, 22);
  } else {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeLoop, 300);
  }
}
typeLoop();

// Interactive waving hand
const waveButton = document.getElementById("waveButton");
const waveMessage = document.getElementById("waveMessage");
const waveMessages = [
  "Tap again", "Helllo", "You found this", "I added this...",
  "because it seemed cool", "so here's something", "did you know that...",
  "You can't breathe and talk.", "the earth is 71% water.",
  "It snows in the Sahara Desert"
];
let waveIndex = 0, waveTimer;
waveButton.addEventListener("click", () => {
  clearTimeout(waveTimer);
  waveMessage.textContent = waveMessages[waveIndex];
  waveIndex++;
  if (waveIndex >= waveMessages.length) {
    waveTimer = setTimeout(() => {
      waveMessage.textContent = "";
      window.scrollTo({ top: 350, behavior: "smooth" });
      waveIndex = 1;
    }, 1000);
  }
});

// Scroll reveal animation
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Smooth scrolling and scroll-to-top
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", event => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
document.getElementById("backToTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Contact form — EmailJS
const EMAILJS_SERVICE_ID = "OIA24";
const EMAILJS_TEMPLATE_ID = "template_ayoola";
const EMAILJS_PUBLIC_KEY = "fwRrFOnzy-DSUGqg7";
const acceptedDomains = [
  "gmail.com", "yahoo.com", "yahoo.co.in", "outlook.com", "protonmail.com",
  "aol.com", "icloud.com", "me.com", "mac.com", "gmx.com", "hey.com"
];
if (window.emailjs) {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const sendButton = document.getElementById("sendButton");
const otherSubject = document.getElementById("otherSubject");
const subjectRadios = [...document.querySelectorAll('input[name="subject"]')];

otherSubject.addEventListener("input", () => {
  const hasOther = otherSubject.value.trim().length > 0;
  subjectRadios.forEach(radio => {
    radio.disabled = hasOther;
    if (hasOther) radio.checked = false;
  });
});
subjectRadios.forEach(radio => radio.addEventListener("change", () => {
  if (radio.checked) otherSubject.value = "";
}));

contactForm.addEventListener("submit", async event => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.className = "form-status";

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const selectedSubject = subjectRadios.find(radio => radio.checked)?.value || "";
  const subject = otherSubject.value.trim() || selectedSubject;
  const emailDomain = email.includes("@") ? email.split("@").pop().toLowerCase() : "";

  if (!name || !email || !subject || !message) {
    showFormMessage("Please complete all the fields, including a subject.", "error");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !acceptedDomains.includes(emailDomain)) {
    showFormMessage("Please enter a valid email address from a supported email provider.", "error");
    return;
  }
  if (message.length <= 100) {
    showFormMessage("Please make your message longer than 100 characters.", "error");
    return;
  }
  if (!window.emailjs) {
    showFormMessage("The email service could not load. Please refresh and try again.", "error");
    return;
  }

  sendButton.disabled = true;
  sendButton.textContent = "Sending...";
  try {
    const templateParams = {
      from_name: name,
      reply_to: email,
      subject,
      message
    };
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
    showFormMessage("Your message has been sent successfully. Thank you for reaching out!", "success");
    contactForm.reset();
    subjectRadios.forEach(radio => { radio.disabled = false; });
  } catch (error) {
    console.error("EmailJS submission failed:", error);
    showFormMessage("Something went wrong while sending your message. Please try again later.", "error");
  } finally {
    sendButton.disabled = false;
    sendButton.textContent = "Send Message";
  }
});

function showFormMessage(message, type) {
  formStatus.textContent = message;
  formStatus.className = `form-status ${type}`;
}
