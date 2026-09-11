/* =========================
   CALCULATE FOOTPRINT
========================= */

function calculateFootprint() {

    let transport = Number(
        document.getElementById("transport").value
    );

    let electricity = Number(
        document.getElementById("electricity").value
    );

    let food = Number(
        document.getElementById("food").value
    );


    /* Validate */

    if (
        transport < 0 ||
        electricity < 0 ||
        food < 0
    ) {

        alert("Please enter valid values.");

        return;
    }


    /* Emission factors */

    let transportCO2 =
        transport * 0.21;

    let electricityCO2 =
        electricity * 0.4;

    let foodCO2 =
        food * 1.5;


    /* Total */

    let total =
        transportCO2 +
        electricityCO2 +
        foodCO2;


    /* Display */

    document.getElementById("total").innerText =
        total.toFixed(2);


    document.getElementById("transportResult").innerText =
        transportCO2.toFixed(2) + " kg";


    document.getElementById("electricityResult").innerText =
        electricityCO2.toFixed(2) + " kg";


    document.getElementById("foodResult").innerText =
        foodCO2.toFixed(2) + " kg";


    /* Message */

    let message =
        document.getElementById("resultMessage");


    if (total === 0) {

        message.innerText =
            "Enter your daily activities to calculate your carbon footprint.";

    }

    else if (total < 5) {

        message.innerText =
            "Excellent! Your estimated footprint is relatively low. Keep making sustainable choices.";

    }

    else if (total < 10) {

        message.innerText =
            "Good start! There are still opportunities to reduce your daily carbon emissions.";

    }

    else {

        message.innerText =
            "Your footprint is relatively high. Check the recommendations below for ways to reduce it.";

    }


    /* Recommendation */

    showRecommendation(
        transportCO2,
        electricityCO2,
        foodCO2
    );


    /* Progress */

    updateProgress(total);


    /* Save */

    saveCalculation(total);


    /* Scroll to result */

    document.getElementById("result").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}



/* =========================
   RECOMMENDATION
========================= */

function showRecommendation(
    transport,
    electricity,
    food
) {

    let text =
        document.getElementById(
            "recommendationText"
        );


    if (
        transport >= electricity &&
        transport >= food
    ) {

        text.innerText =
            "Transportation is your biggest contributor. Try walking, cycling, public transport, or carpooling for some journeys.";

    }

    else if (
        electricity >= transport &&
        electricity >= food
    ) {

        text.innerText =
            "Electricity is your biggest contributor. Switch off unused appliances and choose energy-efficient devices.";

    }

    else {

        text.innerText =
            "Food is your biggest contributor. Reduce food waste and consider including more plant-based meals.";

    }

}



/* =========================
   PROGRESS
========================= */

function updateProgress(current) {

    let previous =
        Number(
            localStorage.getItem(
                "previousFootprint"
            )
        ) || 0;


    document.getElementById(
        "currentFootprint"
    ).innerText =
        current.toFixed(2) + " kg";


    document.getElementById(
        "previousFootprint"
    ).innerText =
        previous.toFixed(2) + " kg";


    let reduction = 0;


    if (previous > 0) {

        reduction =
            ((previous - current) /
            previous) * 100;

    }


    document.getElementById(
        "reductionPercentage"
    ).innerText =
        reduction.toFixed(1) + "%";


    let progress =
        Math.max(
            0,
            Math.min(100, reduction)
        );


    document.getElementById(
        "progressFill"
    ).style.width =
        progress + "%";


    document.getElementById(
        "progressPercent"
    ).innerText =
        progress.toFixed(0) + "%";


    if (previous === 0) {

        document.getElementById(
            "progressMessage"
        ).innerText =
            "Complete another calculation later to compare your progress.";

    }

    else if (reduction > 0) {

        document.getElementById(
            "progressMessage"
        ).innerText =
            "Great! Your estimated footprint has decreased.";

    }

    else {

        document.getElementById(
            "progressMessage"
        ).innerText =
            "Your footprint increased. Try the recommendations above to reduce it.";

    }

}



/* =========================
   SAVE CALCULATION
========================= */

function saveCalculation(total) {

    let current =
        Number(
            localStorage.getItem(
                "currentFootprint"
            )
        ) || 0;


    localStorage.setItem(
        "previousFootprint",
        current
    );


    localStorage.setItem(
        "currentFootprint",
        total
    );


    let history =
        JSON.parse(
            localStorage.getItem(
                "footprintHistory"
            )
        ) || [];


    let date =
        new Date().toLocaleDateString();


    history.push({

        date: date,

        footprint:
            total.toFixed(2)

    });


    localStorage.setItem(
        "footprintHistory",
        JSON.stringify(history)
    );


    displayHistory();

}



/* =========================
   HISTORY
========================= */

function displayHistory() {

    let history =
        JSON.parse(
            localStorage.getItem(
                "footprintHistory"
            )
        ) || [];


    let container =
        document.getElementById(
            "historyList"
        );


    if (history.length === 0) {

        container.innerHTML =
            "<p>No calculations yet.</p>";

        return;
    }


    container.innerHTML = "";


    history
        .slice()
        .reverse()
        .slice(0, 5)
        .forEach(function(item) {

            let row =
                document.createElement("div");


            row.className =
                "history-item";


            row.innerHTML =

                "<span>" +
                item.date +
                "</span>" +

                "<strong>" +
                item.footprint +
                " kg CO₂" +
                "</strong>";


            container.appendChild(row);

        });

}



/* =========================
   RESET
========================= */

function resetCalculator() {

    document.getElementById(
        "transport"
    ).value = "";


    document.getElementById(
        "electricity"
    ).value = "";


    document.getElementById(
        "food"
    ).value = "";


    document.getElementById(
        "total"
    ).innerText =
        "0.00";


    document.getElementById(
        "transportResult"
    ).innerText =
        "0.00 kg";


    document.getElementById(
        "electricityResult"
    ).innerText =
        "0.00 kg";


    document.getElementById(
        "foodResult"
    ).innerText =
        "0.00 kg";


    document.getElementById(
        "resultMessage"
    ).innerText =
        "Calculate your footprint to see your impact.";


    document.getElementById(
        "recommendationText"
    ).innerText =
        "Calculate your footprint and we'll suggest where you can make the biggest difference.";

}



/* =========================
   LOAD DATA
========================= */

window.onload = function() {

    displayHistory();


    let current =
        Number(
            localStorage.getItem(
                "currentFootprint"
            )
        ) || 0;


    if (current > 0) {

        updateProgress(current);

    }

};