document.getElementById("transfar-btn").addEventListener("click", function () {
    const transfarNum = getValueFromInput("account-num");
    if (transfarNum.length !== 11) {
        alert("Invalid NUmber!");
        return;
    }
    const transfarAmount = getValueFromInput("tranfar-amount");
    const newBalance = getBalance() - transfarAmount;

    const pin = getValueFromInput("transfar-pin");
    if (pin === "1234") {
        alert("Transfar Successfully!");
        setBalance(newBalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
          <div class="transaction-card p-5 bg-base-100">Transfar money Successfully  ${transfarAmount}Tk from
        Account No: ${transfarNum} at ${new Date()}</div>
        `;
        history.append(newHistory);

    }
    else {
        alert("Invalid pin");
    }
})