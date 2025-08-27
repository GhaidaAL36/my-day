const apiKey = "T4DLZEStykGJfdrueA9vWnWfZrtzjE76TReWnBVB";
const box = document.querySelector(".box");
const resultBox = document.querySelector(".result-box");
const inputElm = document.querySelector(".input");
const enterBtn = document.getElementById("enter");
const resetBtn = document.getElementById("reset");
const resultImg = document.querySelector(".result-img");
const resultTitle = document.querySelector(".result-title");
const resultDesc = document.querySelector(".result-desc");
const errorMsg = document.querySelector(".error-msg");
const loader = document.querySelector(".loader");

const fp = flatpickr("#datePicker", { dateFormat: "Y-m-d", allowInput: true });

async function gettingStars(dateString) {
  loader.style.display = "block";
  errorMsg.textContent = "";
  resultImg.src = "";

  try {
    const response = await fetch(
      `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${dateString}`
    );
    const data = await response.json();
    loader.style.display = "none";

    if (data.code || !data.url) {
      errorMsg.textContent = "No image available for this date.";
      return;
    }

    if (data.media_type === "image") {
      resultImg.src = data.url;
      resultImg.onload = () => resultImg.classList.add("show");
      resultImg.classList.remove("show");
    } else {
      errorMsg.textContent = "No image available for this date.";
    }
  } catch (err) {
    loader.style.display = "none";
    console.error(err);
    errorMsg.textContent = "Failed to fetch data. Please try again later.";
  }
}

enterBtn.addEventListener("click", () => {
  const dateString = inputElm.value;

  if (!dateString) {
    errorMsg.textContent = "Please select a date.";
    return;
  }

  const selectedDate = new Date(dateString);
  const today = new Date();
  const apodStart = new Date("1995-06-16");

  if (selectedDate > today) {
    errorMsg.textContent = "You cannot select a future date.";
    return;
  }

  if (selectedDate < apodStart) {
    errorMsg.textContent = "APOD data is only available from 1995-06-16.";
    return;
  }

  box.classList.add("hide");
  resultBox.classList.add("show");

  gettingStars(dateString);
});

resetBtn.addEventListener("click", () => {
  box.classList.remove("hide");
  resultBox.classList.remove("show");
  resultImg.src = "";
  errorMsg.textContent = "";
});
