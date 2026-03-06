document.getElementById("pay-money-btn").addEventListener("click", function () {
    const payBank = getValueFromInput("pay-account");
    if (payBank === "Select A Bank") {
        alert("Please select a Bank");
        return;
    }
    const payAccNum = getValueFromInput("pay-bill-num");
    if (payAccNum.length !== 11) {
        alert("Invalid Number!");
        return;
    }
    const payAmount = getValueFromInput("pay-amount");
    const newBalance = getBalance() - payAmount;

    const pin = getValueFromInput("pay-money-pin");
    if (pin === "1234") {
        alert("Pay bill successfully!");
        setBalance(newBalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">Pay Amount Successfully ${payAmount}Tk from ${payBank},
            Account No: ${payAccNum} at ${new Date()}</div>
        `;
        history.append(newHistory);

    }
    else {
        alert("Invalid Pin");
        return;
    }

})