import Student from "./Student.js";
import { fetchMessage } from "./api.js";
import "../assets/css/style.css";

document.addEventListener("DOMContentLoaded", () => {
  const greetingElement = document.getElementById("greeting");
  const messageElement = document.getElementById("message");

  const student = new Student("World");
  greetingElement.textContent = student.greet();

  fetchMessage().then((message) => {
    messageElement.textContent = message;
  });
});