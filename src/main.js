import "./styles/index.css";
import { cities, clips, members } from "./content.js";

document.getElementById("who").innerHTML = members
  .map(([name, role]) => `<li><b>${name}</b><span>${role}</span></li>`)
  .join("");

const text = (value) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

document.getElementById("clips").innerHTML = clips
  .map(({ title, detail, src, poster }) => {
    const source = poster ? text(src) : `${text(src)}#t=0.1`;
    const preload = poster ? "none" : "metadata";
    const cover = poster ? ` poster="${text(poster)}"` : "";
    const caption = detail ? `<span>${text(detail)}</span>` : "";
    return `<article class="card"><div class="shot"><video src="${source}"${cover} playsinline preload="${preload}" aria-label="${text(title)}"></video><button class="play" type="button" aria-label="Play ${text(title)}"><span></span></button></div><div class="info"><b>${text(title)}</b>${caption}</div></article>`;
  })
  .join("");

for (const video of document.querySelectorAll("video")) {
  const button = video.nextElementSibling;
  if (!(button instanceof HTMLButtonElement)) continue;

  let started = false;
  button.addEventListener("click", () => {
    video.play();
  });
  video.addEventListener("play", () => {
    started = true;
    button.hidden = true;
    video.controls = true;
    if (video.id === "mv") {
      for (const caption of document.querySelectorAll("#video .credit, #video .credit-sub")) {
        caption.hidden = true;
      }
    }
  });
  video.addEventListener("pause", () => {
    button.hidden = false;
    button.classList.toggle("docked", started && !video.ended);
  });
  video.addEventListener("ended", () => {
    button.hidden = false;
    button.classList.remove("docked");
    video.controls = false;
  });
}

document.addEventListener(
  "play",
  (event) => {
    const current = event.target;
    if (!(current instanceof HTMLMediaElement)) return;
    for (const media of document.querySelectorAll("video, audio")) {
      if (media !== current) media.pause();
    }
  },
  true,
);

document.getElementById("cities").innerHTML = cities
  .map(
    ([city, venues]) =>
      `<div><h3>${city}</h3><ul>${venues
        .map(([name, kind]) => `<li>${name}${kind ? `<small>${kind}</small>` : ""}</li>`)
        .join("")}</ul></div>`,
  )
  .join("");
