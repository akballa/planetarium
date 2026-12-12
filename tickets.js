// Calculate the example ticket total and show a demo confirmation.
const form = document.getElementById("ticket-form");
const type = document.getElementById("type");
const quantity = document.getElementById("quantity");
const total = document.getElementById("total");
const confirmation = document.getElementById("confirmation");
function updateTotal() {
    if (quantity.validity.valid) {
        total.textContent = "$" + (Number(type.value) * Number(quantity.value)).toFixed(2);
    } else {
        total.textContent = "Enter 1–8 tickets";
    }
    confirmation.textContent = "";
}
form.addEventListener("input", updateTotal);
form.addEventListener("submit", function(event) {
    event.preventDefault();
    updateTotal();
    confirmation.textContent = "Demo complete: " + quantity.value + " ticket(s) for " + document.getElementById("show").value + " — " + document.getElementById("session").value + ". Total: " + total.textContent + ". No charge or reservation was made.";
});
