function calcAge() {
  let birth = new Date(document.getElementById("birthDate").value);
  let today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  document.getElementById("ageResult").innerText = "عمرك: " + age + " سنة";
}

function calcPercent() {
  let num = document.getElementById("num").value;
  let percent = document.getElementById("percent").value;
  let result = (num * percent) / 100;
  document.getElementById("percentResult").innerText = "الناتج: " + result;
}

function calcInstallment() {
  let price = document.getElementById("price").value;
  let down = document.getElementById("down").value;
  let months = document.getElementById("months").value;
  let monthly = (price - down) / months;
  document.getElementById("installResult").innerText =
    "القسط الشهري: " + monthly.toFixed(2);
}