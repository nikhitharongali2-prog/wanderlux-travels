function calculate() {

    let destination = document.getElementById("destination").value.toLowerCase();
    let people = Number(document.getElementById("people").value);
    let days = Number(document.getElementById("days").value);
    let style = document.getElementById("style").value;

    if (!destination || people <= 0 || days <= 0) {
        document.getElementById("result").innerHTML =
        "⚠️ Please enter valid details.";
        return;
    }

    // Base cost per day per person
    let baseCost = 120;

    // Travel style multiplier
    let styleMultiplier = {
        budget: 1,
        standard: 1.5,
        luxury: 2.5
    };

    // COUNTRY / DESTINATION MULTIPLIER (THIS FIXES YOUR ISSUE)
    let countryMultiplier = 1;

    if (destination.includes("india")) {
        countryMultiplier = 0.8;   // cheaper destination
    } 
    else if (destination.includes("australia")) {
        countryMultiplier = 1.8;   // expensive destination
    } 
    else if (destination.includes("usa") || destination.includes("america")) {
        countryMultiplier = 2;
    } 
    else if (destination.includes("dubai")) {
        countryMultiplier = 1.6;
    } 
    else {
        countryMultiplier = 1.2;   // default international
    }

    // FINAL CALCULATION
    let total =
        people *
        days *
        baseCost *
        styleMultiplier[style] *
        countryMultiplier;

    document.getElementById("result").innerHTML =
    `
    ✈️ <strong>Travel Summary</strong><br><br>
    Destination: <strong>${destination}</strong><br>
    Travellers: <strong>${people}</strong><br>
    Days: <strong>${days}</strong><br>
    Style: <strong>${style}</strong><br><br>

    💰 Estimated Cost: <strong>$${total.toFixed(2)}</strong>
    `;
}