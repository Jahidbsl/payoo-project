document.getElementById("cashout-btn").addEventListener("click", function () {
    // agent number
    const agentNum = getValueFromInput("agent-num");

    if (agentNum.length !== 11) {
        alert("Invalid Agent Number");

        return;
    }
    //    current Balence

    const currentBalance = getBalance()
    // amount number
    const amountNum = getValueFromInput("amount");


    // calculate balance
    const newBalance = currentBalance - Number(amountNum);
    if (newBalance < 0) {
        alert("Invalid Amount")

        return;
    }

    // get pin
    const cashoutPin = getValueFromInput("cashout-pin");
    if (cashoutPin === "1234") {
        alert("Withdrow Successfully");
        setBalance(newBalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">Cash out Successfully ${Number(amountNum)}Tk from
        Account No: ${agentNum} at ${new Date()}  Your Current Balance is ${newBalance}TK </div>
        `;
        history.append(newHistory);
    }
    else {
        alert("Invalid Pin");
        return;
    }


})

// document.getElementById("cashout-btn").addEventListener("click", function () {
//     // agent number
//     const agentNumInput = document.getElementById("agent-num");
//     const agentNum = agentNumInput.value;

//     if (agentNum.length != 11) {
//         alert("Invalid agent Number!");
//         return;
//     }
//     // amount number
//     const amountNumberInput = document.getElementById("amount");
//     const amountNum = amountNumberInput.value;
//     //    current Balence
//     const balanceEle = document.getElementById("balance");
//     const balance = balanceEle.innerText;
//     console.log(balance)
//     // calculate balance
//     const newBalance = Number(balance) - Number(amountNum);
//     if (newBalance < 0) {
//         alert("Invalid Amount");
//         return;
//     }

//     // get pin
//     const cashoutPinInput = document.getElementById("cashout-pin");
//     const cashoutPin = cashoutPinInput.value;
//     if (cashoutPin === "1234") {
//         alert("Cashout Successfully!");
//         balanceEle.innerText = newBalance;
//         console.log(newBalance)

//     }
//     else {
//         alert("Invalid Pin");
//         return;
//     }

// })