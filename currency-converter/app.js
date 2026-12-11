 const BASE_URL = "https://open.er-api.com/v6/latest";

let options = "";

for (let key in countryList)
    options += `<option value="${key}">${key}</option>`;

const fromCurrencySelect = document.querySelector("#from-currency");
const toCurrencySelect = document.querySelector("#to-currency");
const selectElements = document.querySelectorAll("select");

for (let select of selectElements) {
    select.addEventListener("change", (event) => updateFlag(event.target));
    select.innerHTML = options;
}

fromCurrencySelect.value = "USD";
toCurrencySelect.value = "INR";

function updateFlag(selectElement) {
    const imgElement = selectElement.parentElement.querySelector("img");
    const newSrc = `https://flagsapi.com/${
        countryList[selectElement.value]
    }/flat/24.png`;

    imgElement.onload = function () {
        animate1S(imgElement);
    };
    imgElement.setAttribute("src", newSrc);
    animate2S(selectElement);
}

function animate1S(element) {
    element.classList.remove("animated__1s");
    void element.offsetWidth;
    element.classList.add("animated__1s");
}

function animate2S(element) {
    element.classList.remove("animated__2s");
    void element.offsetWidth;
    element.classList.add("animated__2s");
}

/* Implement Form Btn */

const form = document.querySelector(".form");
const exchangeRate = document.querySelector(".exchange-rate");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    // By default, submitting a form refreshes the page.
    // preventDefault() stops that, so we can fetch the rate without a reload.
    // Listening on the form (instead of the button click) also covers
    // pressing Enter inside the amount input.

    getExchangeRate();
});

async function getExchangeRate() {
    let amount = document.querySelector("#amount");

    if (amount.value <= 0 || !amount.value) amount.value = 1;

    const fromCurrencyCode = fromCurrencySelect.value;
    const toCurrencyCode = toCurrencySelect.value;

    const URL = `${BASE_URL}/${fromCurrencyCode}`;

    exchangeRate.innerText = "Fetching exchange rate...";

    try {
        let response = await fetch(URL);
        let data = await response.json();

        if (!response.ok || data.result !== "success")
            throw new Error(data["error-type"] || response.statusText);

        const conversionRate = data.rates?.[toCurrencyCode];
        if (typeof conversionRate !== "number")
            throw new Error("unsupported-code");

        let result = (Number(amount.value) * conversionRate).toFixed(2);

        exchangeRate.innerText = `${amount.value} ${fromCurrencyCode} = ${result} ${toCurrencyCode}`;
    } catch (error) {
        exchangeRate.innerText =
            "Oops! Couldn't fetch the exchange rate. Please try again.";
        console.error("Exchange rate fetch failed:", error);
    }
}

document.body.onload = async function () {
    getExchangeRate();
};