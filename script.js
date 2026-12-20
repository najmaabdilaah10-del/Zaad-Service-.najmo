
let balance = Number(localStorage.getItem("zaadBalance")) || 1000;

updateBalance();

function updateBalance() {
    document.getElementById("balance").innerText =
        "$" + balance.toFixed(2);

    localStorage.setItem("zaadBalance", balance);
}

function checkBalance() {
    alert("Your Balance is $" + balance.toFixed(2));
}

function sendMoney() {
    let phone = prompt("Enter receiver phone number:");

    if (phone === null || phone === "") {
        alert("Phone number is required!");
        return;
    }

    let amount = Number(prompt("Enter amount to send:"));

    if (amount <= 0 || isNaN(amount)) {
        alert("Invalid amount!");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance!");
        return;
    }

    balance -= amount;

    updateBalance();

    alert("Demo money sent successfully!");
}

function otherOptions() {
    let option = prompt(
        "Other Options:\n" +
        "1. Transaction History\n" +
        "2. Settings\n" +
        "3. Exit"
    );

    if (option === "1") {
        alert("Transaction History (Demo)");
    } else if (option === "2") {
        alert("ZAAD Settings");
    } else if (option === "3") {
        alert("Thank you for using ZAAD!");
    } else {
        alert("Invalid option!");
    }
}
