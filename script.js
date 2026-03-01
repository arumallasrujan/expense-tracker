let income = 0;
let transactions = [];
let chart;

function setIncome() {
    const value = parseFloat(document.getElementById("incomeInput").value);

    if (!value || value <= 0) {
        alert("Enter valid income");
        return;
    }

    income = value;
    transactions = [];
    updateUI();
}

function checkOther() {
    const category = document.getElementById("category").value;
    const otherInput = document.getElementById("otherInput");

    if (category === "Other") {
        otherInput.style.display = "block";
    } else {
        otherInput.style.display = "none";
        otherInput.value = "";
    }
}

function addTransaction() {

    if (income === 0) {
        alert("Set income first!");
        return;
    }

    let category = document.getElementById("category").value;
    const otherValue = document.getElementById("otherInput").value;
    const amount = parseFloat(document.getElementById("amount").value);

    if (!category || !amount) {
        alert("Fill all fields");
        return;
    }

    if (category === "Other") {
        if (!otherValue) {
            alert("Enter other category name");
            return;
        }
        category = otherValue;
    }

    const totalUsed = getTotalUsed();

    if (totalUsed + amount > income) {
        alert("Not enough balance!");
        return;
    }

    transactions.push({ category, amount });

    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("otherInput").value = "";
    document.getElementById("otherInput").style.display = "none";

    updateUI();
}

function getTotalUsed() {
    let total = 0;
    for (let t of transactions) {
        total += t.amount;
    }
    return total;
}

function updateUI() {

    const totalUsed = getTotalUsed();
    const remaining = income - totalUsed;

    document.getElementById("incomeDisplay").innerText = "₹" + income;
    document.getElementById("remainingDisplay").innerText = "₹" + remaining;

    const list = document.getElementById("transactionList");
    list.innerHTML = "";

    for (let t of transactions) {
        const li = document.createElement("li");
        li.innerText = t.category + " - ₹" + t.amount;
        list.appendChild(li);
    }

    updateChart(remaining);
}

function updateChart(remaining) {

    const ctx = document.getElementById("financeChart").getContext("2d");

    if (chart) chart.destroy();

    let labels = [];
    let data = [];
    let colors = [];

    const colorList = [
        "#ff6384", "#36a2eb", "#ffce56",
        "#4bc0c0", "#9966ff", "#ff9f40",
        "#2ecc71", "#e74c3c"
    ];

    let index = 0;

    for (let t of transactions) {
        labels.push(t.category);
        data.push(t.amount);
        colors.push(colorList[index % colorList.length]);
        index++;
    }

    labels.push("Remaining");
    data.push(remaining);
    colors.push("#2ecc71");

    chart = new Chart(ctx, {
        type: "doughnut",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: "bottom"
                }
            }
        }
    });
}

function resetAll() {
    income = 0;
    transactions = [];

    document.getElementById("incomeInput").value = "";
    document.getElementById("amount").value = "";
    document.getElementById("category").value = "";
    document.getElementById("otherInput").value = "";
    document.getElementById("otherInput").style.display = "none";

    if (chart) chart.destroy();

    updateUI();
}

updateUI();