const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies/eur.json";
const dropdowns = document.querySelectorAll(".dropdown select");

for (select of dropdowns) {
  for (let currCode in countryList) {
    // console.log(countryList[currCode]);

    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.label = currCode;
    newOption.value = countryList[currCode];
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evn) => {
    selectedOption(evn.target); //target is select element <select> either from or to
  });
}

const selectedOption = (target) => {
  let imgSrcNew = `https://flagsapi.com/${target.value}/flat/64.png`;
  target.parentElement.querySelector("img").src = imgSrcNew;
};

const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const mgs = document.querySelector(".mgs");

btn.addEventListener("click", (evn) => {
  evn.preventDefault();
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;
  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }
  let From, To;
  for (let currCode in countryList) {
    if (countryList[currCode] === toCurr.value) {
      To = currCode.toLowerCase();
    }
    if (countryList[currCode] === fromCurr.value) {
      From = currCode.toLowerCase();
    }
  }

  fetch(BASE_URL)
    .then((res) => res.json())
    .then((data) => {
      const eurTOform = data.eur[From];
      const eurToto = data.eur[To];
      const rate = eurToto / eurTOform;
      const converted = amtVal * rate;

      // show the converted amount on the mgs|| toFixed(2); method is use to display 2 digits after the decimal

      mgs.innerText = `${amtVal} ${From.toUpperCase()} = ${converted.toFixed(
        2
      )} ${To.toUpperCase()}`;
    })
    .catch((err) => console.error("API error:", err));
});
