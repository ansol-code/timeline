import { parseUserCoords } from "./coords";
import { getCoordinates } from "./geolocation";
import eyeIcon from "../img/eye.svg";

let modalEls = null;

export function startApp() {
  modalEls = {
    modal: document.getElementById("coords-modal"),
    input: document.getElementById("coords-input"),
    error: document.getElementById("coords-error"),
    ok: document.getElementById("modal-ok"),
    cancel: document.getElementById("modal-cancel"),
  };

  const textInput = document.getElementById("post-input");

  textInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const text = textInput.value.trim();
      if (!text) return;
      textInput.value = "";
      handlePostSubmit(text);
    }
  });
}

async function handlePostSubmit(text) {
  let coords = null;

  try {
    coords = await getCoordinates();
  } catch (error) {
    coords = await openCoordsModal();
  }

  if (!coords) return;

  addTextPost(text, coords);
}

function openCoordsModal() {
  return new Promise((resolve) => {
    const { modal, input, error, ok, cancel } = modalEls;

    modal.classList.remove("hidden");
    input.value = "";
    input.classList.remove("invalid");
    error.textContent = "";
    input.focus();

    function cleanup() {
      modal.classList.add("hidden");
      ok.removeEventListener("click", onOk);
      cancel.removeEventListener("click", onCancel);
      input.removeEventListener("keydown", onKeyDown);
    }

    function onOk() {
      try {
        const coords = parseUserCoords(input.value);
        cleanup();
        resolve(coords);
      } catch (e) {
        error.textContent = e.message;
        input.classList.add("invalid");
      }
    }

    function onCancel() {
      cleanup();
      resolve(null);
    }

    function onKeyDown(event) {
      if (event.key === "Enter") {
        event.preventDefault();
        onOk();
      }
    }

    ok.addEventListener("click", onOk);
    cancel.addEventListener("click", onCancel);
    input.addEventListener("keydown", onKeyDown);
  });
}

function addTextPost(text, { latitude, longitude }) {
  const timeline = document.getElementById("timeline");
  const now = new Date();

  const dateStr =
    now.toLocaleDateString("ru-RU") +
    " " +
    now.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });

  const post = document.createElement("article");
  post.className = "post post--text";

  const header = document.createElement("div");
  header.className = "post__header";

  const date = document.createElement("span");
  date.className = "post__date";
  date.textContent = dateStr;

  header.appendChild(date);

  const content = document.createElement("p");
  content.className = "post__text";
  content.textContent = text;

  const coords = document.createElement("div");
  coords.className = "post__coords";

  const coordsText = document.createElement("span");
  coordsText.textContent = `[${latitude}, ${longitude}]`;

  const eye = document.createElement("img");
  eye.src = eyeIcon;
  eye.alt = "Показать координаты";
  eye.className = "post__eye";

  coords.appendChild(coordsText);
  coords.appendChild(eye);

  post.appendChild(header);
  post.appendChild(content);
  post.appendChild(coords);

  timeline.prepend(post);
}