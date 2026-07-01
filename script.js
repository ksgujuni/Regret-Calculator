// ======================
// SECTION NAVIGATION
// ======================

function showSection(sectionId) {
    const sections = document.querySelectorAll(".section");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    document.getElementById(sectionId).classList.add("active");
}

// ======================
// GLOBAL DATA
// ======================

let socialHours = 0;
let gamingHours = 0;
let studyHours = 0;
let moneyHours = 0;

let totalLostHours = 0;
let totalLostMoney = 0;

let chart;

// ======================
// LOAD DATA
// ======================

window.onload = () => {

    socialHours = 0;
    gamingHours = 0;
    studyHours = 0;
    moneyHours = 0;

    totalLostHours = 0;
    totalLostMoney = 0;

    updateDashboard();
    updateReality();
    loadQuote();

};

// ======================
// SOCIAL MEDIA
// ======================

function calculateSocial() {

    let insta =
        Number(document.getElementById("instagramHours").value) || 0;

    let youtube =
        Number(document.getElementById("youtubeHours").value) || 0;

    let totalPerDay = insta + youtube;

    let monthlyHours = totalPerDay * 30;

    let yearlyHours = totalPerDay * 365;

    let daysLost = (yearlyHours / 24).toFixed(1);

    document.getElementById("socialResult").innerHTML = `
        <h3>Result</h3>

        <p><b>Per Day:</b> ${totalPerDay} Hours</p>

        <p><b>Per Month:</b> ${monthlyHours} Hours</p>

        <p><b>Per Year:</b> ${yearlyHours} Hours</p>

        <p><b>Equivalent:</b> ${daysLost} Days</p>
    `;


    socialHours = yearlyHours;

    updateTotal();

    document.getElementById("instagramHours").value = "";
    document.getElementById("youtubeHours").value = "";
}

// ======================
// GAMING
// ======================

function calculateGaming() {

    let gaming =
        Number(document.getElementById("gamingHours").value) || 0;

    let monthlyHours = gaming * 30;

    let yearlyHours = gaming * 365;

    let daysLost = (yearlyHours / 24).toFixed(1);

    document.getElementById("gamingResult").innerHTML = `
        <h3>Gaming Analysis</h3>

        <p><b>Per Day:</b> ${gaming} Hours</p>

        <p><b>Per Month:</b> ${monthlyHours} Hours</p>

        <p><b>Per Year:</b> ${yearlyHours} Hours</p>

        <p><b>Days Lost:</b> ${daysLost}</p>
    `;

    gamingHours = yearlyHours;

    updateTotal();

    document.getElementById("gamingHours").value = "";
}

// ======================
// SLEEP
// ======================

function analyzeSleep() {

    let sleep =
        Number(document.getElementById("sleepHours").value) || 0;

    let deficit = 8 - sleep;

    if (deficit < 0) {
        deficit = 0;
    }

    let monthlyDeficit = deficit * 30;
    let yearlyDeficit = deficit * 365;

    document.getElementById("sleepResult").innerHTML = `
        <h3>Sleep Report</h3>

        <p><b>Missing Sleep Per Day:</b> ${deficit} Hours</p>

        <p><b>Missing Sleep Per Month:</b> ${monthlyDeficit} Hours</p>

        <p><b>Missing Sleep Per Year:</b> ${yearlyDeficit} Hours</p>
    `;
}

// ======================
// STUDY
// ======================

function calculateStudyOpportunity() {

    let hours =
        Number(document.getElementById("studyHours").value) || 0;

    let monthly = hours * 30;
    let yearly = hours * 365;

    document.getElementById("studyResult").innerHTML = `
        <p><b>Productive Alternative :</b> Every hour saved today is an investment in your future.</p>
        <br>

        <p><b>Time Available Per Day:</b> ${hours} Hours</p>

        <p><b>Potential Learning Time Per Month:</b> ${monthly} Hours</p>

        <p><b>Potential Learning Time Per Year:</b> ${yearly} Hours</p>

        <br>

        <p><b>Instead of spending this time on distractions, you could:</b></p>

        <ul>
            <li>📘 Learn HTML & CSS</li>
            <li>💻 Learn JavaScript</li>
            <li>🚀 Build Real Projects</li>
            <li>🎯 Prepare for Exams</li>
        </ul>

        <br>
        💡 Tip:</b> Consistent learning, even for a few hours daily, can lead to significant skill development over time.

    `;

    document.getElementById("studyHours").value = "";
}

// ======================
// MONEY
// ======================

function calculateMoneyLoss() {

    let hours =
        Number(document.getElementById("moneyHours").value) || 0;

    let rate =
        Number(document.getElementById("hourRate").value) || 0;

    let dailyMoney = hours * rate;
    let monthlyMoney = hours * 30 * rate;
    let yearlyMoney = hours * 365 * rate;

    document.getElementById("moneyResult").innerHTML = `
        <h3>Money Opportunity</h3>

        <p><b>Per Day:</b> ₹${dailyMoney}</p>

        <p><b>Per Month:</b> ₹${monthlyMoney}</p>

        <p><b>Per Year:</b> ₹${yearlyMoney}</p>
    `;

    totalLostMoney = yearlyMoney;

    updateTotal();

    document.getElementById("moneyHours").value = "";
    document.getElementById("hourRate").value = "";
}

// ======================
// GOAL DELAY
// ======================

function calculateGoalDelay() {

    let goal =
        document.getElementById("goalName").value;

    let hours =
        Number(document.getElementById("goalHours").value) || 0;

    let delay =
        (hours * 365 / 300).toFixed(1);

    document.getElementById("goalResult").innerHTML = `
        <h3>${goal}</h3>
        <p>Estimated Delay: ${delay} Months</p>
    `;

    document.getElementById("goalName").value = "";
    document.getElementById("goalHours").value = "";
}

// ======================
// UPDATE TOTAL
// ======================

function updateTotal() {

    totalLostHours =
        socialHours +
        gamingHours ;

    updateDashboard();

    updateReality();

}

// ======================
// CHART
// ======================

function createChart() {

    const canvas =
        document.getElementById("productivityChart");

    if (!canvas || typeof Chart === "undefined")
        return;

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [
                "Lost Hours",
                "Remaining Hours"
            ],

            datasets: [{
                data: [
                    totalLostHours,
                    Math.max(0, 8760 - totalLostHours)
                ]
            }]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false
        }

    });
}

// ======================
// DASHBOARD
// ======================

function updateDashboard() {

    document.getElementById("totalHours").innerText =
        Math.round(totalLostHours);

    document.getElementById("lostDays").innerText =
        Math.round(totalLostHours / 24);

    document.getElementById("lostMoney").innerText =
        "₹" + Math.round(totalLostMoney);

    createChart();
}

// ======================
// REALITY CHECK
// ======================

function updateReality() {

    let yearlyHours = 8760;

    let productiveHours =
        yearlyHours - totalLostHours;

    let productivity =
        Math.round((productiveHours / yearlyHours) * 100);

    if (productivity < 0)
        productivity = 0;

    let discipline =
        Math.max(0, productivity - 5);

    let focus =
        Math.max(0, productivity - 10);

    document.getElementById("disciplineScore").innerHTML =
        discipline + "%";

    document.getElementById("focusScore").innerHTML =
        focus + "%";

    document.getElementById("productivityScore").innerHTML =
        productivity + "%";

    let msg = "";

    if (productivity >= 90) {

        msg = "Excellent! Your daily habits are very productive.";

    }

    else if (productivity >= 70) {

        msg = "Good. But you can reduce distractions.";

    }

    else if (productivity >= 50) {

        msg = "You are wasting a significant amount of time.";

    }

    else {

        msg = "Warning! Your current habits are seriously affecting your future.";

    }

    document.getElementById("realityMessage").innerHTML =
        msg;

}

// ======================
// QUOTES
// ======================

const quotes = [
    "Lost time is never found again.",
    "Your future is created by what you do today.",
    "Discipline beats motivation.",
    "Small habits build great futures.",
    "Time is your most valuable asset."
];

function loadQuote() {

    let random =
        Math.floor(Math.random() * quotes.length);

    document.getElementById("quoteText").innerText =
        quotes[random];
}