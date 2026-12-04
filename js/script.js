"use strict";

// Set local paths or real URLs here when your files and profiles are ready.
const profile = { github: "", linkedin: "", resume: "" };
const skills = [
  { title: "Frontend", icon: "window", items: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React.js"] },
  { title: "Backend", icon: "terminal", items: ["Node.js", "Express.js", "PHP"] },
  { title: "Database", icon: "database", items: ["MySQL", "MongoDB"] },
  { title: "Programming & tools", icon: "tools", items: ["Python", "Java", "Git", "GitHub", "VS Code"] }
];
// A project stays a placeholder until you edit its status. Supply links independently.
const projects = [
  { title: "Personal Portfolio Website", status: "Completed", live: "#home", description: "A responsive home for a developer’s work, skills, and internship journal.", category: "web", stack: ["HTML5", "CSS3", "JavaScript"], icon: "window-sidebar", tint: "#a192ff" },
  { title: "AI-Based Health Assistant", description: "A conversational interface concept for exploring general health topics.", category: "ai", stack: ["Python", "NLP"], icon: "heart-pulse", tint: "#69d9c7" },
  { title: "E-Commerce Website", description: "A storefront concept with product browsing and a shopping cart.", category: "web", stack: ["JavaScript", "Bootstrap"], icon: "bag", tint: "#edab87" },
  { title: "Task Management Application", description: "A board concept for organizing tasks and tracking their progress.", category: "web", stack: ["HTML5", "JavaScript"], icon: "kanban", tint: "#78bbfa" },
  { title: "Video Conferencing Application", description: "A meeting-room concept with participant tiles and call controls.", category: "web", stack: ["JavaScript", "WebRTC"], icon: "camera-video", tint: "#db8edd" },
  { title: "Weather Dashboard", description: "A forecast dashboard concept for comparing conditions across locations.", category: "web", stack: ["JavaScript", "CSS3"], icon: "cloud-sun", tint: "#e6c881" }
];

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}
function icon(name) {
  const node = element("i", "bi bi-" + name);
  node.setAttribute("aria-hidden", "true");
  return node;
}
function tags(items) {
  const list = element("div", "tags");
  list.append(...items.map(item => element("span", "chip", item)));
  return list;
}
function configureLink(link, url, label) {
  link.setAttribute("aria-label", url ? label : label + " (not provided)");
  if (url) {
    link.href = url;
    link.removeAttribute("aria-disabled");
  } else {
    link.setAttribute("aria-disabled", "true");
    link.setAttribute("role", "link");
    link.title = label + " (not provided)";
  }
}
$$("[data-profile]").forEach(link => {
  const key = link.dataset.profile;
  configureLink(link, profile[key], {github:"GitHub profile", linkedin:"LinkedIn profile", resume:"Download Resume"}[key]);
  if (key === "resume" && profile.resume) link.download = "";
});
skills.forEach(skill => {
  const card = element("article", "skill panel");
  card.append(icon(skill.icon), element("h3", "", skill.title), tags(skill.items));
  $("#skill-list").append(card);
});
projects.forEach(project => {
  const card = element("article", "project");
  card.dataset.category = project.category;
  const preview = element("div", "preview");
  preview.style.setProperty("--tint", project.tint);
  preview.append(icon(project.icon), element("span", "", project.status || "Concept"));
  const copy = element("div", "card-copy");
  const links = element("div", "links");
  for (const [label, url] of [["View Project", project.live], ["GitHub Repository", project.repo]]) {
    const link = element("a", "", label);
    configureLink(link, url, label + " — " + project.title);
    links.append(link);
  }
  copy.append(element("h3", "", project.title), element("p", "", project.description), tags(project.stack), links);
  card.append(preview, copy);
  $("#project-list").append(card);
});
$$("[data-filter]").forEach(button => button.addEventListener("click", () => {
  const category = button.dataset.filter;
  $$("[data-filter]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  const cards = $$(".project");
  cards.forEach(card => { card.hidden = category !== "all" && category !== card.dataset.category; });
  const count = cards.filter(card => !card.hidden).length;
  $("#filter-result").textContent = count + (count === 1 ? " project shown." : " projects shown.");
}));

const theme = $("#theme");
function applyTheme(mode) {
  document.documentElement.dataset.theme = mode;
  const dark = mode === "dark";
  theme.replaceChildren(icon(dark ? "sun" : "moon-stars"));
  theme.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
}
try { applyTheme(localStorage.getItem("devfolio-theme") === "light" ? "light" : "dark"); }
catch { applyTheme("dark"); }
theme.addEventListener("click", () => {
  const mode = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(mode);
  try { localStorage.setItem("devfolio-theme", mode); } catch { /* Preference applies for this visit. */ }
});

const menu = $("#menu");
const navigation = $("#navigation");
function setMenu(open) {
  navigation.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.replaceChildren(icon(open ? "x-lg" : "list"));
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia("(min-width:721px)").addEventListener("change", () => setMenu(false));
const navLinks = $$("#navigation a");
const sections = $$("main > section");
function updateScroll() {
  const offset = $("header").offsetHeight + 32;
  const section = sections.filter(item => item.getBoundingClientRect().top <= offset).pop() || sections[0];
  navLinks.forEach(link => {
    if (link.hash === "#" + section.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  const distance = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.transform = "scaleX(" + (distance > 0 ? scrollY / distance : 0) + ")";
}
addEventListener("scroll", updateScroll, {passive:true});
addEventListener("resize", updateScroll);
addEventListener("load", updateScroll);
updateScroll();

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }));
  $$(".reveal").forEach(item => observer.observe(item));
}
// A short, finite typing sequence avoids ongoing distraction.
const roles = ["Frontend Developer", "Web Developer"];
async function typeRoles() {
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  await pause(1000);
  const output = $("#typed");
  if (reduced.matches) return;
  for (let length = roles[0].length; length >= 0; length--) {
    if (reduced.matches) break;
    output.textContent = roles[0].slice(0, length);
    await pause(35);
  }
  for (let length = 1; length <= roles[1].length; length++) {
    if (reduced.matches) break;
    output.textContent = roles[1].slice(0, length);
    await pause(70);
  }
  output.textContent = roles[1];
}
typeRoles();
$("#year").textContent = new Date().getFullYear();

const form = $("#contact-form");
const fields = [...form.querySelectorAll("input,textarea")];
function validate(field) {
  const value = field.value.trim();
  let error = "";
  if (!value) error = "This field is required.";
  else if (field.type === "email" && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) error = "Enter a valid email address.";
  else if (field.minLength > 0 && value.length < field.minLength) error = "Enter at least " + field.minLength + " characters.";
  field.setAttribute("aria-invalid", String(Boolean(error)));
  document.getElementById(field.name + "-error").textContent = error;
  return !error;
}
fields.forEach(field => field.addEventListener("input", () => {
  $("#confirmation").textContent = "";
  if (field.hasAttribute("aria-invalid")) validate(field);
}));
form.addEventListener("submit", event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length) {
    $("#confirmation").textContent = "";
    invalid[0].focus();
    return;
  }
  form.reset();
  fields.forEach(field => field.removeAttribute("aria-invalid"));
  $("#confirmation").textContent = "Validation successful. This was a demonstration and no email was sent.";
});
