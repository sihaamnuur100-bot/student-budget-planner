function calculateBudget() {
    let income = document.getElementById("income").value;
    let expenses = document.getElementById("expenses").value;
    let result = document.getElementById("result");

    if (income === "" || expenses === "") {
        result.style.color = "red";
        result.innerHTML = "Please fill in all fields.";
        return;
    }

    income = Number(income);
    expenses = Number(expenses);

    if (income <= 0 || expenses < 0) {
        result.style.color = "red";
        result.innerHTML = "Please enter valid numbers.";
        return;
    }

    let balance = income - expenses;

    if (balance > 0) {
        result.style.color = "green";
        result.innerHTML = "You saved $" + balance + ". Great job!";
    } else if (balance === 0) {
        result.style.color = "orange";
        result.innerHTML = "Your budget is balanced.";
    } else {
        result.style.color = "red";
        result.innerHTML = "You are overspending by $" + Math.abs(balance);
    }
}