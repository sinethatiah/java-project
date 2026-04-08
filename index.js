
let quote = "Believe in yourself and you will be unstoppable!";


function getAgeInMonths(age) {
  return age * 12;
}

function showResults(name, age) {

  document.getElementById("greetingText").textContent = `Hello, ${name}! Welcome to your personal page. `;

  let months = getAgeInMonths(age);
  document.getElementById("monthsText").textContent = `You are ${age} years old, which is ${months} months!`;

  let accessParagraph = document.getElementById("accessText");
  if (age >= 18) {
    accessParagraph.textContent = " You are old enough to access adult content.";
    accessParagraph.className = "allowed";
  } else {
    accessParagraph.textContent = " You are too young for adult content. Come back when you're 18!";
    accessParagraph.className = "denied";
  }
  let quotesList = document.getElementById("quotesList");
  quotesList.innerHTML = ""; 

  for (let i = 1; i <= 5; i++) {
    let quoteDiv = document.createElement("div");
    quoteDiv.className = "quote-item";
    quoteDiv.textContent = i + ". " + quote;
    quotesList.appendChild(quoteDiv);
  }
  document.getElementById("results").style.display = "block";
  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}
document.getElementById("submitBtn").addEventListener("click", function () {
  let name = document.getElementById("nameInput").value.trim();
  let age  = parseInt(document.getElementById("ageInput").value.trim());
  let errorMsg = document.getElementById("errorMsg");

  
  if (name === "") {
    errorMsg.textContent = "Please enter your name.";
    return;
  }
  if (isNaN(age) || age < 1 || age > 120) {
    errorMsg.textContent = "Please enter a valid age between 1 and 120.";
    return;
  }

  
  errorMsg.textContent = "";

  localStorage.setItem("userName", name);
  localStorage.setItem("userAge", age);

  showResults(name, age);
});

document.getElementById("resetBtn").addEventListener("click", function () {
  localStorage.removeItem("userName");
  localStorage.removeItem("userAge");

  document.getElementById("nameInput").value = "";
  document.getElementById("ageInput").value  = "";
  document.getElementById("errorMsg").textContent = "";
  document.getElementById("results").style.display = "none";

});


