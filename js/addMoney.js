document.getElementById("add-money-btn").addEventListener("click", function () {
    // console.log("add money clicked")
    // bank acc
    const bankAccount = getValueFromInput("bank-account");
    // console.log(bankAccount)
    if (bankAccount === "Select A Bank") {
        alert("Please Select a Bank");
        return;
    }
    // add money num
    const addMoneynum = getValueFromInput("add-money-num");
    if (addMoneynum.length !==11) {
        alert(" Invalid Number!");
        return;
    }
    // get ammount
    const ammount = getValueFromInput("add-amount");
    const newBalance = getBalance() + Number(ammount);
    // console.log(newBalance)
    const pin = getValueFromInput("add-money-pin");
    if (pin === "1234") {
        alert(`Add money Successfully from ${bankAccount} at ${new Date()}`);
        setBalance(newBalance);
        const history = document.getElementById("history-container");
        const newHistory = document.createElement("div");
        newHistory.innerHTML = `
        <div class="transaction-card p-5 bg-base-100">Add money Successfully from ${bankAccount},
        Account No: ${addMoneynum} at ${new Date()}</div>
        `;
        history.append(newHistory);

    } else {
        alert("Invalid Pin!")
        return;
    }
})