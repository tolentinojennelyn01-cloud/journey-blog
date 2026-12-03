// Contact form: validate fields, then open the visitor's email app with the message filled in.
// TODO: change MY_EMAIL to your real address.
const MY_EMAIL = "tolentinojennelyn01@gmail.com";

const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

function setError(id, message) {
  document.getElementById(id + "Err").textContent = message;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid = true;

  setError("name", name ? "" : "Please enter your name.");
  if (!name) valid = false;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  setError("email", emailOk ? "" : "Please enter a valid email.");
  if (!emailOk) valid = false;

  setError("message", message.length >= 10 ? "" : "Message must be at least 10 characters.");
  if (message.length < 10) valid = false;

  if (!valid) return;

  const subject = encodeURIComponent("Message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = `mailto:${MY_EMAIL}?subject=${subject}&body=${body}`;
  statusEl.textContent = "Opening your email app...";
  form.reset();
});
